"""Windows launcher for the local StyloAI fitting room."""
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time
import urllib.request
import venv

ROOT = Path(__file__).resolve().parent
PY = ROOT / ".vton/Scripts/python.exe"
WEIGHTS = ROOT / "weights"
COMMIT = "194a30deb69ebf9acc445a13a8695a0d85aa16ea"
FILES = [
    ("fashn-vton-1.5", "b56146615d758bcdfa0af3083b567c459ac8cde5", "model.safetensors", "d6cd38286885bc29fa487ea9383f80ffeb95862e7747c630d42c5d3c05bdd35a"),
    ("DWPose", "548b5df25b84d9f4aac0611dfa1c2a7a12f15571", "dwpose/yolox_l.onnx", "7860ae79de6c89a3c1eb72ae9a2756c0ccfbe04b7791bb5880afabd97855a411"),
    ("DWPose", "548b5df25b84d9f4aac0611dfa1c2a7a12f15571", "dwpose/dw-ll_ucoco_384.onnx", "724f4ff2439ed61afb86fb8a1951ec39c6220682803b4a8bd4f598cd913b1843"),
    ("fashn-human-parser", "1f80c34dbab321c5730dda5c3fea279fd3e97498", "parser/model.safetensors", "e43c8c8a9b04f28798f0a4630cf18caa2cdb27a0d454fae43a5716e6f7078244"),
    ("fashn-human-parser", "1f80c34dbab321c5730dda5c3fea279fd3e97498", "parser/config.json", "87bd5b66419dbfa7c02cfbeb94e292454863b1606c5df29526b19a6c1de70d9f")
]


def digest(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f,"sha256").hexdigest()


def fetch(spec):
    repo, revision, rel, expected = spec
    path = WEIGHTS / rel
    if path.is_file() and digest(path) == expected:
        return
    path.parent.mkdir(parents=True,exist_ok=True)
    part = Path(str(path)+".part")
    url = f"https://huggingface.co/fashn-ai/{repo}/resolve/{revision}/{path.name}"
    for attempt in range(5):
        if part.is_file() and digest(part)==expected:
            part.replace(path)
            return
        start = part.stat().st_size if part.exists() else 0
        req = urllib.request.Request(url,headers={"Range":f"bytes={start}-"} if start else {})
        print("İndiriliyor",rel,start//1048576,"MiB",flush=True)
        try:
            with urllib.request.urlopen(req,timeout=150) as r:
                if r.status==206 and not r.headers.get("Content-Range","").startswith(f"bytes {start}-"):
                    raise RuntimeError("Unexpected byte range")
                with part.open("ab" if r.status==206 else "wb") as out:
                    shutil.copyfileobj(r,out,1024*1024)
            if digest(part)==expected:
                part.replace(path)
                return
        except OSError:
            if attempt==4:
                raise
        time.sleep(2+attempt)
    raise RuntimeError("Dosya doğrulanamadı: "+rel)


def run(*args):
    subprocess.run(list(map(str,args)),cwd=ROOT,check=True)


def install():
    if sys.version_info[:2] != (3,12):
        sys.exit("Python 3.12 kullanın. py -3.12 kabin.py install")
    if not PY.exists():
        venv.create(ROOT/".vton",with_pip=True)
    def pip(*args):
        run(PY,"-m","pip","install","--timeout","150",*args)
    pip("pip>=25.2")
    pip("torch==2.7.1","torchvision==0.22.1","--index-url","https://download.pytorch.org/whl/cu126")
    pip("fastapi==0.115.14","uvicorn","pillow>=11","httpx","numpy==1.26.4","safetensors","opencv-python==4.11.0.86","einops","onnxruntime==1.21.1","matplotlib","transformers==4.52.4","huggingface_hub==0.34.4","fashn-human-parser==0.1.1","tqdm")
    pip("--no-deps","git+https://github.com/fashn-AI/fashn-vton-1.5.git@"+COMMIT)
    for spec in FILES:
        fetch(spec)
    run(PY,"-c","from fashn_vton import TryOnPipeline;import onnxruntime,fastapi,uvicorn")
    (ROOT/".vton/ready").write_text(COMMIT)


def start():
    sdk = Path(os.getenv("ANDROID_HOME",str(Path.home()/"AppData/Local/Android/Sdk")))
    adb = shutil.which("adb") or str(sdk/"platform-tools/adb.exe")
    if not Path(adb).exists():
        sys.exit("Android SDK Platform Tools (adb) bulunamadı.")
    if not (ROOT/".vton/ready").is_file() or not PY.exists() or not all((WEIGHTS/i[2]).exists() for i in FILES):
        install()
    if subprocess.run([adb,"get-state"],capture_output=True,text=True).stdout.strip()!="device":
        sys.exit("USB hata ayıklama izni verilmiş tek bir Android telefon bağlayın.")
    run(adb,"reverse","--no-rebind","tcp:8765","tcp:8765")
    try:
        run(PY,"tryon.py")
    finally:
        subprocess.run([adb,"reverse","--remove","tcp:8765"],check=False)


if __name__=="__main__":
    if "install" in sys.argv:
        install()
    elif "pc" in sys.argv:
        if not (ROOT/".vton/ready").is_file() or not PY.exists():
            install()
        run(PY,"kabin_pc.py")
    elif "check" in sys.argv:
        for spec in FILES:
            fetch(spec)
            print("OK",spec[2])
    else:
        start()
