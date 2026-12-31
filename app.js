'use strict';
const $=id=>document.getElementById(id);
const all=q=>Array.from(document.querySelectorAll(q));
const labels=['Göğüs','Bel','Basen'];
const types=['Üst giyim','Alt giyim','Elbise'];
const colors=['Ekru','Kahve','Kırık beyaz','Bej','Taş rengi','Krem'];
let page='home',category=0,previous='home',timer,deleteTimer;
const read=(key,initial)=>JSON.parse(localStorage.getItem(key)||'null')||initial;
let items=read('closet',[]);
const saved=read('body',[]);
function toast(message){
 clearTimeout(timer);$('toast').textContent=message;$('toast').hidden=false;
 timer=setTimeout(()=>$('toast').hidden=true,2400);
}
function show(id){
 page=id;
 all('section').forEach(s=>s.hidden=s.id!==id);
 all('nav button').forEach(b=>b.classList.toggle('on',b.dataset.id===(page==='result'?previous:id)));
 if(id==='closet')wardrobe();
 if(id==='profile')$('stored').textContent=(localStorage.getItem('body')?'Ölçülerin kayıtlı. ':'Kayıtlı ölçü yok. ')+items.length+' parça var.';
 window.scrollTo(0,0);
}
function backTab(){
 if(page==='home')return false;
 show(page==='result'?previous:'home');return true;
}
all('nav button').forEach(b=>b.onclick=()=>show(b.dataset.id));
const field=(label,value='')=>'<input aria-label="'+label+'" type="number" inputmode="decimal" min="35" max="250" step="0.1" required placeholder="—" value="'+(Number(value)||'')+'">';
$('bodyFields').innerHTML=labels.map((l,i)=>'<label>'+l+field(l,saved[i])+'</label>').join('');
const bodyInputs=all('#bodyFields input');
$('remember').checked=!!saved.length;
$('remember').onchange=()=>{if(!$('remember').checked)localStorage.removeItem('body')};
function choose(i){
 category=i;
 all('.tabs button').forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});
 bodyInputs.forEach((f,k)=>f.disabled=!axes[i].includes(k));
 all('#chart input').forEach((f,k)=>f.disabled=!axes[i].includes(k%3));
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>choose(i));
function resetTable(){
 $('chart').innerHTML='<div class="measure"><b></b><b>Göğüs</b><b>Bel</b><b>Basen</b></div>'+
 sample.map((r,i)=>'<div class="measure"><b>'+sizes[i]+'</b>'+r.map((n,k)=>field(sizes[i]+' '+labels[k],n)).join('')+'</div>').join('');
 choose(category);updateNotice();
}
function tableData(){
 const cells=all('#chart input');
 return sample.map((r,i)=>r.map((n,k)=>Number(cells[3*i+k].value)));
}
function updateNotice(){
 const chart=tableData();
 const count=chart.filter((row,i)=>axes[category].some(k=>row[k]!==sample[i][k])).length;
 $('notice').textContent=count===0?'Örnek giysi tablosu kullanılıyor. Markaya göre sonuç değişebilir.':count+' beden güncellendi. Kalan satırlar örnek değerlerdir.';
 return count;
}
$('categories').addEventListener('click',updateNotice);
$('chart').oninput=updateNotice;
$('reset').onclick=resetTable;
resetTable();
function shareProduct(text){
 show('home');$('details').open=true;
 const link=(text.match(/https:\/\/[^\s]+/i)||[''])[0];
 $('link').value=safeLink(link);
 $('product').value=text.replace(link,'').trim().slice(0,80);
 $('details').scrollIntoView();toast('Paylaşılan bilgileri kontrol et.');
}
$('consult').addEventListener('invalid',e=>{
 const d=e.target.closest('details');if(d)d.open=true;
},true);
$('consult').onsubmit=e=>{
 e.preventDefault();$('error').textContent='';
 try{
 const body=bodyInputs.map(f=>Number(f.value));
 const raw=$('link').value.trim(),url=safeLink(raw);
 if(raw&&!url)throw Error('Geçerli bir https:// bağlantısı gir.');
 const cut=$('cut').selectedIndex,stretch=$('stretch').checked;
 const chart=tableData();
 const changed=updateNotice();
 const results=fit(body,category,cut,stretch,chart);
 if($('remember').checked)localStorage.setItem('body',JSON.stringify(body));
 const color=$('color').selectedIndex;
 const title=$('product').value.trim()||$('color').value+' · '+types[category];
 const data={title,url,category,color,results,cut,stretch,changed,date:new Date().toLocaleDateString('tr-TR')};
 previous='home';report(data);
 }catch(err){$('error').textContent=err.message}
};
function add(parent,tag,text,css=''){
 const el=document.createElement(tag);el.textContent=text;el.className=css;parent.appendChild(el);return el;
}
function action(parent,title,fn,css){
 const b=add(parent,'button',title,css);b.onclick=fn;return b;
}
function report(data,index=-1){
 const root=$('result');root.textContent='';
 action(root,previous==='home'?'← Ölçüleri düzenle':'← Gardıroba dön',backTab);
 add(root,'h2',data.title);
 const top=add(root,'div','','hero');
 const best=data.results[0];
 const warning=best.tight||best.loose||best.score<40;
 add(top,'small',warning?'EN YAKIN SEÇENEK':'ÖNERİLEN BEDEN');
 add(top,'strong',best.size,'score');
 add(top,'div','Uyum puanı  '+best.score+' / 100');
 add(top,'p','İkinci seçenek  ·  '+data.results[1].size+'  ('+data.results[1].score+'/100)');
 const card=add(root,'article','');
 add(card,'h3','Kalıp nasıl durur?');
 add(card,'p',['Dar','Standart','Bol'][data.cut]+' duruş için hedef fark '+[data.stretch?'−1':'0','+2','+7'][data.cut]+' cm. Artı değer giysinin daha geniş olduğunu gösterir.');
 best.delta.forEach((d,k)=>{
 const line=add(card,'div','','row');add(line,'span',labels[axes[data.category][k]]);add(line,'b',(d>0?'+':'')+d+' cm');
 });
 add(card,'p',best.tight?'Bazı bölgeler dar gelebilir. Daha geniş bir kalıp deneyebilirsin.':best.loose?'Beklediğinden bol durabilir. Daha küçük bir kalıba bakabilirsin.':warning?'Ölçü farkları yüksek. Satın almadan önce denemeni öneririz.':'Bu beden, seçtiğin duruşa tabloda en yakın seçenek.');
 add(card,'p',data.changed===0?'Bu tahmin örnek ölçülere dayanıyor. Satıcının tablosunu kontrol et.':data.changed<7?'Tabloda hâlâ örnek değerler var.':'Girdiğin giysi ölçüleri kullanıldı.');
 const detail=add(card,'details','');add(detail,'summary','Tüm bedenleri karşılaştır');
 data.results.forEach(r=>{const line=add(detail,'div','','row');add(line,'b',r.size);add(line,'span',r.score+'/100'+(r.tight?' · dar olabilir':r.loose?' · bol olabilir':''))});
 const ideas=add(root,'article','');add(ideas,'h3','Kombin önerisi');
 const pair=colors[data.color]+[' düz paça pantolon',' keten gömlek',' kısa ceket'][data.category];
 [pair,data.category===2?'Deri babet':'Beyaz spor ayakkabı',data.color===0?'Taba omuz çantası':'Siyah çapraz çanta'].forEach(q=>{
 const a=add(ideas,'a',q+' ↗');a.href='https://www.trendyol.com/sr?q='+encodeURIComponent(q)});
 add(ideas,'p','Parçaları Trendyol’da ara.');
 if(safeLink(data.url))add(root,'a','Kaydettiğin ürünü aç ↗').href=safeLink(data.url);
 if(index<0)action(root,'Gardıroba kaydet',()=>{
 items.unshift(data);saveItems();show('closet');toast('Gardıroba eklendi');
 },'primary');
 show('result');
}
function saveItems(){localStorage.setItem('closet',JSON.stringify(items))}
function wardrobe(){
 const root=$('closet');root.textContent='';add(root,'h1','Gardırobum');
 if(!items.length){add(root,'p','Henüz parça yok. İlk beden raporunu kaydederek buraya ekle.');action(root,'Parça ekle',()=>show('home'),'primary')}
 items.map((d,i)=>({d,i})).sort((a,b)=>Number(!!b.d.star)-Number(!!a.d.star)).forEach(({d,i})=>{
 const card=add(root,'article','');
 add(card,'small',d.date+'   ·   '+d.results[0].size+'   ·   '+d.results[0].score+'/100');
 add(card,'h2',d.title);
 action(card,'Raporu ve kombini gör',()=>{previous='closet';report(d,i)},'primary');
 const row=add(card,'div','','two');
 action(row,d.star?'★ Favori':'☆ Favori',()=>{d.star=!d.star;saveItems();wardrobe()});
 const del=action(row,'Sil',()=>{if(del.textContent==='Sil'){del.textContent='Silmeyi onayla';return}items.splice(i,1);saveItems();wardrobe()});
 });
}
$('forget').onclick=()=>{
 localStorage.removeItem('body');bodyInputs.forEach(f=>f.value='');$('remember').checked=false;
 $('result').textContent='';show('profile');toast('Ölçüler unutuldu');
};
$('clear').onclick=()=>{
 if($('clear').textContent!=='Silmeyi onayla'){
 $('clear').textContent='Silmeyi onayla';clearTimeout(deleteTimer);
 deleteTimer=setTimeout(()=>$('clear').textContent='Tüm verilerimi sil',4000);return}
 localStorage.removeItem('body');localStorage.removeItem('closet');items=[];$('consult').reset();bodyInputs.forEach(f=>f.value='');$('remember').checked=false;$('closet').textContent='';$('result').textContent='';category=0;resetTable();$('clear').textContent='Tüm verilerimi sil';show('home');toast('Veriler silindi');
};
show('home');



