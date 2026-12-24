'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const result=await page.evaluate(()=>{
  const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Mag';h.abilityState=WarcraftAbilities.fresh();h.abilityState.starting.push('mage-fire:1:kula-ognia');h.current.energy=100;
  const c=WarcraftTest.calculate(h),C=WarcraftCasting,B=WarcraftTurnBudget,blink=WarcraftAbilities.byId['mage-arcane:1:blysk'];
  const make=(casting,id)=>({...blink,id:id||blink.id,castCost:'brak',text:'Test\nCzas rzucania: '+casting});
  const out={};
  out.base=B.display(h).max==='1 tura';
  // ręczna korekta ✎: 1 tura → 1,5 tury (trzy akcje po 0,5 tury)
  h.summaryEdits={turns:0.5};
  out.edited=B.display(h).max==='1,5 tury';
  const saved=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));
  out.saved=B.display(saved).max==='1,5 tury';
  h.castingTurns=C.validateTurns(null);
  const castIds=['mage-arcane:1:blysk','mage-fire:1:kula-ognia','mage-arcane:1:tajemne-pociski'];
  h.abilityState.purchases=['mage-arcane:1:tajemne-pociski'];
  const results=[];
  for(const id of castIds)results.push(C.cast(make('0,5 tury',id),h,c).ok);
  const budgetState=B.display(h);
  out.threeCasts=results.every(Boolean)&&budgetState.maxHalves===3&&budgetState.spent===3;
  out.overBlocked=C.plan(make('0,5 tury'),h,c).reason.includes('Brak dostępnej tury');
  h.castingTurns=C.validateTurns(null);
  out.baseOfUnknown=null===B.costOf(make('według opisu'),h,c);
  out.freeIsZero=0===B.costOf(make('darmowe'),h,c);
  out.oneTurn=2===B.costOf(make('1 tura'),h,c);
  out.twoTurns=4===B.costOf(make('2 tury'),h,c);
  h.summaryEdits={};h.castingTurns=C.validateTurns(null);
  out.text=B.text(-1)==='brak tur (wyłącznie akcje darmowe)'&&B.text(3)==='1,5 tury'&&B.text(1)==='0,5 tury';
  return out;});for(const [k,v]of Object.entries(result))assert.equal(v,true,k);
 // UI: pola i ołówek w Podsumowaniu
 const ui=await page.evaluate(()=>{const all=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),h=all.heroes.find(x=>x.id===all.selected);h.className='Mag';h.summaryEdits={turns:0.5};h.abilityState=WarcraftAbilities.fresh();h.abilityState.starting.push('mage-fire:1:kula-ognia');h.castingTurns={turn:1,uses:{'turn:spent':{turn:1,count:1}}};localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(all));return true;});
 await page.reload();await page.locator('[data-character-tab=overview]').click();
 assert.equal(await page.locator('#turnBudgetMax').textContent(),'1,5 tury');
 assert.match(await page.locator('#turnBudgetLeft').textContent(),/^Pozostało: 1 tura$/);
 const pencil=page.locator('#turnBudgetRow .summary-edit-button');assert.equal(await pencil.count(),1);
  assert.equal(await page.locator('#turnBudgetRow .summary-move-controls').count()>0,true,'move controls present');
  const before=await page.evaluate(()=>[...document.getElementById('turnBudgetRow').parentElement.children].indexOf(document.getElementById('turnBudgetRow')));await page.locator('#turnBudgetRow [data-move-summary="-1"]').click();
  const after=await page.evaluate(()=>[...document.getElementById('turnBudgetRow').parentElement.children].indexOf(document.getElementById('turnBudgetRow')));
  assert.equal(after,before-1,'turn budget row moves up like other rows');
 await pencil.click();await page.locator('#summaryEditValue').fill('2');await page.locator('#summaryEditForm button[type=submit]').click();
 assert.equal(await page.locator('#turnBudgetMax').textContent(),'2 tury');assert.equal(await page.locator('#turnBudgetMax').evaluate(el=>el.classList.contains('summary-manual-value')),true);
 // potwierdzenie rzutu ponad pulę: klik → confirm → akceptacja → rzut przechodzi
 await page.reload();await page.locator('[data-character-tab=abilities]').click();await page.locator('[data-owned-tab=active]').click();
 const messages=[];page.removeAllListeners('dialog');page.on('dialog',async dialog=>{messages.push(dialog.type()+' :: '+dialog.message().slice(0,160));dialog.type()==='confirm'?await dialog.accept():await dialog.accept();});
 const castButton=page.locator('#owned-active [data-cast-ability="mage-fire:1:kula-ognia"][data-cast-outcome=success]');
 await page.evaluate(()=>{const all=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),h=all.heroes[0];h.castingTurns={turn:1,uses:{'turn:spent':{turn:1,count:3}}};h.summaryEdits={turns:0.5};localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(all));window.dispatchEvent(new Event('storage'));});
 await page.reload();await page.locator('[data-character-tab=abilities]').click();
 await castButton.click();
 const status=await page.locator('#abilityCastStatus').textContent();
 assert.match(messages.find(m=>m.includes('ponad dostępną turę')||m.includes('Brak dostępnej tury'))||'',/Brak dostępnej tury/);
 assert.match(status,/Sukces rzucenia.*wyjątek|ponad dostępną turę/);
 await page.locator('#abilityCastStatus').evaluate(()=>{});
 assert.deepEqual(errors,[]);
 console.log('PASS: turn budget base/edit/parsing/texts, overview display with pencil, and MG confirm for casting beyond the pool');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1});
