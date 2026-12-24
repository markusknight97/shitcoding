'use strict';
// Ścieżka Szalonego Naukowca (Łowca, str. 84).
// Automatyzacja obejmuje stałe reguły: premie Cech i umiejętności poziomu 1
// (mechanika-sciezek.js), dostęp do Księgi Technologii z pulą 3 PU na projekty
// (pule-ksiag.js), limit Przełomowych Ulepszeń, modyfikację broni na INT
// („Technologiczne Bronie”) oraz +5 do ataków i strzałów podstawowych
// („Innowacyjne Wzmocnienia”). Tabelę Przełomowych Ulepszeń automatyzuje
// osobny moduł przelomowe-ulepszenia.js; czas, materiały i efekty aktywne
// pozostają do rozliczenia przy stole.
const WarcraftSzalonyNaukowiec=(()=>{
 const pathKey='Łowca|Szalony Naukowiec';
 const base=h=>!!h&&h.className==='Łowca'&&h.path==='Szalony Naukowiec';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const weapon=it=>!!it&&['melee','ranged','thrown'].includes(WarcraftWeapons.catalog[it.catalogId]?.kind)&&it.catalogId!=='item'&&it.catalogId!=='grimoire';
 const lightArmor=h=>['head','torso','arms','legs'].some(slot=>h?.armorPieces?.[slot]?.type==='light');
 const weaponLabel=(h,slot)=>h.hands?.[slot]?.name||WarcraftWeapons.catalog[h.hands?.[slot]?.catalogId]?.name||'broń';
 const baseUpgradeLimit=(h,c)=>Math.floor((Number(c?.a?.INT)||0)/20)+Math.floor((Number(h?.level)||1)/2)+(has(h,'Wynalazca Doskonały')?1:0);
 const upgradeLimit=(h,c)=>baseUpgradeLimit(h,c);
 const baseCompanionLimit=h=>2+Math.floor((Number(h?.level)||1)/5)+(has(h,'Wynalazca Doskonały')?1:0);
 const companionLimit=h=>baseCompanionLimit(h)+(typeof WarcraftBreakthrough!=='undefined'?WarcraftBreakthrough.companionLimitBonus(h):0);
 const canResearch=(h,c)=>(Number(c?.a?.INT)||0)>=30;
 function weaponModifyReason(h,slot){
  if(!base(h)||!has(h,'Technologiczne Bronie'))return 'Technologiczne Bronie: brak perku ścieżki (str. 84).';
  if(slot!=='main'&&slot!=='off')return 'Wybierz dłoń główną lub pomocniczą.';
  const it=h.hands?.[slot];
  if(!weapon(it))return 'W tej dłoni nie ma broni.';
  if(it.techMod===true)return 'Ta broń jest już zmodyfikowana.';
  if((Number(h.current?.preparation)||0)<1)return 'Brak 1 Punktu Przygotowania.';
  return '';
 }
 // Modyfikacja broni: pobiera 1 PP i zapisuje trwały stan na broni; materiały i czas są ręczne.
 function modifyWeapon(h,slot,confirmed){
  if(!base(h)||!has(h,'Technologiczne Bronie'))return {ok:false,note:'Technologiczne Bronie: brak perku ścieżki (str. 84).'};
  if(slot!=='main'&&slot!=='off')return {ok:false,note:'Wybierz dłoń główną lub pomocniczą.'};
  const it=h.hands?.[slot];
  if(!weapon(it))return {ok:false,note:'W tej dłoni nie ma broni.'};
  if(it.techMod===true)return {ok:false,note:'Ta broń jest już zmodyfikowana.'};
  if(confirmed!==true)return {ok:false,note:'Modyfikacja wymaga potwierdzenia.'};
  const prep=Number(h.current?.preparation)||0;
  if(prep<1)return {ok:false,note:'Brak 1 Punktu Przygotowania.'};
  h.current.preparation=prep-1;
  it.techMod=true;
  return {ok:true,note:'Technologiczne Bronie: '+weaponLabel(h,slot)+' liczy obrażenia z INT. Pobrano 1 PP; 30 minut i części za 10 srebra rozlicz ręcznie. Tylko Szalony Naukowiec może z niej korzystać.'};
 }
 function apply(h,c){
  if(!base(h)||!has(h,'Innowacyjne Wzmocnienia'))return c;
  const source='Innowacyjne Wzmocnienia (str. 84): +5';
  for(const a of new Set([...(c.attacks?.melee||[]),...(c.attacks?.ranged||[])])){
   if(!Number.isFinite(a.chance))continue;
   a.chance+=5;
   a.formula+=' + 5 (Innowacyjne Wzmocnienia)';
   a.chanceSources=[...(a.chanceSources||[]),source];
  }
  if(c.attacks?.basic)c.stats.melee=c.attacks.basic.chance;
  c.stats.ranged=c.attacks?.ranged?.[0]?.chance??null;
  return c;
 }
 function automatic(h,a){
  if(!base(h)||!a)return [];
  const out=[];
  if(a.id==='p84-l1-0-0')out.push('Księga Technologii i 3 PU wyłącznie na projekty; tracisz dostęp do pancerzy lekkich'+(lightArmor(h)?' — UWAGA: nosisz element pancerza lekkiego, zmień go lub uzgodnij wyjątek z MG':''));
  if(a.id==='p84-l1-0-1')out.push('wymaga INT ≥ 30; limit Ulepszeń: ⌊INT/20⌋ + ⌊poziom/2⌋; limit u Towarzysza: 2 + ⌊poziom/5⌋; tabela i pula w zakładce „Przełomowe” — opracowanie 1 PP, czas ręcznie');
  if(a.id==='p84-l3-1-0')out.push('modyfikacja wyposażonej broni za 1 PP, 30 minut i części za 10 srebra; obrażenia liczone z INT; przycisk w panelu ścieżki');
  if(a.id==='p84-l8-2-0')out.push('Miotacz Spreju: BS+MBS+10, stożek, 1 tura, 1/10 INT użyć; ładowanie 1 PP, 5 srebra i 10 minut — rozliczaj ręcznie');
  if(a.id==='p84-l8-2-1')out.push('Tasak oscylacyjny: darmowa aktywacja, ignorowanie 2 Pancerza przez tę i 2 kolejne tury; ładowanie 1 PP, 3 srebra i 10 minut — rozliczaj ręcznie');
  if(a.id==='p84-l14-3-0')out.push('Eksperymenty biologiczne: wszystkie Mutageny są znane w zakładce „Przełomowe”; zwrot +1 PU za każdy wcześniej opracowany Mutagen — przycisk w tej zakładce; procedura na humanoidach — ręcznie');
  if(a.id==='p84-l14-3-1')out.push('+5 do ataków i strzałów podstawowych — automatycznie; 3 Wzmocnienia, 4 przedmioty i maksymalny poziom 7 — rozliczaj ręcznie');
  if(a.id==='p84-l14-3-2')out.push('Mechanika doskonała: +1 Pancerza, +1 obrażeń ataku/strzału i +3 maksymalnego Życia Towarzysza przy 4 zdejmowalnych Ulepszeniach — automatycznie w statblocku');
  if(a.id==='p84-l21-4-0')out.push('+1 do limitu znanych Ulepszeń i +1 do liczby Ulepszeń zastosowanych u Towarzysza — automatycznie');
  return out;
 }
 function markup(h){
  if(!base(h))return '';
  const notes=[];
  if(has(h,'Naukowiec'))notes.push('Naukowiec: Księga Technologii i 3 PU wyłącznie na projekty; tracisz dostęp do pancerzy lekkich'+(lightArmor(h)?' — UWAGA: nosisz element pancerza lekkiego. Karta nie usuwa przedmiotu; zmień go lub uzgodnij wyjątek z MG.':''));
  if(has(h,'Nieoczekiwane modyfikacje'))notes.push('Nieoczekiwane modyfikacje: wymaga INT ≥ 30. Limit Ulepszeń: ⌊INT/20⌋ + ⌊poziom/2⌋, a u Towarzysza: 2 + ⌊poziom/5⌋'+(has(h,'Wynalazca Doskonały')?' (Wynalazca Doskonały: +1 do obu limitów)':'')+'. Tabela, pula i aplikacja: zakładka „Przełomowe”; opracowanie 1 PP, czas i materiały ręcznie.');
  if(has(h,'Otrzymujesz umiejętność „Wiedza o Świecie (1)”.'))notes.push('Wiedza o Świecie (1) jest naliczona automatycznie.');
  if(has(h,'Technologiczne Bronie'))notes.push('Technologiczne Bronie: zmodyfikowana broń liczy obrażenia z INT. Koszt: 1 PP, 30 minut i części za 10 srebra; modyfikacja jest trwała i tylko Szalony Naukowiec może używać takiej broni.');
  if(has(h,'Miotacz Spreju'))notes.push('Miotacz Spreju: akcja typu Strzał w stożku, szansa BS+MBS+10, 1 tura; zapas na 1/10 INT użyć, ładowanie 1 PP, 5 srebra i 10 minut — rozliczaj ręcznie.');
  if(has(h,'Tasak oscylacyjny'))notes.push('Tasak oscylacyjny: darmowa aktywacja ignoruje 2 Pancerza celu przez tę i 2 kolejne tury; po użyciu ładowanie 1 PP, 3 srebra i 10 minut — rozliczaj ręcznie.');
  if(has(h,'Eksperymenty biologiczne'))notes.push('Eksperymenty biologiczne: wszystkie Mutageny są znane w zakładce „Przełomowe”; za każdy wcześniej opracowany Mutagen odbierz +1 PU przyciskiem w tej zakładce. Procedura na humanoidzie wymaga 1 PP, 20 srebra i 20 minut, a przy porażce INT+20 mutacja jest losowa — rozliczaj ręcznie.');
  if(has(h,'Innowacyjne Wzmocnienia'))notes.push('Innowacyjne Wzmocnienia: +5 do ataków i strzałów podstawowych jest doliczone automatycznie. Możesz znać 3 Wzmocnienia, mieć wzmocnione 4 przedmioty i używać Wzmocnień do poziomu 7 — rozliczaj ręcznie.');
  if(has(h,'Mechanika doskonała'))notes.push('Mechanika doskonała: przy co najmniej 4 zdejmowalnych Przełomowych Ulepszeniach Towarzysz zyskuje +1 Pancerza, +1 obrażeń ataku i strzału oraz +3 maksymalnego Życia — automatycznie w statblocku.');
  if(has(h,'Wynalazca Doskonały'))notes.push('Wynalazca Doskonały: +1 do limitu znanych Ulepszeń i +1 do liczby Ulepszeń zastosowanych u Towarzysza — uwzględnione w limitach.');
  let out='<section class="path-milestone" id="madChoices"><h4>Szalony Naukowiec · rozliczenia</h4>';
  if(has(h,'Technologiczne Bronie')){
   const prep=Number(h.current?.preparation)||0;
   out+='<div class="cooldown-event-controls"><label>Technologiczne Bronie <small class="muted">1 PP · 30 min · 10 srebra · tylko ta ścieżka</small></label>';
   for(const slot of ['main','off']){
    const it=h.hands?.[slot],reason=weaponModifyReason(h,slot);
    out+='<button type="button" data-mad-tech="'+slot+'"'+(reason?' aria-disabled="true" title="'+esc(reason)+'"':'')+'>'+(it?.techMod===true?'Broń '+ (slot==='main'?'główna':'pomocnicza')+' — zmodyfikowana':'Zmodyfikuj broń '+(slot==='main'?'główną':'pomocniczą'))+'</button>';
   }
   out+='</div>';
  }
  out+='<a href="#podrecznik-537" data-handbook-page="537">Tabela Przełomowych Ulepszeń · str. 537–539</a>';
  if(notes.length)out+='<small class="muted">'+esc(notes.join(' '))+'</small>';
  out+='<small id="madNote" class="formula"></small></section>';
  return out;
 }
 const signature=h=>base(h)?[
  ['main','off'].map(slot=>[h.hands?.[slot]?.catalogId||'',h.hands?.[slot]?.techMod===true?'1':'0'].join(':')).join('|'),
  Number(h.current?.preparation)||0,
  ['head','torso','arms','legs'].map(slot=>h.armorPieces?.[slot]?.type||'').join(',')
 ].join('/'):'';
 return {key:pathKey,ids:{naukowiec:'p84-l1-0-0',modyfikacje:'p84-l1-0-1',wiedza:'p84-l1-0-2',int:'p84-l1-0-3',bronie:'p84-l3-1-0',prep:'p84-l3-1-1',miotacz:'p84-l8-2-0',tasak:'p84-l8-2-1',mutageny:'p84-l14-3-0',wzmocnienia:'p84-l14-3-1',mechanika:'p84-l14-3-2',wynalazca:'p84-l21-4-0'},base,has,apply,automatic,markup,signature,baseUpgradeLimit,upgradeLimit,baseCompanionLimit,companionLimit,canResearch,lightArmor,weapon,weaponModifyReason,modifyWeapon,validate:()=>({})};
})();
