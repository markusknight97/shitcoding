'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.evaluate(()=>{const h=WarcraftTest.fresh();h.race='Nagi';h.subrace='Syrena';h.level=10;h.startingEquipmentClass=h.className;WarcraftHumanNaga.choose(h,4);for(let i=0;i<3;i++)WarcraftTime.nextTurn(h);h.current.hp=WarcraftTest.calculate(h).stats.hp;WarcraftHumanNaga.activate(h,WarcraftTest.calculate(h));if(!(h.shield>0))throw Error('Diadem not activated');localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));});
 const enter=async()=>{await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=abilities]').click();};
 for(let i=0;i<2;i++){await enter();const text=await page.locator('#combatEffects').textContent();assert.match(text,/Osłona — Błyszczący Diadem/);assert.match(text,/Błyszczący Diadem — Czarodzieło Nagi, str\. 543/);assert.doesNotMatch(text,/Żelaznokora/);assert.match(text,/Pozostało: 3 tur/);}
 await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1'));s.heroes[0].castingTurns.uses['class:shield-source'].count=1;localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(s));});await enter();assert.doesNotMatch(await page.locator('#combatEffects').textContent(),/Żelaznokora|Osłona — Błyszczący Diadem/);assert.deepEqual(errors,[]);
 console.log('PASS: Diadem shield source/name/page and duration, existing save/reload, unrelated timers do not impersonate Ironbark');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
