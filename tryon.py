"""StyloAI local FASHN bridge. Never stores request images or tokens."""
import base64, hmac
import io
import os
import secrets
import threading
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import Response
from PIL import Image, ImageOps, UnidentifiedImageError
from starlette.concurrency import run_in_threadpool

ROOT = Path(__file__).resolve().parent
MAX_REQUEST = 8 * 1024 * 1024
CATEGORIES = ("tops", "bottoms", "one-pieces")
FORMATS = ("flat-lay", "model")


def decode(data):
    if not isinstance(data, str) or not data.startswith("data:image/jpeg;base64,"):
        raise HTTPException(422, "JPEG required")
    try:
        raw = base64.b64decode(data.split(",", 1)[1], validate=True)
        with Image.open(io.BytesIO(raw), formats=["JPEG"]) as im:
            if im.width * im.height > 4_000_000 or min(im.size) < 64:
                raise ValueError()
            return ImageOps.exif_transpose(im).convert("RGB")
    except (ValueError, OSError, UnidentifiedImageError, Image.DecompressionBombError):
        raise HTTPException(422, "Invalid photo") from None


class FashnProvider:
    def __init__(self, weights, device="auto"):
        os.environ.setdefault('MPLCONFIGDIR',str(ROOT/'.vton'/'matplotlib'))
        import torch
        from fashn_vton import TryOnPipeline
        if device == "auto":
            device = "cuda" if torch.cuda.is_available() else "cpu"
        # Keep parsing and pose on CPU. Avoid a second CUDA copy of the weights.
        class LocalPipeline(TryOnPipeline):
            def _setup_hp_model(self):
                from fashn_human_parser import FashnHumanParser
                self.hp_model = FashnHumanParser(model_id=str(Path(self.weights_dir)/"parser"), device="cpu")

        self.pipeline = LocalPipeline(weights_dir=str(weights), device="cpu")
        if device=="cuda":
            target = torch.device("cuda")
            dtype = torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float32
            self.pipeline.tryon_model.to(target,dtype=dtype)
            self.pipeline.device=target
            self.pipeline.inference_dtype=dtype
        print("FASHN VTON 1.5",self.pipeline.device,self.pipeline.inference_dtype,flush=True)

    def generate(self, person, garment, category, photo_type):
        return self.pipeline(person_image=person, garment_image=garment,
                             category=category, garment_photo_type=photo_type,
                             num_samples=1, num_timesteps=20, seed=42).images[0]


def create_app(provider, key):
    if len(key) < 16:
        raise ValueError("Pairing key too short")
    app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
    lock = threading.Lock()

    @app.get("/health")
    def health():
        return {"model":"fashn-vton-1.5","ready":True,"busy":lock.locked()}

    def infer(body):
        import json
        try:
            d = json.loads(body)
        except (ValueError, RecursionError):
            raise HTTPException(400, "Invalid JSON") from None
        if not isinstance(d,dict) or d.get("consent") is not True:
            raise HTTPException(403,"Consent required")
        cat, kind = d.get("category"), d.get("photoType")
        if cat not in CATEGORIES or kind not in FORMATS:
            raise HTTPException(422, "Invalid garment metadata")
        person, garment = decode(d.get("person")), decode(d.get("garment"))
        try:
            out = provider.generate(person, garment, cat, kind)
            buf = io.BytesIO()
            out.convert("RGB").save(buf, "JPEG", quality=94)
            return Response(buf.getvalue(), media_type="image/jpeg",headers={"Cache-Control":"no-store"})
        except Exception as exc:
            print("Inference error:", type(exc).__name__)
            raise HTTPException(503,"Inference failed") from None

    @app.get("/pair/{challenge}")
    def pair(challenge: str):
        if len(challenge)!=36 or not challenge.isascii():
            raise HTTPException(400)
        proof=hmac.digest(key.encode(), challenge.encode(),"sha256")
        return Response(headers={"X-Stylo-Proof":base64.b64encode(proof).decode(),"Cache-Control":"no-store"})

    @app.post("/tryon")
    async def tryon(request: Request):
        if request.headers.get("origin") or not secrets.compare_digest(
            request.headers.get("authorization","").encode(), ("Bearer "+key).encode()
        ):
            raise HTTPException(401,"Pairing required")
        if not lock.acquire(blocking=False):
            raise HTTPException(429,"Busy")
        try:
            raw=bytearray()
            async for chunk in request.stream():
                if len(raw)+len(chunk)>MAX_REQUEST:
                    raise HTTPException(413,"Too large")
                raw.extend(chunk)
            return await run_in_threadpool(infer,raw)
        finally:
            lock.release()
    return app


if __name__=="__main__":
    import uvicorn
    model=FashnProvider(ROOT/"weights",os.getenv("STYLO_DEVICE","auto"))
    code=secrets.token_hex(8)
    print("StyloAI | Telefon eşleştirme kodu:", code,flush=True)
    uvicorn.run(create_app(model,code),host="127.0.0.1",port=8765,access_log=False)
