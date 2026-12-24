'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const base=await page.evaluate(()=>{const h=WarcraftTest.fresh();h.race='Ludzie';h.subrace='Upadłe Królestwa';h.className='Mag';h.startingEquipmentClass='Mag';h.current.hp=WarcraftTest.calculate(h).stats.hp;h.current.energy=0;h.raceAutomation={low:false};localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));return WarcraftTest.calculate(h).resist;});
 await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=abilities]').click();
 assert.doesNotMatch(await page.locator('#humanNagaPanel').textContent(),/Silni Duchem|Energii\/Gniewu/);
 assert.ok(await page.evaluate(()=>{const h=WarcraftTest.fresh();h.race='Ludzie';h.subrace='Upadłe Królestwa';return WarcraftSourceAbilities.owned(h).some(a=>a.name==='Silni Duchem'&&a.kind==='pasywna');}));
 await page.evaluate(()=>{const el=document.getElementById('current-hp');el.value='1';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await page.locator('.human-naga-dialog h2').filter({hasText:'Silni Duchem'}).waitFor();assert.match(await page.locator('#combatEffectsList').textContent(),/Silni Duchem.*\+1 Odporności/s);
 await page.locator('.human-naga-dialog [name=roll]').fill('5');await page.locator('.human-naga-dialog [data-answer=ok]').click();
 await page.waitForFunction(()=>{const h=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0];return !h.raceAutomation.spiritPending&&h.current.energy===5;});
 assert.equal(await page.evaluate(()=>{const h=WarcraftTest.validate(JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]);return WarcraftTest.calculate(h).resist;}),base+1);
 await page.reload();await page.locator('[data-character-tab=abilities]').click();assert.equal(await page.locator('.human-naga-dialog').count(),0);assert.match(await page.locator('#combatEffectsList').textContent(),/Silni Duchem/);
 await page.evaluate(()=>{const el=document.getElementById('current-hp');el.value='2';el.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal(await page.locator('.human-naga-dialog').count(),0);assert.deepEqual(errors,[]);
 console.log('PASS: Silni Duchem passive, automatic threshold popup, energy settlement, active resistance and reload without duplicate');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
