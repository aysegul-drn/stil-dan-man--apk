// Images used for fitting are session-only. Reject stale replies after a product/profile change.
const fitting={id:'',person:'',cloth:'',output:'',serial:0,busy:false};
const vt=id=>document.getElementById(id);
function fitStatus(msg){vt('fit-status').textContent=msg}
function clearResult(){
 fitting.serial++;fitting.output='';fitting.busy=false;
 vt('fit-run').disabled=false;vt('fit-consent').checked=false;
 vt('fit-result').removeAttribute('src');vt('fit-result').hidden=true;
 vt('compare-container').classList.remove('real-fit');
 vt('fit-label').textContent='Örnek çizim · Model sonucu henüz yok';
 fitStatus('');
}
function fitType(kind){
 return ['Elbise','Tulum'].includes(kind)?'one-pieces':
 ['Pantolon','Jean','Etek','Şort'].includes(kind)?'bottoms':'tops';
}
function setCloth(src){
 clearResult();fitting.cloth=src;
 vt('cloth-thumb').hidden=!src;
 if(src)vt('cloth-thumb').src=src;else vt('cloth-thumb').removeAttribute('src');
}
function syncFitting(p){
 if(fitting.id!==p.id){
 fitting.id=p.id;setCloth('');
 vt('fit-category').value=fitType(garment(p).kind);
 }
 if(fitting.person!==state.bodyPhoto){
 fitting.person=state.bodyPhoto;clearResult();
 }
 vt('fit-person').textContent=fitting.person?'Profil fotoğrafı hazır · Değiştir':'Önce Profilim’den fotoğraf ekle';
}
async function selectCloth(e){
 const id=fitting.id;
 try{const data=await photo(e.target.files[0]);if(id===fitting.id)setCloth(data)}
 catch(err){fitStatus(err.message)}finally{e.target.value=''}
}
function runFitting(){
 if(fitting.busy)return;
 if(!state.kvkkPhoto||!fitting.person||!fitting.cloth)return fitStatus('Profil fotoğrafı ve giysi görseli gerekli.');
 if(!vt('fit-consent').checked)return fitStatus('Önce iki görselin bilgisayarına aktarılmasını onayla.');
 const key=vt('fit-key').value.trim().toLowerCase();
 if(!/^[a-f0-9]{16}$/.test(key))return fitStatus('Bilgisayarda gösterilen 16 karakterli kodu gir.');
 if(!window.StyloUSB)return fitStatus('USB bağlantısı yalnızca Android APK’da kullanılabilir.');
 clearResult();fitting.busy=true;vt('fit-run').disabled=true;
 fitStatus('Bilgisayara bağlanılıyor. İşlem sırasında kabloyu çıkarma.');
 const payload={person:fitting.person,garment:fitting.cloth,category:vt('fit-category').value,
 photoType:vt('fit-format').value,consent:true};
 try{window.StyloUSB.generate(fitting.serial,key,JSON.stringify(payload))}
 catch(e){receiveTryon(fitting.serial,0,'')}
}
async function receiveTryon(id,code,data){
 if(id!==fitting.serial)return;
 fitting.busy=false;vt('fit-run').disabled=false;
 if(code!==200){
 const messages={401:'Eşleştirme kodunu kontrol et.',422:'Görselleri ve kategoriyi kontrol et.',429:'Model meşgul. Biraz sonra tekrar dene.',503:'Model işlemi tamamlayamadı. Bilgisayardaki hata kaydını kontrol et.'};
 return fitStatus(messages[code]||'Bağlantı kurulamadı. Bilgisayardaki modeli ve USB bağlantısını kontrol et.');
 }
 await displayFit(id,data,'FASHN VTON 1.5 · Yapay zekâ tahmini');
}
async function displayFit(id,data,label){
 try{
 const img=new Image();img.src=data;await img.decode();
 if(id!==fitting.serial)return;
 fitting.output=data;vt('fit-result').src=data;vt('fit-result').hidden=false;
 vt('compare-container').classList.add('real-fit');
 vt('fit-label').textContent=label;fitStatus('Önce ve sonrayı karşılaştırmak için çizgiyi kaydır.');
 vt('compare-container').scrollIntoView({block:'center'});
 }catch(e){if(id===fitting.serial)fitStatus('Sonuç görseli açılamadı.')}
}
async function importFit(e){
 const id=fitting.serial;
 try{
 if(!fitting.person)return fitStatus('Karşılaştırmak için profil fotoğrafı ekle.');
 const data=await photo(e.target.files[0]);if(id!==fitting.serial)return;
 clearResult();await displayFit(fitting.serial,data,'Dışarıdan yüklenen sonuç');
 }catch(err){fitStatus(err.message)}finally{e.target.value=''}
}
