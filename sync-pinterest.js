// Optional build-time feed for approved Pinterest Partner Search clients.
const fs=require('node:fs');
const Looks=require('./outfits.js');
async function loadPins(token,request=fetch){
 if(!token)throw Error('Onaylı Pinterest erişimi gerekli. PINTEREST_ACCESS_TOKEN ayarlanmamış.');
 const feed={};
 for(const kind of Looks.clothes){
 const url=new URL('https://api.pinterest.com/v5/search/partner/pins');
 url.searchParams.set('country_code','TR');
 url.searchParams.set('query',kind+' kombin outfit');
 const response=await request(url,{headers:{Authorization:'Bearer '+token},redirect:'error',signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error('Pinterest araması başarısız. HTTP '+response.status);
 const {items}=await response.json();
 if(!Array.isArray(items))throw Error('Beklenmeyen Pinterest yanıtı');
 const list=items.map(pin=>({hints:Looks.hints([pin.title,pin.description,pin.alt_text].filter(Boolean).join(' '))}))
 .filter(x=>Looks.slots(kind).some(k=>x.hints[k]));
 if(list.length)feed[kind]=list;
 }
 if(!Object.keys(feed).length)throw Error('Eşleşme bulunamadı. Önceki öneriler korundu.');
 return feed;
}
module.exports=loadPins;
if(require.main===module)loadPins(process.env.PINTEREST_ACCESS_TOKEN).then(data=>{
 fs.writeFileSync(require('node:path').join(__dirname,'pins.js'),'const PIN_HINTS='+JSON.stringify(data)+';\n');
 console.log(Object.keys(data).length+' ürün türü güncellendi. node build.js ile derleyin.');
}).catch(err=>{console.error(err.message);process.exitCode=1});
