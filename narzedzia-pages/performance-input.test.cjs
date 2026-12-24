'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 assert.ok(await page.evaluate(()=>{
  const old=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[„”"'!]/g,'').replace(/\s+/g,' ').trim();
  const values=['',' ŁÓDŹ! „Żółć”  ','A\n B',...WarcraftForge.gifts.map(a=>a.name)];
  for(let i=0;i<8300;i++)values.push('Nazwa '+i);
  return [...values,...values].every(s=>WarcraftAbilities.norm(s)===old(s));
 }));
 const result=await page.evaluate(()=>{
  const input=document.querySelector('[data-field="notes"]'),derived=document.querySelector('#derived');
  const observer=new MutationObserver(()=>{});observer.observe(derived,{subtree:true,childList:true,characterData:true});
  input.value='Notatka bez przeliczania statystyk';input.dispatchEvent(new Event('input',{bubbles:true}));
  const mutations=observer.takeRecords().length;observer.disconnect();
  const data=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1'));
  return {mutations,saved:data.heroes.some(h=>h.notes===input.value)};
 });
 assert.equal(result.mutations,0);assert.ok(result.saved);await page.reload();assert.equal(await page.locator('[data-field="notes"]').inputValue(),'Notatka bez przeliczania statystyk');
 assert.deepEqual(errors,[]);console.log('PASS: bounded text cache preserves normalization; notes saved/reloaded without rebuilding derived stats');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
