'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.evaluate(()=>{const key='warcraft-rpg-10.1-local-v1',data=JSON.parse(localStorage.getItem(key)),h=data.heroes.find(h=>h.id===data.selected);h.hands.main.catalogId='staff';h.hands.main.grip=2;h.hands.main.name='Kostur testowy';h.hands.off.catalogId='none';localStorage.setItem(key,JSON.stringify(data));});
 const equipment=async()=>page.locator('[data-character-tab="equipment"]').click();
 const inspect=()=>page.evaluate(()=>{const data=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),h=data.heroes.find(h=>h.id===data.selected),c=WarcraftTest.calculate(h),without=JSON.parse(JSON.stringify(h));without.hands.main.catalogId='none';return {grip:h.hands.main.grip,um:c.um-WarcraftTest.calculate(without).um,formula:c.attacks.basic.damageFormula,open:document.querySelector('#hand-card-main').open,locked:document.querySelector('#hand-fields-off').disabled};});
 await page.reload();await equipment();let r=await inspect();assert.equal(r.um,5);assert.equal(r.locked,true);assert.match(r.formula,/8/);
 await page.locator('.staff-grip-toggle').click();r=await inspect();assert.equal(r.grip,1);assert.equal(r.um,5);assert.equal(r.locked,false);assert.equal(r.open,false);assert.match(r.formula,/6/);assert.match(r.formula,/20/);
 await page.reload();await equipment();r=await inspect();assert.equal(r.grip,1);assert.equal(r.um,5);assert.equal(r.locked,false);
 await page.locator('.staff-grip-toggle').click();r=await inspect();assert.equal(r.grip,2);assert.equal(r.um,5);assert.equal(r.locked,true);assert.match(r.formula,/10/);
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));console.log('PASS: staff grip button, damage, off-hand unlock, +5 UM in both grips, reload and mobile');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
