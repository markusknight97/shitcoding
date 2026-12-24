'use strict';
// Ścieżka Obrońcy (Paladyn, str. 76) — automatyzacja:
// • Poziom 1: „Dar Naaru”/„Gniew Naaru” — darmowa, pewna akcja „Inne”, zasięg 10 j., 1d6+2
//   (leczenie / obrażenia przebijające, natychmiastowe); trzy razy na dzień (limity-dzienne.js),
//   raz na 2 tury (rzucanie-zdolnosci.js); własne leczenie „Daru” przez dialog rasowy (rasy.js).
// • Reguła rasy Draenei: gdy postać otrzymuje „Dar Naaru” lub „Gniew Naaru” ze swojej rasy,
//   nie wybiera bonusu poziomu 1 ścieżki — zamiast tego na poziomie 1 wybiera jedną z opcji
//   poziomu 7 ścieżki (podmiana w mechanika-sciezek.js i panelu ścieżki w app.js).
// • Poziom 3, Rycerz Naaru: po użyciu bonusu poziomu 1 — +1 Pancerza, +1 obrażeń i +1 leczenia
//   do początku najbliższej tury (efekt znika z chwilą rozpoczęcia nowej tury bohatera).
// • Poziom 7, Prowadzące Światło: po użyciu bonusu poziomu 1 — +10 do szans akcji ofensywnych
//   i zdolności leczących do początku najbliższej tury; od poziomu 14 dodatkowo +2% trafień
//   krytycznych i +4 do szansy sukcesu reakcji. (Wiąże Rycerza i Prowadzące Światło do
//   tego samego rzutu — użyty bonus poziomu 1 aktywuje oba naraz.)
// • Wierność w trudach, Światłość Moc okazała — zdarzenia przy stole i premie dla sojuszników:
//   pozostają ręczne (brak rejestru wrogów/sojuszników na karcie).
const WarcraftObronca=(()=>{
 let api;
 const key=h=>h.className+'|'+h.path,isKey=h=>key(h)==='Paladyn|Obrońca';
 const NAMES=['Dar Naaru','Gniew Naaru'];
 const perkName=n=>'„'+n+'”';
 const turn=h=>h.castingTurns?.turn||1,uses=h=>h.castingTurns?.uses||{};
 const rycerzKey='obronca:rycerz',swiatloKey='obronca:swiatlo';
 function has(h,name){return isKey(h)&&typeof WarcraftPaths!=='undefined'&&WarcraftPaths.perks(h).some(p=>p.name===name||p.name===perkName(name));}
 // Zdolność ścieżkowa (perk poziomu 1 Obrońcy) o nazwie rasowej — odróżnia ją źródło „Ścieżka”.
 function ability(a,h,name){return !!a&&a.sourceTag==='Ścieżka'&&a.name===name&&isKey(h)&&has(h,name);}
 // Draenei z rodzimą zdolnością Naaru (Exodar / Armia Światłości, o ile nieutracona) —
 // poziom 1 ścieżki zastępuje wyborem opcji poziomu 7.
 function raceReplacesLevelOne(h){
  if(!isKey(h)||h.race!=='Draenei')return false;
  const racial={'Draenei z Exodaru':'Dar Naaru','Armia Światłości':'Gniew Naaru'}[h.subrace];
  return !!racial&&WarcraftPosthumous.enabled(h,racial);
 }
 function configure(a,h){for(const n of NAMES)if(ability(a,h,n)){a.kind='aktywna';a.casting='darmowe';a.types=['aktywna','Inne'];a.castCost='brak';}}
 // Użycie bonusu poziomu 1 ścieżki zapala efekty poziomu 3 i 7 (jeden rzut — oba naraz).
 function onCast(a,h,c,p,outcome){
  if(outcome!=='success'||a.sourceTag!=='Ścieżka'||!NAMES.includes(a.name)||!isKey(h))return;
  h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
  const t=turn(h),u=h.castingTurns.uses;
  if(has(h,'Rycerz Naaru'))u[rycerzKey]={turn:t,count:1};
  if(has(h,'Prowadzące Światło'))u[swiatloKey]={turn:t,count:1};
 }
 // Efekty czasowe: aktywne do początku najbliższej tury, czyli wyłącznie w turze rzutu.
 const active=h=>({rycerz:uses(h)[rycerzKey]?.turn===turn(h)&&has(h,'Rycerz Naaru'),swiatlo:uses(h)[swiatloKey]?.turn===turn(h)&&has(h,'Prowadzące Światło')});
 function boostDamage(a,label){if(a.damageParts){a.baseDamageParts||={...a.damageParts};a.damageParts={...a.damageParts,flat:a.damageParts.flat+1,modifier:a.damageParts.modifier+1};a.damage=(a.damageParts.die?'1d'+a.damageParts.die:'0')+(a.damageParts.modifier<0?' − '+Math.abs(a.damageParts.modifier):' + '+a.damageParts.modifier);}
  else a.damage+=' + 1';
  a.damageFormula+=' + 1 (Rycerz Naaru, str. 76)';a.damageSources=[...(a.damageSources||[]),label];}
 function apply(h,c){
  const act=active(h);
  if(act.rycerz){
   c.armorExact+=1;c.armor=Math.floor(c.armorExact);
   c.obroncaArmorSource=[c.obroncaArmorSource,'Rycerz Naaru: +1 Pancerza do początku najbliższej tury (str. 76)'].filter(Boolean).join('; ');
   for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))boostDamage(a,'Rycerz Naaru: +1 (str. 76)');
  }
  if(act.swiatlo){
   for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))if(Number.isFinite(a.chance)){a.chance+=10;a.chanceSources=[...(a.chanceSources||[]),'Prowadzące Światło: +10 (str. 76)'];}
   for(const [id,v] of Object.entries(c.skillChances))if(!['parry','dodge'].includes(id)&&Number.isFinite(v.chance)){v.chance+=10;v.passiveSource=[v.passiveSource,'Prowadzące Światło (str. 76): +10'].filter(Boolean).join(' · ');}
   c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;
   if(h.level>=14){
    c.stats.crit+=2;
    for(const id of ['parry','dodge','block']){const v=c.skillChances[id];if(v&&Number.isFinite(v.chance)){v.chance+=4;v.passiveSource=[v.passiveSource,'Prowadzące Światło (str. 76): +4 reakcji'].filter(Boolean).join(' · ');}}
   }
  }
 }
 function effective(a,h,c,value){
  const act=active(h);let out=value;
  if(ability(a,h,a.name)&&has(h,'Czempion Naaru'))out+='\nCzempion Naaru (str. 76): limit dzienny tej zdolności wynosi 5 (3 bazowe + 2 z perku); odnowienie — nowy dzień w Upływie Czasu.';
  if(act.rycerz&&/Wartość leczenia:|Leczenie:/i.test(out))
   out+='\nRycerz Naaru (str. 76): wartość leczenia tej zdolności rośnie o 1 — dopisz do ostatecznej wartości.';
  if(act.swiatlo){
   const chance=out.match(/^Szansa:\s*([^\n]+)/m)?.[1];
   if(chance&&!/pewn/i.test(chance)){
    const reaction=a.types?.includes('reakcja')||/Czas rzucania:\s*reakcj/i.test(out);
    if(reaction){if(h.level>=14)out=out.replace(/^Szansa:\s*([^\n]+)/m,'Szansa: $1 + 4 (Prowadzące Światło, str. 76)');}
    else out=out.replace(/^Szansa:\s*([^\n]+)/m,'Szansa: $1 + 10 (Prowadzące Światło, str. 76)');
   }
  }
  return out;
 }
 const relevant=h=>isKey(h)&&(active(h).rycerz||active(h).swiatlo||has(h,'Opieka Naaru'));
 function decorate(h){
  const host=document.getElementById('timePassage');if(!host||!api||!relevant(h))return;
  let panel=document.getElementById('obroncaControls');
  if(!panel){panel=document.createElement('section');panel.id='obroncaControls';host.append(panel);}
  if(api.hero()!==h)return;
  const act=active(h);
  panel.innerHTML='<h4>Obrońca (str. 76)</h4><p>'+(act.rycerz?'Rycerz Naaru: aktywne (+1 Pancerza, obrażeń i leczenia) ':'')+(act.swiatlo?'Prowadzące Światło: aktywne (+10 akcji ofensywnych/leczenia'+(h.level>=14?', +2% krytyka, +4 reakcji':'')+' do początku najbliższej tury)':'')+'</p>'+(has(h,'Opieka Naaru')?'<p class="muted">Opieka Naaru: gdy Życie spadnie poniżej 0, na koniec kolejki inicjatywy forma Naaru ustawia Życie na 10 + 1/10 SPT (wskrzesza martwego Paladyna). Rozlicz ręcznie przy stole; czas odnowienia ustala MG i nie informuje gracza o wyniku.</p>':'');
 }
 return {key,isKey,NAMES,has,ability,raceReplacesLevelOne,configure,onCast,active,apply,effective,decorate,init:callbacks=>{api=callbacks;}};
})();
