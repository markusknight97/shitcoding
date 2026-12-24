'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-field=className]').selectOption('Kapłan');await page.locator('#pathSelect').selectOption('Kapłan Uczty');
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  const measure=open=>page.evaluate(open=>{const details=document.getElementById('pathBonusesDetails');details.open=open;const size=document.querySelector('.size-field').getBoundingClientRect(),summary=details.querySelector('summary').getBoundingClientRect();return {sizeY:size.y,summaryY:summary.y,sizeX:size.x,summaryRight:summary.right,overflow:document.documentElement.scrollWidth>innerWidth};},open);
  const closed=await measure(false),opened=await measure(true);assert.ok(Math.abs(closed.sizeY-opened.sizeY)<1,'Rozmiar nie przesuwa się przy rozwijaniu');assert.ok(Math.abs(opened.sizeY-opened.summaryY)<1,'Wspólna linia nagłówków');assert.ok(opened.sizeX>=opened.summaryRight,'Rozmiar obok bonusów');assert.equal(opened.overflow,false);
 }
 assert.deepEqual(errors,[]);console.log('PASS: size beside path bonuses, stable expanded/collapsed position, desktop and 390 px');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
