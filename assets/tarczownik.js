'use strict';
// Ścieżka Tarczownika (Paladyn, str. 79) i Księga Tarczownika (str. 469–473).
// Automatyzacja obejmuje wyłącznie stałe reguły: dostęp do księgi, darmowe zdolności,
// „Dotyk światła”, +1 PU, „Ciało i duch”, talent „Tarcza to życie”, progi Wigor
// (Obciążenie i maksymalne Życie) oraz bliźniacze tarcze (Blok i prędkość ruchu).
// Efekty zależne od zdarzeń przy stole (blok, szarża, sojusznicy, ładunki) pozostają ręczne.
const WarcraftTarczownik=(()=>{
 const pathKey='Paladyn|Tarczownik';
 const wigorId='shieldbearer:3:wigor-tarczownika',dualId='shieldbearer:1:niegodziwe-narzedzia-dwie-tarcze-sprawiedliwosci';
 const giftIds=['shieldbearer:1:niegodziwe-narzedzia-wielka-tarcza-opieki',dualId];
 const base=h=>!!h&&h.className==='Paladyn'&&h.path==='Tarczownik';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const shieldPathOwned=h=>(h.abilityState?.purchases||[]).includes('shieldbearer:2:sciezka-tarczy');
 const gifts=giftIds.slice();
 function validate(raw){
  const out={};
  if(giftIds.includes(raw?.shieldGift))out.shieldGift=raw.shieldGift;
  return out;
 }
 // „Droga wyrozumiałości”: jedno z dwóch „Niegodziwych narzędzi” jest darmowe.
 // „Podstawy obrony” pochodzą z PATH_GRANTS (granty-sciezek.js).
 function grants(h){
  if(!base(h)||!has(h,'Droga wyrozumiałości'))return [];
  const gift=h.pathBonuses?.[pathKey]?.shieldGift;
  return giftIds.includes(gift)?[gift]:[];
 }
 // „Tarcza to życie” (talent Tarczownika, str. 473) otwiera III krąg Księgi Tarczownika.
 function circleThree(h){
  return base(h)&&shieldPathOwned(h)&&WarcraftTalents.selected(h,10)?.id==='Paladyn:10:tarczownik-1';
 }
 // Wigor Tarczownika (str. 472): 40 STA — +3 Obciążenia; 55 STA — +2 maks. Życia.
 // Liczone przed pochodnymi statystykami, aby nadmiar wagi i próg śmierci były aktualne.
 function stats(h,a){
  if(!base(h)||!circleThree(h)||!(h.abilityState?.purchases||[]).includes(wigorId))return {};
  const sta=Number(a?.STA)||0,out={};
  if(sta>=40)out.load=3;
  if(sta>=55)out.hp=2;
  return out;
 }
 // „Ciało i duch” (str. 79): STA rośnie o 1/5 końcowego SPT.
 function attributes(h,a){
  if(!base(h)||!has(h,'Ciało i duch'))return {};
  const bonus=Math.floor((Number(a?.SPT)||0)/5);
  return bonus>0?{STA:bonus}:{};
 }
 function shieldList(h){
  try{return WarcraftWeapons.active(h.hands,h).map(([,it])=>WarcraftWeapons.catalog[it.catalogId]).filter(c=>c?.kind==='shield');}
  catch{return [];}
 }
 function apply(h,c){
  if(!base(h))return c;
  // Pełny stan zdolności liczymy dopiero, gdy build faktycznie może korzystać
  // z Wigor lub bliźniaczych tarcz — calculate nie płaci tego kosztu bez potrzeby.
  const purchases=h.abilityState?.purchases||[];
  if(!purchases.includes(wigorId)&&!purchases.includes(dualId)&&h.pathBonuses?.[pathKey]?.shieldGift!==dualId)return c;
  const state=WarcraftAbilities.state(h,c),owned=state.owned;
  // Wigor Tarczownika (str. 472): wartości dodane wcześniej przez WarcraftPaths.abilityStats;
  // tutaj tylko opis źródła, bez podwójnego naliczania.
  if(owned.has(wigorId)){
   const bonus=stats(h,c.a);
   if(bonus.load)c.talentNotes.load=(c.talentNotes.load||'')+' Wigor Tarczownika (str. 472): +3 (40 STA).';
   if(bonus.hp)c.talentNotes.hp=(c.talentNotes.hp||'')+' Wigor Tarczownika (str. 472): +2 (55 STA).';
  }
  // „Dwie tarcze sprawiedliwości” (str. 469): Blok = średnia obu tarcz +5%;
  // „Ciężar Tarcz, Lekkość Serca” (str. 79): +1/+1/+2 do Ruchu/Szarży/Biegu.
  if(owned.has(dualId)){
   const shields=shieldList(h);
   if(shields.length>=2){
    const maximum=Math.max(...shields.map(s=>Number(s.block)||0));
    const average=shields.reduce((sum,s)=>sum+(Number(s.block)||0),0)/shields.length;
    const delta=average+5-maximum;
    if(delta&&Number.isFinite(c.handTotals?.block)){
     c.handTotals.block+=delta;
     c.paladinBlockSource=[c.paladinBlockSource,'Dwie tarcze sprawiedliwości: średnia Bloku obu tarcz +5% (str. 469)'].filter(Boolean).join('; ');
    }
    if(has(h,'Ciężar Tarcz, Lekkość Serca')){
     c.stats.move+=1;c.stats.charge+=1;c.stats.run+=2;
     c.talentNotes.move=(c.talentNotes.move||'')+' Ciężar Tarcz, Lekkość Serca (str. 79): +1 (2 tarcze).';
     c.talentNotes.charge=(c.talentNotes.charge||'')+' Ciężar Tarcz, Lekkość Serca (str. 79): +1 (2 tarcze).';
     c.talentNotes.run=(c.talentNotes.run||'')+' Ciężar Tarcz, Lekkość Serca (str. 79): +2 (2 tarcze).';
    }
   }
  }
  return c;
 }
 // „Dotyk światła” (str. 79): zasięg zdolności Księgi Światła = „dotyk”, koszt Energii −1.
 function effective(a,h,c,text){
  if(!base(h)||!has(h,'Dotyk światła')||a?.bookId!=='pal-light')return text;
  let changed=false,out=text;
  out=out.replace(/^(Zasięg:)[^\n]*/m,(_,label)=>{changed=true;return label+' dotyk';});
  out=out.replace(/^(Koszt:)\s*(\d+)\s+Energii/m,(_,label,value)=>{changed=true;return label+' '+Math.max(0,Number(value)-1)+' Energii';});
  if(changed)out+='\nDotyk światła (str. 79): zasięg zdolności z Księgi Światła zmniejszony do „dotyk”, koszt Energii obniżony o 1.';
  return out;
 }
 function note(h){
  if(!base(h))return '';
  const notes=[];
  if(has(h,'Postawa defensywna'))notes.push('Postawa defensywna: akcja defensywna kosztuje 0,5 tury (rozliczaj w puli tur).');
  if(has(h,'Zakaz agresji'))notes.push('Zakaz agresji: +1 reakcja po akcji defensywnej, ale brak akcji ofensywnych w najbliższej turze i brak ataków okazji — rozliczaj ręcznie.');
  if(has(h,'Nieugięta wola'))notes.push('Nieugięta wola: odporność na Strach i połowa dystansu przemieszczenia przez wrogów — rozliczaj ręcznie.');
  return notes.join(' ');
 }
 return {key:pathKey,gifts,validate,grants,circleThree,stats,attributes,apply,effective,note};
})();
