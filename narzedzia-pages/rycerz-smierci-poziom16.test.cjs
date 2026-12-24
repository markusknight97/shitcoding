'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const T=WarcraftTest,key='Paladyn|Rycerz Śmierci';
  const hero=(choice)=>{const h=T.validate(T.fresh());h.className='Paladyn';h.path='Rycerz Śmierci';h.level=16;
   h.pathBonuses={[key]:{choices:{'l16-3':[choice]},attributes:{}}};h.combatEvents={clock:0,cooldowns:{},effects:{},log:[]};return h;};
  const ability=(h,name)=>WarcraftSourceAbilities.owned(h).find(a=>a.name===name);
  const cast=(h,a)=>{const p={items:[],note:''};WarcraftPaths.onCast(a,h,T.calculate(h),p,'success');return p.note;};
  // Runa Popielnego Lodowca
  const pop=hero('p78-l16-3-0'),popA=ability(pop,'Runa Popielnego Lodowca'),popC=T.calculate(pop);
  const popBase=WarcraftReactions.state(pop,popC).total,popLimit=WarcraftDeathKnight.limit(pop,popC,'Runa Popielnego Lodowca');
  const popNote=cast(pop,popA),popAfter=WarcraftReactions.state(pop,popC).total;
  const popRestriction=WarcraftDeathKnight.restriction(popA,pop,popC);
  // Runa Upadłego Krzyżowca
  const up=hero('p78-l16-3-1'),upA=ability(up,'Runa Upadłego Krzyżowca'),crusader=WarcraftAbilities.byId['pal-retribution:1:cios-krzyzowca'],upC=T.calculate(up);
  const beforeCrusader=WarcraftDeathKnight.restriction(upA,up,upC);
  const crusaderNote=cast(up,crusader);
  const afterCrusader=WarcraftDeathKnight.restriction(upA,up,upC);
  const runeNote=cast(up,upA),upC2=T.calculate(up),pending=WarcraftDeathKnight.restriction(upA,up,upC2);
  const upBasic=upC2.attacks.basic,plainBasic=T.calculate(hero('p78-l16-3-1')).attacks.basic;
  const consumeNote=WarcraftPaths.basic(up,upC2),upC3=T.calculate(up);
  // odnowienie odporności w nowej turze
  up.castingTurns={turn:2,uses:up.castingTurns.uses};const upC4=T.calculate(up);
  // Runa Antymagiczna
  const anti=hero('p78-l16-3-2'),antiA=ability(anti,'Runa Antymagiczna'),antiC=T.calculate(anti);
  const antiRestriction=WarcraftDeathKnight.restriction(antiA,anti,antiC),antiNote=cast(anti,antiA);
  // utrwalenie liczników godzinowych
  up.pathBonuses[key].runeUses=[{name:'Runa Upadłego Krzyżowca',at:5}];
  const kept=WarcraftTest.validate(JSON.parse(JSON.stringify(up))).pathBonuses[key].runeUses;
  return {popConfigured:[popA.kind,popA.casting,popA.castCost],popBase,popAfter,popLimit,popNote,popRestriction,
   beforeCrusader,afterCrusader,crusaderNote,runeNote,pending,upDamage:upBasic.damage,plainDamage:plainBasic.damage,consumeNote,upC3resist:upC3.resist,upC4resist:upC4.resist,
   antiConfigured:[antiA.kind,antiA.types,antiA.casting,antiA.castCost],antiNote,antiRestriction,kept};
 });
 assert.deepEqual(r.popConfigured,['aktywna','darmowe','1 Energii'],'Runa Popielnego Lodowca: darmowa akcja za 1 Energii');
 assert.equal(r.popAfter,r.popBase+1,'runa dodaje nadliczbową reakcję w tej turze');
 assert.ok(/Runa Popielnego Lodowca/.test(r.popNote),'notka o nadliczbowej reakcji');
 assert.ok(r.popRestriction.length>0,'limit godzinowy blokuje kolejne użycie');
 assert.ok(r.popLimit>=1,'limit godzinowy co najmniej 1');
 assert.ok(r.beforeCrusader.length>0,'runa Upadłego Krzyżowca wymaga Ciosu Krzyżowca');
 assert.equal(r.afterCrusader,'','po udanym Ciosie Krzyżowca runa jest dostępna');
 assert.ok(/Runa Upadłego Krzyżowca/.test(r.crusaderNote),'notka o dostępnej runie po Ciosie Krzyżowca');
 assert.ok(/Runa Upadłego Krzyżowca/.test(r.runeNote),'notka o bonusie obrażeń i odporności');
 assert.ok(r.pending.length>0,'efekt nie kumuluje się przed następnym atakiem');
 assert.ok(/ \+ 1/.test(r.upDamage)&&!/ \+ 1/.test(r.plainDamage),'następny atak podstawowy +1 obrażeń');
 assert.ok(/Runa Upadłego Krzyżowca/.test(r.consumeNote),'bonus zużyty przy deklaracji ataku');
 assert.equal(r.upC4resist,0,'Odporność na Magię wygasa na początku następnej tury');
 assert.deepEqual(r.antiConfigured,['aktywna',['aktywna','reakcja'],'darmowe','brak'],'Runa Antymagiczna: darmowa reakcja');
 assert.ok(/centrum obszaru/.test(r.antiNote),'notka o zmianie celu i centrum obszaru');
 assert.equal(r.antiRestriction,'','Runa Antymagiczna nie wymaga wcześniejszego ciosu');
 assert.deepEqual(r.kept,[{name:'Runa Upadłego Krzyżowca',at:5}],'liczniki godzinowe przeżywają zapis');
 assert.deepEqual(errors,[]);
 console.log('PASS: Rycerz Śmierci — poziom 16: trzy runy z limitami godzinowymi, nadliczbowa reakcja, bonus Ciosu Krzyżowca z odpornością do początku następnej tury i utrwalaniem liczników');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
