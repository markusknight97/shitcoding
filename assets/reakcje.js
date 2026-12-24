'use strict';
// Limit na turę, nie licznik zużycia. Darmowe i czasowe reakcje opisujemy osobno.
const WarcraftReactions=(()=>{
  function state(h,c){
   if(WarcraftBerserker.raging(h))return {total:0,sources:['Niepohamowany szał: zakaz wszystkich reakcji'],notes:['Nie możesz wykonywać również darmowych reakcji.']};
   let total=1;const sources=['1 bazowa reakcja na turę (str. 9)'],notes=[],perks=WarcraftPaths.perks(h),has=name=>perks.some(p=>p.name===name);
   if(WarcraftRogue.timed(h,WarcraftRogue.ids.defense)) {total++;sources.push('+1 Postawa defensywna');}
  const add=(name,penalty=0)=>{total++;sources.push('+1 '+name+(penalty?' — szansa tej dodatkowej reakcji −'+penalty:''));};
  if(h.className==='Mag'&&h.path==='Magiczne Ostrze'){
   const offEmpty=h.hands.off.catalogId==='none'&&WarcraftWeapons.hands(h.hands.main)!==2||h.hands.main.catalogId==='none'&&WarcraftWeapons.hands(h.hands.off)===1&&['melee','thrown'].includes(WarcraftWeapons.catalog[h.hands.off.catalogId]?.kind);
   if(has('Jednoręczność')&&offEmpty)add('Jednoręczność (druga dłoń wolna)',15);
   if(has('Reakcja tajemna'))add('Reakcja tajemna',25);
  }
    if(h.className==='Wojownik'&&h.path==='Pogromca'&&has('Wilk Morski'))add('Wilk Morski');
     if(WarcraftWarriorFurther.leather(h))add('Barbarzyńca');
     const runeReactions=WarcraftFallenTalents.extraReactions(h);if(runeReactions){total+=runeReactions;sources.push('+'+runeReactions+' Runa Popielnego Lodowca — opłacone nadliczbowe reakcje w tej turze');}
     const deathKnightReactions=typeof WarcraftDeathKnight!=='undefined'?WarcraftDeathKnight.extraReactions(h):0;if(deathKnightReactions){total+=deathKnightReactions;sources.push('+'+deathKnightReactions+' Runa Popielnego Lodowca — nadliczbowe reakcje w tej turze (str. 78)');}
   if(WarcraftTalents.selected(h,25)?.id==='Szaman:25:2'&&WarcraftTalents.shamanMasteries(h).length===1&&WarcraftTalents.specializationBook(h)==='shaman-air')add('Wybraniec Władcy Żywiołów — Al’Akir (str. 352)');
  if(WarcraftWarriorBooks.stance(h,WarcraftWarriorBooks.ids.defense,c.warriorBooks?.known))add('Stan Obronny (str. 259)');
   const skills=c.skillState.skills;
   if(h.race==='Jinyu'&&h.subrace==='Ankoanie'&&Number(h.current.hp)<c.stats.hp/3)add('Walczący o przetrwanie (str. 42)');
  if(skills.parry.rank>=3)notes.push('Parada (3): pierwsza Parada w każdej turze jest darmowa — nie zużywa limitu reakcji.');
  if(skills.dodge.rank>=3)notes.push('Unik (3): pierwszy Unik w każdej turze jest darmowy — nie zużywa limitu reakcji.');
  if(skills.perception.rank>=3)notes.push('Spostrzegawczość (3): +1 reakcja w pierwszych 2 turach walki (poza stałym limitem powyżej).');
  if(c.handTotals.block>0)notes.push('Blok jest darmową reakcją i nie zużywa limitu.');
  return {total,sources,notes};
 }
 return {state};
})();
