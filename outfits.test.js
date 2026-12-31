const test=require('node:test'),assert=require('node:assert/strict');
const L=require('./outfits.js'),loadPins=require('./sync-pinterest.js');
for(const kind of L.clothes)test(kind+' rotation and compatibility',()=>{
 for(let style=0;style<4;style++){
 const p={kind,color:'Mavi'};
 let prev=[];
 for(let i=0;i<40;i++){
 const a=L.make(p,style,i);
 assert.deepEqual(a.map(v=>v.slot),L.slots(kind));
 assert.ok(a.every((v,j)=>v.name!==prev[j]?.name&&L.palette[v.tone]));
 prev=a;
 }
 }
});
test('pin text, palette and search',()=>{
 assert.equal(L.detect('https://example.org/kirmizi-midi-elbise').kind,'Elbise');
 assert.equal(L.detect('siyah-kot-pantolon').kind,'Jean');
 assert.equal(L.nearest([250,248,250]),'Beyaz');
 assert.equal(L.dominant([0,0,0,255,0,0,0,240,255,255,255,120]),'Siyah');
 const p={color:'Bordo',kind:'Ceket'};
 const q=new URL(L.query(p,1,'kadin'));
 assert.equal(q.hostname,'www.pinterest.com');assert.match(q.searchParams.get('q'),/Bordo Ceket Ofis/);
 const a=L.make(p,0,0,['Kahve'],'kadin',L.hints('jean, süet loafer, tote çanta'));
 assert.match(a[0].name,/Kahve .*jean/);assert.match(a[1].item,/loafer/);assert.match(a[2].item,/tote/);
});
test('optional partner feed uses only catalog tags',async()=>{
 await assert.rejects(loadPins(''));
 const data=await loadPins('test',async(url,opts)=>{
 assert.equal(url.hostname,'api.pinterest.com');assert.equal(opts.headers.Authorization,'Bearer test');
 return {ok:true,json:async()=>({items:[{title:'Chelsea bot',description:'untrusted text'}]})};
 });
 assert.equal(data.Blazer[0].hints.ayak,'Chelsea bot');
 assert.ok(!JSON.stringify(data).includes('untrusted'));
 await assert.rejects(loadPins('test',async()=>({ok:false,status:403})));
});
