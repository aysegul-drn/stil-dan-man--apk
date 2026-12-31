const sizes=['XS','S','M','L','XL','2XL','3XL'];
const sample=[[80,62,86],[84,66,90],[90,72,96],[96,78,102],[104,86,110],[112,94,118],[120,102,126]];
const axes=[[0,1],[1,2],[0,1,2]];
function fit(body,category,cut,stretch,chart=sample){
 const keys=axes[category], target=[stretch?-1:0,2,7][cut], slack=stretch?3:0;
 if(!keys||target===undefined||!chart.length)throw Error('Seçim eksik.');
 const valid=n=>Number.isFinite(n)&&n>=35&&n<=250;
 if(!keys.every(k=>valid(body[k])))throw Error('Ölçüler 35 ile 250 cm arasında olmalı.');
 return chart.map((row,i)=>{
   if(!keys.every(k=>valid(row[k])))throw Error('Tablodaki gerekli ölçüleri kontrol et.');
   const delta=keys.map(k=>+(row[k]-body[k]).toFixed(1));
   const loss=delta.map(d=>Math.abs(d-target)+2*Math.max(0,-d-slack));
   const cost=0.6*Math.max(...loss)+0.4*loss.reduce((a,b)=>a+b,0)/loss.length;
   return {size:sizes[i],cost,score:Math.max(0,Math.round(100-cost*6)),delta,
     tight:delta.some(d=>d< -slack),loose:delta.every(d=>d>target+8)};
 }).sort((a,b)=>a.cost-b.cost);
}
function safeLink(s){
 try{const url=new URL(s);return url.protocol==='https:'&&!url.username&&!url.password?url.href:''}catch(e){return ''}
}
if(typeof module!=='undefined')module.exports={fit,sample,safeLink};

