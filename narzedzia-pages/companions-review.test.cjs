'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const result=await page.evaluate(()=>{
   const T=WarcraftTest,C=WarcraftCompanions,A=WarcraftAbilities,h=T.fresh();h.className='Łowca';h.path='';h.level=25;h.startingEquipmentClass=h.className;
   h.abilityState=A.fresh();h.talents={'Łowca':{5:'Łowca:5:3'}};
   h.abilityHistory=Object.fromEntries(A.data.abilities.map(a=>[a.id,1]));
   const c=T.calculate(h),original=A.state,state=original(h,c),snapshots=[];let reads=0;
   try{
    for(const boosted of [false,true]){
     const owned=new Set(boosted?A.data.abilities.map(a=>a.id):[]);
     A.state=()=>{reads++;return {...state,owned};};
      // Nowe statblocki Bestiariusza mają osobny test; dawny hash nadal porównuje stare wpisy 1:1.
      for(const template of C.catalog.filter(t=>!t.bestiary&&!t.mount)){
      const raw={id:'review',template:template.id,source:'manual-statblock',name:'',remaining:10,reserve:0,current:{hp:3,energy:2,stamina:1},edits:boosted?{hp:2,STR:4,chance:-3}:{},skillEdits:boosted?{dodge:3}:{},damageBonus:boosted?2:0,awakened:boosted};
      if(template.id==='possessed-vessel')Object.assign(raw,{demonTemplate:'creature-zalosny-imp',vessel:{name:'Naczynie',stats:{hp:15,chance:65,rangedChance:40,armor:2},attributes:{STR:30},skills:{parry:55},currentHp:9,damage:'1d8+2',rangedDamage:'1d6',actions:'Test'}});
      const r=C.validate([raw])[0],before=JSON.stringify([h,r]),p=C.profile(h,c,r);
      const html=C.renderSource(template.text,h,c,r);
      if(before!==JSON.stringify([h,r]))throw Error('Profile mutates '+template.id);
      snapshots.push({id:template.id,boosted,record:r,profile:p,html});
     }
    }
   }finally{A.state=original;}
   return {snapshots,reads};
  });
  assert.deepEqual(errors,[]);
  const digest=createHash('sha256').update(JSON.stringify(result.snapshots)).digest('hex');
  assert.equal(digest,'61ef5045561f88616c27dba7e436f415c35107fd3d7c65dd8df16cf3116b8cfd','Companion profiles/source HTML must match pre-review behavior');
  const ui=await page.evaluate(()=>{
   const C=WarcraftCompanions,h=WarcraftTest.fresh();h.level=25;h.startingEquipmentClass=h.className;
   const ids=['pet-offensive','pet-cunning','creature-zywiolak-powietrza','creature-sadzonka'];
   h.companions=C.validate(ids.map((template,i)=>({id:'review-'+i,template,remaining:null,name:'',source:'manual-statblock',current:{hp:2},edits:{STR:3},skillEdits:{dodge:2}})));
   const c=WarcraftTest.calculate(h),snapshots=[];
   for(const id of ids){
    document.getElementById('creatureLibrarySelect').value=id;C.render(h,c);
    snapshots.push({id,cards:document.getElementById('companionList').innerHTML,preview:document.getElementById('creatureLibraryPreview').innerHTML});
   }
   return snapshots;
  });
  const digest2=createHash('sha256').update(JSON.stringify(ui)).digest('hex');console.log('DBG-DIGEST2 '+digest2);  assert.equal(digest2,'1701b90b854edf36ee3c6a61ab9e4dbb967907365585f05c32281ec5e1e224df','Rendered companion cards/preview DOM (po dodaniu kontrolek wierzchowców)');
  assert.deepEqual(errors,[]);
  console.log('PASS: '+result.snapshots.length+' pre-review companion profiles/source HTML + '+ui.length+' card/preview DOM snapshots; '+result.reads+' ability-state reads (informational)');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
