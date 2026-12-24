'use strict';
// Wyłącznie zdarzenia: bez naliczania zasobów podczas calculate/render.
const WarcraftTime=(()=>{
 let calculate;
 const turns=h=>WarcraftCasting.validateTurns(h.castingTurns);
 const put=(h,key,count=1)=>{h.castingTurns=turns(h);h.castingTurns.uses[key]={turn:h.castingTurns.turn,count};};
 const del=(h,key)=>{delete h.castingTurns?.uses?.[key];};
 const selected=(h,level,name)=>h.className==='Druid'&&WarcraftTalents.selected(h,level)?.name===name;
      const timed={
       'scroll:crit':{label:'Ciało i Umysł — +4% krytyka'},
       'scroll:melee':{label:'Magia i miecz — premia do ataków podstawowych'},
       'wild:strength':{label:'Bestialska Siła — ataki podstawowe poza formą zwierzęcą'},
      'smith-work:anti-magic':{label:'Runy antymagiczne — +2 Odporności na Magię'},
      'racial-escape':{duration:1,label:'Mistrzowie Ucieczki — nie wywołujesz ataków okazji w tej turze'},
      'berserker:rampage':{label:'Niepohamowany szał — Gniew ×2, krytyk +10%, zakaz wszystkich reakcji'},
    'class:eclipse':{label:'Zaćmienie — wzmocnione zaklęcia; podtrzymanie ręcznym przyciskiem'},
    'class:hope':{label:'Pieśń Nadziei — minimum szansy reakcji i własne leczenie d4'},
    'class:song':{label:'Pieśń Chi-Ji — chmura mgły'},
    'class:claw-armor':{label:'Pazur — Pancerz do końca kolejnej tury'},
    'class:pontiff':{label:'Pontyfikat — następne Porażenie krótsze o 0,5 tury'},
    'class:shield':{label:'Własna Osłona — wygaśnie automatycznie'},
    'class:aim':{label:'Celowanie — następny właściwy atak / strzał +10'},
    'paladin:wrath':{label:'Światło Gniewu — leczenie sojuszników w 10 j. rozlicz ręcznie, do końca tej tury'},
    'paladin:defender':{label:'Niezachwiany obrońca — +2 Pancerza'},
    'paladin:signs':{label:'Świetliste Znaki — +1 Pancerza'},
    'pal-protection:2:niezachwiana-wiara':{label:'Niezachwiana Wiara — dodatkowy Pancerz'},
    'pal-protection:3:ochrona-przed-falszywymi-bogami':{duration:2,label:'Ochrona przed fałszywymi bogami — dodatkowa Odporność na Magię'},
    'pal-light:3:swiete-uniesienie':{duration:3,label:'Święte Uniesienie — +30 zakresu krytycznego zdolności leczących (nie ataków)'},
   'warrior:calm':{duration:1,label:'Śmiertelnie Spokojny — koszt Gniewu 0'},
   'warrior:position':{duration:1,label:'Utrzymanie Pozycji — Ochrona (7), pod warunkiem zgłoszenia ruchów'},
   'druid-feral:2:tarcza-zywej-kory':{duration:2,label:'Tarcza Żywej Kory — Osłonę rozlicz ręcznie'},
   'druid-feral:3:dzika-regeneracja':{duration:3,label:'Dzika Regeneracja — automatyczne 10% maks. Życia na początku tury'},
   'priest-shadow:1:zanikanie':{label:'Zanikanie — +1 Pancerza; następne ukrycie rozlicz ręcznie'},
   'monk-mist:2:ki-otoczenia':{label:'Ki otoczenia — dodatkowy krytyk do końca następnej tury'},
  'druid-balance:3:przejscie-fazowe':{duration:1,label:'Przejście Fazowe'},
  'druid-balance:3:tajemna-szczelina':{duration:5,label:'Tajemna Szczelina'},
  'warlock:shield':{label:'Osłona Czarnoksiężnika — wygaśnie automatycznie'},
  'warlock:chant-curse':{duration:5,label:'Klątwa Inkantacji — 1 obrażeń prawdziwych na początku tury'},
  'warlock:spectre':{duration:5,label:'Upiorna Osobliwość — pytanie na koniec tury'}
 };
    function activeEffects(h){const s=turns(h),effects=Object.entries(s.uses).filter(([key,v])=>key.startsWith('time:')&&s.turn<v.turn+v.count&&WarcraftWarriorBooks.effectVisible(h,key)&&WarcraftDragonChampion.effectVisible(h,key)&&!(key==='time:warrior:calm'&&!WarcraftWarrior.has(h,25,2))&&!(key==='time:warrior:position'&&!WarcraftWarrior.has(h,15,2))).map(([key,v])=>({key,label:timed[key.slice(5)]?.label||WarcraftMage.effectLabel(key)||WarcraftDragonChampion.effectLabel(key,h)||WarcraftWarriorBooks.effectLabel(key,h)||WarcraftRaceChapter.effectLabel(key)||WarcraftWarriorFurther.effectLabel(key)||key.slice(5),remaining:WarcraftWarriorBooks.effectRemaining(key,v.turn+v.count-s.turn)}));for(const [key,label]of [['druid:blink-protection','Ochrona po Błysku'],['druid:iron','Żelaznokora skóra']])if(s.uses[key]?.turn===s.turn)effects.push({key,label,remaining:1});return effects.concat(WarcraftMageDecisions.timeEffects(h));}
   function regenerationBlocked(h){return !!h.castingTurns?.uses?.['state:no-energy-regeneration']||WarcraftMageDecisions.blocked(h)||WarcraftWarlock.blocked(h);}
   function regenerate(h,amount=1){WarcraftScrolls.regenerate(h,amount);WarcraftMech.restore(h,amount);if(WarcraftKnight.active(h))WarcraftKnight.restore(h,amount);if(h.className==='Wojownik'&&h.path==='Karczemny Awanturnik')WarcraftWarriorFurther.restore(h,amount);if(h.className==='Wojownik'||regenerationBlocked(h))return;const maximum=calculate(h).stats.energy,before=Number(h.current.energy)||0,extra=typeof WarcraftWybraniec!=='undefined'?WarcraftWybraniec.regeneration?.(h)||0:0;h.current.energy=Math.max(before,Math.min(maximum,before+amount+extra));}
  function clampFormLife(h,before){if(typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.constellar(h))return;const after=calculate(h).stats.hp,current=Number(h.current.hp)||0;h.current.hp=Math.min(after,current+Math.max(0,after-before));}
 function upkeep(h,phase,messages){const form=WarcraftTransformations.profile(h);if(!form?.upkeep||(form.upkeepPhase||'start')!==phase)return;
  const entries=Object.entries(form.upkeep);if(entries.some(([key,cost])=>(Number(h.current[key])||0)<cost)){const before=calculate(h).stats.hp;h.transformation=null;clampFormLife(h,before);messages.push('Brak zasobów na podtrzymanie '+form.name+'. Zakończono transformację; nie pobrano żadnego kosztu.');return;}
  for(const [key,cost]of entries){h.current[key]-=cost;if(key==='energy')WarcraftDruid.spend(h,cost);}
 }
  function nextTurn(h,{combat=true}={}){const messages=[];
    const fallenBlock=combat?WarcraftFallenSoldier.advanceReason(h):'';if(fallenBlock)return {turn:turns(h).turn,blocked:true,messages:[fallenBlock]};
    const racialBlock=combat&&typeof WarcraftHumanNaga!=='undefined'?WarcraftHumanNaga.blockReason(h):'';if(racialBlock)return {turn:turns(h).turn,blocked:true,messages:[racialBlock]};
    const chapterBlock=combat?WarcraftRaceChapter.block(h):'';if(chapterBlock)return {turn:turns(h).turn,blocked:true,messages:[chapterBlock]};
   const titanBlock=combat&&typeof WarcraftTitanHeir!=='undefined'?WarcraftTitanHeir.block(h):'';if(titanBlock)return {turn:turns(h).turn,blocked:true,messages:[titanBlock]};
    if(combat)WarcraftMage.touch(h);
    if(combat)WarcraftRaceReports.beforeTurn(h);
   if(combat)WarcraftCooking.startCombat(h,calculate(h),messages,{deferCake:true});
   if(combat)WarcraftClassBooks.advance(h,1);
  if(combat)WarcraftStardust.nextTurn(h);
   if(combat){WarcraftBerserker.endTurn(h);WarcraftGladiator.endTurn(h,calculate(h),messages);WarcraftPaladin.endTurn(h,calculate(h));WarcraftWarriorBooks.endTurn(h,calculate(h),messages);WarcraftClericMonk.endTurn(h,calculate(h));}
     WarcraftClassBooks.endTurn(h,calculate(h));upkeep(h,'end',messages);WarcraftDruid.endTurn(h);
      WarcraftWarriorFurther.endTurn(h,calculate(h),messages);
      if(combat)WarcraftFallenSoldier.endTurn(h,calculate(h),messages);
     WarcraftMageDecisions.endTurn(h);
      WarcraftRaceChapter.endTurn(h,calculate(h),messages);
      if(combat)WarcraftRaceDecisions.endTurn(h,calculate(h),messages);
     const previousLife=calculate(h).stats.hp,s=turns(h),healing=s.uses['time:druid-feral:3:dzika-regeneracja'];s.turn=Math.min(1000000,s.turn+1);h.castingTurns=s;WarcraftMageDecisions.advance(h,1);
      if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.advance(h,1);
      WarcraftRaceChapter.advance(h,1);
     if(typeof WarcraftTitanHeir!=='undefined')WarcraftTitanHeir.advance(h,1,{combat});
   WarcraftRogue.startTurn(h,calculate(h));
   if(h.transformation&&!WarcraftTransformations.current(h)){h.transformation=null;clampFormLife(h,previousLife);}
   const restored=WarcraftDruid.startTurn(h,calculate(h),healing);if(restored)messages.push('Dzika Regeneracja: +'+restored+' Życia.');
  for(const [key,v]of Object.entries(s.uses))if(key.startsWith('time:')&&s.turn>=v.turn+v.count){delete s.uses[key];if(key.endsWith('tarcza-zywej-kory'))messages.push('Tarcza Żywej Kory wygasła. Pozostałą Osłonę z tej zdolności usuń ręcznie.');}
   WarcraftCompanions.advance(h,1);WarcraftCombatEvents.advance(h,1);
    WarcraftBerserker.startTurn(h);
     WarcraftWarriorFurther.startTurn(h,calculate(h),combat,messages);
      WarcraftWildBarbarian.startTurn(h,calculate(h),combat,messages);
      WarcraftFallenSoldier.startTurn(h,calculate(h),combat,messages);
    regenerate(h);WarcraftRaceChapter.appetite(h,calculate(h),combat,messages);upkeep(h,'start',messages);WarcraftPaladin.mountUpkeep(h,messages);
      WarcraftClassBooks.startTurn(h,calculate(h),messages);
       WarcraftRaceChapter.startTurn(h,calculate(h),combat,messages);
       if(combat)WarcraftRaceReports.start(h,messages);
     WarcraftWarlock.startTurn(h,messages);
     if(typeof WarcraftWarlockDecisions!=='undefined')WarcraftWarlockDecisions.startTurn(h,messages);
   if(combat){WarcraftWarrior.nextTurn(h,messages);WarcraftWarriorBooks.startTurn(h,calculate(h),messages);}
    WarcraftCooking.nextTurn(h,calculate(h),{combat},messages);
     if(combat)WarcraftFeastBlessing.nextTurn(h);
     if(combat&&typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.startTurn(h);
  if(!WarcraftTransformations.profile(h)?.animal||h.current.hp<=0)del(h,'state:wild-renewal');
  return {turn:s.turn,messages};
 }
   function endCombat(h,{hours=0,minutes=0,finishCombat=true,newDay=false}={}){
    if(!Number.isInteger(hours)||!Number.isInteger(minutes)||hours<0||minutes<0||hours>168||minutes>59)throw new Error('Podaj całkowite godziny (0–168) i minuty (0–59).');
      h.castingTurns=turns(h);
      if(newDay)WarcraftRaceReports.finish(h,true);
     const chapterTargetClock=WarcraftRaceChapter.saved(h).clock+(hours*60+minutes)*10;
    if(finishCombat)for(const a of WarcraftSourceAbilities.owned(h))if(a.name==='Forma z kamienia')del(h,'time:'+a.id);
   const elapsed=hours*60+minutes,messages=[],mageTargetClock=WarcraftMageDecisions.saved(h).clock+elapsed*10,racialTargetClock=typeof WarcraftHumanNaga!=='undefined'?WarcraftHumanNaga.clock(h)+elapsed*10:0,titanTargetClock=typeof WarcraftTitanHeir!=='undefined'?WarcraftTitanHeir.saved(h).clock+elapsed*10:0;
    if(finishCombat){
     WarcraftRaceReports.finish(h,false);
     WarcraftRaceDecisions.finish(h);
     WarcraftFeastBlessing.finishCombat(h);
     if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.finishCombat(h);
    for(const key of ['correlation','next-moon','next-sun','influence','shadow-attack','basic-focus','compost'])del(h,'druid:'+key);
    for(const key of ['stardust:healing','stardust:true-damage'])del(h,key);
    const s=turns(h);for(const key of Object.keys(s.uses))if(key.startsWith('combat:')||key==='turn:nonfree')delete s.uses[key];h.castingTurns=s;
   }
  // Czas dotyczy tego zgłoszenia końca walki, nie sumy poprzednich zgłoszeń.
  if(elapsed>=10&&h.stardust)h.stardust.current=0;
  let remaining=elapsed*10;
    while(remaining>0&&(WarcraftClassBooks.get(h,'class:cloud')||WarcraftTransformations.profile(h)?.upkeep||WarcraftPaladin.hasMount(h)||activeEffects(h).length||h.castingTurns.uses['druid:energy-spent']||(h.companions||[]).some(r=>r.remaining!==null&&!WarcraftFallenSoldier.squire(h,r)))){
     if((h.companions||[]).some(r=>r.source===WarcraftWarlock.ids.eye)){const step=nextTurn(h,{combat:false});messages.push(...step.messages);remaining--;continue;}
    const form=WarcraftTransformations.profile(h);
    if(!form&&!WarcraftClassBooks.get(h,'class:cloud')&&!WarcraftPaladin.hasMount(h)&&!h.castingTurns.uses['druid:energy-spent']&&!(h.companions||[]).some(r=>r.remaining!==null&&!WarcraftFallenSoldier.squire(h,r))&&activeEffects(h).every(e=>e.key.startsWith('mage-detail:'))){const steps=WarcraftMageDecisions.fastForward(h,remaining,calculate(h),regenerationBlocked(h));if(steps){WarcraftCompanions.advance(h,steps);WarcraftCombatEvents.advance(h,steps);const state=turns(h);state.turn=Math.min(1000000,state.turn+steps);h.castingTurns=state;remaining-=steps;continue;}}
    if(WarcraftClassBooks.get(h,'class:cloud')&&!form&&!activeEffects(h).length&&!WarcraftPaladin.hasMount(h)&&(h.castingTurns.uses['druid:energy-spent']?.count||0)<3){const blocked=regenerationBlocked(h),steps=blocked?Math.min(remaining,Math.max(0,h.current.energy)):remaining;if(steps>0){if(blocked)h.current.energy-=steps;else h.current.energy-=Math.min(steps,Math.max(0,h.current.energy-calculate(h).stats.energy));WarcraftCompanions.advance(h,steps);WarcraftCombatEvents.advance(h,steps);const state=turns(h);state.turn=Math.min(1000000,state.turn+steps);state.uses['druid:energy-spent']={turn:state.turn,count:1};h.castingTurns=state;remaining-=steps;continue;}}
    if(!WarcraftClassBooks.get(h,'class:cloud')&&!form&&!activeEffects(h).length&&!h.castingTurns.uses['druid:energy-spent']&&(!WarcraftPaladin.hasMount(h)||h.className!=='Druid')){
    const mounted=WarcraftPaladin.hasMount(h),expiry=Math.min(Infinity,...(h.companions||[]).filter(r=>r.remaining>0&&!WarcraftFallenSoldier.squire(h,r)).map(r=>r.remaining)),steps=Math.min(remaining,mounted?Math.max(0,expiry-1):expiry);
    // Turę wygaśnięcia innego przywołania rozliczamy zwyczajnie: zwolniona
    // rezerwacja Energii musi poprzedzać regenerację i podtrzymanie wierzchowca.
    if(steps>0){if(mounted)WarcraftPaladin.mountPassage(h,steps,calculate(h).stats.energy,h.className!=='Wojownik'&&!regenerationBlocked(h),messages);else regenerate(h,Math.max(0,steps-1));WarcraftCompanions.advance(h,steps);WarcraftCombatEvents.advance(h,steps);if(!mounted)regenerate(h,1);const state=turns(h);state.turn=Math.min(1000000,state.turn+steps);h.castingTurns=state;remaining-=steps;continue;}
   }
   // Stabilne podtrzymanie równoważy regenerację. Przeskakujemy identyczne tury,
   // ale nigdy próg braku Kondycji ani chwilę wygaśnięcia efektu.
   const start=(form?.upkeepPhase||'start')==='start',spent=h.castingTurns.uses['druid:energy-spent'];
    if(!WarcraftClassBooks.get(h,'class:cloud')&&form?.upkeep?.energy===1&&regenerationBlocked(h)&&!WarcraftPaladin.hasMount(h)&&!activeEffects(h).length&&(!spent||spent.count<3)){
    const steps=Math.min(remaining,Math.floor(Math.max(0,h.current.energy)),form.upkeep.stamina?Math.floor(h.current.stamina/form.upkeep.stamina):remaining);
    if(steps>0){const state=turns(h);state.turn=Math.min(1000000,state.turn+steps);h.current.energy-=steps;h.current.stamina-=steps*(form.upkeep.stamina||0);if(start)state.uses['druid:energy-spent']={turn:state.turn,count:1};else delete state.uses['druid:energy-spent'];h.castingTurns=state;WarcraftCompanions.advance(h,steps);WarcraftCombatEvents.advance(h,steps);remaining-=steps;continue;}
   }
    if(!WarcraftClassBooks.get(h,'class:cloud')&&form?.upkeep?.energy===1&&!regenerationBlocked(h)&&!WarcraftPaladin.hasMount(h)&&!activeEffects(h).length&&(!spent||spent.count<3)&&h.current.energy>=(start?0:1)&&h.current.energy<calculate(h).stats.energy){
    const steps=Math.min(remaining,form.upkeep.stamina?Math.floor(h.current.stamina/form.upkeep.stamina):remaining);
    if(steps>0){const state=turns(h);state.turn=Math.min(1000000,state.turn+steps);h.current.stamina-=steps*(form.upkeep.stamina||0);if(start)state.uses['druid:energy-spent']={turn:state.turn,count:1};else delete state.uses['druid:energy-spent'];h.castingTurns=state;WarcraftCompanions.advance(h,steps);WarcraftCombatEvents.advance(h,steps);remaining-=steps;continue;}
   }
   const step=nextTurn(h,{combat:false});messages.push(...step.messages.filter(m=>!m.startsWith('Dzika Regeneracja:')));remaining--;
  }
  if(remaining){WarcraftCompanions.advance(h,remaining);WarcraftCombatEvents.advance(h,remaining);regenerate(h,remaining);const life=calculate(h).stats.hp,state=turns(h);state.turn=Math.min(1000000,state.turn+remaining);h.castingTurns=state;const before=h.transformation;WarcraftTransformations.sync(h);if(before&&!h.transformation)clampFormLife(h,life);}
  // Kondycja regeneruje się 1 punkt na minutę odpoczynku — wyłącznie poza walką.
  // 10 tur walki (1 minuta walki) nie daje regeneracji; liczę wyłącznie wpisany czas po walce.
  if(elapsed){const staminaMax=calculate(h).stats.stamina,currentStamina=Number(h.current.stamina)||0;if(staminaMax>currentStamina){const restored=Math.min(staminaMax,currentStamina+Math.floor(elapsed))-currentStamina;h.current.stamina=currentStamina+restored;messages.push('Kondycja: regeneracja 1 punktu na minutę odpoczynku — przywrócono '+restored+' (maksimum '+staminaMax+').');}}
   // Reset numeracji walki nie skraca długich timerów; zachowujemy czas pozostały.
     if(finishCombat){
       const persistent={},state=turns(h),c=calculate(h);
        for(const [key,value]of Object.entries(state.uses))if(key.startsWith('time:')){
           if(key==='time:warrior-further:fate')continue;
           if(key==='time:wild:strength')continue;
         const remaining=value.turn+value.count-state.turn;if(remaining<=10)continue;
         const id=key.slice(5),ability=WarcraftAbilityEffects.known(id);
         if(ability&&/do końca walki/i.test(ability.text))continue;
         persistent[key]={turn:1,count:remaining};
         if(!ability&&state.uses[id])persistent[id]={turn:1,count:state.uses[id].count};
         if(ability){const info=WarcraftCasting.cooldownInfo(ability,h,c);if(info.remaining>0)persistent['cooldown:'+id]={turn:1,count:info.remaining};}
       }
       for(const ability of WarcraftSourceAbilities.owned(h))if(ability.sourceTag==='Rasowe'&&ability.kind.includes('aktywna')){const info=WarcraftCasting.cooldownInfo(ability,h,c);if(info.interval>10&&info.remaining>0)persistent['cooldown:'+ability.id]={turn:1,count:info.remaining};}
           const kept={...WarcraftClassBooks.finishCombat(h),...WarcraftMage.finishCombat(h,c),...WarcraftWarlock.finishCombat(h),...WarcraftRaceChapter.finishCombat(h),...WarcraftKnight.finishCombat(h),...WarcraftBerserker.finishCombat(h),...WarcraftWarriorFurther.finishCombat(h),...WarcraftWildBarbarian.finishCombat(h),...WarcraftFallenSoldier.finishCombat(h),...(typeof WarcraftDeathKnight!=='undefined'?WarcraftDeathKnight.finishCombat(h):{}),...WarcraftScrolls.finishCombat(h),...persistent};h.castingTurns={turn:1,uses:kept};WarcraftCombatEvents.endCombat(h);
     }
   WarcraftWarriorBooks.outside(h,calculate(h),elapsed,messages,{finishCombat});
     WarcraftClassBooks.outside(h,elapsed);
     WarcraftRaceChapter.outside(h,elapsed);
     WarcraftMage.outside(h,elapsed);
     WarcraftWarlock.outside(h,elapsed);
    WarcraftMageDecisions.advance(h,Math.max(0,mageTargetClock-WarcraftMageDecisions.saved(h).clock));
     WarcraftCooking.outside(h,elapsed*10,finishCombat);
      if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.advance(h,Math.max(0,racialTargetClock-WarcraftHumanNaga.clock(h)));
      WarcraftRaceChapter.advance(h,Math.max(0,chapterTargetClock-WarcraftRaceChapter.saved(h).clock));
     if(typeof WarcraftTitanHeir!=='undefined')WarcraftTitanHeir.advance(h,Math.max(0,titanTargetClock-WarcraftTitanHeir.saved(h).clock));
      if(newDay){messages.push(WarcraftDailyLimits.newDay(h));WarcraftRaceFollowup.newDay(h);WarcraftRaceDecisions.newDay(h);}
      if(finishCombat)WarcraftGladiator.endCombat(h,calculate(h),messages);
   return {turn:turns(h).turn,messages:[...new Set(messages)],elapsed};
 }
  function onCast(a,h,c,result,outcome){if(outcome!=='success')return;
   if(a.types?.some(t=>WarcraftAbilities.norm(t)==='stan')){
    const ending=!!h.castingTurns?.uses?.['active-state:'+a.id];
    for(const key of Object.keys(h.castingTurns?.uses||{}))if(key.startsWith('active-state:'))del(h,key);
    if(!ending)put(h,'active-state:'+a.id);result.note=[result.note,ending?'Zakończono stan: '+a.name+'.':'Aktywny stan: '+a.name+'. Poprzedni stan został zastąpiony.'].filter(Boolean).join(' ');
   }
   if(a.name==='Forma z kamienia'){
    const racial=WarcraftSourceAbilities.owned(h).some(p=>p.name==='Forma z kamienia'&&p.sourceTag==='Rasowe'),path=WarcraftPaths.perks(h).some(p=>p.name==='Forma z kamienia');
    put(h,'time:'+a.id,racial&&path?2:1);
    result.note=[result.note,'Forma z kamienia: +5 Pancerza; usunięcie negatywnego efektu rozlicz ręcznie.'].filter(Boolean).join(' ');
   }
   if(timed[a.id])put(h,'time:'+a.id,timed[a.id].duration||Math.max(1,2+Math.floor(c.a.SPT/15)));
   if(a.id==='pal-protection:2:niezachwiana-wiara')put(h,'paladin:armor',Math.floor(c.a.CHA/20));
   if(a.id==='pal-protection:3:ochrona-przed-falszywymi-bogami')put(h,'paladin:resist',10+Math.floor(c.a.CHA/2));
  if(a.id==='druid-feral:3:dzika-regeneracja'&&selected(h,25,'Dzikie Odnowienie')){del(h,'time:'+a.id);put(h,'state:wild-renewal');}
  if(a.id==='druid-balance:1:ksiezycowy-ogien'&&selected(h,20,'Niebieskie Dziecko'))result.note=[result.note,'Niebieskie Dziecko: leczenie 1d4+1/20 SPT wpisz ręcznie w Życie.'].filter(Boolean).join(' ');
  if(needsReaction(a,h)){put(h,'pending-hit:'+a.id);result.needsReaction=true;}
 }
  function needsReaction(a,h){if(h.className!=='Druid'||!/^Obrażenia:/m.test(WarcraftAbilityEffects.effective(a,h,calculate(h))))return false;
   if(WarcraftAbilities.state(h,calculate(h)).owned.has(WarcraftDruid.ids.balance)&&[WarcraftDruid.ids.moon,WarcraftDruid.ids.sun].includes(a.id))return true;
  return selected(h,15,'Kompost')||a.id==='druid-balance:1:sloneczny-blask'||a.id==='druid-balance:2:gniew'||a.id==='druid-feral:3:mocarne-uderzenie'||/w przypadku trafienia|po trafieniu|zada(?:nie|niu) obrażeń/i.test(a.text);
 }
 function resolveReaction(a,h,c,cancelled){const key='pending-hit:'+a.id;if(!h.castingTurns?.uses?.[key])return '';del(h,key);if(cancelled)return 'Akcja zniweczona reakcją — bez efektów trafienia.';
   WarcraftClassBooks.onHit(a,h,c);
   if(a.id==='basic')del(h,'class:basic-slot');
   if(selected(h,15,'Kompost'))WarcraftDruid.event(h,c,'damage-dealt');
  const dust=a.id==='basic'&&c.transformation?.animal&&WarcraftPaths.perks(h).some(p=>p.name==='Ulotna materia')?WarcraftStardust.add(h):0;
  return 'Akcja nie została zniweczona — trafienie co najmniej jednego celu.'+(dust?' Ulotna materia: +'+dust+' GP.':'')+' Efekty na innych istotach rozlicz poza kartą.';
 }
   function basicRelevant(){return true;}
   function reportBasic(h,slot,kind='melee'){const c=calculate(h);WarcraftCooking.startCombat(h,c);const relevant=WarcraftClassBooks.hitRelevant(h,c,kind,slot)||kind==='melee'&&(selected(h,15,'Kompost')||c.transformation?.animal&&WarcraftPaths.perks(h).some(p=>p.name==='Ulotna materia'));if(kind==='melee'){WarcraftWarriorBooks.consumeAttack(h,slot);WarcraftBattleBard.consumeAttack(h,slot);}if(relevant){put(h,'pending-hit:'+(kind==='ranged'?'shot':'basic'));put(h,'class:basic-slot',slot==='off'?2:1);}}
 function sync(h,c){if(!c.transformation?.animal||h.current.hp<=0||!selected(h,25,'Dzikie Odnowienie'))del(h,'state:wild-renewal');}
  function apply(h,c){
   // Przy pierwszym calculate po odświeżeniu katalog zdolności pochodzenia
   // nie musi być jeszcze wypełniony przez render zdolności.
   const sources=WarcraftSourceAbilities.owned(h),effects=activeEffects(h);
   const stone=sources.find(a=>a.name==='Forma z kamienia'&&effects.some(e=>e.key==='time:'+a.id));
    if(stone){c.armorExact+=5;c.armor=Math.floor(c.armorExact);c.timedArmorSource='Forma z kamienia: +5 Pancerza (str. '+stone.page+')';}
    const owned=WarcraftAbilities.state(h,c).owned;
    if(owned.has('pal-protection:1:swiatlo-mnie-broni')){c.resist+=1;c.paladinResistSource='Światło Mnie Broni!: +1 Odporności na Magię (str. 264)';}
    for(const [id,key,stat]of [['pal-protection:2:niezachwiana-wiara','paladin:armor','armor'],['pal-protection:3:ochrona-przed-falszywymi-bogami','paladin:resist','resist']]){
     if(!owned.has(id)||!effects.some(e=>e.key==='time:'+id))continue;
     const value=Math.max(0,h.castingTurns?.uses?.[key]?.count||0);
     if(stat==='armor'){c.armorExact+=value;c.armor=Math.floor(c.armorExact);c.timedArmorSource=[c.timedArmorSource,'Niezachwiana Wiara: +'+value+' Pancerza (str. 265)'].filter(Boolean).join('; ');}
     else{c.resist+=value;c.paladinResistSource=[c.paladinResistSource,'Ochrona przed fałszywymi bogami: +'+value+' Odporności na Magię (str. 266)'].filter(Boolean).join('; ');}
    }
    return c;
  }
  function reportActionBasic(h,slot,kind='melee',options={}){
     if(typeof WarcraftHumanNaga!=='undefined'&&WarcraftHumanNaga.castingReason(h))return {ok:false,note:WarcraftHumanNaga.castingReason(h)};
     if(typeof WarcraftTitanHeir!=='undefined'&&WarcraftTitanHeir.block(h))return {ok:false,note:WarcraftTitanHeir.block(h)};
    if(WarcraftMageDecisions.attackBlocked(h))return {ok:false,note:'Lodowy Blok lub Lewitacja na sobie: nie możesz atakować.'};
     const type=kind==='ranged'?'shot':'attack',c=calculate(h),reasons=[];
     if(!options.free){const reason=WarcraftTurnBudget.actionReason(h,type,c);if(reason&&!WarcraftAbilities.state(h,c).owned.has('priest-discipline:2:schizma'))reasons.push(reason);if(WarcraftTurnBudget.state(h).remaining<1)reasons.push('Brak dostępnej tury (koszt: 0,5 tury).');}
     if(reasons.length&&!options.allowException&&!confirm(reasons.join(' ')+'\n\nCzy MG zatwierdził wykonanie tej akcji mimo ograniczeń?'))return {ok:false,note:'Anulowano zgłoszenie — bez kosztu i zmian.'};
    if(!options.free)WarcraftTurnBudget.recordAction(h,type,1);
    WarcraftMage.touch(h);
    const gladiatorNote=WarcraftGladiator.basic(h,c,kind),berserkerNote=WarcraftBerserker.basic(h,c,kind),furtherNote=WarcraftWarriorFurther.basic(h,c,kind,slot),smithNote=WarcraftSmithWork.basic(h,c,kind,slot),fallenNote=WarcraftFallenSoldier.basic(h,c,kind,slot),pathsNote=WarcraftPaths.basic?.(h,c,kind);WarcraftKnight.basic(h);reportBasic(h,slot,kind);if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.basic(h,kind);return {ok:true,note:[gladiatorNote,berserkerNote,furtherNote,smithNote,fallenNote,pathsNote].filter(Boolean).join(' ')};
   }
   return {setCalculator:fn=>{calculate=fn;},nextTurn,endCombat,passTime:(h,options={})=>endCombat(h,{...options,finishCombat:false}),activeEffects,onCast,apply,needsReaction,resolveReaction,clampFormLife,regenerationBlocked,basicRelevant,reportBasic:reportActionBasic,sync};
})();
