'use strict';
// Ścieżka Łowcy Grubego Zwierza (Łowca, str. 81).
// Automatyzacja obejmuje wyłącznie stałe reguły: premie Cech i umiejętności poziomu 1
// (mechanika-sciezek.js), obrażenia „Zabójczej Precyzji”, dzienny licznik „Pewnej Ręki”
// oraz odnowienie jej użycia przez „Pewne Oko”.
// Warunkowe efekty (przewaga liczebna, trofea, krytyki wobec dużych celów, odbicie strzału,
// dystans i rozmiar celu) pozostają do rozliczenia przy stole.
const WarcraftLowcaGrubegoZwierza=(()=>{
 const pathKey='Łowca|Łowca Grubego Zwierza';
 const counterKey='lowca:pewna-reka',maxUses=3;
 const base=h=>!!h&&h.className==='Łowca'&&h.path==='Łowca Grubego Zwierza';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const used=h=>base(h)?Math.max(0,Math.min(maxUses,Number(h.dailyUses?.[counterKey])||0)):0;
 const remaining=h=>maxUses-used(h);
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function addDamage(attack,amount,label){
  if(!attack||!amount)return;
  if(attack.damageParts){
   attack.baseDamageParts||={...attack.damageParts};
   attack.damageParts={...attack.damageParts,flat:attack.damageParts.flat+amount,modifier:attack.damageParts.modifier+amount};
   attack.damage=(attack.damageParts.die?'1d'+attack.damageParts.die:'0')+(attack.damageParts.modifier<0?' − '+Math.abs(attack.damageParts.modifier):' + '+attack.damageParts.modifier);
  }else attack.damage+=' + '+amount;
  attack.damageFormula+=' + '+amount+' ('+label+')';
  attack.damageSources=[...(attack.damageSources||[]),label+': +'+amount];
 }
 // „Zabójcza Precyzja” (str. 81): ataki podstawowe +1/20 PER.
 function apply(h,c){
  if(!base(h)||!has(h,'Zabójcza Precyzja'))return c;
  const amount=Math.floor((Number(c?.a?.PER)||0)/20);
  if(amount)addDamage(c.attacks?.basic,amount,'Zabójcza Precyzja, str. 81');
  return c;
 }
 // „Pewna Ręka” (str. 81): trzy przerzuty dziennie; „Pewne Oko” odnawia jedno użycie po krytyku.
 function charge(h,c,action){
  if(!base(h)||!has(h,'Pewna Ręka'))return '';
  h.dailyUses=WarcraftDailyLimits.validate(h.dailyUses);
  const current=used(h);
  if(action==='use'){
   if(current>=maxUses)return 'Pewna Ręka: wykorzystano już 3 przerzuty dzisiaj. Odnowienie nastąpi po nowym dniu.';
   h.dailyUses[counterKey]=current+1;
   return 'Pewna Ręka: użyto przerzutu ('+(current+1)+'/'+maxUses+'). Pozostało '+(maxUses-current-1)+'.';
  }
  if(action==='restore'){
   if(current<=0)return 'Pewna Ręka: wszystkie 3 przerzuty są już dostępne.';
   if(current===1)delete h.dailyUses[counterKey];else h.dailyUses[counterKey]=current-1;
   return 'Pewna Ręka: przywrócono 1 przerzut (pozostało '+(maxUses-current+1)+'/'+maxUses+').';
  }
  return '';
 }
 // „Pewne Oko” (str. 81): krytyk ataku lub strzału podstawowego odnawia 1 użycie Pewnej Ręki.
 function basic(h,c,kind='melee'){
  if(!base(h)||!has(h,'Pewne Oko')||!has(h,'Pewna Ręka')||remaining(h)>=maxUses)return '';
  const crit=confirm('Pewne Oko (str. 81): czy ten '+(kind==='ranged'?'strzał':'atak')+' podstawowy był trafieniem krytycznym?\nOK — tak, odnowienie 1 użycia Pewnej Ręki.\nAnuluj — nie.');
  if(!crit)return '';
  h.dailyUses=WarcraftDailyLimits.validate(h.dailyUses);
  const current=used(h);
  if(current<=0)return 'Pewne Oko (str. 81): krytyk potwierdzony, ale Pewna Ręka ma już pełne 3 użycia.';
  if(current===1)delete h.dailyUses[counterKey];else h.dailyUses[counterKey]=current-1;
  return 'Pewne Oko (str. 81): krytyk odnowił 1 użycie Pewnej Ręki (pozostało '+(maxUses-current+1)+'/'+maxUses+').';
 }
 function automatic(h,a){
  if(!base(h)||!a)return [];
  const out=[];
  if(a.id==='p81-l12-3-0')out.push('3 przerzuty dziennie — licznik w panelu','krytyk wobec celu dużego lub większego +3% (warunkowe)');
  if(a.id==='p81-l16-4-1')out.push('obrażenia ataków podstawowych +1/20 PER','krytyk wobec celu dużego lub większego +2% (warunkowe)');
  if(a.id==='p81-l16-4-2')out.push('krytyk ataku lub strzału podstawowego odnawia 1 użycie Pewnej Ręki');
  if(a.id==='p81-l8-2-0')out.push('limit trofeów: 3 (od 13 poziomu: 4, od 18: 5), każde 1 j. — rozliczaj ręcznie');
  if(a.id==='p81-l4-1-0')out.push('+5 do szansy akcji przy przewadze liczebnej (bez istot przywołanych) — warunkowe');
  if(a.id==='p81-l16-4-0')out.push('odbicie strzału przy trzech stopniach sukcesu — warunkowe, osobny rzut');
  if(a.id==='p81-l22-5-0')out.push('krytyk z dystansu ≤ 3+1/20 PER: 200% zamiast 150%; +1 obrażeń wobec celu bardzo dużego+ — warunkowe');
  return out;
 }
 function markup(h){
  if(!base(h))return '';
  const notes=[];
  if(has(h,'Przewaga liczebna'))notes.push('Przewaga liczebna: +5 do szansy wszystkich akcji, gdy masz przewagę liczebną; istot przywołanych nie wliczaj.');
  if(has(h,'Trofea Myśliwskie'))notes.push('Trofea Myśliwskie: aktywne trofea — '+Math.min(5,3+(h.level>=13?1:0)+(h.level>=18?1:0))+' (3, od 13 poziomu 4, od 18 poziomu 5); każde waży 1 j., wartość bonusu 1+1/10 najwyżej Cechy celu wymaga „Mistycyzmu (1)” — rozliczaj ręcznie.');
  if(has(h,'Pewna Ręka'))notes.push('Pewna Ręka: przerzut ataku lub strzału podstawowego wymierzonego w cel duży lub większy; +3% krytyka wobec takich celów.');
  if(has(h,'Zabójcza Precyzja'))notes.push('Zabójcza Precyzja: dodatkowe +2% krytyka wobec celów dużych lub większych.');
  if(has(h,'Jak na strzelnicy'))notes.push('Jak na strzelnicy: strzał z trzema stopniami sukcesu odbija się w wybranego wroga w promieniu 3 j. od pierwotnego celu, jeśli w promieniu 4 j. nie ma sojuszników ani wrogów — osobny rzut.');
  if(has(h,'Prosto w Czachę!'))notes.push('Prosto w Czachę!: krytyk ataku lub strzału podstawowego z dystansu do 3+1/20 PER zadaje 200% zamiast 150%; obrażenia wobec celu bardzo dużego lub większego +1 — rozliczaj przy celu.');
  const reka=has(h,'Pewna Ręka');
  if(!reka&&!notes.length)return '';
  let out='<section class="path-milestone" id="lowcaChoices"><h4>Łowca Grubego Zwierza · rozliczenia</h4>';
  if(reka){
   const left=remaining(h);
   out+='<div class="cooldown-event-controls"><label>Pewna Ręka — przerzuty <b id="lowcaStatus">'+left+'</b>/'+maxUses+' <small class="muted">cel duży lub większy · odnowienie po nowym dniu'+(has(h,'Pewne Oko')?' · Pewne Oko odnawia 1 po krytyku':'')+'</small></label><button type="button" data-lowca-charge="use">Użyj przerzutu</button><button type="button" data-lowca-charge="restore">Przywróć 1 (korekta / Pewne Oko)</button></div>';
  }
  if(notes.length)out+='<small class="muted">'+esc(notes.join(' '))+'</small>';
  out+='<small id="lowcaNote" class="formula"></small></section>';
  return out;
 }
 const signature=h=>base(h)?String(used(h)):'';
 return {key:pathKey,ids:{pewnaReka:'p81-l12-3-0',zabojcza:'p81-l16-4-1',pewneOko:'p81-l16-4-2'},maxUses,used,remaining,validate:()=>({}),apply,basic,charge,automatic,markup,signature};
})();
