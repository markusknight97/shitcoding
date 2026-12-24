'use strict';
// Jawne efekty stałe. Trafienia, ładunki i chwilowe wzmocnienia nie są stałym bonusem.
const WarcraftWeaponEffects=(()=>{
 function apply(h,c){
  const state=WarcraftAbilities.state(h,c),id='rogue-combat:1:szybki-atak',received=WarcraftAbilityEffects.acquired(h,id),swift=state.owned.has(id)&&(state.granted.has(id)||received===null||h.level>=received);
  for(const attack of c.attacks.melee){
   if(!attack.damageParts)continue;
   const item=h.hands[attack.slot],d=WarcraftWeapons.catalog[item.catalogId];
   if(!swift||WarcraftWeapons.effectiveHands(item,h)!==1||!['melee','thrown'].includes(d.kind))continue;
   const base={...attack.damageParts},parts={...base,attr:'AGY',divisor:20},otherSlot=attack.slot==='main'?'off':'main';
   const otherEmpty=h.hands[otherSlot].catalogId==='none';
   if(otherEmpty){parts.die=Math.max(parts.die,8);parts.divisor=15;}
   parts.modifier=Math.floor(c.a[parts.attr]/parts.divisor+parts.flat);
   attack.baseDamageParts=base;attack.damageParts=parts;
   attack.damage=(parts.die?'1d'+parts.die:'0')+(parts.modifier<0?' − '+Math.abs(parts.modifier):' + '+parts.modifier);
   attack.damageFormula=(parts.die?'1d'+parts.die:'0')+' + '+parts.attr+'/'+parts.divisor+' + '+parts.flat;
   attack.damageSources=['Szybki Atak'+(otherEmpty?' — druga dłoń pusta':' — broń jednoręczna')];
  }
   const mercy='pal-light:1:nauki-milosierdzia',mercyLevel=WarcraftAbilityEffects.acquired(h,mercy);c.mercyActive=state.owned.has(mercy)&&(state.granted.has(mercy)||mercyLevel===null||h.level>=mercyLevel);
   if(c.mercyActive&&!['demon','void','undead'].includes(h.basicAttackTarget))for(const attack of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged])){
    const p=attack.damageParts||{die:0,attr:'STR',divisor:20,flat:1,modifier:Math.floor(1+c.a.STR/20)};attack.baseDamageParts||={...p};attack.damageParts={...p,flat:p.flat-2,modifier:p.modifier-2};const changed=attack.damageParts;
    attack.damage=(changed.die?'1d'+changed.die:'0')+(changed.modifier<0?' − '+Math.abs(changed.modifier):' + '+changed.modifier);attack.damageFormula+=' − 2';attack.damageSources=[...(attack.damageSources||[]),'Nauki Miłosierdzia −2 (str. 261; wyjątki według rodzaju celu)'];
   }
    if(h.className==='Mag'&&WarcraftTalents.selected(h,5)?.name==='Mistrzostwo w różdżkach')for(const attack of c.attacks.ranged){
     if(!WarcraftWeapons.catalog[h.hands[attack.slot].catalogId].wand)continue;
     const p=attack.damageParts;attack.baseDamageParts||={...p};attack.damageParts={...p,flat:p.flat+2,modifier:p.modifier+2};
     attack.damage=(p.die?'1d'+p.die:'0')+(p.modifier+2<0?' − '+Math.abs(p.modifier+2):' + '+(p.modifier+2));attack.damageFormula+=' + 2';
     attack.baseChance=attack.chance;if(attack.chance!==null)attack.chance+=7;attack.chanceSources=['Mistrzostwo w różdżkach: +7 do trafienia (str. 383)'];attack.formula+=' + 7 (Mistrzostwo w różdżkach, str. 383)';attack.damageSources=[...(attack.damageSources||[]),'Mistrzostwo w różdżkach +2 (str. 383)'];
    }
    c.stats.ranged=c.attacks.ranged[0]?.chance??null;
    return c;
 }
 return {apply};
})();
