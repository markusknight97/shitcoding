'use strict';
// Ścieżka Jazdy Partyzanckiej (Łowca, str. 83).
// Automatyzacja obejmuje wyłącznie stałe reguły: premie Cech i umiejętności poziomu 1
// (mechanika-sciezek.js), dostęp do Księgi Oręża Wojownika I–II i Manewrów Jeździeckich,
// ruchy Towarzyszy +1/+1/+2, Kondycję Towarzysza +2 i +5 do jego reakcji (Kulbaka)
// oraz adnotację o warunkowym bonusie „Adepta Broni Dwuręcznych”.
// Warunkowe efekty (kara do Uniku jeźdźca, trafienie Towarzysza −15, powtarzane ataki,
// pułapki, przejmowanie obrażeń, modyfikacje Okrzyku bitewnego) rozlicza gracz przy stole.
const WarcraftJazdaPartyzancka=(()=>{
 const pathKey='Łowca|Jazda Partyzancka';
 const base=h=>!!h&&h.className==='Łowca'&&h.path==='Jazda Partyzancka';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const isMounted=h=>!!h?.mount&&(h.companions||[]).some(r=>r.id===h.mount);
 function twoHanded(h){
  try{
   const main=h?.hands?.main,data=WarcraftWeapons?.catalog?.[main?.catalogId];
   return data?.kind==='melee'&&WarcraftWeapons.effectiveHands(main,h)===2;
  }catch(e){return false;}
 }
 // Stałe premie do statystyk istoty. Wywoływane przed ręcznymi korektami edytora.
 function applyPetStats(h,c,pet){
  if(!base(h)||!pet?.stats)return;
  const stats=pet.stats,notes=pet.notes||(pet.notes=[]);
  if(has(h,'Dosiadanie Przyjaciela')&&(stats.move||stats.charge||stats.run)){
   if(stats.move)stats.move=(Number(stats.move)||0)+1;
   if(stats.charge)stats.charge=(Number(stats.charge)||0)+1;
   if(stats.run)stats.run=(Number(stats.run)||0)+2;
   notes.push('Dosiadanie Przyjaciela (str. 83): ruchy Towarzysza +1/+1/+2; ataki i strzały wrogów mają −15 do trafienia w Towarzysza — rozliczaj przy ataku.');
  }
  if(!pet.pet)return;
  if(has(h,'Kulbaka')){
   stats.stamina=(Number(stats.stamina)||0)+2;
   notes.push('Kulbaka (str. 83): +2 Kondycji i +5 do szans reakcji Towarzysza; kara −20 do Uniku jeźdźca podczas dosiadania jest zniesiona — rozliczaj na stole.');
  }
 }
 // Premia do szans reakcji. Wywoływana przed ręcznymi korektami umiejętności.
 function applyPetSkills(h,c,pet){
  if(!base(h)||!pet?.pet||!has(h,'Kulbaka'))return;
  for(const id of ['dodge','parry','endurance'])if(Number.isFinite(pet.skillChances?.[id]))pet.skillChances[id]+=5;
 }
 function apply(h,c){
  if(!base(h)||!has(h,'Adept Broni Dwuręcznych')||!isMounted(h)||!twoHanded(h))return c;
  const crit=Math.floor((Number(c?.a?.STR)||0)/20);
  c.combatEventNotes=[c.combatEventNotes,'Adept Broni Dwuręcznych (str. 83): na wierzchowcu z bronią dwuręczną zasięg ataku podstawowego +1,5 j.; krytyk zadaje dodatkowe '+crit+' obrażeń (mnożone przez modyfikator krytyka).'].filter(Boolean).join(' ');
  return c;
 }
 function automatic(h,a){
  if(!base(h)||!a)return [];
  const out=[];
  if(a.id==='p83-l1-0-0')out.push('Księga Oręża Wojownika I–II; zdolności Triumf i Gniew; zachowana Energia — zasoby Gniewu/Triumfu rozliczaj ręcznie');
  if(a.id==='p83-l1-0-1')out.push('Jeździectwo (1) i (2); Księga Manewrów Jeździeckich I–II; ruchy Towarzyszy +1/+1/+2; trafienie Towarzysza −15 — warunkowe');
  if(a.id==='p83-l3-1-0')out.push('Kondycja Towarzysza +2; +5 do Uniku, Parady i Wytrzymałości; zniesienie kary −20 do Uniku jeźdźca — rozliczaj na stole');
  if(a.id==='p83-l6-2-0')out.push('powtarzanie akcji „Atak” bronią jednoręczną; każda kolejna −15 kumulacyjnie, bez akcji darmowych — rozliczaj na stole');
  if(a.id==='p83-l6-2-1')out.push('na wierzchowcu z bronią dwuręczną: zasięg ataku podstawowego +1,5 j., krytyk +1/20 STR (mnożone przez modyfikator) — warunkowe');
  if(a.id==='p83-l12-3-0')out.push('Bolas: Spętanie do 6 j. i +10 dla jeźdźca oraz Towarzysza wobec spętanych celów — rozliczaj na stole');
  if(a.id==='p83-l12-3-1')out.push('przejmowanie obrażeń między jeźdźcem a Towarzyszem, raz na godzinę i przed Pancerzem — rozliczaj ręcznie');
  if(a.id==='p83-l12-3-2')out.push('Sidła: darmowa pułapka raz na godzinę, zasięg +2 j. — rozliczaj na stole');
  if(a.id==='p83-l12-3-3')out.push('Skok Gniewu: 4 j., 1d8+1/20 CHA, 3 Gniewu, 1 tura, bez Ataków Okazji — rozliczaj ręcznie');
  if(a.id==='p83-l17-4-0')out.push('jeden atak podstawowy wzdłuż trasy Szarży/Biegu Towarzysza, bez Ataków Okazji, raz na godzinę — rozliczaj na stole');
  if(a.id==='p83-l17-4-1')out.push('2 pułapki wzdłuż trasy Szarży/Biegu Towarzysza, bez Ataków Okazji, raz na godzinę — rozliczaj na stole');
  if(a.id==='p83-l23-5-0')out.push('na wierzchowcu „Okrzyk bitewny” daje dodatkowo Ruch +1/+2/+3 na 1 turę — rozliczaj na stole');
  if(a.id==='p83-l23-5-1')out.push('na wierzchowcu „Okrzyk bitewny” może wymusić u jednego celu test Strachu (10) — rozliczaj na stole');
  return out;
 }
 function markup(h){
  if(!base(h))return '';
  const notes=[];
  if(has(h,'Bliskozasięgowiec'))notes.push('Bliskozasięgowiec: Księga Oręża Wojownika I–II, „Triumf” i „Gniew”; Energia pozostaje dostępna — zasoby Gniewu/Triumfu rozliczaj ręcznie.');
  if(has(h,'Dosiadanie Przyjaciela'))notes.push('Dosiadanie Przyjaciela: ruchy wszystkich Towarzyszy +1/+1/+2; Jeździectwo (1)–(2) i Księga Manewrów Jeździeckich I–II; wrogowie mają −15 do trafienia Towarzysza — rozliczaj przy ataku.');
  if(has(h,'Kulbaka'))notes.push('Kulbaka: Kondycja Towarzysza +2 i +5 do Uniku, Parady oraz Wytrzymałości; zniesienie kary −20 do Uniku jeźdźca podczas dosiadania rozliczaj na stole.');
  if(has(h,'Adept Broni Jednoręcznych'))notes.push('Adept Broni Jednoręcznych: możesz powtarzać akcje „Atak” bronią jednoręczną; każda kolejna ma −15 kumulacyjnie i nie dotyczy akcji darmowych — rozliczaj przy deklaracji.');
  if(has(h,'Adept Broni Dwuręcznych')){
   const ready=isMounted(h)&&twoHanded(h);
   notes.push('Adept Broni Dwuręcznych: '+(ready?'warunki spełnione — zasięg ataku podstawowego +1,5 j. i krytyk +1/20 STR (mnożone).':'na wierzchowcu z bronią dwuręczną zasięg ataku podstawowego +1,5 j. i krytyk +1/20 STR — warunkowe.'));
  }
  if(has(h,'Bolas'))notes.push('Bolas: raz na godzinę darmowy strzał Spętania do 6 j.; jeździec i Towarzysz mają +10 wobec Spętanych — rozliczaj przy celu.');
  if(has(h,'Przejmowanie Ciosu'))notes.push('Przejmowanie Ciosu: jeździec i Towarzysz mogą przejąć obrażenia drugiej strony, każdy efekt raz na godzinę, przed Pancerzem — rozliczaj ręcznie.');
  if(has(h,'Sidła'))notes.push('Sidła: raz na godzinę darmowa pułapka o zasięgu zwiększonym o 2 j. — rozliczaj na stole.');
  if(has(h,'Skok Gniewu'))notes.push('Skok Gniewu: Towarzysz skacze do 4 j., zadaje 1d8+1/20 CHA, koszt 3 Gniewu i 1 tura, bez Ataków Okazji — rozliczaj ręcznie.');
  if(has(h,'Jeździeckie Trafienia'))notes.push('Jeździeckie Trafienia: podczas Szarży/Biegu Towarzysza jeden atak podstawowy wzdłuż trasy, bez Ataków Okazji, raz na godzinę — rozliczaj na stole.');
  if(has(h,'Mistrz Pułapek'))notes.push('Mistrz Pułapek: podczas Szarży/Biegu Towarzysza 2 pułapki wzdłuż trasy, bez Ataków Okazji, raz na godzinę — rozliczaj na stole.');
  if(has(h,'Grupowe Łowy'))notes.push('Grupowe Łowy: na wierzchowcu „Okrzyk bitewny” daje dodatkowo Ruch +1/+2/+3 na 1 turę — rozliczaj na stole.');
  if(has(h,'Nawałnica Grozy'))notes.push('Nawałnica Grozy: na wierzchowcu „Okrzyk bitewny” może wymusić u jednego celu test Strachu (10) — rozliczaj na stole.');
  let out='<section class="path-milestone" id="jazdaChoices"><h4>Jazda Partyzancka · rozliczenia</h4>';
  if(notes.length)out+='<small class="muted">'+esc(notes.join(' '))+'</small>';
  out+='<small id="jazdaNote" class="formula"></small></section>';
  return out;
 }
 const signature=h=>base(h)?[h.mount||'',h.hands?.main?.catalogId||'',h.hands?.main?.grip||''].join('/'):'';
 return {key:pathKey,ids:{blisko:'p83-l1-0-0',dosiadanie:'p83-l1-0-1',cechy:'p83-l1-0-2',kulbaka:'p83-l3-1-0',jednoreczna:'p83-l6-2-0',dwureczna:'p83-l6-2-1',bolas:'p83-l12-3-0',przejmowanie:'p83-l12-3-1',sidla:'p83-l12-3-2',skok:'p83-l12-3-3',jezdzieckie:'p83-l17-4-0',mistrz:'p83-l17-4-1',grupowe:'p83-l23-5-0','nawalnica':'p83-l23-5-1'},apply,applyPetStats,applyPetSkills,automatic,markup,signature,isMounted,twoHanded,validate:()=>({})};
})();
