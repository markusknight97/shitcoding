'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const ids=await page.evaluate(()=>{const h=WarcraftTest.fresh();h.className='Mag';h.race='Ludzie';h.subrace='Królestwo Stormwind';h.level=10;h.startingEquipmentClass=h.className;h.abilityState=WarcraftAbilities.fresh();const list=WarcraftAbilities.data.abilities.filter(a=>a.bookId==='mage-universal'&&a.circle===1),advance=list.find(a=>WarcraftAbilityEffects.parts(a.text).some(p=>p.advance>0)),plain=list.find(a=>!WarcraftAbilityEffects.parts(a.text).some(p=>p.advance>0));if(!advance||!plain)throw Error('Missing fixtures');h.abilityState.starting=[advance.id,plain.id];h.abilityHistory={[advance.id]:25,[plain.id]:25};localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));return {advance:advance.id,plain:plain.id};});
 await page.evaluate(()=>{const save=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),h=save.heroes[0];h.abilityState.purchases=WarcraftAbilities.data.abilities.filter(a=>a.bookId==='mage-universal'&&a.circle===1).map(a=>a.id);h.abilityState.storyExceptions=[...h.abilityState.purchases];localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(save));});
 await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=abilities]').click();
 const advance=page.locator('[data-ability-acquired="'+ids.advance+'"]');await advance.first().waitFor({state:'attached'});assert.ok(await advance.count()>=1);assert.equal(await advance.first().getAttribute('aria-invalid'),'true');assert.equal(await page.locator('[data-ability-acquired="'+ids.plain+'"]').count(),0);
 const invalid=await page.evaluate(()=>{const h=WarcraftTest.validate(JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]),c=WarcraftTest.calculate(h);return [...document.querySelectorAll('[data-ability-acquired]')].filter(el=>{const a=WarcraftAbilityEffects.known(el.dataset.abilityAcquired);return !WarcraftAbilityEffects.parts(WarcraftAbilityEffects.effective(a,h,c)).some(p=>p.advance>0);}).length;});assert.equal(invalid,0);
 // Źródłowe zdolności rasowe bez Awansów również nie mają pola.
 assert.equal(await page.locator('#humanNagaPanel [data-ability-acquired]').count(),0);
 assert.equal(await page.evaluate(id=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].abilityHistory[id],ids.plain),25);
 assert.deepEqual(errors,[]);console.log('PASS: acquisition field only for advances; advance warning retained, plain history preserved');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
