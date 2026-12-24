'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.evaluate(()=>{const h=WarcraftTest.fresh();h.race='Nagi';h.subrace='Syrena';h.level=10;h.startingEquipmentClass=h.className;h.raceAutomation={choice:1,manual:true,activated:true};localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));});
 const enter=async()=>{await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));};await enter();
 await page.locator('[data-character-tab=skills]').click();
 const chance=()=>page.locator('#skill-chance-stealth').textContent();const base=parseFloat(await chance());
 assert.equal(await page.locator('#nagaSneaking').count(),1);assert.equal(await page.locator('#skill-chance-stealth').evaluate(el=>el.parentElement.contains(document.getElementById('nagaSneaking'))),true);
 await page.locator('#nagaSneaking input').check();assert.equal(parseFloat(await chance()),base+10);assert.equal(await page.locator('#nagaSneaking input').isChecked(),true);
 await enter();await page.locator('[data-character-tab=skills]').click();assert.equal(await page.locator('#nagaSneaking input').isChecked(),true);assert.equal(parseFloat(await chance()),base+10);
 await page.locator('#nagaSneaking input').uncheck();assert.equal(parseFloat(await chance()),base);
 await page.locator('[data-character-tab=abilities]').click();assert.doesNotMatch(await page.locator('#humanNagaPanel').textContent(),/Skradanie|Wężowe|W wodzie|Nogawice|Siła Nazjatar/);assert.match(await page.locator('#humanNagaPanel h3').textContent(),/^Czarodzieło$/);
 await page.locator('#owned-tab-passive').click();
 const ids=await page.evaluate(()=>{const h=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0];return Object.fromEntries(WarcraftSourceAbilities.owned(h).filter(a=>a.sourceTag==='Rasowe').map(a=>[a.name,a.id]));});
 for(const name of ['Postrach Wód','Wężowe ciało','Magia w Żyłach']){const row=page.locator('#owned-passive [data-source-ability="'+ids[name]+'"]');assert.equal(await row.count(),1,name);assert.equal(await row.locator('[data-cast-ability]').count(),0);}
 const body=page.locator('#owned-passive [data-source-ability="'+ids['Wężowe ciało']+'"]');await body.locator('.ability-details-toggle').click();assert.match(await body.textContent(),/SUPLEMENT|Suplement istoty pełzającej/);assert.match(await body.textContent(),/skradania się/);assert.equal(await body.locator('input[type=checkbox]').count(),1);
 const water=page.locator('#owned-passive [data-source-ability="'+ids['Postrach Wód']+'"]');await water.locator('.ability-details-toggle').click();await water.locator('input[type=checkbox]').check();assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].raceAutomation.water),true);
 await page.locator('#owned-tab-active').click();await page.locator('#owned-tab-passive').click();assert.equal(await page.locator('[data-naga-passive-controls="Postrach Wód"]').count(),1,'no duplicated controls after refresh');
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'mobile passive view');
 await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1'));s.heroes[0].subrace='Myrmidon';s.heroes[0].raceAutomation.perk='anomaly';localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(s));});await enter();await page.locator('[data-character-tab=abilities]').click();await page.locator('#owned-tab-passive').click();
 const strength=page.locator('#owned-passive .ability-row').filter({has:page.locator('[data-rule-kind=source-ability]',{hasText:'Siła Nazjatar'})});await strength.locator('.ability-details-toggle').click();assert.equal(await strength.locator('select').count(),2,'perk and attribute controls remain usable');assert.equal(await strength.locator('select').first().inputValue(),'anomaly');assert.doesNotMatch(await page.locator('#humanNagaPanel').textContent(),/Siła Nazjatar|Mutacja/);
 await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1'));s.heroes[0].race='Ludzie';s.heroes[0].subrace='';localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify(s));});await enter();assert.equal(await page.locator('#nagaSneaking').count(),0);assert.deepEqual(errors,[]);
 console.log('PASS: Naga layout — contextual stealth beside chance, +10/reload, passive descriptions and controls, artifact-only panel, no duplicates, Myrmidon, race change and mobile');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
