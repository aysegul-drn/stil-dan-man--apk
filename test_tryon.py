import unittest, base64, io
from PIL import Image
from fastapi.testclient import TestClient
from tryon import create_app

def jpeg(color):
    buf=io.BytesIO()
    Image.new("RGB",(96,128),color).save(buf,"JPEG")
    return "data:image/jpeg;base64,"+base64.b64encode(buf.getvalue()).decode()

class Provider:
    def generate(self,a,b,c,d):
        self.args=a,b,c,d
        return Image.new('RGB',(96,128),'green')

class TestTryOn(unittest.TestCase):
    def setUp(self):
        self.provider=Provider()
        key="1234567890abcdef"
        self.client=TestClient(create_app(self.provider,key))
        self.h={"Authorization":"Bearer "+key}
        self.data=dict(person=jpeg('red'),garment=jpeg('blue'),category='tops',photoType='flat-lay',consent=True)

    def test_valid(self):
        self.assertEqual(self.client.get('/health').status_code,200)
        r=self.client.post('/tryon',headers=self.h,json=self.data)
        self.assertEqual(r.status_code,200)
        self.assertEqual(r.headers["cache-control"],"no-store")
        self.assertGreater(Image.open(io.BytesIO(r.content)).getpixel((4,4))[1],100)
        a,b,c,d=self.provider.args
        self.assertGreater(a.getpixel((0,0))[0],240)
        self.assertGreater(b.getpixel((0,0))[2],240)
        self.assertEqual((c,d),('tops','flat-lay'))

    def test_denied(self):
        self.assertEqual(self.client.post('/tryon',json=self.data).status_code,401)
        for key,val,status in [('consent',False,403),('person','bad',422),('category','bad',422),('photoType','bad',422)]:
            self.assertEqual(self.client.post('/tryon',headers=self.h,json={**self.data,key:val}).status_code,status)
    def test_failure(self):
        self.provider.generate=None
        self.assertEqual(self.client.post('/tryon',headers=self.h,json=self.data).status_code,503)


    def test_pair(self):
        import hmac, uuid
        nonce=str(uuid.uuid4())
        r=self.client.get('/pair/'+nonce)
        self.assertEqual(base64.b64decode(r.headers["X-Stylo-Proof"]),hmac.digest(b"1234567890abcdef",nonce.encode(),"sha256"))
        self.assertEqual(self.client.get('/pair/short').status_code,400)
        self.assertEqual(self.client.post('/tryon',headers={**self.h,"Origin":"https://example.org"},json=self.data).status_code,401)

    def test_limits(self):
        r=self.client.post('/tryon',headers=self.h,content=b"x"*(8*1024**2+1))
        self.assertEqual(r.status_code,413)
        self.assertEqual(self.client.post('/tryon',headers=self.h,content=b"x").status_code,400)
