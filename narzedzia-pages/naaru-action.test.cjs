'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{const out=[],check=(label,value)=>out.push([label,!!value]);for(const [subrace,name]of [['Armia Światłości','Gniew Naaru'],['Draenei z Exodaru','Dar Naaru']])for(const outcome of ['success','failure']){
  const fresh=()=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.race='Draenei';h.subrace=subrace;h.className='Wojownik';h.level=10;h.current.energy=20;h.abilityState.purchases=['war-fury:2:stan-berserkera'];return h;},calc=h=>WarcraftTest.calculate(h),state=WarcraftAbilities.byId['war-fury:2:stan-berserkera'];let h=fresh(),a=WarcraftSourceAbilities.owned(h).find(a=>a.name===name);check(name+' metadata',a&&a.casting==='darmowe'&&WarcraftCasting.isOther(a));
  check(name+' cast '+outcome,WarcraftCasting.cast(a,h,calc(h),outcome).ok);check(name+' no nonfree marker '+outcome,!h.castingTurns.uses['turn:nonfree']);check(name+' regular ability after '+outcome,WarcraftCasting.cast(state,h,calc(h)).ok);check(name+' cooldown retained '+outcome,WarcraftCasting.cooldownInfo(a,h,calc(h)).remaining===(outcome==='success'?2:1));
  h=fresh();a=WarcraftSourceAbilities.owned(h).find(a=>a.name===name);check(name+' regular first',WarcraftCasting.cast(state,h,calc(h)).ok);check(name+' other after regular '+outcome,WarcraftCasting.cast(a,h,calc(h),outcome).ok);
 }return out;});for(const [label,value]of checks)assert.equal(value,true,label);assert.deepEqual(errors,[]);console.log('PASS: Dar/Gniew Naaru are free Other actions, both orders and outcomes, cooldowns retained');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
