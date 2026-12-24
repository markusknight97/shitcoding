'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const checks=await page.evaluate(()=>{
   const T=WarcraftTest,B=WarcraftBattleBard,C=WarcraftCasting,A=WarcraftAbilities;let n=0;const ok=(v,m)=>{if(!v)throw Error(m);n++;};
   const h=T.validate(T.fresh());Object.assign(h,{className:'Wojownik',path:'Pieśniarz Bitewny',level:25,startingEquipmentClass:'Wojownik'});
   h.pathBonuses={'Wojownik|Pieśniarz Bitewny':{choices:{'l3-1':['p68-l3-1-0']},attributes:{}}};h.abilityState.purchases.push('war-arms:1:okrzyk-bitewny');WarcraftWarrior.syncResources(h);
   const r=h.extraResources.find(r=>r.name==='Triumf');r.current=5;r.maximum=5;h.current.energy=10;
   const a={...A.byId['war-arms:1:okrzyk-bitewny'],bardChorus:true,bardSongChoice:2};
   ok(C.costs(a,h,T.calculate(h)).items.some(i=>i.id==='energy'&&i.amount===2),'chorus real cost');ok(B.chooseSong(h,2),'song selection');ok(!B.chooseSong(h,4),'locked critical option');ok(!B.chooseSong(h,5),'locked damage option');
   const beforeHP=h.current.hp,result=C.cast(a,h,T.calculate(h));ok(result.ok&&h.current.energy===8,'chorus payment');ok(r.current===4,'ordinary shout cost too');ok(result.note.includes('Do 3 wybranych istot')&&result.note.includes('Nie możesz być celem'),'exact recipient reminder');ok(h.current.hp===beforeHP,'no self healing');
   const loaded=T.validate(JSON.parse(JSON.stringify(h)));ok(loaded.castingTurns.uses['combat:bard-song'].count===2,'selected effect reload');loaded.castingTurns=WarcraftCasting.validateTurns();loaded.current.energy=1;loaded.extraResources.find(r=>r.name==='Triumf').current=4;const unchanged=JSON.stringify(loaded);
   ok(!C.cast(a,loaded,T.calculate(loaded)).ok,'insufficient chorus rage blocked');ok(JSON.stringify(loaded)===unchanged,'no mutation on rejected cast');
   const failed=C.outcomeCosts(a,h,T.calculate(h),undefined,'failure');ok(failed.items.find(i=>i.id==='energy').amount===1,'failure halves surcharge');const plain={...h,path:'Rycerz'};ok(!C.costs(a,plain,T.calculate(plain)).items.some(i=>i.id==='energy'),'no chorus on other path');
   WarcraftTime.endCombat(h);ok(!h.castingTurns.uses['combat:bard-song'],'combat clears song choice');h.current.energy=10;h.extraResources.find(r=>r.name==='Triumf').current=5;B.chooseSong(h,2);
   localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));return n;
  });
  await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=abilities]').click();
  assert.equal(await page.locator('#bardSongChoice').inputValue(),'2');await page.locator('#bardSongChoice').selectOption('1');await page.reload();await page.locator('[data-character-tab=abilities]').click();assert.equal(await page.locator('#bardSongChoice').inputValue(),'1');
  await page.locator('#owned-tab-active').click();await page.locator('[data-cast-ability="war-arms:1:okrzyk-bitewny"][data-cast-outcome=success]').click();
  const h=await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]);assert.equal(h.current.energy,8);assert.match(await page.locator('#abilityCastStatus').textContent(),/Do 3 wybranych istot/);
  page.removeAllListeners('dialog');page.on('dialog',d=>d.message().startsWith('Chórzysta:')?d.dismiss():d.accept());
  await page.locator('#nextCastingTurn').click();const energy=await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].current.energy);
  await page.locator('[data-cast-ability="war-arms:1:okrzyk-bitewny"][data-cast-outcome=success]').click();assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].current.energy),energy);assert.match(await page.locator('#abilityCastStatus').textContent(),/Jedna wybrana istota/);
  await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);console.log('PASS: bard finish '+checks+' core checks, actual chorus payment and song dropdown/reload/mobile');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
