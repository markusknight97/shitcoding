'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright'),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');const result=await page.evaluate(()=>{
 const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Druid';h.path='Adept Astromancji';h.level=8;h.protection=3;
 const milestone=WarcraftPaths.entry(h).milestones.find(m=>m.level===8);h.pathBonuses[WarcraftPaths.key(h)]={choices:{[milestone.id]:[milestone.perks.find(p=>p.name==='Migoczący na horyzoncie').id]},attributes:{}};
 h.abilityState.purchases=['mage-arcane:1:blysk'];h.current.energy=50;
 const blink=WarcraftAbilities.byId['mage-arcane:1:blysk'],calc=()=>WarcraftTest.calculate(h),out={initial:calc().protection,rule:BOOK.pages.find(p=>p.number===134).text.includes('Ochronę (5)')};
 out.failure=WarcraftCasting.cast(blink,h,calc(),'failure').ok;out.afterFailure=calc().protection;WarcraftCasting.nextTurn(h);
 out.success=WarcraftCasting.cast(blink,h,calc()).ok;out.active=calc().protection;out.repeat=calc().protection;out.saved=WarcraftTest.calculate(WarcraftTest.validate(JSON.parse(JSON.stringify(h)))).protection;
 h.level=7;out.low=calc().protection;h.level=8;h.path='Nauki Cenariusa';out.otherPath=calc().protection;h.path='Adept Astromancji';
 WarcraftCasting.nextTurn(h);out.expired=calc().protection;out.manual=h.protection;
 h.pathBonuses={};h.current.energy=50;out.withoutPerk=WarcraftCasting.cast(blink,h,calc()).ok;out.noBonus=calc().protection;return out;
 });assert.deepEqual(result,{initial:3,rule:true,failure:true,afterFailure:3,success:true,active:8,repeat:8,saved:8,low:3,otherPath:3,expired:3,manual:3,withoutPerk:true,noBonus:3});console.log('PASS: protection only after successful Blink with perk; expiry, save, thresholds and manual value');}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
