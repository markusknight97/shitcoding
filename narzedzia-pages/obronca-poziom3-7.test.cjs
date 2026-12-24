'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const hero=level=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Paladyn';h.path='Obrońca';h.level=level;
   h.pathBonuses={'Paladyn|Obrońca':{choices:{'l1-0':['p76-l1-0-0'],...(level>=7?{'l7-2':['p76-l7-2-2']}:{})}}};return WarcraftTest.validate(h);};
  // Poziom 7: Rycerz Naaru (auto) + Prowadzące Światło (wybrany)
  const h=hero(7),c=WarcraftTest.calculate(h);
  const hasPerks=WarcraftPaths.has(h,'Rycerz Naaru')&&WarcraftPaths.has(h,'Prowadzące Światło');
  const attrs=['WS','BS','STR','AGY','STA','PER','INT','SPT','CHA'];
  const baseOf=()=>{const copy=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));copy.castingTurns={turn:1,uses:{}};return WarcraftTest.calculate(copy);};
  const base=baseOf();
  // Rzut „Daru” (sukces) — zapala oba efekty
  const dar=WarcraftSourceAbilities.owned(h).find(a=>a.name==='Dar Naaru');
  const cast=WarcraftCasting.cast(dar,h,c,'success');
  const after=WarcraftTest.calculate(h);
  const armorDelta=after.armorExact-base.armorExact;
  const basic=after.attacks.basic,chanceDelta=basic.chance-base.attacks.basic.chance;
  const dmgBoost=basic.damageSources?.includes('Rycerz Naaru: +1 (str. 76)')||/\+ 1/.test(basic.damage||'');
  const healAbility=WarcraftSourceAbilities.owned(h).find(a=>/Wartość leczenia:/i.test(WarcraftAbilityEffects.effective(a,h,after)))||ABILITY_DATA.abilities.find(a=>a.id==='pal-light:1:swiete-swiatlo');
  const healText=WarcraftAbilityEffects.effective(healAbility,h,after);
  const critDelta=after.stats.crit-base.stats.crit;
  const reaction=ABILITY_DATA.abilities.find(a=>a.id==='pal-light:2:swieta-ochrona');
  const reactionText=WarcraftAbilityEffects.effective(reaction,h,after);
  // Zakończenie tury → efekty wygasają
  WarcraftCasting.nextTurn(h);
  const afterTurn=WarcraftTest.calculate(h);
  const armorAfterTurn=afterTurn.armorExact-base.armorExact,chanceAfterTurn=afterTurn.attacks.basic.chance-base.attacks.basic.chance;
  return {hasPerks,castOk:cast.ok,note:cast.note,armorDelta,chanceDelta,dmgBoost,healText,heal:healText.match(/Rycerz Naaru[^\n]*/)?.[0]||null,
   swiatlo:healText.match(/Szansa:[^\n]*Prowadzące[^\n]*/)?.[0]||null,critDelta,reactionAdd:reactionText.match(/Szansa:[^\n]*\+ 4[^\n]*/)?.[0]||null,
   dmgBoost,
   armorAfterTurn,chanceAfterTurn,
   l14:(()=>{const h14=hero(14),c14=WarcraftTest.calculate(h14);const base14=WarcraftTest.calculate(WarcraftTest.validate(JSON.parse(JSON.stringify(h14))));const dar14=WarcraftSourceAbilities.owned(h14).find(a=>a.name==='Dar Naaru');WarcraftCasting.cast(dar14,h14,c14,'success');const a14=WarcraftTest.calculate(h14);const critDelta=a14.stats.crit-base14.stats.crit;const parryDelta=a14.skillChances.parry.chance-base14.skillChances.parry.chance;return {critDelta,parryDelta};})()};
 });
 assert.equal(r.hasPerks,true,'perki Rycerz Naaru i Prowadzące Światło');
 assert.equal(r.castOk,true,'rzut Daru udany');
 assert.equal(r.armorDelta,1,'+1 Pancerza');
 assert.ok(r.dmgBoost,'+1 obrażeń');
 assert.equal(r.chanceDelta,10,'+10 szansy ofensywnej');
 assert.ok(r.heal&&/rośnie o 1/.test(r.heal),'nota leczenia Rycerza');
 assert.ok(r.swiatlo&&/\+ 10 \(Prowadzące Światło/.test(r.swiatlo),'nota szansy Prowadzącego');
 assert.equal(r.critDelta,0,'poziom 7: bez +2% krytyka');
  assert.equal(r.l14.critDelta,2,'poziom 14: +2% krytyka');
 assert.equal(r.l14.parryDelta,4,'+4 do reakcji (parada) od poziomu 14');
 assert.equal(r.armorAfterTurn,0,'efekty wygasają w nowej turze');
 assert.equal(r.chanceAfterTurn,0,'szanse wygasają w nowej turze');
 assert.deepEqual(errors,[]);
 console.log('PASS: Obrońca — poziom 3/7: rzut Daru zapala Rycerza Naaru (+1 Pancerza/obrażeń/leczenia) i Prowadzące Światło (+10; reakcje +4 od 14); wszystko wygasa na początku nowej tury');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
