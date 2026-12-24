'use strict';
// Małe, bezstanowe narzędzia ścieżek. Bez cache postaci i bez wywoływania calculate().
const WarcraftWarriorPathTools=(()=>{
 const turn=h=>h.castingTurns?.turn||1;
 const uses=h=>h.castingTurns?.uses||{};
 function path(name){
  const active=h=>h.className==='Wojownik'&&h.path===name&&h.level>=1;
  const perks=h=>new Set(active(h)?WarcraftPaths.perks(h).map(p=>p.name):[]);
  const has=(h,name)=>active(h)&&WarcraftPaths.perks(h).some(p=>p.name===name);
  return {active,perks,has};
 }
 function counters(prefix,maximum=Infinity){
  const key=name=>prefix+':'+name;
  const entry=(h,name)=>uses(h)[key(name)];
  const get=(h,name)=>entry(h,name)?.count||0;
  function put(h,name,count=1){
   h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
   if(count>0)h.castingTurns.uses[key(name)]={turn:turn(h),count:Math.min(maximum,count)};
   else delete h.castingTurns.uses[key(name)];
  }
  const drop=(h,name)=>{delete h.castingTurns?.uses?.[key(name)];};
  const live=(h,name)=>{const value=entry(h,name);return !!value&&turn(h)<value.turn+value.count;};
  return {entry,get,put,drop,live};
 }
 const isWeapon=item=>['melee','thrown','ranged'].includes(WarcraftWeapons.catalog[item.catalogId].kind);
 const weapons=(held,physicalOnly=false)=>held.filter(([,item])=>(!physicalOnly||!item.berserkerFist)&&isWeapon(item));
 const shield=held=>held.some(([,item])=>WarcraftWeapons.catalog[item.catalogId].kind==='shield');
 const attacks=(c,ranged=false)=>new Set([c.attacks.basic,...c.attacks.melee,...(ranged?c.attacks.ranged:[])]);
 const shout=a=>a.types?.some(type=>WarcraftAbilities.norm(type)==='okrzyk');
 function restore(account,maximum,amount,key='current'){
  const before=Number(account[key])||0;
  account[key]=Math.max(before,Math.min(maximum,before+amount));
  return account[key]-before;
 }
 function damage(attack,amount,formula,source){
  // Zachowaj kości, kolejność premii i pierwszeństwo późniejszego ręcznego nadpisania.
  attack.damage+=' + '+amount;
  attack.damageFormula+=formula;
  attack.damageSources=[...(attack.damageSources||[]),source];
  attack.warriorDamage=true;
 }
 return {path,counters,turn,uses,isWeapon,weapons,shield,attacks,shout,restore,damage};
})();
