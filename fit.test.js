const test=require('node:test'),assert=require('node:assert/strict');
const {fit,sample,safeLink}=require('./fit.js');
for(const category of [0,1,2]) for(const cut of [0,1,2]) for(const stretch of [false,true]){
 test('exact target '+[category,cut,stretch],()=>{
 const body=sample[2].map(n=>n-[stretch?-1:0,2,7][cut]);
 const rows=fit(body,category,cut,stretch);
 assert.equal(rows[0].size,'M');assert.equal(rows[0].score,100);
 assert.deepEqual(rows,fit(body,category,cut,stretch));
 assert.ok(rows.every(x=>x.score>=0&&x.score<=100));});
}
test('limits',()=>assert.throws(()=>fit([0,70,90],0,1,false)));
test('lower body ignores chest',()=>assert.equal(fit([0,70,94],1,1,false)[0].size,'M'));
test('oversize warning',()=>assert.ok(fit([45,40,50],2,1,false)[0].loose));
test('tight warning',()=>assert.ok(fit([150,120,150],2,1,false)[0].tight));
test('reject scripts',()=>assert.equal(safeLink('javascript:alert(1)'),''));
test('https only',()=>assert.equal(safeLink('https://example.org/'),'https://example.org/'));

