// Minimal DOM doubles for exercising the app controller without Android or a browser.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
const store=new Map();
function launch(){
 const els={};
 class Element{
  constructor(){this.children=[];this.value='';this.dataset={};this.classList={toggle(){}}}
  set innerHTML(html){this.fields=Array.from(html.matchAll(/<input [^>]*value="([^"]*)"/g),m=>Object.assign(new Element(),{value:m[1]}))}
  appendChild(el){this.children.push(el)}
  setAttribute(){} addEventListener(){} scrollIntoView(){} reset(){}
 }
 for(const m of src('detay.html').matchAll(/ id="([^"]+)"/g))els[m[1]]=Object.assign(new Element(),{id:m[1]});
 els.cut.selectedIndex=1;els.color.selectedIndex=0;els.color.value='Siyah';
 const tabs=[0,1,2].map(()=>new Element());
 const document={getElementById:id=>els[id],createElement:()=>new Element(),
 querySelectorAll:s=>({'#bodyFields input':els.bodyFields.fields,'#chart input':els.chart.fields,
 '.tabs button':tabs,section:[els.home,els.result,els.closet,els.profile],'nav button':[]})[s]};
 const context={document,URL,window:{scrollTo(){}},setTimeout(){},clearTimeout(){},
 localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}};
 vm.runInNewContext(src('fit.js')+'\n'+src('app.js'),context);
 return {els,context,tabs};
}
test('share, report, save, reopen, favorite and delete',()=>{
 const {els,context,tabs}=launch();
 context.shareProduct('Keten elbise https://example.org/item');
 assert.equal(els.product.value,'Keten elbise');
 tabs[2].onclick();
 els.bodyFields.fields.forEach((f,i)=>f.value=[88,70,94][i]);
 els.remember.checked=true;
 els.consult.onsubmit({preventDefault(){}});
 assert.equal(els.error.textContent,'');
 assert.equal(els.result.hidden,false);
 els.result.children.at(-1).onclick();
 const data=JSON.parse(store.get('closet'));
 assert.equal(data[0].results[0].size,'M');
 const again=launch();
 assert.equal(again.els.bodyFields.fields[0].value,'88');
 again.context.show('closet');
 const row=again.els.closet.children.at(-1).children.at(-1);
 row.children[0].onclick();
 assert.equal(JSON.parse(store.get('closet'))[0].star,true);
 again.els.clear.onclick();again.els.clear.onclick();
 assert.equal(store.size,0);
});

