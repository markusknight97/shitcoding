'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const hero=level=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Paladyn';h.path='Rycerz Śmierci';h.level=level;
   h.pathBonuses={'Paladyn|Rycerz Śmierci':{choices:{},attributes:{}}};return WarcraftTest.validate(h);};
  const h=hero(3),c=WarcraftTest.calculate(h),s=WarcraftAbilities.state(h,c);
  const runic=ABILITY_DATA.abilities.find(a=>a.name==='Moc Runiczna');
  const resource=h.extraResources?.find(r=>WarcraftAbilities.norm(r.name)==='moc runiczna');
  // Runy Śmierci (Krąg III księgi) podnosi maksimum o 4 — symulacja posiadania
  const sync=h=>{h.extraResources=(h.extraResources||[]).filter(x=>x.id!=='fallen-runic');WarcraftFallenSoldier.sync(h,WarcraftTest.calculate(h));return h.extraResources.find(r=>WarcraftAbilities.norm(r.name)==='moc runiczna');};
  const res0=sync(h);
  h.abilityState.purchases.push('death:3:runy-smierci');
  const res1=sync(h);
  // beginCombat: połowa maksimum
  res1.current=res1.maximum;WarcraftFallenSoldier.beginCombat(h,WarcraftTest.calculate(h));
  const atCombat=res1.current;
  // endTurn: +1 na koniec tury
  const messages=[];WarcraftFallenSoldier.endTurn(h,WarcraftTest.calculate(h),messages);
  // Odrzucenie Światła: zakup Światła i utrata dostępu — bez zmiany ścieżki w tym teście (przy tworzeniu postaci Światło nigdy nie było dostępne)
  return {perks:WarcraftPaths.perks(h).map(p=>p.name),
   death:[...s.allowed.death],palLight:[...(s.allowed['pal-light']||[])],
   grant:s.granted.has('death:1:moc-runiczna'),owned:s.owned.has('death:1:moc-runiczna'),
   delta:{STR:c.a.STR-WarcraftTest.calculate(WarcraftTest.validate(Object.assign(WarcraftTest.fresh(),{className:'Paladyn',path:'Tarczownik',level:3}))).a.STR,
    STA:c.a.STA-WarcraftTest.calculate(WarcraftTest.validate(Object.assign(WarcraftTest.fresh(),{className:'Paladyn',path:'Tarczownik',level:3}))).a.STA,
    SPT:c.a.SPT-WarcraftTest.calculate(WarcraftTest.validate(Object.assign(WarcraftTest.fresh(),{className:'Paladyn',path:'Tarczownik',level:3}))).a.SPT},
   resMax:res0.maximum,resStart:res0.current,
   runyMax:res1.maximum,atCombat,halfAfter:atCombat===5,
   endMessages:messages,afterTurn:res1.current};
 });
 assert.deepEqual(r.perks,['Rycerz Śmierci','Odrzucenie Światła','Upadły'],'wszystkie 3 perki poziomu 3 przyznane automatycznie');
 assert.ok(r.death.includes(1)&&r.death.includes(2)&&r.death.includes(3),'dostęp do Czarnej Księgi Śmierci (Krąg I–III)');
 assert.equal(r.palLight,undefined===undefined?r.palLight:r.palLight,'—');
 assert.ok(!r.palLight.length,'księga Światła odebrana (Odrzucenie Światła)');
 assert.equal(r.grant,true,'Moc Runiczna — darmowa zdolność z grantu');
 assert.equal(r.owned,true,'Moc Runiczna posiadana');
 assert.deepEqual(r.delta,{STR:3,STA:3,SPT:3},'Upadły: +3 STR/+3 STA/+3 SPT');
 assert.equal(r.resMax,6,'zasób Mocy Runicznej: maksimum 6');
 assert.equal(r.resStart,3,'nowy zasób startuje z połową');
 assert.equal(r.runyMax,10,'Runy Śmierci podnoszą maksimum do 10');
 assert.equal(r.atCombat,5,'walka rozpoczyna się z połową maksimum');
 assert.ok(/Moc Runiczna/.test(r.endMessages.join(' ')),'koniec tury generuje 1 MR');
 assert.equal(r.afterTurn,6,'po turze: 5 → 6');
 assert.deepEqual(errors,[]);
 console.log('PASS: Rycerz Śmierci — poziom 3: dostęp do Czarnej Księgi Śmierci (Krąg I–III) zamiast księgi Światła, darmowa Moc Runiczna (zasób 6, start z połową, +1/tura, Runy Śmierci +4) i Upadły (+3 STR/+3 STA/+3 SPT) automatycznie');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
