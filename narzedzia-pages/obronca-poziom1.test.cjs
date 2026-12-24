'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const base=()=>WarcraftTest.validate(WarcraftTest.fresh());
  const hero=(race,subrace,choice)=>{const h=base();h.className='Paladyn';h.path='Obrońca';h.level=1;if(race)h.race=race;if(subrace)h.subrace=subrace;h.pathBonuses={'Paladyn|Obrońca':{choices:{'l1-0':[choice]}}};return WarcraftTest.validate(h);};
  const c=WarcraftTest.calculate;
  const find=(h,name,tag)=>WarcraftSourceAbilities.owned(h).find(a=>a.name===name&&(!tag||a.sourceTag===tag));
  // A: człowiek — perk „Dar Naaru” ścieżki
  const human=hero('','','p76-l1-0-0'),ch=c(human);
  const dar=find(human,'Dar Naaru','Ścieżka');
  const darText=dar?WarcraftAbilityEffects.effective(dar,human,ch):null;
  const limits=dar?WarcraftCasting.turnLimit(dar,human,ch):[];
  const plan=dar?WarcraftCasting.plan(dar,human,ch):{ok:false};
  // B: człowiek — perk „Gniew Naaru” (Dar nieobecny)
  const humanB=hero('','','p76-l1-0-1'),chB=c(humanB);
  const gniew=find(humanB,'Gniew Naaru','Ścieżka');
  // C: Draenei z Exodaru — podmiana poziomu 1 na opcję poziomu 7 (Prowadzące Światło)
  const draenei=hero('Draenei','Draenei z Exodaru','p76-l7-2-2');
  const mile=PATH_DATA['Paladyn|Obrońca'].milestones;
  const l1=WarcraftPaths.selected(draenei,mile.find(m=>m.id==='l1-0'));
  const l7=WarcraftPaths.selected(draenei,mile.find(m=>m.id==='l7-2'));
  const racial=find(draenei,'Dar Naaru','Rasowe');
  // D: Draenei — sam wybór L1 nie daje perku (podmiana niezależna od wyboru)
  const draeneiPlain=hero('Draenei','Draenei z Exodaru','p76-l1-0-0');
  const l1Plain=WarcraftPaths.selected(draeneiPlain,mile.find(m=>m.id==='l1-0'));
  return {dbg:WarcraftPaths.perks(human).map(p=>p.name+'@'+p.level),
   dar:{castCost:dar?.castCost,casting:dar?.casting,types:dar?.types,sourceTag:dar?.sourceTag,text:darText,limit:dar?WarcraftDailyLimits.limit(dar,human,ch):null,limits,planOk:plan.ok},
   gniewText:gniew?WarcraftAbilityEffects.effective(gniew,humanB,chB):null,darMissing:!find(humanB,'Dar Naaru'),
   l1:l1.map(p=>p.name),l7:l7.map(p=>p.name),swap:WarcraftObronca.raceReplacesLevelOne(draenei),racial:!!racial,
   l1Plain:l1Plain.map(p=>p.name)};
 });
 assert.ok(r.dbg.length,'perk ścieżki wybrany');
 assert.equal(r.dar.sourceTag,'Ścieżka','Dar Naaru pochodzi ze ścieżki');
 assert.equal(r.dar.castCost,'brak','Dar Naaru darmowy');
 assert.equal(r.dar.casting,'darmowe');
 assert.ok(r.dar.types.includes('Inne'),'akcja Inne');
 assert.match(r.dar.text,/Szansa: pewne/,'pewna akcja');
 assert.match(r.dar.text,/Zasięg: 10 j\./,'zasięg');
 assert.match(r.dar.text,/Leczenie: 1d6\+2/,'leczenie 1d6+2');
 assert.equal(r.dar.limit,3,'trzy razy na dzień');
 assert.ok(r.dar.limits.some(l=>l.interval===2),'raz na 2 tury');
 assert.equal(r.dar.planOk,true,'plan rzutu ok');
 assert.ok(r.gniewText&&/Obrażenia: 1d6\+2 \[przebijające, natychmiastowe\]/.test(r.gniewText),'Gniew Naaru przebijający');
 assert.equal(r.darMissing,true,'Dar nieobecny przy wyborze Gniewu');
 assert.equal(r.swap,true,'Draenei: podmiana poziomu 1');
 assert.deepEqual(r.l1,[],'Draenei: brak perków poziomu 1');
 assert.deepEqual(r.l7,['Prowadzące Światło'],'Draenei: wybrana opcja poziomu 7 od poziomu 1');
 assert.equal(r.racial,true,'rasowy Dar Naaru obecny');
 assert.deepEqual(r.l1Plain,[],'podmiana nie zależy od wyboru');
 assert.deepEqual(errors,[]);
 console.log('PASS: Obrońca (str. 76) — poziom 1: Dar/Gniew Naaru ścieżki (darmowe pewne Inne, zasięg 10 j., 1d6+2, 3/dzień, raz na 2 tury); Draenei z rasowym Naaru wybiera opcję poziomu 7 zamiast bonusu poziomu 1');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
