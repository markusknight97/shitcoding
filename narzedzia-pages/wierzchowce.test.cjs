'use strict';
// Wierzchowce (suplement str. 497–504): statblocki parsowane jak istoty przywołane, panel
// tworzenia, wejście/zejście z zamianą zasięgów Ruch/Szarża/Bieg + Świetliste Kodo (+1/+2/+3
// oraz +1 Pancerza), dosiadanie istoty spoza suplementu, trwałość stanu po przeładowaniu.
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.stack));page.on('dialog',d=>d.accept());const url='http://127.0.0.1:'+server.address().port+'/';await page.goto(url);
  // 1) Setup: Paladyn Słońcowierca z „Świetlistym Kodo”, brak wierzchowców.
  await page.evaluate(()=>{
   const h=WarcraftTest.validate(WarcraftTest.fresh());
   h.className='Paladyn';h.path='Słońcowierca';h.level=25;h.name='Wierzchowiec Test';
   h.abilityState=WarcraftAbilities.fresh();
   h.pathBonuses={'Paladyn|Słońcowierca':{choices:{'l6-1':'p75-l6-1-1'}}};
   const store=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1'));
   store.heroes=[h];store.selected=h.id;localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(store));
  });
  await page.reload();
  // 2) Statblocki: 12 szablonów, profil parsuje liczy/staty atrybutów jak istota przywołana.
  const meta=await page.evaluate(()=>{
   const T=WarcraftTest,M=WarcraftMounts,C=WarcraftCompanions;
   const store=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),raw=store.heroes[0];
   const h=T.validate(raw);h.id=raw.id;
   const c=T.calculate(h);
   const bad=[];
   for(const t of M.mounts){
    const r=C.validate([{id:'x-'+t.id,template:t.id,source:'wierzchowce',name:'',remaining:null,reserve:0,current:{hp:0},edits:{},skillEdits:{}}])[0];
    const p=C.profile(h,c,r);
    if(!(p.stats.hp>0))bad.push('hp: '+t.id);
    if(!(Number.isFinite(p.stats.move)&&p.stats.move>0))bad.push('ruch: '+t.id);
    if(!(Number.isFinite(p.stats.charge)&&Number.isFinite(p.stats.run)))bad.push('zasięgi: '+t.id);
    if(!Object.values(p.attributes).every(v=>Number.isFinite(v)&&v>0))bad.push('atrybuty: '+t.id);
   }
   if(!C.byId['mount-niebojowy-sredni'].text.includes('Zasięg ruchu: 5/-/12'))bad.push('tekst statblocku');
   if(M.mounts.length!==12)bad.push('liczba szablonów: '+M.mounts.length);
   // Dodać wierzchowca „Wierzchowiec Niebojowy (Średni)” + istotę z bestiariusza do dosiadania.
   C.createRecords(h,c,'mount-niebojowy-sredni',{quantity:1,source:'wierzchowce',persistent:true});
   C.createRecords(h,c,'creature-niebianski-wierzchowiec',{quantity:1,source:'manual-statblock',confirmed:true,persistent:true});
   const store2=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1'));
   store2.heroes[0].companions=h.companions;
   localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(store2));
   return {id:store2.heroes[0].id,bad};
  });
  assert.deepEqual(meta.bad,[],'statblocki 12 szablonów');
  assert.equal(meta.id,JSON.parse(await page.evaluate(()=>localStorage.getItem('warcraft-rpg-10.1-local-v1'))).selected,'persist');
  await page.reload();
  await page.locator('#character-tab-companions').click();
  assert.equal(await page.locator('#mountPanel').isVisible(),true);
  assert.equal(await page.locator('[data-mount-enter]').count(),2,'przyciski wejścia przy obu istotach');
  // 4) Wejście na wierzchowca (Wierzchowiec Niebojowy Średni: 5/-/12) + Kodo +1/+2/+3.
  const mountId=await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].companions.find(r=>r.template==='mount-niebojowy-sredni')?.id||'');
  await page.locator('[data-mount-enter="'+mountId+'"]').click();
  const derived=await page.locator('#derived').innerText();
  assert.match(derived,/Ruch\s*6 j\./,'Ruch 5+1 (Kodo)');
  assert.match(derived,/Szarża\s*2 j\./,'Szarża -+2 (Kodo)');
  assert.match(derived,/Bieg\s*15 j\./,'Bieg 12+3 (Kodo)');
  assert.match(derived,/Na wierzchowcu „/,'źródło zasięgów na karcie');
  assert.match(await page.locator('#armorTotal').getAttribute('title'),/Świetliste Kodo: \+1 Pancerza na wierzchowcu/,'Kodo: Pancerz +1 na dowolnym wierzchowcu');
  // 5) Trwałość po przeładowaniu.
  await page.reload();
  await page.locator('#character-tab-companions').click();
  assert.match(await page.locator('#derived').innerText(),/Ruch\s*6 j\./,'zasięgi po reload');
  assert.equal(await page.locator('[data-mount-exit]').count(),1);
  // 6) Zejście.
  await page.locator('[data-mount-exit]').click();
  const dismounted=await page.locator('#derived').innerText();
  assert.doesNotMatch(dismounted,/Na wierzchowcu „/,'po zejściu brak źródła wierzchowca');
  const hideTitle=await page.locator('#armorTotal').getAttribute('title');
  assert.doesNotMatch(hideTitle,/Świetliste Kodo: \+1 Pancerza na wierzchowcu/,'po zejściu bez Pancerza Kodo');
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].mount||''),'');
  assert.deepEqual(errors,[]);
  console.log('PASS: wierzchowce — 12 statblocków, panel tworzenia, wejście/zejście z zamianą Ruch/Szarża/Bieg, Świetliste Kodo (+1/+2/+3 i +1 Pancerza), dosiadanie istot spoza suplementu, reload');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
