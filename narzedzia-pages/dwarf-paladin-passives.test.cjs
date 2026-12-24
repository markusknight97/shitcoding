'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const r=await page.evaluate(()=>{
  const A=WarcraftAbilities,E=WarcraftAbilityEffects,h=WarcraftTest.fresh();h.className='Paladyn';h.race='Krasnoludy';h.abilityState=A.fresh();const calc=()=>WarcraftTest.calculate(h),base=calc();
   const racial=WarcraftSourceAbilities.owned(h).filter(a=>a.kind==='pasywna').map(a=>a.name);
   h.subrace='Klan Dzikiego Młota';h.current.hp=10000;const healthy=calc();h.current.hp=healthy.stats.hp/3;const threshold=calc();h.current.hp=healthy.stats.hp/3-0.01;const wounded=calc();
   for(const [key,bonus]of Object.entries({crit:4,move:1,charge:1,run:2})){if(threshold.stats[key]!==healthy.stats[key]||wounded.stats[key]!==healthy.stats[key]+bonus||calc().stats[key]!==wounded.stats[key])throw new Error('Tatuaże Burzy: '+key);}
   const imported=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));if(WarcraftTest.calculate(imported).stats.crit!==wounded.stats.crit)throw new Error('Tatuaże Burzy: import');
   h.current.hp=healthy.stats.hp;if(calc().stats.crit!==healthy.stats.crit)throw new Error('Tatuaże Burzy: leczenie');h.subrace='Klan Miedziobrodych';h.current.hp=0;if(calc().racialStatSources)throw new Error('Tatuaże Burzy: zmiana klanu');
  h.armorPieces.head.type='plate';h.armorPieces.head.rarity='magic';h.armorPieces.talisman.equipped=true;h.armorPieces.talisman.rarity='artifact';h.armorPieces.cloak.rarity='relic';
  h.hands.main.catalogId='mace2';h.hands.main.rarity='relic';h.hands.off.catalogId='gun1';h.hands.off.rarity='magic';
  const unused=WarcraftInventory.fresh();unused.name='Relikt w plecaku';unused.rarity='relic';h.inventory=[unused];const gear=calc(),count=WarcraftEquipment.magicalItems(h).length;
  const discovery=WarcraftSourceAbilities.owned(h).find(a=>a.name==='Pragnienie odkryć'),discoveryText=E.effective(discovery,h,gear);
  h.hands.main.catalogId='mace1';const four=calc();h.race='Ludzie';const human=calc();
  h.hands.main.rarity='ordinary';h.hands.off.rarity='ordinary';h.hands.main.damageBonus=3;const before=calc();const mercy='pal-light:1:nauki-milosierdzia';h.abilityState.purchases=[mercy];const after=calc();
  const deltas={SPT:after.a.SPT-before.a.SPT,CHA:after.a.CHA-before.a.CHA,melee:after.attacks.basic.damageParts.modifier-before.attacks.basic.damageParts.modifier,ranged:after.attacks.ranged[0].damageParts.modifier-before.attacks.ranged[0].damageParts.modifier};
  const stable=JSON.stringify(calc())===JSON.stringify(after),exceptions=['demon','void','undead'].map(target=>{h.basicAttackTarget=target;return calc().attacks.basic.damageParts.modifier-before.attacks.basic.damageParts.modifier;});
  h.basicAttackTarget='ordinary';h.abilityState.purchases=[];const removed=calc(),rollback=removed.a.SPT===before.a.SPT&&removed.a.CHA===before.a.CHA&&removed.attacks.basic.damageParts.modifier===before.attacks.basic.damageParts.modifier;
  h.level=10;const talents=WarcraftTalents.options(h,10),rights=[];for(const talent of talents){h.talents={Paladyn:{10:talent.id}};const c=calc(),s=A.state(h,c),book={'Cel Życia: Światło':'pal-light','Cel Życia: Ochrona':'pal-protection','Cel Życia: Pomsta':'pal-retribution'}[talent.name];const target=A.data.abilities.find(a=>a.bookId===book&&/^Szansa:/m.test(a.text));rights.push({book,third:s.allowed[book].includes(3),otherThird:Object.entries(s.allowed).filter(([id,v])=>id.startsWith('pal-')&&id!==book&&v.includes(3)).length,bonus:/^Szansa:.*\+ 5/m.test(E.effective(target,h,c))});}
  h.level=9;const low=!A.access(h).allowed['pal-retribution'].includes(3);h.level=10;const saved=WarcraftTest.validate(JSON.parse(JSON.stringify(h))),persist=A.access(saved).allowed['pal-retribution'].includes(3);
  return {racial,count,deltaSPT:gear.a.SPT-base.a.SPT,deltaSTA:gear.a.STA-base.a.STA,four:four.a.SPT-base.a.SPT,humanCount:human.race.attributes.SPT||0,discoveryText,deltas,stable,exceptions,rollback,rights,low,persist};
  });
  await page.evaluate(async()=>{
   {const h=WarcraftTest.fresh();h.race='Gnomy';h.subrace='Gnomy Gnomereganu';h.current.energy=10;h.current.stamina=5;const a=WarcraftSourceAbilities.owned(h).find(a=>a.name==='Mistrzowie Ucieczki'),c=WarcraftTest.calculate(h),before=WarcraftTurnBudget.state(h).remaining;
    if(a.casting!=='darmowe'||!a.types.includes('Inne'))throw Error('Mistrzowie Ucieczki: typ');const r=WarcraftCasting.cast(a,h,c,'success');if(!r.ok||h.current.energy!==8||h.current.stamina!==4||WarcraftTurnBudget.state(h).remaining!==before)throw Error('Mistrzowie Ucieczki: koszt');
    if(!WarcraftTime.activeEffects(h).some(e=>e.key==='time:racial-escape'))throw Error('Mistrzowie Ucieczki: efekt');const loaded=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));if(!WarcraftTime.activeEffects(loaded).some(e=>e.key==='time:racial-escape'))throw Error('Mistrzowie Ucieczki: zapis');WarcraftTime.nextTurn(h);if(WarcraftTime.activeEffects(h).some(e=>e.key==='time:racial-escape'))throw Error('Mistrzowie Ucieczki: wygaśnięcie');}
   const T=WarcraftTest,h=T.fresh();h.race='Krasnoludy';h.subrace='Klan Czarnorytnych';h.current.hp=1;h.current.energy=10;
   const a=WarcraftSourceAbilities.owned(h).find(a=>a.name==='Ognista Krew');if(!a||a.casting!=='darmowe'||a.castCost!=='3 Energii')throw Error('Ognista Krew: konfiguracja');
   let c=T.calculate(h),r=WarcraftCasting.cast(a,h,c,'success',{racialFireCleansed:true});if(!r.ok||h.current.energy!==7||h.current.hp!==4)throw Error('Ognista Krew: koszt/leczenie '+JSON.stringify(r));
   const snapshot=JSON.stringify(h);if(WarcraftCasting.cast(a,h,T.calculate(h),'success',{racialFireCleansed:true}).ok||JSON.stringify(h)!==snapshot)throw Error('Ognista Krew: limit');
   WarcraftTime.nextTurn(h);const before=h.current.hp;r=WarcraftCasting.cast(a,h,T.calculate(h),'success');if(!r.ok||h.current.hp!==before)throw Error('Ognista Krew: bez oczyszczenia');
   WarcraftTime.nextTurn(h);h.current.hp=T.calculate(h).stats.hp-1;r=WarcraftCasting.cast(a,h,T.calculate(h),'success',{racialFireCleansed:true});if(!r.ok||h.current.hp!==T.calculate(h).stats.hp)throw Error('Ognista Krew: maksimum');
   const state=JSON.stringify(h),pending=WarcraftRaces.prepare(a,h,'success');document.querySelector('#racialFireBloodDialog button[value=cancel]').click();if(await pending!==null||JSON.stringify(h)!==state)throw Error('Ognista Krew: anulowanie');
   const yes=WarcraftRaces.prepare(a,h,'success');document.querySelector('#racialFireBloodDialog button[value=yes]').click();if(!(await yes).racialFireCleansed)throw Error('Ognista Krew: potwierdzenie');
   const no=WarcraftRaces.prepare(a,h,'success');document.querySelector('#racialFireBloodDialog button[value=no]').click();if((await no).racialFireCleansed)throw Error('Ognista Krew: brak potwierdzenia');
  });
  assert.ok(r.racial.includes('Pragnienie odkryć'));assert.ok(r.racial.includes('Mocarna Głowa'));assert.equal(r.count,4);assert.equal(r.deltaSPT,4);assert.equal(r.deltaSTA,4);assert.equal(r.four,5);assert.match(r.discoveryText,/4 używanych/);assert.deepEqual(r.deltas,{SPT:6,CHA:6,melee:-2,ranged:-2});assert.equal(r.stable,true);assert.deepEqual(r.exceptions,[0,0,0]);assert.equal(r.rollback,true);assert.equal(r.low,true);assert.equal(r.persist,true);for(const row of r.rights){assert.equal(row.third,true);assert.equal(row.otherThird,0);assert.equal(row.bonus,true);}
 await page.locator('[data-field=race]').selectOption('Krasnoludy');await page.locator('[data-character-tab=abilities]').click();await page.locator('#owned-tab-passive').click();assert.equal(await page.locator('#owned-passive .ability-row').filter({has:page.locator('.hint-target').filter({hasText:'Mocarna Głowa'})}).count(),1);assert.deepEqual(errors,[]);
 console.log('PASS: dwarf passive list, equipped rarity count/2-hand/inventory exclusions, Mercy attributes and melee/ranged penalties/exceptions/rollback, Paladin specialization III/+5/save/level gate');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
