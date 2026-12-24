'use strict';
// Zweryfikowane bonusy ścieżek. Wybory są przechowywane osobno od zakupów PU.
const WarcraftPathBonuses=(()=>{
 const key='Kapłan|Kapłan Uczty';
 const milestones=[
  {level:1,perks:[
   ['Uczta','zyskujesz dostęp do Księgi Kucharskiej. Otrzymuje zdolność „Podstawy Kuchni” i 2 przepisy 1-wszego kręgu z tejże księgi.'],
   ['Błogosławiony posiłek','podczas wspólnego posiłku, możesz wydać 1 Punkt Przygotowania, by zapewnić wszystkim obecnym przy posiłku „Błogosławieństwo Uczty” do końca dnia. Zapewnia ono potrojenie naturalnej regeneracji Życia i Kondycji, jak również zapewnia 1d4+1/5 poziomu Życia, Osłony i Kondycji w 4 turze walki.'],
   ['+3 STA, +2 SPT','']]},
  {level:3,choice:true,perks:[
   ['Pełny Brzuch','uleczenie celu objętego efektem twoich przepisów jest zwiększone o 1.'],
   ['Cieniste Owoce Morza','wydłuża czas działania Spowolnienia „Macek Pustki” o 1 turę i zwiększa obrażenia tej zdolności o 1.'],
   ['Nasycenie','pierwsze objęcie sojusznika Osłoną w turze generuje mu 1 Energii/Gniewu.']]},
  {level:7,choice:true,perks:[
   ['Spokój','pierwsze „Święte Słowo: Ukojenie” staje się darmową reakcją. Jeśli cel tej zdolności jest objęty efektem twoich przepisów, przywraca mu również 1d4 Życia i Energii.'],
   ['Dieta Oczyszczająca','sojusznik objęty efektem twoich przepisów może raz na godzinę jako darmowa akcja zdjąć z siebie 1 negatywny efekt.'],
   ['Modły Najedzonych','pierwsze w ciągu dnia użycie „Desperackiej Modlitwy” na sojuszniku objętym efektem twoich przepisów nie zużywa Punktu Przygotowania.']]},
  {level:10,conditional:true,talents:['Zawierzenie Światłu','Służba Dyscyplinarna','Objęcia Cieni'],perks:[
   ['Święte Słowo: Przejedzenie [„Zawierzenie Światłu”]','przywraca 2d6+1/10 STA Życia. Zapewnia dodatkowe 1d4 Życia jeśli cel nie jest głodny, oraz kolejne 1d4 jeśli jest objęty efektem z twoich przepisów. Nadmiar leczenia zmienia się w Osłonę, trwającą 2 tury. Można użyć raz na godzinę. [typ: natychmiastowe; Koszt: 5 Energii; Czas rzucania: darmowe; Zasięg: 12 j.; Szansa: UM]'],
   ['Słowo Mocy: Dokładka [„Służba Dyscyplinarna”]','zwiększasz obecne Osłony sojuszników w zasięgu o 1d8+1/10 STA. Jeśli sojusznik w zasięgu nie posiada aktywnej Osłony, zyskuje Osłonę o połowie tej wartości. Można użyć raz na godzinę. [typ: natychmiastowe, obszarowe (6); Koszt: 5 Energii; Czas rzucania: darmowe; Zasięg: 12 j.; Szansa: UM]'],
   ['Słowo Cienia: Głód [„Objęcia Cieni”]','wrogowie na obszarze muszą zdać test na „Wytrzymałość”. Jeśli go nie zdadzą, otrzymują karę -10 do wszystkich akcji. Jeśli cele były głodne, rzut na „Wytrzymałość” wykonują dwukrotnie i wybierają gorszy wynik. Efekt utrzymuje się do momentu zjedzenia jakiegokolwiek pokarmu. Nie działa na cele nie mogące odczuwać głodu. [typ: natychmiastowe, obszarowe (2); Koszt: 5 Energii; Czas rzucania: darmowe; Zasięg: 12 j.; Szansa: UM]']]},
  {level:16,perks:[['Święta Uczta','„Błogosławieństwo Uczty” zapewnia przy swojej aktywacji dodatkowy bonus z tabeli. Wybór święta uzależniony jest od bliskości jego daty w kalendarzu.']]},
  {level:20,perks:[['Faworyt Faworków','po rytualnym uzyskaniu „Błogosławieństwa Uczty”, efekty przepisu jaki spożyłeś stają się Aurą, obejmującą wszystkich sojuszników w zasięgu 20 j. oraz efekty twoich przepisów potrajają się.']]}
 ];
 const active=h=>h.className==='Kapłan'&&h.path==='Kapłan Uczty'&&h.level>=1;
 const recipes=()=>ABILITY_DATA.abilities.filter(a=>a.bookId==='cooking'&&a.circle===1&&a.kind==='przepis');
  function validate(raw){const source=raw?.[key],out=WarcraftPaths.validate(raw);if(!source||typeof source!=='object')return out;const saved={},seen=new Set();for(const m of milestones.filter(m=>m.choice))if(m.perks.some(p=>p[0]===source[m.level]))saved[m.level]=source[m.level];if(milestones.find(m=>m.conditional).talents.includes(source.specialization))saved.specialization=source.specialization;saved.recipes=[0,1].map(i=>{const id=source.recipes?.[i];if(typeof id!=='string'||seen.has(id)||!recipes().some(a=>a.id===id))return '';seen.add(id);return id;});out[key]=saved;return out;}
  function grants(h){if(!active(h))return WarcraftPaths.grants(h);return ['cooking:1:podstawy-kuchni',...(validate(h.pathBonuses)[key]?.recipes||[]).filter(Boolean)];}
  const specialization=milestones.find(m=>m.conditional);
  const abilities=specialization.perks.map(([title,text],i)=>({id:'feast-specialization-'+i,name:title.split(' [')[0],text:title+' – '+text,page:116,kind:'aktywna',types:['natychmiastowe',...(i?['obszarowe ('+(i===1?6:2)+')']:[])],casting:'darmowe',energyCost:5,range:12,chance:'UM'}));
  const byId=Object.fromEntries(abilities.map(a=>[a.id,a]));
  function selectedAbility(h){if(!active(h))return null;const talent=WarcraftTalents.selected(h,10),index=specialization.talents.findIndex(t=>t.toLocaleLowerCase('pl')===talent?.name.toLocaleLowerCase('pl'));return abilities[index]||null;}
   return {key,milestones,active,recipes,validate,grants,abilities,byId,selectedAbility,attributes:h=>active(h)?{STA:3,SPT:2}:WarcraftPaths.totals(h).attributes};
})();
