'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const result=await page.evaluate(()=>{
  const h=WarcraftTest.fresh();h.className='Mag';h.abilityState=WarcraftAbilities.fresh();h.abilityState.starting.push('mage-fire:1:kula-ognia');h.current.energy=100;
  const c=WarcraftTest.calculate(h),C=WarcraftCasting,blink=WarcraftAbilities.byId['mage-arcane:1:blysk'];
  const make=(casting,limit='')=>({...blink,castCost:'brak',text:'Test\nCzas rzucania: '+casting+'\n'+limit});
  const paid=make('0,5 tury'),first=C.cast(paid,h,c).ok,repeatPaid=C.cast(paid,h,c).ok;
  const other={...paid,id:'mage-fire:1:kula-ognia'},thirdBlocked=!C.plan(paid,h,c).ok;
  const budget=WarcraftTurnBudget.display(h),freeDuringBlocked=C.plan(make('darmowe'),h,c).ok;
  h.castingTurns=C.validateTurns(JSON.parse(JSON.stringify(h.castingTurns)));const persisted=!C.plan(paid,h,c).ok;
  C.nextTurn(h);const renewed=C.plan(paid,h,c).ok;
  const free=make('darmowe','Można użyć 2 razy w przeciągu tury.');C.cast(free,h,c);C.cast(free,h,c);const two=!C.plan(free,h,c).ok;
  C.nextTurn(h);const unlimited=make('darmowe');let any=true;for(let i=0;i<8;i++)any&&=C.cast(unlimited,h,c).ok;
  h.castingTurns=C.validateTurns(null);const cooldown=make('darmowe','Można użyć raz na 4 tury.');C.cast(cooldown,h,c);for(let i=0;i<3;i++)C.nextTurn(h);const waiting=!C.plan(cooldown,h,c).ok;C.nextTurn(h);const ready=C.plan(cooldown,h,c).ok;
  const checked=WarcraftTest.validate({...h,castingTurns:h.castingTurns});
  return {first,repeatPaid,thirdBlocked,max:'1 tura'===budget.max&&'Pozostało: brak tur (wyłącznie akcje darmowe)'===budget.remaining,spent:budget.spent===2,freeDuringBlocked,persisted,renewed,two,any,waiting,ready,saved:checked.castingTurns.turn===h.castingTurns.turn};
 });for(const [key,value]of Object.entries(result))assert.equal(value,true,key);
 const details=page.locator('details.insanity-rules-toggle');assert.equal(await details.getAttribute('open'),null);await details.locator('summary').click();assert.equal(await details.locator('table').isVisible(),true);await details.locator('summary').click();assert.equal(await details.locator('table').isVisible(),false);
  await page.locator('[data-field=className]').selectOption('Mag');await page.locator('#startingEquipmentForm button').filter({hasText:'Później'}).click();await page.locator('[data-character-tab=abilities]').click();const cast=page.locator('#owned-active [data-cast-ability="mage-arcane:1:blysk"][data-cast-outcome="success"]');page.on('dialog',dialog=>dialog.accept());await cast.click();assert.equal(await cast.isEnabled(),true);assert.match(await page.locator('#turnBudgetLeft').textContent(),/^Pozostało: 0,5 tury$/);await page.locator('#nextCastingTurn').click();assert.equal(await cast.isEnabled(),true);
  await page.locator('[data-character-tab=overview]').click();assert.match(await page.locator('#turnBudgetMax').textContent(),/^1 tura$/);assert.match(await page.locator('#turnBudgetLeft').textContent(),/^Pozostało: 1 tura$/);
 console.log('PASS: nonfree and free limits, unlimited free casts, cooldown, validation, disabled button/reset and collapsible insanity');
 await page.locator('[data-character-tab=overview]').click();await page.locator('#pathSelect').selectOption('Magiczne Ostrze');await page.locator('[data-field=level]').fill('3');await page.locator('[data-character-tab=abilities]').click();await page.locator('#owned-tab-glyphs').click();assert.equal(await page.locator('#owned-glyphs .ability-row').count(),6);assert.equal(await page.locator('#owned-active .ability-row').filter({hasText:'Glif Porywistego Wiatru'}).count(),0);assert.equal(await page.locator('#owned-glyphs').isVisible(),true);
 assert.equal(await page.locator('#owned-glyphs [data-cast-ability],#owned-glyphs [data-handbook-page],#owned-glyphs .ability-acquired').count(),0);assert.equal(await page.locator('#owned-glyphs').evaluate(el=>getComputedStyle(el).gap),'4px');
 console.log('PASS: six glyphs in dedicated tab, no cast buttons/handbook links, compact spacing');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
