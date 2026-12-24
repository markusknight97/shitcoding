'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const result=await page.evaluate(()=>{
  const h=WarcraftTest.fresh();h.className='Mag';h.path='Magiczne Ostrze';h.level=8;h.abilityState=WarcraftAbilities.fresh();
  const P=WarcraftPaths,E=WarcraftAbilityEffects,key=P.key(h),m=P.entry(h).milestones.find(m=>m.level===7),blink=WarcraftAbilities.byId['mage-arcane:1:blysk'];
  const choose=name=>h.pathBonuses={[key]:{choices:{[m.id]:[m.perks.find(p=>p.name===name).id]}}};
  const base=WarcraftTest.calculate(h);choose('Pancerze Lekkie');const armor=WarcraftTest.calculate(h);choose('Reakcja tajemna');const reactions=WarcraftTest.calculate(h);
  h.hands.off.catalogId='item';const fullHand=WarcraftTest.calculate(h);h.hands.off.catalogId='none';h.hands.main.catalogId='sword2';const twoHands=WarcraftTest.calculate(h);h.hands.main.catalogId='none';
  choose('Tajemna Mobilność');let c=WarcraftTest.calculate(h),model=E.model(h,c);const text=E.effective(blink,h,c,model),html=E.render(blink,h,c,model),source=WarcraftSourceAbilities.owned(h).find(a=>a.name==='Tajemna Mobilność');
  h.current.energy=10;const cast=WarcraftCasting.cast(blink,h,c),remaining=h.current.energy;
  h.level=6;c=WarcraftTest.calculate(h);const low=E.effective(blink,h,c);h.level=8;h.path='';c=WarcraftTest.calculate(h);const removed=E.effective(blink,h,c);h.path='Magiczne Ostrze';c=WarcraftTest.calculate(h);const restored=E.effective(blink,h,c);
  h.skills.parry.purchases=['general','general','general'];h.skills.dodge.purchases=['general','general','general'];h.skills.perception.purchases=['general','general','general'];const skills=WarcraftTest.calculate(h);
  return {energyDelta:armor.stats.energy-base.stats.energy,baseReactions:base.reactionState.total,reactions:reactions.reactionState,fullHand:fullHand.reactionState.total,twoHands:twoHands.reactionState.total,text,html,sourceKind:source.kind,cast:cast.ok,remaining,low,removed,restored,freeNotes:skills.reactionState.notes,freeTotal:skills.reactionState.total};
 });
 assert.equal(result.energyDelta,-4);assert.equal(result.baseReactions,2);assert.equal(result.reactions.total,3);assert.match(result.reactions.sources.join(' '),/−15/);assert.match(result.reactions.sources.join(' '),/−25/);assert.equal(result.fullHand,2);assert.equal(result.twoHands,2);
  assert.match(result.text,/Czas rzucania: darmowe/);assert.match(result.text,/Koszt: 3 Energii/);assert.match(result.text,/Można użyć raz na turę/);assert.match(result.html,/ability-effect-change/);assert.match(result.html,/Wpływ posiadanych zdolności pasywnych/);assert.equal(result.sourceKind,'pasywna');assert.ok(result.cast);assert.equal(result.remaining,7);
 for(const text of [result.low,result.removed]){assert.match(text,/Czas rzucania: 0,5 tury/);assert.match(text,/Koszt: 1 Energii/);assert.doesNotMatch(text,/Ograniczenie:/);}assert.equal(result.restored,result.text);assert.equal(result.freeTotal,2);assert.match(result.freeNotes.join(' '),/Parada \(3\)/);assert.match(result.freeNotes.join(' '),/Unik \(3\)/);assert.match(result.freeNotes.join(' '),/pierwszych 2 turach/);
 await page.locator('[data-field=className]').selectOption('Mag');await page.locator('#startingEquipmentDialog').getByRole('button',{name:'Później',exact:true}).click();await page.locator('#pathSelect').selectOption('Magiczne Ostrze');await page.locator('[data-field=level]').fill('8');await page.waitForTimeout(300);
 const choice=page.locator('[data-path-choice="l7-2"]');await choice.selectOption({label:'Tajemna Mobilność'});assert.equal(await page.locator('#reactionTotal').textContent(),'2');
 await page.locator('#pathBonuses [data-handbook-page="529"]').first().click();assert.equal(await page.locator('#pageInput').inputValue(),'529');await page.getByRole('button',{name:'← Wróć do postaci'}).click();
 await page.locator('[data-character-tab=abilities]').click();const row=page.locator('#owned-active .ability-row').filter({has:page.locator('[data-rule-key="mage-arcane:1:blysk"]')});await row.locator('.ability-details-toggle').click();assert.match(await row.locator('.skill-source').first().textContent(),/Czas: darmowe/);assert.match(await row.locator('.ability-effect-change').allTextContents().then(a=>a.join(' ')),/raz na turę/);assert.equal(await row.locator('.ability-effect-change').last().evaluate(el=>getComputedStyle(el).color),'rgb(129, 220, 145)');
 await page.reload();await page.locator('[data-character-tab=overview]').click();assert.equal(await choice.locator('option:checked').textContent(),'Tajemna Mobilność');await choice.selectOption({label:'Reakcja tajemna'});assert.equal(await page.locator('#reactionTotal').textContent(),'3');
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);console.log('PASS: glyph link, armor energy, passive Blink override/payment/green text, reaction limits and free skill reactions, rollback, save and mobile');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
