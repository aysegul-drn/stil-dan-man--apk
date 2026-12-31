// Local outfit generation. Only fixed catalog terms reach external search links.
const Looks=(()=>{
 const clothes=['Blazer','Ceket','Trençkot','Gömlek','Kazak','Tişört','Hoodie','Pantolon','Jean','Etek','Şort','Elbise','Tulum','Hırka','Bluz'];
 const patterns=[/blazer/,/ceket|jacket|bomber/,/trenc|trench/,/gomlek|shirt(?!s)/,/kazak|sweater/,/tisort|tee|t[- ]?shirt/,/hoodie|sweat/,/pantolon|trouser|pants/,/jean|kot pantolon/,/etek|skirt/,/sort|shorts/,/elbise|dress/,/tulum|jumpsuit/,/hirka|cardigan/,/bluz|blouse/];
 const palette={Siyah:'#202126',Beyaz:'#fafafa',Ekru:'#ede5cd',Bej:'#c9b194',Taba:'#ab6936',Kahve:'#624332',Gri:'#85868a',Lacivert:'#243456',Mavi:'#618dc6',Yeşil:'#31805b',Haki:'#737849',Bordo:'#762539',Kırmızı:'#ce3737',Pembe:'#e29cb0',Mor:'#885995',Sarı:'#eac552',Turuncu:'#df8137'};
 const tones=Object.keys(palette);
 const styles=['Günlük','Ofis','Spor','Davet'];
 const pieces={
 alt:['Düz paça jean|Keten pantolon|Bol paça jean|Chino pantolon|Fitilli pantolon','Pileli pantolon|Düz kesim pantolon|Kumaş pantolon|Havuç pantolon|Çizgili pantolon','Kargo pantolon|Jogger|Paraşüt pantolon|Eşofman altı|Bermuda şort','Saten pantolon|Palazzo pantolon|Kadife pantolon|Yüksek bel pantolon|Krep pantolon'],
 ust:['Basic tişört|Poplin gömlek|İnce triko|Polo yaka tişört|Keten gömlek','Oxford gömlek|İpek gömlek|Yarım balıkçı triko|Çizgili gömlek|Triko polo','Fermuarlı sweatshirt|Oversize tişört|Hoodie|Polo tişört|Baskılı sweatshirt','Saten gömlek|İpek üst|Dökümlü gömlek|Şal yaka gömlek|İnce örgü triko'],
 dis:['Kot ceket|Kısa hırka|Trençkot|Deri ceket|Keten ceket','Kruvaze blazer|Klasik trençkot|Yün kaban|Uzun blazer|Tüvit ceket','Bomber ceket|Yağmurluk|Spor yelek|Kısa mont|Kolej ceketi','Saten blazer|İnce şal|Kısa bolero|Krep ceket|Kadife ceket'],
 ayak:['Süet loafer|Retro sneaker|Chelsea bot|Deri sandalet|Kanvas ayakkabı','Deri loafer|Oxford ayakkabı|Deri bot|Tokalı loafer|Süet mokasen','Koşu ayakkabısı|File sneaker|Basketbol ayakkabısı|Kanvas sneaker|Kalın taban sneaker','Sivri burun topuklu|İnce bantlı sandalet|Saten babet|Kısa topuklu ayakkabı|Rugan loafer'],
 canta:['Omuz çantası|Bez tote çanta|Postacı çantası|Çapraz çanta|Hasır çanta','Deri evrak çantası|Yapılı tote çanta|Minimal omuz çantası|Deri laptop çantası|Tokalı çanta','Bel çantası|Sırt çantası|Spor çanta|Kanvas çapraz çanta|Mini sırt çantası','Portföy çanta|Zincir askılı çanta|Mini çanta|Saten clutch|Boncuklu çanta']
 };
 const labels={alt:'Alt giyim',ust:'Üst giyim',dis:'Dış giyim',ayak:'Ayakkabı',canta:'Çanta'};
 const norm=s=>String(s).toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-_]+/g,' ');
 function detect(text){
 let s=norm(text);try{s=norm(decodeURIComponent(text))}catch{}
 const kind=[5,8,0,2,11,12,9,10,6,4,13,14,3,7,1].find(i=>patterns[i].test(s));
 return {kind:clothes[kind],color:tones.find(c=>s.includes(norm(c)))};
 }
 function nearest([r,g,b]){
 const dist=c=>[r,g,b].reduce((sum,v,i)=>sum+(v-parseInt(palette[c].slice(1+2*i,3+2*i),16))**2,0);
 return tones.reduce((a,c)=>dist(c)<dist(a)?c:a);
 }
 function dominant(bytes){
 const counts={};
 for(let i=0;i<bytes.length;i+=4){
 if(bytes[i+3]<120)continue;
 const c=nearest([bytes[i],bytes[i+1],bytes[i+2]]);
 counts[c]=(counts[c]||0)+1;
 }
 return Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]||'Siyah';
 }
 function slots(kind){return [['Elbise','Tulum'].includes(kind)?'dis':['Pantolon','Jean','Etek','Şort'].includes(kind)?'ust':'alt','ayak','canta']}
 function colors(base){
 if(['Kahve','Bej','Taba','Ekru'].includes(base))return ['Ekru','Kahve','Mavi','Beyaz','Taba','Haki'];
 if(['Lacivert','Mavi','Yeşil','Haki'].includes(base))return ['Beyaz','Bej','Taba','Ekru','Lacivert','Gri'];
 if(['Siyah','Beyaz','Gri'].includes(base))return ['Siyah','Beyaz','Bordo','Gri','Taba','Mavi'];
 return ['Ekru','Siyah','Bej','Beyaz','Lacivert','Gri'];
 }
 function make(p,style,round,refs=[],pref='kadin',hints={}){
 const choices=colors(p.color).filter(c=>c!==p.color);
 return slots(p.kind).map((slot,i)=>{
 let pool=pieces[slot][style].split('|');
 if(pref==='erkek'&&style===3)pool=slot==='ayak'?pieces.ayak[1].split('|'):slot==='canta'?pieces.canta[1].split('|'):pool;
 const hint=hints[slot];
 if(hint&&typeof hint==='string'&&pieces[slot].join('|').split('|').includes(hint))pool=[hint,...pool.filter(v=>v!==hint)].slice(0,5);
 const tone=refs[i]||choices[(round+2*i)%choices.length];
 const item=pool[(round+Math.floor(round/5)*(i+1))%pool.length];
 return {slot,tone,item,name:tone+' '+item};
 });
 }
 function query(p,style,pref){
 return 'https://www.pinterest.com/search/pins/?q='+encodeURIComponent([p.color,p.kind,styles[style],pref==='erkek'?'erkek':pref==='unisex'?'unisex':'kadın','kombin outfit'].join(' '));
 }
 function hints(text){
 const s=norm(text).replace(/sneakers/g,'sneaker').replace(/loafers/g,'loafer').replace(/jeans/g,'jean').replace(/boots/g,'bot').replace(/cardigan/g,'hirka').replace(/shirt/g,'gomlek').replace(/trousers/g,'pantolon'),out={};
 for(const [k,groups] of Object.entries(pieces)){
 const arr=groups.join('|').split('|');
 const item=arr.find(n=>s.includes(norm(n)))||arr.find(n=>norm(n).split(' ').some(w=>w.length>=4&&s.includes(w)&&/jean|loafer|sneaker|blazer|bot$|pantolon|gomlek|hoodie|triko|clutch|babet|jogger|trenckot|sandale|tote|sort|tisort/.test(w)));
 if(item)out[k]=item;
 }
 return out;
 }
 return {clothes,styles,palette,tones,detect,nearest,dominant,slots,labels,make,query,hints};
})();
if(typeof module!=='undefined')module.exports=Looks;
