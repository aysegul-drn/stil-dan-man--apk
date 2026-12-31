const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
const html=src('index.html');
const storage=new Map();
const ids={};
for(const m of html.matchAll(/\bid="([^"]+)"/g)){
 const classes=new Set();
 ids[m[1]]={value:'',style:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c),toggle:(c,on)=>on?classes.add(c):classes.delete(c)},addEventListener(){},focus(){}};
}
const ctx={URL,window:{addEventListener(){},scrollTo(){}},document:{
 getElementById:id=>{assert.ok(ids[id],'Missing '+id);return ids[id]},
 querySelectorAll:s=>s==='main > section'?Object.keys(ids).filter(k=>k.startsWith('tab-')).map(k=>ids[k]):[]},
 localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout(){},clearTimeout(){}};
vm.runInNewContext(src('fit.js')+'\n'+src('stylo.js'),ctx);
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
