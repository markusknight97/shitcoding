'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const snapshots=await page.evaluate(()=>{
   const A=WarcraftAbilities,T=WarcraftTest,out=[];
   for(const className of ['Wojownik','Paladyn','Łowca','Łotr','Kapłan','Mnich','Druid','Szaman','Czarnoksiężnik','Mag','Majster'])for(const variant of [0,1,2]){
    const h=T.fresh();h.className=className;h.path='';h.level=25;h.startingEquipmentClass=className;
    h.abilityState=A.fresh();
    h.abilityState.extraBooks=A.data.books.map(b=>b.id+'@3');
    if(variant){
     const paid=A.data.abilities.filter(a=>a.className===className&&a.cost>0).slice(0,12).map(a=>a.id);
     const cooking=A.data.abilities.filter(a=>a.bookId==='cooking'&&a.cost>0).slice(0,3).map(a=>a.id);
     h.abilityState.purchases=[...paid,...cooking];h.abilityState.basicPurchases=cooking;
     if(variant===2)h.abilityState.purchases.push(...paid.slice(0,2),...cooking);
    }
    const before=JSON.stringify(h),c=T.calculate(h),state=A.state(h,c);
    if(before!==JSON.stringify(h))throw Error('State calculation mutates '+className);
    out.push({className,variant,owned:[...state.owned],purchased:[...state.purchased],granted:[...state.granted],spent:state.spent,spentBasic:state.spentBasic,basic:[...state.basicPurchases],grimoire:[...state.grimoire],allowed:state.allowed,sources:state.sources});
   }
   return out;
  });
  assert.deepEqual(errors,[]);
  const digest=createHash('sha256').update(JSON.stringify(snapshots)).digest('hex');
  // Digest zaktualizowany po rozdzieleniu Złomu (str. 384) na zdolności bierną/aktywną (2026-10-26):
  // stan Majstra zawiera automatycznie przyznane połówki (tinker-general:1:zlom + zlom-aktywna).
  assert.equal(digest,'37783851eac099507cea9f9c52e78bddf021d6a61a0a80a5e43e59118a78c4b5','Ability ownership/costs must match pre-review behavior');
  console.log('PASS: '+snapshots.length+' pre-review ability-state snapshots, all classes and duplicate raw purchases');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
