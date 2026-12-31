const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
const html=src('index.html');
const storage=new Map();
const ids={};
for(const m of html.matchAll(/\bid="([^"]+)"/g)){
 const classes=new Set();
 ids[m[1]]={value:'',style:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c),toggle:(c,on)=>on?classes.add(c):classes.delete(c)},setAttribute(){},removeAttribute(k){delete this[k]},scrollIntoView(){},addEventListener(){},focus(){}};
}
const ctx={clearInterval(){},URL,window:{addEventListener(){},scrollTo(){}},document:{
 getElementById:id=>{assert.ok(ids[id],'Missing '+id);return ids[id]},
 querySelectorAll:s=>s==='main > section'?Object.keys(ids).filter(k=>k.startsWith('tab-')).map(k=>ids[k]):[]},
 localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout(){},clearTimeout(){}};
vm.runInNewContext(['fit.js','outfits.js','pins.js','looks-ui.js','vton.js','stylo.js'].map(src).join('\n'),ctx);
test('offline dashboard and all six tabs',()=>{
 ctx.window.onload();
 for(const tab of ['profile','product','report','vton','wardrobe','home']){
 ctx.switchTab(tab);assert.ok(!ids['tab-'+tab].classList.contains('hidden'));
 }
 assert.ok(ids['report-rec-size'].textContent);
 assert.equal(ids['body-photo-input'].disabled,true);
});
test('preferences, product, wardrobe, chat and back',async()=>{
 for(const pref of ['erkek','unisex','kadin'])ctx.setStylePref(pref);
 ids['inp-waist'].value=72;ctx.updateMeasurements();
 ctx.shareProduct('Ürün https://example.org/product');
 ctx.analyzeCustomUrl();ctx.toggleFavoriteCurrent();
 assert.equal(ids['fav-count-pill'].textContent,'1 Ürün');
 assert.equal(ids['source-link'].href,'https://example.org/product');
 ctx.toggleAiChat(true);ids['ai-input'].value='kombin';
 await ctx.handleAiSubmit();
 assert.match(ids['ai-messages'].innerHTML,/önerim/);
 assert.equal(ctx.backTab(),true);
});
test('no remote scripts or network requests',()=>{
 assert.doesNotMatch(html,/<script[^>]+src="https?:/);
 assert.doesNotMatch(src('stylo.js'),/fetch\(|apiKey|XMLHttpRequest/);
 assert.match(src('ui.css'),/\.bg-forest\{/);
});
test('image-only item, pin handoff and locks',()=>{
 ids['inp-product-url'].value='';ids.kind.value='Elbise';ids.tone.value='Bordo';
 ctx.analyzeCustomUrl(true);
 assert.match(ids['look-title'].textContent,/Bordo Elbise/);
 ctx.pinSlot(2);
 const parts=()=>vm.runInNewContext('look.parts.map(x=>x.name)',ctx);
 const a=parts();ctx.refreshLook();const b=parts();
 assert.equal(a[2],b[2]);assert.notEqual(a[0],b[0]);
 ctx.shareProduct('Chelsea bot https://pin.it/example');
 assert.equal(ids['pin-box'].open,true);assert.match(parts()[1],/Chelsea bot/);
});

test('VTON consent, photo handoff and stale reply isolation',async()=>{
 let sent;
 ctx.window.StyloUSB={generate:(id,key,data)=>{sent={id,key,payload:JSON.parse(data)}}};
 vm.runInNewContext("state.kvkkPhoto=true; state.bodyPhoto='data:image/jpeg;base64,cA==';syncFitting(getActiveProduct());",ctx);
 ctx.setCloth('data:image/jpeg;base64,Yw==');
 ids['fit-key'].value='0123456789abcdef';
 ids['fit-format'].value='flat-lay';
 ctx.runFitting();
 assert.equal(sent,undefined);
 ids['fit-consent'].checked=true;ctx.runFitting();
 assert.equal(sent.payload.category,'one-pieces');
 assert.deepEqual(Object.keys(sent.payload).sort(),['category','consent','garment','person','photoType']);
 assert.equal(sent.payload.garment,'data:image/jpeg;base64,Yw==');
 assert.equal(sent.payload.person,'data:image/jpeg;base64,cA==');
 assert.equal(ids['fit-consent'].checked,false);
 ctx.setCloth('');
 await ctx.receiveTryon(sent.id,200,'data:image/jpeg;base64,QQ==');
 assert.equal(ids['fit-result'].hidden,true);
});
test('VTON garment categories',()=>{
 assert.deepEqual(['Tulum','Şort','Kazak','Jean','Elbise'].map(ctx.fitType),['one-pieces','bottoms','tops','bottoms','one-pieces']);
});
