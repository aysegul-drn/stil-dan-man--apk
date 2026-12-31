const el=id=>document.getElementById(id);
const look={id:'',round:0,style:0,locked:[],parts:[],refs:[],hints:{}};
function options(list){return list.map(x=>'<option>'+x+'</option>').join('')}
function initLooks(){
 el('kind').innerHTML=options(Looks.clothes);
 el('tone').innerHTML=options(Looks.tones);
 el('kind').value='Gömlek';el('tone').value='Siyah';
 el('inp-product-url').addEventListener('input',e=>guess(e.target.value));
}
function guess(text){
 const x=Looks.detect(text);
 if(x.kind)el('kind').value=x.kind;
 if(x.color)el('tone').value=x.color;
}
function garment(p){
 const x=Looks.detect(p.name);
 return {kind:p.kind||x.kind||'Gömlek',color:p.color||x.color||({'k-blazer':'Bej','k-elbise':'Yeşil','k-triko':'Ekru','e-oxford':'Beyaz','e-keten':'Bej','e-bomber':'Lacivert','u-kargo':'Haki','u-trench':'Bej','u-hoodie':'Gri'}[p.id]||'Siyah')};
}
async function sampleImage(src){
 const img=new Image();img.src=src;await img.decode();
 const cv=document.createElement('canvas');cv.width=cv.height=90;
 const ctx=cv.getContext('2d');ctx.drawImage(img,0,0,90,90);
 return (x,y,w,h)=>Looks.dominant(ctx.getImageData(x,y,w,h).data);
}
async function pinPhoto(e){
 try{
 const src=await photo(e.target.files[0]),read=await sampleImage(src);
 el('pin-image').src=src;el('pin-image').hidden=false;
 look.refs=[read(29,28,32,24),read(26,74,38,14),read(54,36,18,23)];
 look.round=0;look.locked=[];paintLooks();
 showToast('Üç bölgeden renk alındı. Renkleri değiştirebilirsin.');
 }catch(err){showToast(err.message)}finally{e.target.value=''}
}
function pinText(text){
 look.hints=Looks.hints(text);
 if(!Object.keys(look.hints).length){showToast('Parça adı bulunamadı. Örn. loafer, jean veya blazer yaz.');return}
 look.round=0;look.locked=[];paintLooks();
}
function startLook(p,refresh=false){
 if(look.id!==p.id){
 look.id=p.id;look.locked=[];look.parts=[];look.refs=[];look.hints={};look.round=0;
 el('pin-image').hidden=true;el('pin-image').removeAttribute('src');el('pin-words').value='';
 }
 if(refresh){
 look.round=(state.lookRound||0)+1;state.lookRound=look.round;persistState();
 }
 paintLooks();
}
function outfitStyle(i){
 look.style=i;look.round=0;look.locked=[];paintLooks();
}
function refreshLook(){
 if([0,1,2].every(i=>look.locked[i])){showToast('Bir parçanın sabitlemesini kaldır.');return}
 startLook(getActiveProduct(),true);
}
function pinSlot(i){look.locked[i]=!look.locked[i];paintLooks()}
function toneSlot(i,t){look.refs[i]=t;look.locked[i]=false;paintLooks()}
function resetPins(){
 look.refs=[];look.hints={};look.locked=[];el('pin-words').value='';
 el('pin-image').hidden=true;el('pin-image').removeAttribute('src');paintLooks();
}
function paintLooks(){
 const active=getActiveProduct(),p=garment(active);
 const feeds=PIN_HINTS[p.kind]||[],feed=feeds[look.round%feeds.length];
 const hint=Object.keys(look.hints).length?look.hints:feed?.hints||{};
 const fresh=Looks.make(p,look.style,look.round,look.refs,state.stylePref,hint);
 look.parts=fresh.map((v,i)=>look.locked[i]&&look.parts[i]?look.parts[i]:v);
 el('look-title').textContent=p.color+' '+p.kind+' · '+Looks.styles[look.style];
 el('pin-search').href=Looks.query(p,look.style,state.stylePref);
 el('style-buttons').innerHTML=Looks.styles.map((s,i)=>'<button aria-pressed="'+(look.style===i)+'" onclick="outfitStyle('+i+')">'+s+'</button>').join('');
 el('pin-colors').innerHTML=fresh.map((part,i)=>'<label>'+Looks.labels[part.slot]+'<select onchange="toneSlot('+i+',this.value)"><option value="">Otomatik</option>'+options(Looks.tones).replace('<option>'+look.refs[i]+'</option>','<option selected>'+look.refs[i]+'</option>')+'</select></label>').join('');
 el('look-info').textContent=Object.keys(look.hints).length?'Açıklamadaki parçalar başlangıç olarak kullanıldı.':feed?'Pinterest örnekleriyle eşleştirildi.':look.refs.some(Boolean)?'Seçtiğin renklerle hazırlandı.':'Yerel öneriler · Her kabin ziyaretinde yenilenir.';
 el('vton-combos-list').innerHTML=look.parts.map((part,i)=>{
 const q=encodeURIComponent(part.name+(state.stylePref==='erkek'?' erkek':state.stylePref==='kadin'?' kadın':''));
 return '<article class="piece"><div class="swatch" style="background:'+Looks.palette[part.tone]+'"></div><div><small>'+Looks.labels[part.slot]+'</small><strong>'+part.name+'</strong><div class="shops"><a href="https://www.trendyol.com/sr?q='+q+'">Trendyol ↗</a><a href="https://www.hepsiburada.com/ara?q='+q+'">Hepsiburada ↗</a></div></div><button aria-pressed="'+!!look.locked[i]+'" onclick="pinSlot('+i+')">'+(look.locked[i]?'Sabit ✓':'Sabitle')+'</button></article>';
 }).join('');
 renderSaved();
}
function saveLook(){
 const p=garment(getActiveProduct());
 const line=p.color+' '+p.kind+' · '+Looks.styles[look.style]+' — '+look.parts.map(x=>x.name).join(' + ');
 state.savedLooks=[line,...(state.savedLooks||[]).filter(x=>x!==line)].slice(0,50);
 persistState();renderSaved();showToast('Kombin gardırobuna kaydedildi.');
}
function renderSaved(){
 const box=el('saved-looks');box.innerHTML='';
 (state.savedLooks||[]).forEach((line,i)=>{
 const row=document.createElement('div'),btn=document.createElement('button');
 row.textContent=line;btn.textContent='Kaldır';
 btn.onclick=()=>{state.savedLooks.splice(i,1);persistState();renderSaved()};
 row.appendChild(btn);box.appendChild(row);
 });
}
function openLooks(){
 switchTab('vton');el('look-panel').scrollIntoView({block:'start'});
}
function importPin(text){
 openLooks();el('pin-box').open=true;
 el('pin-words').value=text.replace(/https?:\/\/\S+/g,'').trim().slice(0,240);
 if(el('pin-words').value)pinText(el('pin-words').value);
 else showToast('Pin bağlantısında açıklama yok. Ekran görüntüsünü seçebilirsin.');
}
let cycleTimer=null;
function toggleCycle(stop=false){
 if(cycleTimer!==null||stop){
 clearInterval(cycleTimer);cycleTimer=null;
 el('cycle').textContent='Otomatik değiştir · 12 sn';
 el('cycle').setAttribute('aria-pressed','false');return;
 }
 el('cycle').textContent='Otomatik değişimi durdur';
 el('cycle').setAttribute('aria-pressed','true');
 cycleTimer=setInterval(()=>{
 if(!document.hidden&&!el('pin-box').open&&el('ai-chat-modal').classList.contains('hidden')&&![0,1,2].every(i=>look.locked[i]))refreshLook();
 },12000);
}
