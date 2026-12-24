'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 for(const [race,subrace,choice,count]of [['Trolle Zandalari','','rezan',8],['Plemię Mrocznej Włóczni','','ogoun',4],['Plemiona Trolli','Trolle Farraki','kimbul',3]]){
  await page.evaluate(({race,subrace})=>{const h=WarcraftTest.fresh();Object.assign(h,{race,subrace,className:'Mag',startingEquipmentClass:'Mag'});localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));},{race,subrace});await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=overview]').click();
  const select=page.getByRole('combobox',{name:'Wybrane Loa',exact:true});assert(await select.isVisible());assert.equal(await select.locator('option').count(),count+1);await select.selectOption(choice);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].racialChapter.loa),choice);
  assert(await page.evaluate(()=>{const h=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0];return WarcraftRaceChapter.patron(h)===h.racialChapter.loa;}));
  const description=page.locator('[data-loa-description]');assert(await description.isVisible());assert.match(await description.textContent(),choice==='rezan'?/Rezan/:choice==='ogoun'?/Ogoun/:/Kimbul/);
  await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));assert.equal(await select.inputValue(),choice);assert(await description.isVisible());await select.selectOption('');assert.equal(await description.count(),0);await select.selectOption(choice);assert(await description.isVisible());await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.locator('#subraceSelect').selectOption('Trolle Amani');assert.equal(await page.getByRole('combobox',{name:'Wybrane Loa',exact:true}).count(),0);assert.deepEqual(errors,[]);console.log('PASS: Loa dropdown for Zandalari, Darkspear and Farraki, save/reload, race restriction and mobile');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
