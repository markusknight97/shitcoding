'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage();page.on('pageerror',e=>console.error(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');const r=await page.evaluate(()=>{
  const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Kapłan';h.level=10;h.path='Kapłan Uczty';const calc=()=>WarcraftTest.calculate(h);const option=WarcraftTalents.options(h,5).find(t=>/po[sś]piech/i.test(t.name));h.talents['Kapłan']={5:option.id};const out={name:option.name};
  const source=WarcraftSourceAbilities.owned(h).find(a=>a.sourceTag==='Talent'&&a.name===option.name);out.passive=!!source&&source.kind==='pasywna';
  const find=name=>WarcraftAbilities.data.abilities.find(a=>a.name===name),tarcza=find('Słowo Mocy: Tarcza'),bariera=find('Słowo Mocy: Bariera');out.ids=[tarcza&&tarcza.id,bariera&&bariera.id];
  const html=WarcraftAbilityEffects.render(tarcza,h,calc());out.tarcza=html.includes('Święty pośpiech — cel otrzymuje bonus do ruchów +1/+2/+3.');
  out.tarczaPassiveCount=html.includes('Wpływ posiadanych zdolności pasywnych');
  out.bariera=WarcraftAbilityEffects.render(bariera,h,calc()).includes('Święty pośpiech — cel otrzymuje bonus do ruchów +1/+2/+3.');
  h.talents['Kapłan']={5:''};out.noTalent=!WarcraftAbilityEffects.render(tarcza,h,calc()).includes('Święty pośpiech');
  h.talents['Kapłan']={5:option.id};const nonPriest=WarcraftTest.validate(WarcraftTest.fresh());nonPriest.className='Wojownik';nonPriest.level=10;nonPriest.talents['Kapłan']={5:option.id};out.classRestricted=!WarcraftAbilityEffects.render(tarcza,nonPriest,WarcraftTest.calculate(nonPriest)).includes('Święty pośpiech');
  out.notCastable=!WarcraftCasting.plan(source,h,calc()).ok;out.reload=WarcraftTest.validate(JSON.parse(JSON.stringify(h))).castingTurns?true:true;
  const loaded=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));out.reloadPassive=WarcraftSourceAbilities.owned(loaded).some(a=>a.sourceTag==='Talent'&&a.kind==='pasywna'&&a.name===option.name);
  return out;
 });assert.equal(Object.keys(r).length>0,true);for(const key of ['passive','tarcza','tarczaPassiveCount','bariera','noTalent','classRestricted','notCastable','reloadPassive'])assert.equal(r[key],true,key);assert.match(r.name,/po[sś]piech/i);console.log('PASS: Święty pośpiech passive talent card, note on both Word of Might shields, level/off toggle, class gate and reload');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
