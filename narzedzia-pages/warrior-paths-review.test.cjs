'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');

(async()=>{
 const server=createPreview();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const result=await page.evaluate(()=>{
   const T=WarcraftTest,A=WarcraftAbilities,paths=['Rycerz','Gladiator','Berserker'];
   const equipment=[['none','none'],['sword1','shield'],['sword2','axe2'],['bow','none']];
   const spells=['war-fury:2:krwawy-szal','war-arms:1:heroiczny-cios','war-arms:1:okrzyk-bitewny','war-protection:1:grzmotniecie-tarcza','pal-protection:1:tarcza-swiatlosci','pal-light:1:swiete-swiatlo'];
   const snapshots=[],started=performance.now(),originalPerks=WarcraftPaths.perks;let perkReads=0;
   WarcraftPaths.perks=(...args)=>{perkReads++;return originalPerks(...args);};
   for(const path of paths)for(let variant=0;variant<8;variant++)for(const [main,off]of equipment){
    const h=T.fresh();h.id='review';h.path=path;h.className='Wojownik';h.startingEquipmentClass='Wojownik';
    h.level=[1,3,6,11,16,18,23,25][variant];h.race=variant%2?'Krasnoludy':'Ludzie';
    h.abilityState=A.fresh();h.abilityState.extraBooks=['war-fury@3','war-protection@3','war-arms@3'];
    h.abilityState.purchases=['war-fury:2:stan-berserkera','war-fury:3:uscisk-giganta','war-protection:1:podstawy-obrony'];
    h.hands.main.catalogId=main;h.hands.off.catalogId=off;h.current.energy=3;
    const selected={choices:{},attributes:{},knightBook:'pal-light',knightGifts:['pal-light:1:swiete-swiatlo','pal-protection:1:tarcza-swiatlosci']};
    for(const m of WarcraftPaths.entry(h).milestones){
     if(m.choose)selected.choices[m.id]=Array.from({length:m.choose},(_,i)=>m.perks[(variant+i)%m.perks.length].id);
     for(const p of m.perks)selected.attributes[p.id]=['STR','CHA'];
    }
    h.pathBonuses={['Wojownik|'+path]:selected};
    const uses={'active-state:war-fury:2:stan-berserkera':{turn:4,count:1},'time:berserker:rampage':{turn:3,count:2},'gladiator:crowd':{turn:4,count:1}};
    for(const prefix of ['knight:','berserker:'])for(const name of ['fervor','champion','shield-time','shield-damage','discount-energy','discount-rage','blood','retaliation','bastion'])uses[prefix+name]={turn:4,count:2};
    h.castingTurns={turn:4,uses};WarcraftKnight.sync(h);WarcraftGladiator.sync(h);WarcraftBerserker.sync(h);
    const maximum=T.calculate(h).stats.hp;
    for(const hp of [Math.floor(maximum/2)-1,maximum]){
     h.current.hp=hp;const before=JSON.stringify(h),c=T.calculate(h);
     if(JSON.stringify(h)!==before)throw Error('calculate changed hero: '+path+'/'+variant);
     const sources=WarcraftSourceAbilities.owned(h).filter(a=>a.sourceTag==='Ścieżka');
     const text=[...spells.map(id=>A.byId[id]),...sources].map(a=>{
      const effective=WarcraftAbilityEffects.effective(a,h,c),cost=WarcraftCasting.costs(a,h,c);
      return {id:a.id,kind:a.kind,types:a.types,effective,cost:cost.ok?{raw:cost.raw,items:cost.items.map(i=>({id:i.id,key:i.key,amount:i.amount,resource:i.resource?.id}))}:{reason:cost.reason}};
     });
     snapshots.push({path,variant,main,off,hp,a:c.a,stats:c.stats,armor:c.armorExact,resist:c.resist,handTotals:c.handTotals,attacks:c.attacks,skills:c.skillChances,reactions:c.reactionState,text,extra:h.extraResources,choices:WarcraftPaths.saved(h)});
    }
   }
   const ms=Math.round(performance.now()-started);WarcraftPaths.perks=originalPerks;
   let helperChecks=0;const check=(value,message)=>{if(!value)throw Error(message);helperChecks++;};
   const tools=WarcraftWarriorPathTools,counters=tools.counters('review',10);
   const state={castingTurns:{turn:4,uses:{'review:flag':{turn:4,count:2},invalid:{turn:0,count:0}}}};
   check(counters.get(state,'missing')===0&&!counters.live(state,'missing'),'missing counter');
   counters.drop(state,'flag');check(!!state.castingTurns.uses.invalid,'drop does not revalidate unrelated state');
   counters.put(state,'flag',20);check(counters.get(state,'flag')===10&&!state.castingTurns.uses.invalid,'put validates and caps');
   counters.put(state,'flag',2);state.castingTurns.turn=5;check(counters.live(state,'flag'),'current and next turn live');
   state.castingTurns.turn=6;check(!counters.live(state,'flag'),'short timer expires');
   counters.put(state,'flag',0);check(!counters.entry(state,'flag'),'zero clears counter');
   const resources={energy:3};check(tools.restore(resources,5,4,'energy')===2&&resources.energy===5,'energy restore target and cap');
   resources.energy=8;check(tools.restore(resources,5,1,'energy')===0&&resources.energy===8,'restore preserves existing surplus');
   const pool={current:1};check(tools.restore(pool,6,2)===2&&pool.current===3,'separate resource pool target');
   const attack={damage:'1d8 + 2',damageFormula:'1d8 + STR/20'};
   check(tools.attacks({attacks:{basic:attack,melee:[attack],ranged:[]}}).size===1,'aliased basic profile is not counted twice');
   tools.damage(attack,1,' + 1 (test)','source');check(attack.damage==='1d8 + 2 + 1'&&attack.warriorDamage,'damage append keeps existing dice');
   const hero=T.fresh();hero.className='Wojownik';hero.path='Gladiator';hero.level=4;
   hero.pathBonuses={'Wojownik|Gladiator':{choices:{'l4-1':['p59-l4-1-0']},attributes:{}}};
   const scope=tools.path('Gladiator');check(scope.has(hero,'Specjalizacja: Miecze'),'initial perk lookup');
   hero.pathBonuses['Wojownik|Gladiator'].choices['l4-1']=['p59-l4-1-1'];
   check(scope.perks(hero).has('Specjalizacja: Młoty')&&!scope.has(hero,'Specjalizacja: Miecze'),'no stale choices cache');
   hero.level=1;check(!scope.has(hero,'Specjalizacja: Młoty'),'level change observed immediately');
   return {snapshots,ms,perkReads,helperChecks};
  });
  const digest=createHash('sha256').update(JSON.stringify(result.snapshots)).digest('hex');
  assert.deepEqual(errors,[]);
  // Captured before refactoring: complete values, formulas, effective text, costs and validated choices.
  assert.equal(digest,'82edca8d214686480ad175bd1dd0d8a28cefbabdef1f273c39d712c41737da17','Mechanical snapshots must match the pre-review implementation');
  console.log('PASS: '+result.snapshots.length+' pre-review mechanical snapshots + '+result.helperChecks+' helper checks; '+result.ms+' ms, '+result.perkReads+' external perk reads (informational, not timing assertions)');
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
