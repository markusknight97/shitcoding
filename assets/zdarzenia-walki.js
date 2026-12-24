'use strict';
// Zgłoszenia zdarzeń walki. Panel: Ruch, Szarża, Krytyk.
// Zgłoszenia sojusznika/celu nieprzytomnego lub martwego usunięte na polecenie użytkownika —
// efekty po upadku istoty (np. Empatyczny Gniew, Boski Obrońca, Wstrząsy wtórne) rozliczane ręcznie.
const WarcraftCombatEvents=(()=>{
 const names={move:'Ruch',charge:'Szarża',run:'Bieg',critical:'Krytyk'};
  function requirements(h,event,{jumpRun=false,taran=false,calculated}={}){const jump=event==='run'&&jumpRun&&WarcraftRaceDecisions.meta(h,'Odnóża skoczne'),ram=event==='charge'&&taran&&WarcraftBerserker.has(h,'Niezniszczalny Taran'),freeCharge=event==='charge'&&WarcraftWarrior.has(h,25,4)&&!!h.castingTurns?.uses?.['warrior:charge-free'],halves=freeCharge?0:jump?1:event==='move'?1:['charge','run'].includes(event)?2:0,stamina=(jump?3:['charge','run'].includes(event)?1:0)+(ram?1:0),reasons=[];if(event==='charge'&&!freeCharge){const reason=WarcraftTurnBudget.actionReason(h,'attack',calculated);if(reason)reasons.push(reason);}if(halves&&WarcraftTurnBudget.state(h).remaining<halves)reasons.push('Brak dostępnej tury (koszt: '+WarcraftTurnBudget.text(halves)+').');if(stamina&&(h.current.stamina||0)<stamina)reasons.push('Brak Kondycji (koszt: '+stamina+').');return {halves,stamina,reasons,jump,ram};}
 const selected=(h,l,id)=>WarcraftTalents.selected(h,l)?.id===id;
 const number=v=>Number.isFinite(v)?Math.max(0,Math.min(10000000,Math.floor(v))):0;
 function validate(raw){const cooldowns={};for(const [key,value]of Object.entries(raw?.cooldowns||{}).slice(0,100))if(/^[a-z0-9-]{1,100}$/.test(key))cooldowns[key]=number(value);return {clock:number(raw?.clock),cooldowns,effects:{monk:number(raw?.effects?.monk)},log:Array.isArray(raw?.log)?raw.log.filter(s=>typeof s==='string').slice(-8).map(s=>s.slice(0,500)):[]};}
   function report(h,c,event,{ability='',allowException=false,crusader=false,jumpRun=false,taran=false}={}){if(!names[event])return {ok:false,note:'Nieznane zdarzenie.'};if(typeof WarcraftMech!=='undefined'){const reason=WarcraftMech.restriction(h);if(reason&&!allowException)return {ok:false,note:reason};}if(event!=='critical'&&typeof WarcraftTitanHeir!=='undefined'&&WarcraftTitanHeir.block(h))return {ok:false,note:WarcraftTitanHeir.block(h)};if(event!=='critical'&&WarcraftMageDecisions.frozen(h)||event==='charge'&&WarcraftMageDecisions.attackBlocked(h))return {ok:false,note:'Lodowy Blok lub Lewitacja na sobie: ta akcja jest niedostępna.'};const req=requirements(h,event,{jumpRun,taran,calculated:c});if(req.reasons.length&&!allowException)return {ok:false,note:req.reasons.join(' ')};const s=h.combatEvents=validate(h.combatEvents),notes=[];
    if(['move','charge','run'].includes(event)){WarcraftPaladin.moved(h);const sunfarerNote=WarcraftSloncowierca?.move?.(h,c,event);if(sunfarerNote)notes.push(sunfarerNote);}
    WarcraftRaceFollowup.move(h,event);
   WarcraftCooking.startCombat(h,c,notes);
  if(req.halves){const turns=WarcraftCasting.validateTurns(h.castingTurns),old=turns.uses['turn:spent'];turns.uses['turn:spent']={turn:turns.turn,count:(old?.turn===turns.turn?old.count:0)+req.halves};h.castingTurns=turns;notes.push('Zużyto '+WarcraftTurnBudget.text(req.halves)+'.');}
   if(event==='charge'&&req.halves)WarcraftTurnBudget.recordAction(h,'attack');
    if(req.stamina){if((h.current.stamina||0)>=req.stamina){h.current.stamina-=req.stamina;notes.push('Zużyto '+req.stamina+' Kondycji.');}else notes.push('Za zgodą MG pominięto koszt brakującej Kondycji; dostępne punkty bez zmian.');}
    if(req.jump)notes.push('Odnóża skoczne: zasięg Biegu '+(c.stats.run+3)+' j. (+3), skok nad przeszkodami do 4 m.');
    if(req.ram)notes.push('Niezniszczalny Taran: Szarża zadaje dodatkowo 1d6 obrażeń — wynik kości i obrażenia na celu rozlicz ręcznie.');
    if(req.reasons.length)notes.push('Wyjątek zatwierdzony przez MG: '+req.reasons.join(' '));
    const foodNote=WarcraftCooking.sync(h);if(foodNote)notes.push(foodNote);
    const monkNote=WarcraftClericMonk.event(h,c,event);if(monkNote)notes.push(monkNote);
      const mageNote=WarcraftMage.event(h,c,event,ability);if(mageNote)notes.push(mageNote);
       if(event==='critical'){const fallenNote=WarcraftFallenSoldier.critical(h,c);if(fallenNote)notes.push(fallenNote);}
       if(event==='critical')WarcraftScrolls.critical(h);
      if(event==='critical'){const note=WarcraftWarlock.critical(h,c,ability);if(note)notes.push(note);}
       if(event==='critical'&&typeof WarcraftHumanNaga!=='undefined'){const note=WarcraftHumanNaga.critical(h);if(note)notes.push(note);}else if(event==='charge'&&typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.action(h);
       if(event==='critical')WarcraftHumanNaga.action(h,ability?WarcraftAbilityEffects.known(ability):undefined,c);
       if(event==='critical'){const racialNote=WarcraftRaces.critical(h,c);if(racialNote)notes.push(racialNote);}
  if(event==='move'&&selected(h,25,'Mnich:25:1')){s.effects.monk=1;notes.push('Podmuch wiatru: +1 Pancerza do początku następnej tury; +3% krytyka ataku podstawowego w tej turze.');}
    if(event==='critical'){
     const classNote=WarcraftClassBooks.critical(h,c,ability);if(classNote)notes.push(classNote);
    const paladinNote=WarcraftPaladin.critical(h,c,crusader);if(paladinNote)notes.push(paladinNote);
   const a=WarcraftAbilities.byId[ability];
   if(a&&selected(h,5,'Łowca:5:1')&&a.name==='Tajemny Strzał'){const before=h.current.energy;h.current.energy=Math.max(before,Math.min(c.stats.energy,before+2));notes.push('Duchowy Strzelec: zwrot '+(h.current.energy-before)+' Energii.');}
   if(a&&selected(h,20,'Mag:20:3')&&!WarcraftMageDecisions.energyLocked(h)){const before=h.current.energy;h.current.energy=Math.max(before,Math.min(c.stats.energy,before+2));notes.push('Obieg Many: zwrot '+(h.current.energy-before)+' Energii; krytyk nie zwiększa obrażeń zdolności.');}
   WarcraftCasting.reportCooldownEvent(h,c,'offensive-critical');
  }
   const warriorNote=WarcraftWarrior.event(h,event,c);if(warriorNote)notes.push(warriorNote);
   if(event==='charge'){WarcraftPaths.charge?.(h,c);const knightNote=WarcraftKnight.charge(h,c);if(knightNote)notes.push(knightNote);}
    if(event==='charge'){const gladiatorNote=WarcraftGladiator.charge(h,c);if(gladiatorNote)notes.push(gladiatorNote);}
    if(event==='charge'&&WarcraftWarSmith.has(h,'Dociążona zbroja'))notes.push('Dociążona zbroja: po trafieniu Szarżą cel ma −25 do najbliższej reakcji w tej lub kolejnej turze; rozlicz na celu.');
  if(event==='charge'&&c.warriorChargeDamageBonus)notes.push('Obrażenia Szarży: +'+c.warriorChargeDamageBonus+' z Prawdziwej/Pancernej Szarży; obrażenia na celu rozlicz ręcznie.');
  if(event==='charge')notes.push('Zgłoszono Szarżę. Trafienie, warunki celu i darmowe akcje rozlicz według talentów.');
  if(!notes.length)notes.push('Zgłoszono zdarzenie. Brak dodatkowego automatycznego rozliczenia dla obecnych wyborów; efekty warunkowe sprawdź w opisach.');
  const note=names[event]+': '+notes.join(' ');s.log.push(note);s.log=s.log.slice(-8);return {ok:true,note};
 }
 function advance(h,count){if(!h.combatEvents)return;h.combatEvents.clock=Math.min(10000000,h.combatEvents.clock+count);h.combatEvents.effects.monk=Math.max(0,h.combatEvents.effects.monk-count);}
 function endCombat(h){if(h.combatEvents){h.combatEvents.effects={monk:0};}WarcraftSloncowierca?.endCombat?.(h);}
 function apply(h,c){const s=h.combatEvents;if(!s)return c;let armor=0;
   if(s.effects.monk&&selected(h,25,'Mnich:25:1')){armor++;c.attacks.basic.criticalBonus=(c.attacks.basic.criticalBonus||0)+3;c.combatEventNotes='Podmuch wiatru: +3% krytyka ataku podstawowego, +1 Pancerza.';}
  if(armor){c.armorExact+=armor;c.armor=Math.floor(c.armorExact);}return c;
 }
 return {names,validate,report,advance,endCombat,apply,requirements};
})();
