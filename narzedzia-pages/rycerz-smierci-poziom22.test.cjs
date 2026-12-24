'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const T=WarcraftTest,key='Paladyn|Rycerz Śmierci';
  const hero=(choice)=>{const h=T.validate(T.fresh());h.className='Paladyn';h.path='Rycerz Śmierci';h.level=22;
   h.pathBonuses={[key]:{choices:{'l22-4':[choice]},attributes:{}}};h.combatEvents={clock:0,cooldowns:{},effects:{},log:[]};h.castingTurns={turn:1,uses:{}};return h;};
  // Ostateczna Moc
  const final=hero('p78-l22-4-0'),cFinal=T.calculate(final);
  WarcraftFallenSoldier.sync(final,cFinal);const runic=WarcraftFallenSoldier.resource(final);
  runic.current=1;WarcraftFallenSoldier.beginCombat(final,cFinal);
  const projectile=WarcraftAbilities.byId['pal-protection:1:tarcza-swiatlosci'];
  const instant=WarcraftAbilities.data.abilities.find(a=>a.types?.some(t=>WarcraftAbilities.norm(t)==='natychmiastowe')&&/^Obrażenia:/m.test(a.text));
  const plain=WarcraftAbilities.byId['pal-retribution:1:cios-krzyzowca'];
  const projectileText=WarcraftPaths.effective(projectile,final,cFinal,projectile.text),instantText=WarcraftPaths.effective(instant,final,cFinal,instant.text),plainText=WarcraftPaths.effective(plain,final,cFinal,plain.text);
  const finalOwned=WarcraftSourceAbilities.owned(final).find(a=>a.name==='Ostateczna Moc');
  // Obieg Mocy
  const cycle=hero('p78-l22-4-1'),cCycle=T.calculate(cycle),plainH=hero('p78-l22-4-0');
  WarcraftFallenSoldier.sync(cycle,cCycle);const cycleRunic=WarcraftFallenSoldier.resource(cycle);
  cycleRunic.current=1;
  const cycleBasic=cCycle.attacks.basic,plainBasic=T.calculate(plainH).attacks.basic;
  const oldConfirm=window.confirm;window.confirm=()=>true;
  const notes=[],gains=[];
  for(let i=0;i<3;i++){const before=cycleRunic.current;notes.push(WarcraftDeathKnight.onDamage(cycle,cCycle,{total:4},'enemy'));gains.push(cycleRunic.current-before);}
  const blocked=WarcraftDeathKnight.onDamage(cycle,cCycle,{total:4},'self');
  // nowa tura — licznik się odnawia
  cycle.castingTurns={turn:2,uses:cycle.castingTurns.uses};const afterTurn=WarcraftDeathKnight.onDamage(cycle,cCycle,{total:2},'enemy');
  window.confirm=oldConfirm;
  const cycleOwned=WarcraftSourceAbilities.owned(cycle).find(a=>a.name==='Obieg Mocy');
  return {full:runic.current,max:runic.maximum,
   projectileText,instantText,plainText,
   finalConfigured:finalOwned&&[finalOwned.kind,finalOwned.types,finalOwned.casting],
   cycleBasic:cycleBasic.damage,cycleSources:cycleBasic.damageSources,plainSources:plainBasic.damageSources,
   notes,gains,blocked,afterTurn,cycleConfigured:cycleOwned&&[cycleOwned.kind,cycleOwned.types,cycleOwned.casting]};
 });
 assert.equal(r.full,r.max,'Ostateczna Moc: start walki z pełną Mocą Runiczną');
 assert.ok(/Obrażenia:[^\n]* \+ 1/.test(r.projectileText)&&/Ostateczna Moc/.test(r.projectileText),'pocisk: +1 obrażeń');
 assert.ok(/Obrażenia:[^\n]* \+ 1/.test(r.instantText)&&/Ostateczna Moc/.test(r.instantText),'natychmiastowa zdolność: +1 obrażeń');
 assert.ok(!/Ostateczna Moc/.test(r.plainText),'zdolność bez typu pocisk/natychmiastowe bez premii');
 assert.deepEqual(r.finalConfigured,['pasywna',['pasywna'],'nie dotyczy'],'Ostateczna Moc jest pasywna');
 assert.ok(r.cycleSources.some(s=>/Obieg Mocy/.test(s)),'Obieg Mocy: +1 obrażeń ataku podstawowego');
 assert.ok(!(r.plainSources||[]).some(s=>/Obieg Mocy/.test(s)),'brak premii bez wyboru Obiegu Mocy');
 assert.deepEqual(r.gains,[1,1,0],'Obieg Mocy: maksymalnie 2 punkty Mocy Runicznej na turę');
 assert.ok(/Obieg Mocy/.test(r.notes[0])&&/Obieg Mocy/.test(r.notes[1])&&r.notes[2]==='','notki tylko przy faktycznym zysku');
 assert.equal(r.blocked,'','obrażenia własne nie generują Mocy Runicznej');
 assert.ok(/Obieg Mocy/.test(r.afterTurn),'nowa tura odnawia limit Obiegu Mocy');
 assert.deepEqual(r.cycleConfigured,['pasywna',['pasywna'],'nie dotyczy'],'Obieg Mocy jest pasywny');
 assert.deepEqual(errors,[]);
 console.log('PASS: Rycerz Śmierci — poziom 22: Ostateczna Moc (pełna Moc Runiczna na starcie, +1 do pocisków/natychmiastowych) i Obieg Mocy (+1 ataku podstawowego, maks. 2 punkty na turę)');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
