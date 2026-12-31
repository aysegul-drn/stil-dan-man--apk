const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const files={'vton.js':'text/javascript','outfits.js':'text/javascript','pins.js':'text/javascript','looks-ui.js':'text/javascript','looks.css':'text/css','bridge.js':'text/javascript','detay.html':'text/html','ui.css':'text/css','stylo.js':'text/javascript','index.html':'text/html','app.js':'text/javascript','fit.js':'text/javascript','style.css':'text/css'};
http.createServer((req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1);
 if(!Object.hasOwn(files,file)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':files[file]+'; charset=utf-8','Cache-Control':'no-store'});
 fs.createReadStream(path.join(__dirname,file)).pipe(res);
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/'));
