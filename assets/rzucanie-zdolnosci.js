'use strict';
// Wynik rzucania, płatność zasobami i jawne wyjątki podręcznika.
// Sukces rzucenia nie rozstrzyga reakcji celu, obrażeń ani dodatkowych testów.
const WarcraftCasting=(()=>{
 const A=WarcraftAbilities,E=WarcraftAbilityEffects,F=WarcraftAbilityFormulas;
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const norm=s=>A.norm(s).replace(/^(?:punkty?|punktow|ladunki?|ladunkow)\s+/,'');
 const definitions=[
  {id:'energy',name:'Energia / Gniew',aliases:['Energii','Energia','Energię','Gniewu','Gniew']},
  {id:'hp',name:'Życie',aliases:['punktów Życia','punkty Życia','punkty Życia','punkt Życia','Życia','Życie']},
  {id:'stamina',name:'Kondycja',aliases:['punktów Kondycji','punkty Kondycji','punkt Kondycji','Kondycji','Kondycja']},
    {id:'preparation',name:'Punkty Przygotowania',aliases:['Punkty Przygotowania','Punktów Przygotowania','punkt Przygotowania','Przygotowania']},
    {id:'fate',name:'Punkty Przeznaczenia',aliases:['Punkty Przeznaczenia','Punktów Przeznaczenia','Punkt Przeznaczenia','Przeznaczenia']},
   {name:'Fragmenty Duszy',aliases:['Fragmenty Duszy','Fragmentów Duszy','Fragment Duszy']},
  {name:'Triumf',aliases:['Triumfu','Triumf']},
  {name:'Moc Pomsty',aliases:['Mocy Pomsty','Moc Pomsty']},
  {name:'Zabójcza Kombinacja',aliases:['ładunki Zabójczej Kombinacji','ładunków Zabójczej Kombinacji','ładunek Zabójczej Kombinacji','Zabójczej Kombinacji','Zabójcza Kombinacja']},
  {name:'Złom',aliases:['Złomu','Złom']},
   {name:'KM',aliases:['KM']},
   {name:'Moc Runiczna',aliases:['Mocy Runicznej','Moc Runiczna','Energii Runicznej','MR']}
 ];
    function active(a){return !!a&&a.kind.includes('aktywna');}
    function outcomes(a,h,c,m){
     const text=E.effective(a,h,c,m),chance=text.match(/(?:^|\n)Szansa:\s*([^\n]+)/i)?.[1];
     const certain=chance?/^pewn(?:e|a|y)\b/.test(norm(chance.trim())):/\bpewn(?:a|ej)\s+(?:akcj[aei]|reakcj[aei])\b|\b(?:akcj[aei]|reakcj[aei])\s+pewn(?:a|ej)\b/.test(norm(text));
     return certain?['success']:['success','failure'];
    }
    const isOther=(a,h)=>a.types?.some(type=>norm(type)==='inne')===true||!!h&&WarcraftCooking.other(a,h);
    const schism=(h,c,m)=> (m?.state||A.state(h,c)).owned.has('priest-discipline:2:schizma');
  function isFree(a,h,c,m){const text=E.effective(a,h,c,m),casting=text.match(/Czas rzucania:\s*([^\n;\]]+)/i)?.[1]||a.casting||'';return /darmow|natychmiastow/i.test(casting);}
  function validateTurns(raw){const turn=Math.max(1,Math.min(1000000,Math.floor(Number(raw?.turn)||1))),uses={};for(const [id,value]of Object.entries(raw?.uses||{}).slice(0,2000)){if(['__proto__','constructor','prototype'].includes(id)||!value||typeof value!=='object')continue;const at=Math.floor(Number(value.turn)),count=Math.floor(Number(value.count));if(at>=1&&at<=turn&&count>0)uses[id]={turn:at,count:Math.min(count,1000000)};}return {turn,uses};}
   function turnLimit(a,h,c,m){const full=E.effective(a,h,c,m),text=E.parts(full).filter(part=>!part.advance||a.sourceTag==='Ścieżka'||E.status(h,a.id,part.advance).active).map(part=>part.text).join('\n'),casting=text.match(/Czas rzucania:\s*([^\n;\]]+)/i)?.[1]||a.casting||'',free=/darmow|natychmiastow/i.test(casting),t=norm(text),number=s=>({raz:1,jeden:1,jednego:1,dwa:2,dwoch:2,dwie:2,trzy:3,trzech:3,cztery:4,piec:5}[s]||Number(s));
    const limits=[...t.matchAll(/(?:maksymalnie\s+|limit\s+|nie czesciej niz\s+|mozna uzyc\s+|mozna rzucic\s+)?(raz|dwa|dwie|trzy|cztery|piec|\d+)\s*(?:razy|uzyc|uzycia)?\s*(?:na|w kazdej|w ciagu|w przeciagu|w)\s+(?:(\d+)\s+)?tur(?:e|y|ach|ze)?\b/g)].map(x=>({count:number(x[1]),interval:Number(x[2]||1)}));
     for(const match of t.matchAll(/raz na (?:(\d+)\s+)?(minute|minut|minuty|godzine|godzin|godziny)\b/g))limits.push({count:1,interval:Number(match[1]||1)*(match[2].startsWith('godzin')?600:10)});
      if(a.warriorTalentId==='Wojownik:5:1')return limits.filter(l=>l.interval===1);
      if(a.sourceTag==='Rasowe'&&['Dar Naaru','Gniew Naaru'].includes(a.name))limits.push({count:1,interval:2});
       if(a.sourceTag==='Ścieżka'&&['Dar Naaru','Gniew Naaru'].includes(a.name))limits.push({count:1,interval:2});
       if(a.id==='druid-restoration:1:sadzonki')limits.push({count:2,interval:1});
       if(WarcraftSmithWork.repeatReaction(a,h))return limits;
     if(!free&&!isOther(a,h)&&WarcraftTurnBudget.actionType(a,h,c,m)!=='move'&&a.id!=='druid-restoration:1:sadzonki'&&!WarcraftBerserker.repeat(h,c)&&!WarcraftWarlock.repeatAllowed(a)&&!WarcraftWarlock.felReady(a,h,c)&&!schism(h,c,m))limits.push({count:1,interval:1});return limits;
  }
   const usageKey=a=>['wypatroszenie','patroszacy strzal'].includes(norm(a.name))?'shared:wypatroszenie':a.id;
      function cooldownInfo(a,h,c,m){const warrior=WarcraftFallenSoldier.cooldown(a,h)||WarcraftWarriorFurther.cooldown(a,h)||WarcraftBerserker.cooldown(a,h)||(typeof WarcraftHumanNaga!=='undefined'&&WarcraftHumanNaga.cooldown(a,h))||WarcraftMageDecisions.cooldown(a,h)||WarcraftWarriorBooks.cooldown(a,h)||WarcraftWarrior.cooldown(a,h)||WarcraftPaladin.cooldown(a,h);if(warrior)return warrior;const state=validateTurns(h.castingTurns),key=usageKey(a),used=state.uses[key],explicit=state.uses['cooldown:'+key],reduction=state.uses['reduction:'+key];if(explicit){const readyAt=explicit.turn+explicit.count-(reduction?.count||0);return {interval:explicit.count,remaining:Math.max(0,readyAt-state.turn),readyAt,castAt:explicit.turn};}const limits=turnLimit(a,h,c,m).filter(limit=>limit.interval>1&&(!used||used.count>=limit.count)),interval=Math.max(0,...limits.map(limit=>limit.interval)),readyAt=used?used.turn+interval-(reduction?.count||0):null;return {interval,remaining:used&&interval?Math.max(0,readyAt-state.turn):0,readyAt,castAt:used?.turn??null};}
    function cooldownMessage(a,h,c,m){const info=cooldownInfo(a,h,c,m),n=info.remaining,unit=n===1?'turę':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'tury':'tur';if(WarcraftBerserker.cooldown(a,h)||WarcraftWarrior.cooldown(a,h)||WarcraftPaladin.cooldown(a,h))return n?'„'+a.name+'”: pozostało '+n+' '+unit+' odnowienia (godzina = 600 tur). Upływ czasu poza walką również odlicza ten czas.':'';return n?'„'+a.name+'”: można użyć za '+n+' '+unit+' (od tury '+info.readyAt+'). Odliczanie od rzucenia w turze '+info.castAt+'.':'';}
    // Ilość tur w turze (str. 11): niedarmowe zdolności zużywają pulę (0,5 tury = 1 połówka).
     function budgetReason(a,h,c,m){if(isFree(a,h,c,m)||(isOther(a,h)&&!a.scrollId&&a.name!=='Bitewny Rytm'&&!a.dragonLairOther&&!a.racialTimedOther)||schism(h,c,m)||companionAllowed(a,h)||WarcraftMage.dualAllowed(a,h)||WarcraftDruid.dualAllowed(a,h,c,m||E.model(h,c)))return '';const budget=WarcraftTurnBudget.state(h),cost=WarcraftTurnBudget.costOf(a,h,c,m);if(cost===null)return '';return budget.spent+cost<=budget.maxHalves?'':'Brak dostępnej tury: „'+a.name+'” kosztuje '+WarcraftTurnBudget.text(cost)+', pula tury to '+WarcraftTurnBudget.text(budget.maxHalves)+' w tym turze ('+(budget.spent?WarcraftTurnBudget.text(budget.spent)+' zużyto':'pula nietknięta')+'). Zwiększ „Ilość tur w turze”, kliknij „Następna tura” lub potwierdź wyjątek z MG.';}
     function limitReason(a,h,c,m,allowCooldown=false,allowMissingTurns=false,allowUseLimit=false){const state=validateTurns(h.castingTurns),used=state.uses[usageKey(a)],cooldown=state.uses['cooldown:'+usageKey(a)],info=cooldownInfo(a,h,c,m);if(info.remaining&&!allowCooldown)return cooldownMessage(a,h,c,m);if(!allowMissingTurns){const budget=budgetReason(a,h,c,m);if(budget)return budget;}if(allowUseLimit||cooldown||!used)return '';for(const limit of turnLimit(a,h,c,m))if(limit.interval===1&&state.turn-used.turn<1&&used.count>=limit.count)return 'Wykorzystano limit użyć w tej turze. Kliknij „Następna tura”.';return '';}
    const companion=a=>a.id==='druid-feral:2:tarcza-zywej-kory';
    // Schizma (str. 298): każda wykonana akcja obniża szansę kolejnej o 10; kara wyliczana jest
    // wyłącznie dla niedarmowych zdolności aktywnych z ksiąg klasy (bez przedmiotów, ścieżki i rasy).
   const bookCounter='turn:schizma-book-nonfree',bookIds=new Set(A.data.books.map(book=>book.id));
     const isBookAbility=a=>{if(a?.scrollId)return false;a=a?.id?A.byId[a.id]:a;return !!a?.bookId&&bookIds.has(a.bookId)&&a.kind.includes('aktywna')&&!a.sourceTag&&!String(a.id).startsWith('origin-');};
   function bookNonfree(h){const s=validateTurns(h.castingTurns),u=s.uses[bookCounter];return u&&u.turn===s.turn?u.count:0;}
   function schismaPenalty(a,h,c,m,outcome='success'){if(!schism(h,c,m)||!isBookAbility(a))return 0;if(outcome==='success'&&isFree(a,h,c,m))return 0;return 10*bookNonfree(h);}
   function companionAllowed(a,h){const s=validateTurns(h.castingTurns),used=s.uses['turn:nonfree'];return WarcraftMage.dualAllowed(a,h)||companion(a)||a.id==='druid-restoration:1:sadzonki'&&used?.count===1&&s.uses[a.id]?.turn===s.turn;}
   function reduceCooldown(a,h,c,amount=1){const info=cooldownInfo(a,h,c);if(!info.remaining)return 0;const turns=validateTurns(h.castingTurns),key='reduction:'+usageKey(a),value=Math.min(info.remaining,amount);turns.uses[key]={turn:turns.turn,count:(turns.uses[key]?.count||0)+value};h.castingTurns=turns;return value;}
     function nextTurn(h){return WarcraftTime.nextTurn(h).turn;}
     function costs(a,h,c,m){
     if(a.id==='mage-universal:2:utworzenie-krysztalow-komunikacji'&&a.mageCost===undefined)return {ok:true,items:[],raw:'2 Kryształy Magiczne',note:'Materiały i masę wyrobu wybierz w formularzu przed rzutem.'};
     if(a.mageCost===undefined&&[WarcraftMageDecisions.ids.portal,WarcraftMageDecisions.ids.shield].includes(a.id))return {ok:true,items:[{key:'energy',id:'energy',name:'Energia',amount:a.id===WarcraftMageDecisions.ids.portal?4:2}],raw:'wybór wariantu',note:'Przed rzutem wybierz wariant i jego właściwy koszt.'};
    if(a.id===WarcraftClassBooks.ids.nagana&&!a.classNagana&&WarcraftAbilities.state(h,c).owned.has(WarcraftClassBooks.ids.penance)&&WarcraftAbilities.state(h,c).owned.has(WarcraftClassBooks.ids.smite))return {ok:true,items:[],raw:'wybór Pokuta / Porażenie',note:'Przy rzucie wybierz wzmacnianą zdolność i jej koszt.'};
    const summon=WarcraftCompanions.summonSpec(a,h,c);
    if(summon?.reserve&&(!/^(?:death|necromancy):1:ozywienie-zwlok$/.test(a.id)))return {ok:true,items:[],raw:'rezerwacja maksimum Energii',note:'Przy sukcesie maksymalna Energia zmniejszy się o '+summon.reserve+' na czas przywołania; bieżąca Energia nie jest płatnością.'};
   if(WarcraftStardust.isMaterial(a))return WarcraftStardust.materialCost(a,h,c);
   const discharge=WarcraftStardust.discharge(a,h);if(discharge){if(!discharge.charges)return {ok:false,reason:'Brak Gwiezdnego Pyłu — Wyładowanie wymaga co najmniej 1 GP.'};return {ok:true,items:[{key:'stardust',name:'GP',resource:h.stardust,amount:discharge.charges}],raw:discharge.charges+' GP',note:'',discharge};}
   a=WarcraftTransformations.variant(a,h);const text=E.effective(a,h,c,m),lines=[...text.matchAll(/^Koszt:[ \t]*([^\n]*(?:\n(?![A-ZĄĆĘŁŃÓŚŹŻ][^\n]*:|Awanse|\s*$)[^\n]*)?)/gm)];let raw=a.castCost??(a.energyCost!==undefined?a.energyCost+' Energii':lines.length===1?lines[0][1].trim():null);
   if(/^(?:death|necromancy):1:ozywienie-zwlok$/.test(a.id))raw=a.bookId==='death'?'2 Energii, 2 Mocy Runicznej':'4 Energii';
   if(raw!==null)raw=raw.replace(/[,;]?\s*\d+(?:[.,]\d+)? litra gorzałki/gi,'');
   raw=WarcraftKnight.cost(a,h,raw);
    raw=WarcraftBerserker.cost(a,h,raw);
     raw=WarcraftWarriorFurther.cost(a,h,raw);
     raw=WarcraftWildBarbarian.cost(a,h,raw);
     raw=WarcraftFallenSoldier.cost(a,h,raw);
     raw=WarcraftBattleBard.cost(a,h,raw);
     raw=WarcraftScrolls.cost(a,h,raw);
  if(WarcraftBattleBard.ready(a,h)&&(a.castCost!==undefined||a.energyCost!==undefined)&&raw!==null)raw=WarcraftBattleBard.discount(raw);
   if(raw===null)return {ok:false,reason:'Koszt wymaga ręcznego rozliczenia.'};
   if(a.scrollId&&a.circle===3&&/^(?:brak|darmowe)\.?$/i.test(raw))raw='0 Energii';
  if(/^(?:brak|darmowe)\.?$/i.test(raw))return {ok:true,items:[],raw,note:''};
  let note='';
  const upkeep=raw.match(/((?:Energii|Gniewu)\s*(?:\(aktywacja\))?)\s*(?:\+|\/)\s*\d[^\n]*(?:podtrzym|kolejnych tur)/i);if(upkeep){raw=(raw.slice(0,upkeep.index)+upkeep[1]).replace(/\s*\(aktywacja\)\s*$/i,'');note='Odliczono koszt aktywacji; podtrzymywanie rozliczaj osobno.';}
  if(/\blub\b|\||\/(?!\d)|broń|broni|ustawia|maksymaln|zmniejszenie/i.test(raw))return {ok:false,reason:'Koszt zależy od wariantu lub wymaga ręcznego rozliczenia.'};
  const regeneration=raw.match(/\s*[,;+]?\s*(?:wstrzymuje|zatrzymuje)[^\n]*/i);if(regeneration){if(/[,;+]\s*\d/.test(regeneration[0]))return {ok:false,reason:'Koszt regeneracji i dodatkowych zasobów rozlicz ręcznie.'};raw=raw.slice(0,regeneration.index);note='Wstrzymanie regeneracji uwzględnij ręcznie.';}
  if(!raw.trim())return {ok:true,items:[],raw,note};
   const defs=definitions.map(d=>({...d,aliases:[...d.aliases]}));
    if(WarcraftKnight.active(h)){defs[0].aliases=['Gniewu','Gniew'];defs[0].name='Gniew';defs.push({name:'Energia Rycerza',aliases:['Energii','Energia','Energię'],resource:WarcraftKnight.energy(h)});}
  if(WarcraftWarriorFurther.energy(h)){defs[0].aliases=['Gniewu','Gniew'];defs[0].name='Gniew';defs.push({name:'Energia ścieżki',aliases:['Energii','Energia','Energię'],resource:WarcraftWarriorFurther.energy(h)});}
   if(typeof WarcraftMech!=='undefined'&&WarcraftMech.active(h)&&WarcraftMech.fuel(h)){defs[0].aliases=['Gniewu','Gniew'];defs[0].name='Gniew';defs.push({name:'Energia Technologicznej Piechoty',aliases:['Energii','Energia','Energię'],resource:WarcraftMech.fuel(h)});}
   for(const resource of h.extraResources||[]){let d=defs.find(d=>!d.id&&[d.name,...d.aliases].some(name=>norm(name)===norm(resource.name)));if(!d){d={name:resource.name,aliases:[resource.name]};defs.push(d);}d.resource=WarcraftFallenSoldier.paymentResource(h,resource);d.aliases.push(resource.name);}
  const aliases=defs.flatMap(d=>d.aliases.map(alias=>({alias,d}))).sort((a,b)=>b.alias.length-a.alias.length),pattern=new RegExp('(?<![\\p{L}])(?:'+aliases.map(a=>esc(a.alias)).join('|')+')(?![\\p{L}])','giu'),items=[];let end=0;
  for(const match of raw.matchAll(pattern)){
   let amountText=raw.slice(end,match.index).trim().replace(/^[,+;\s]+/,'').replace(/^(?:i|oraz)\s+/i,'').trim();
   if(!amountText)return {ok:false,reason:'Nie można jednoznacznie wyliczyć kosztu.'};
   let amount;try{amount=/^\d+(?:[.,]\d+)?$/.test(amountText)?Number(amountText.replace(',','.')):F.evaluate(amountText,h,c).constant;}catch(e){return {ok:false,reason:'Koszt wymaga ręcznego rozliczenia.'};}
   if(!Number.isFinite(amount)||amount<0||/\d*d\d+/i.test(amountText))return {ok:false,reason:'Losowy lub niejednoznaczny koszt — rozlicz ręcznie.'};amount=Math.floor(amount);
   const d=aliases.find(a=>A.norm(a.alias)===A.norm(match[0])).d,key=d.id||d.resource?.id||'missing:'+d.name,existing=items.find(i=>i.key===key);
   if(existing)existing.amount+=amount;else items.push({key,id:d.id,resource:d.resource,name:d.name,amount});end=match.index+match[0].length;
  }
  let rest=raw.slice(end).trim().replace(/^[,;\s]+/,'').replace(/[.;]+$/,'').trim();
  if(/^\((?:wymaga posiadania tarczy na wyposażeniu|wymaga korzystania z tarczy)\)\.?$/i.test(rest))rest='';
  if(/^(?:\(za każdą turę\)|na turę użytkowania)\.?$/i.test(rest)){rest='';note='Odliczono koszt jednej tury.';}
  if(rest||!items.length)return {ok:false,reason:'Koszt zawiera składniki lub warunki do ręcznego rozliczenia.'};
   if(a.companionQuantity>1&&/^(?:death|necromancy):1:ozywienie-zwlok$/.test(a.id))for(const item of items)item.amount*=a.companionQuantity;
    if(WarcraftWarrior.has(h,25,2)&&h.castingTurns?.uses?.['warrior:calm']?.turn===(h.castingTurns?.turn||1)){for(const item of items)if(item.id==='energy')item.amount=0;note+=' Śmiertelnie Spokojny (str. 260): koszt Gniewu 0.';}
      WarcraftRaceFollowup.costs(a,h,items);
      WarcraftFallenSoldier.adjustCosts(a,h,items);
      WarcraftScrolls.adjustCosts(a,h,c,items);
     return {ok:true,items,raw,note};
 }
  // Wyjątki kosztów potwierdzone w BOOK.pages (str. 253, 255, 259, 264, 410).
  const fullFailure=new Set(['war-fury:2:krwawy-szal','war-arms:1:heroiczny-cios','war-protection:3:dewastacja','pal-protection:1:przelamanie-ochrony','chaos:1:wzmocnienie-postrzegania']);
   function outcomeCosts(a,h,c,m,outcome='success'){let cost=costs(a,h,c,m);if(!cost.ok)return cost;if(outcome==='failure')cost={...cost,items:cost.items.map(item=>({...item,amount:a.id==='tinker-demolition:3:ladunek-improwizowany'&&item.id==='preparation'?0:fullFailure.has(a.id)?item.amount:Math.max((item.id==='energy'||item.resource?.id==='knight-energy')&&item.amount>0?1:0,Math.floor(item.amount/2))})),note:[cost.note,fullFailure.has(a.id)?'Porażka: pełny koszt zgodnie z opisem (str. '+a.page+').':'Porażka: połowa każdego kosztu, zaokrąglona w dół; dodatni koszt Energii wynosi minimum 1.'].filter(Boolean).join(' ')};const booze=WarcraftClassBooks.extraCost(a,h,c,outcome);if(booze)cost.items.push({...booze,resource:{current:booze.current}});return outcome==='failure'?WarcraftScrolls.failureCosts(a,cost):cost;}
  function missingResources(a,h,cost,options={}){return cost.ok?cost.items.filter(i=>i.amount>0&&!(voidTalent(h)&&i.id==='energy')&&(!i.id&&!i.resource||typeof (i.id?h.current?.[i.id]:i.resource.current)!=='number'||(i.id?h.current[i.id]:i.resource.current)<i.amount)):[];}
    let renderSnapshot=null;
    function withRenderSnapshot(h,c,render){const previous=renderSnapshot;renderSnapshot={h,c,models:new WeakMap()};try{return render();}finally{renderSnapshot=previous;}}
    function plan(a,h,c,m=E.model(h,c),outcome='success',options={}){
      const snapshot=renderSnapshot;
      if(!snapshot||snapshot.h!==h||snapshot.c!==c||Object.values(options).some(value=>typeof value!=='boolean'))return computePlan(a,h,c,m,outcome,options);
      let abilities=snapshot.models.get(m);if(!abilities){abilities=new WeakMap();snapshot.models.set(m,abilities);}
      let plans=abilities.get(a);if(!plans){plans=new Map();abilities.set(a,plans);}
      const key=outcome+'|'+Object.keys(options).sort().map(key=>key+':'+options[key]).join(',');
      if(!plans.has(key))plans.set(key,computePlan(a,h,c,m,outcome,options));
      return plans.get(key);
    }
      function computePlan(a,h,c,m,outcome,options){
       if(WarcraftMech.restriction(h))return {ok:false,reason:WarcraftMech.restriction(h)};
       const scrollReason=WarcraftScrolls.restriction(a,h)||WarcraftScrolls.validateCast(a,h,c);if(scrollReason)return {ok:false,reason:scrollReason};
       if(a.sourceTag==='Rasowe'&&!WarcraftPosthumous.enabled(h,a.name))return {ok:false,reason:'Utracona zdolność rasowa — Tabela Zmian Pośmiertnych, str. 521.'};
       const rogueReason=WarcraftRogue.restriction(a,h,c);if(rogueReason)return {ok:false,reason:rogueReason};
        const berserkerReason=WarcraftBerserker.restriction(a,h,c);if(berserkerReason)return {ok:false,reason:berserkerReason};
        const furtherReason=WarcraftWarriorFurther.restriction(a,h);if(furtherReason)return {ok:false,reason:furtherReason};
         const smithReason=WarcraftSmithWork.restriction(a,h);if(smithReason)return {ok:false,reason:smithReason};
          const wildReason=WarcraftWildBarbarian.restriction(a,h,c);if(wildReason)return {ok:false,reason:wildReason};
          const fallenReason=WarcraftFallenSoldier.restriction(a,h,c);if(fallenReason)return {ok:false,reason:fallenReason};
          const deathKnightReason=typeof WarcraftDeathKnight!=='undefined'?WarcraftDeathKnight.restriction(a,h,c):'';if(deathKnightReason)return {ok:false,reason:deathKnightReason};
      const clericReason=WarcraftClericMonk.restriction(a,h);if(clericReason)return {ok:false,reason:clericReason};
      const cookingReason=WarcraftCooking.restriction(a,h);if(cookingReason)return {ok:false,reason:cookingReason};
      const mageReason=WarcraftMage.restriction(a,h);if(mageReason)return {ok:false,reason:mageReason};
      if(typeof WarcraftHumanNaga!=='undefined'&&WarcraftHumanNaga.castingReason(h))return {ok:false,reason:WarcraftHumanNaga.castingReason(h)};
       const racialReason=typeof WarcraftHumanNaga!=='undefined'?WarcraftHumanNaga.restriction(a,h,options):'';if(racialReason)return {ok:false,reason:racialReason};
       const chapterReason=WarcraftRaceChapter.restriction(a,h,c);if(chapterReason)return {ok:false,reason:chapterReason};
       const reportReason=WarcraftRaceReports.restriction(a,h,c);if(reportReason)return {ok:false,reason:reportReason};
      const titanReason=typeof WarcraftTitanHeir!=='undefined'?WarcraftTitanHeir.restriction(a,h):'';if(titanReason)return {ok:false,reason:titanReason};
      if(typeof WarcraftTitanPantheon!=='undefined'){const reason=WarcraftTitanPantheon.restriction(a,h);if(reason)return {ok:false,reason};}
      const warlockReason=WarcraftWarlock.restriction(a,h,c,options);if(warlockReason)return {ok:false,reason:warlockReason};
      const warlockDecisionReason=typeof WarcraftWarlockDecisions!=='undefined'?WarcraftWarlockDecisions.restriction(a,h,c,options):'';
      if(warlockDecisionReason&&!(options.allowUseLimit===true&&/limit/i.test(warlockDecisionReason)))return {ok:false,reason:warlockDecisionReason};
      const mageDetailReason=WarcraftMageDecisions.restriction(a,h,c,options);if(mageDetailReason)return {ok:false,reason:mageDetailReason};
    if(options.companion)a={...a,companionQuantity:options.companion.quantity};
   if(!['success','failure'].includes(outcome))return {ok:false,reason:'Nieprawidłowy wynik rzucania.'};
  if(!active(a))return {ok:false,reason:'To nie jest zdolność aktywna.'};
  if(a.sourceDetail?.includes('· Glify ·')&&/Zaklęcia/.test(a.name))return {ok:false,reason:'Wybierz i rzuć znane zaklęcie Maga o czasie wskazanym przez Glif; rozlicz jego koszt oraz ewentualne +3 Energii z Łańcucha Znaków po użyciu Glifu.'};
  if(a.id.startsWith('origin-')&&a.sourceDetail?.includes('· Glify ·')&&!WarcraftAbilities.requirements(a,h,c,m.state.owned).ok)return {ok:false,reason:'Niespełnione wymagania Glifu: '+a.requirements};
   const owned=m.state.owned.has(a.id)||WarcraftSourceAbilities.owned(h).some(item=>item.id===a.id);
   // Historia otrzymania wyznacza progi Awansów, nie drugi warunek posiadania.
   // Edycja poziomu postaci nie może blokować aktualnych grantów/startów/zakupów.
      if(!owned&&!a.scrollId)return {ok:false,reason:'Zdolność nieaktywna — nie jest obecnie posiadana lub nie spełnia wymagań.'};
       const warriorReason=WarcraftWarrior.restriction(a,h)||WarcraftWarriorBooks.restriction(a,h)||WarcraftPaladin.restriction(a,h,c);if(warriorReason&&options.allowUseLimit!==true)return {ok:false,reason:warriorReason};
       const dailyReason=WarcraftTransformations.current(h)?.id===a.id?'':WarcraftDailyLimits.reason(a,h,c,m);if(dailyReason&&options.allowDailyLimit!==true)return {ok:false,reason:dailyReason};
        const taskReason=WarcraftTalentTasks.restriction(a,h),summonReason=WarcraftCompanions.restriction(a,h,c,options.companion);for(const reason of [taskReason,summonReason])if(reason&&!(options.allowUseLimit===true&&/limit|raz na|w tej turze|maksymaln|odnowieni/i.test(reason)))return {ok:false,reason};
      const formReason=WarcraftTransformations.restriction(a,h);if(formReason)return {ok:false,reason:formReason};
       const druidReason=WarcraftDruid.restriction(a,h,c);if(druidReason&&!(options.allowUseLimit===true&&/limit|raz na|w tej turze|maksymaln|odnowieni/i.test(druidReason)))return {ok:false,reason:druidReason};
     const classReason=WarcraftClassBooks.restriction(a,h,c);if(classReason)return {ok:false,reason:classReason};
      const stage=options.stagedCast&&a.scrollId?{total:1,at:0}:stageInfo(a,h,c,options);
      if(stage&&stage.at+1<stage.total){
       if(WarcraftTurnBudget.state(h).remaining<2&&options.allowMissingTurns!==true)return {ok:false,reason:'Rzucanie wieloturowe „'+a.name+'”: brak pełnej tury na etapę '+(stage.at+1)+' z '+stage.total+'.'};
       return {ok:true,items:[],raw:'etapa '+(stage.at+1)+'/'+stage.total,note:'Rzucanie wieloturowe „'+a.name+'” ('+stage.total+' tury): ten rzut to etapa '+(stage.at+1)+' z '+stage.total+' — przesuwa o 1 turę i jeszcze nie pobiera kosztu. Koszt zasobów zapłać przy ostatniej etapie.'};
      }
      const stageFinal=!!stage;
      if(a.scrollId&&!stageFinal&&options.allowMissingTurns!==true){const halves=WarcraftTurnBudget.costOf(a,h,c,m);if(halves!==null&&halves>WarcraftTurnBudget.state(h).remaining)return {ok:false,reason:'Brak dostępnej tury na użycie zwoju (koszt: '+WarcraftTurnBudget.text(halves)+').'};}
        const actionType=WarcraftTurnBudget.actionType(a,h,c,m),repeatAllowed=WarcraftSmithWork.repeatReaction(a,h)||WarcraftWarlock.repeatAllowed(a)||schism(h,c,m)||companionAllowed(a,h)||WarcraftMage.dualAllowed(a,h)||WarcraftDruid.dualAllowed(a,h,c,m)||turnLimit(a,h,c,m).some(limit=>limit.interval===1&&limit.count>1);
       const actionReason=WarcraftTurnBudget.actionReason(h,actionType,c);if(actionReason&&!repeatAllowed&&options.allowUseLimit!==true&&WarcraftTransformations.current(h)?.id!==a.id)return {ok:false,reason:actionReason};
      const cost=outcomeCosts(a,h,c,m,outcome);if(!cost.ok)return cost;
  // Energia z pustki (str. 304): brak Energii nie blokuje, bo koszt można pokryć Szaleństwem.
   const missing=missingResources(a,h,cost,options);
    if(missing.length){const description=missing.map(i=>i.name+' ('+i.amount+')').join(', ');if(options.allowMissingResources!==true)return {...cost,ok:false,reason:'Brak zasobów: '+description};cost.note=[cost.note,'Wyjątek za zgodą MG: pominięto cały koszt brakującego zasobu: '+description+'. Dostępne punkty tych zasobów pozostają bez zmian.'].filter(Boolean).join(' ');cost.items=cost.items.map(i=>missing.includes(i)?{...i,waivedAmount:i.amount,amount:0}:i);}
    if(voidTalent(h)&&cost.ok&&cost.items.some(i=>i.id==='energy'&&i.amount>0))cost.note=[cost.note,'Energia z pustki (str. 304): przy rzucie wybierz płatność Energią albo Szaleństwem (+'+cost.items.find(i=>i.id==='energy').amount+').'].filter(Boolean).join(' ');
    const returning=WarcraftTransformations.current(h)?.id===a.id;
      const blocked=returning?'':limitReason(a,h,c,m,options.allowCooldown===true,options.allowMissingTurns===true||stageFinal,options.allowUseLimit===true);if(blocked)return {ok:false,reason:blocked};
     const overBudget=returning?'':(stageFinal?'':budgetReason(a,h,c,m));if(overBudget&&options.allowMissingTurns!==true)return {ok:false,reason:overBudget};
    if(schism(h,c,m))cost.note=[cost.note,'Schizma (str. 298): można powtarzać akcje. Każda wykonana w tej turze akcja z ksiąg zdolności obniża szansę kolejnej o 10 (widoczne przy „Szansa”); zniżkę Energii przy sojuszniku do 3 j. rozlicz ręcznie.'].filter(Boolean).join(' ');
    return cost;
 }
   // Energia z pustki (talent Kapłana poziomu 5, str. 304).
   const voidTalent=h=>h.className==='Kapłan'&&WarcraftTalents.selected(h,5)?.name==='Energia z pustki';
     function stageInfo(a,h,c,options={}){
    if(options.castTurns>1||a.castCost!==undefined||a.mageCasting!==undefined)return null;
    const halves=WarcraftTurnBudget.costOf(a,h,c);
    if(!Number.isFinite(halves)||halves<2||!a.scrollId&&halves%2)return null;
    const total=a.scrollId?Math.ceil(halves/2):halves/2;if(total<2)return null;
     const turns=validateTurns(h.castingTurns),key='staging:'+(a.scrollId?a.scrollId+':':'')+usageKey(a),st=turns.uses[key];
    return {total,key,at:st&&st.turn?st.count:0,halves,finalHalves:halves%2||2};
   }
     function cast(a,h,c,outcome='success',options={}){
      if(WarcraftMech.restriction(h))return {ok:false,reason:WarcraftMech.restriction(h)};
      const scrollReason=WarcraftScrolls.restriction(a,h)||WarcraftScrolls.validateCast(a,h,c);if(scrollReason)return {ok:false,reason:scrollReason};
     const stage=stageInfo(a,h,c,options);
     if(stage&&typeof WarcraftHumanNaga!=='undefined'){const reason=WarcraftHumanNaga.blockReason(h);if(reason)return {ok:false,reason};}
      if(stage&&typeof WarcraftTitanHeir!=='undefined'){const reason=WarcraftTitanHeir.restriction(a,h);if(reason)return {ok:false,reason};}
      if(stage&&outcome==='failure'&&a.scrollId&&stage.at+1<stage.total){
       if(WarcraftTurnBudget.state(h).remaining<2&&options.allowMissingTurns!==true)return {ok:false,reason:'Brak pełnej tury na nieudaną próbę użycia wieloturowego zwoju.'};
       stage.finalHalves=2;options={...options,stagedCast:true};a={...a,scrollInterrupted:true};
      }else if(stage){
      const turns=validateTurns(h.castingTurns),st=turns.uses[stage.key],at=st&&st.turn?st.count:0;
      if(at+1<stage.total){
        if(outcome==='failure'){delete turns.uses[stage.key];h.castingTurns=turns;const result={ok:true,items:[],note:'Porażka przerywa wieloturowe rzucanie „'+a.name+'” po etapie '+at+' z '+stage.total+'. Kosztu zasobów nie pobrano; pozostałe konsekwencje porażki rozlicz ręcznie z MG.'};if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.onCast(a,h,c,result,outcome,options);return result;}
       if(WarcraftTurnBudget.state(h).remaining<2&&options.allowMissingTurns!==true)return {ok:false,reason:'Rzucanie wieloturowe „'+a.name+'”: brak pełnej tury na etapę '+(at+1)+' z '+stage.total+'.'};
        turns.uses[stage.key]={turn:turns.turn,count:at+1};h.castingTurns=turns;
        WarcraftScrolls.beginStage(a,h,stage.halves);
        WarcraftTurnBudget.recordAction(h,WarcraftTurnBudget.actionType(a,h,c),2);
        if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.onCast(a,h,c,{note:''},outcome,options);
        const step=WarcraftTime.nextTurn(h,{combat:true});
       return {ok:true,items:[],note:'Rzucanie wieloturowe „'+a.name+'”: przeprowadzono etapę '+(at+1)+' z '+stage.total+', przesunięto o 1 turę'+(step.messages?.length?' — '+step.messages.join(' '):'')+'. Koszt zasobów zapłać przy ostatniej etapie.'};
      }
      const turns2=validateTurns(h.castingTurns);if(!a.scrollId)delete turns2.uses[stage.key];h.castingTurns=turns2;
      options={...options,stagedCast:true};
     }
      const fallenValidation=WarcraftFallenSoldier.validateCast(a,h,c);if(fallenValidation)return {ok:false,reason:fallenValidation};
      const summon=WarcraftCompanions.summonSpec(a,h,c);if(outcome==='success'&&summon&&!options.companion&&(summon.possession||summon.candidates.length>1||summon.quantityMax>summon.quantity))return {ok:false,reason:'Przed rzutem wybierz typ istoty i podaj dane naczynia / liczbę przywołań (wynik rzutu według opisu).'};if(options.companion)a={...a,companionQuantity:options.companion.quantity};const returning=WarcraftTransformations.current(h)?.id===a.id,p=plan(a,h,c,undefined,outcome,options);if(!p.ok)return p;if(options.allowCooldown===true)p.note=[p.note,'Rzut mimo Czasu Odnowienia — wyjątek potwierdzony przez użytkownika do ustalenia z MG.'].filter(Boolean).join(' ');
    if(options.allowUseLimit===true)p.note=[p.note,'Przekroczenie limitu użyć zatwierdzone przez MG.'].filter(Boolean).join(' ');
    if(a.scrollId&&stage&&options.stagedCast){delete h.castingTurns.uses[stage.key];WarcraftScrolls.endStage(a,h,a.scrollInterrupted===true);a={...a,scrollQuick:false};if(a.scrollInterrupted)p.note+=' Porażka przerwała wieloturowe użycie zwoju; pobrano koszt porażki i zużyto jedną sztukę.';}
    if(a.id===WarcraftClassBooks.ids.nagana&&!a.classNagana&&WarcraftAbilities.state(h,c).owned.has(WarcraftClassBooks.ids.penance)&&WarcraftAbilities.state(h,c).owned.has(WarcraftClassBooks.ids.smite))return {ok:false,reason:'Wybierz Pokutę lub Porażenie przed rozliczeniem kosztu Nagany.'};
   if(options.allowMissingTurns===true)p.note=[p.note,'Rzut ponad dostępną turę — wyjątek potwierdzony z MG; limity tych samych akcji na turę nadal obowiązują.'].filter(Boolean).join(' ');
   const fallenHPBefore=h.current.hp;
   if(a.bookId!=='cooking')WarcraftCooking.startCombat(h,c);
   for(const item of p.items){if(item.amount===0)continue;
    if(voidTalent(h)&&item.id==='energy'&&options.voidPayment==='insanity'){h.insanity=Math.max(0,Math.floor(h.insanity||0))+item.amount;p.note=[p.note,'Energia z pustki (str. 304): +'+item.amount+' Szaleństwa zamiast '+item.amount+' Energii.'].filter(Boolean).join(' ');item.amount=0;continue;}
     if(item.key==='class-booze'){WarcraftClassBooks.saved(h);h.classBooks=WarcraftClassBooks.validate(h.classBooks);h.classBooks.booze=Math.max(0,h.classBooks.booze-item.amount);WarcraftClassBooks.put(h,'combat:class:booze',WarcraftClassBooks.get(h,'combat:class:booze')+item.amount);}
      else if(item.id)h.current[item.id]-=item.amount;else if(item.resource)item.resource.current-=item.amount;}
      WarcraftRaceChapter.spend(h,p.items);
      if(h.current.hp<fallenHPBefore)WarcraftFallenTalents.onDamage(h,c,{},fallenHPBefore);
    if(voidTalent(h)&&options.voidPayment==='insanity')p.items=p.items.filter(i=>i.amount>0);
        if(!returning&&!WarcraftSmithWork.repeatReaction(a,h)&&!WarcraftMage.dualAllowed(a,h)&&!WarcraftWarlock.repeatAllowed(a)&&!(a.id==='monk-wind:1:ognista-piesc'&&outcome==='failure'))WarcraftTurnBudget.recordAction(h,WarcraftTurnBudget.actionType(a,h,c));
      const turns=validateTurns(h.castingTurns),key=usageKey(a),previous=turns.uses[key];turns.uses[key]={turn:turns.turn,count:previous?.turn===turns.turn?previous.count+1:1};h.castingTurns=turns;
     delete turns.uses['cooldown:'+key];
     delete turns.uses['reduction:'+key];
    if(outcome==='failure'){const text=norm(E.effective(a,h,c));if(/raz na (?:walke|dzien)|raz dziennie/.test(text))turns.uses['cooldown:'+key]={turn:turns.turn,count:5};else if(turnLimit(a,h,c).some(limit=>limit.interval>1))turns.uses['cooldown:'+key]={turn:turns.turn,count:1};}
    if(!returning&&!isFree(a,h,c)&&!isOther(a,h)&&!companion(a)&&!WarcraftMage.dualAllowed(a,h)){const previous=turns.uses['turn:nonfree'];turns.uses['turn:nonfree']={turn:turns.turn,count:(previous?.turn===turns.turn?previous.count:0)+1};}
      if(!returning&&!isFree(a,h,c)&&(!isOther(a,h)||a.scrollId||a.name==='Bitewny Rytm'||a.dragonLairOther||a.racialTimedOther)&&(a.scrollId||!companion(a))&&(a.scrollId||!WarcraftMage.dualAllowed(a,h))){const budgetCost=options.stagedCast?(a.scrollId?stage.finalHalves:2):WarcraftTurnBudget.costOf(a,h,c);if(budgetCost===null)p.note=[p.note,'Czas rzucania niejednoznaczny: zużycie puli tur rozlicz ręcznie.'].filter(Boolean).join(' ');else if(budgetCost){const previousSpent=turns.uses['turn:spent'];turns.uses['turn:spent']={turn:turns.turn,count:(previousSpent?.turn===turns.turn?previousSpent.count:0)+budgetCost};}}
    if(!returning&&!isFree(a,h,c)&&!isOther(a,h)&&isBookAbility(a)){const previous=turns.uses[bookCounter];turns.uses[bookCounter]={turn:turns.turn,count:(previous?.turn===turns.turn?previous.count:0)+1};}
    if(a.id==='monk-wind:1:ognista-piesc'&&outcome==='failure'){delete turns.uses[key];delete turns.uses['cooldown:'+key];delete turns.uses['turn:nonfree'];p.note+=' Ognista Pięść (str. 305): akcja „Inne”, bez limitu użycia.';}
    if(a.id==='necromancy:2:wir-krainy-cieni'){const herald=h.className==='Czarnoksiężnik'&&h.path==='Herald Rozkładu';turns.uses['cooldown:'+key]={turn:turns.turn,count:outcome==='failure'?(herald?1:2):(herald?3:4)};}
      const lockedEnergy=WarcraftMageDecisions.energyLocked(h),energyAfterCosts=h.current.energy;
      applyOutcome(a,h,c,p,outcome);
      if(p.discharge&&outcome==='success'){h.stardust.current=0;p.note='Wyładowanie: zużyto '+p.discharge.charges+' GP. Obrażenia: '+p.discharge.formula+' [Magia Tajemna] (0–'+p.discharge.maximum+'). Ten sam wynik przywraca Życie sojusznikom w rozbłysku; cele rozlicz na ich kartach.';}
       WarcraftDruid.onCast(a,h,c,p,outcome);
       if(outcome==='success')WarcraftStardust.useMaterial(h,p);
        WarcraftTime.onCast(a,h,c,p,outcome);
         WarcraftPaladin.onCast(a,h,c,p,outcome,options.paladinHealing);
          WarcraftRogue.onCast(a,h,c,outcome);
           WarcraftClericMonk.onCast(a,h,c,outcome);
           WarcraftClassBooks.onCast(a,h,c,p,outcome,options);
         WarcraftDragonChampion.onCast(a,h,outcome);
         if(typeof WarcraftPaths!=='undefined')WarcraftPaths.onCast?.(a,h,c,p,outcome);
      if(a.limitBreak&&a.name==='Złamanie Limitu: Pięści Smoka'&&outcome==='success')h.castingTurns.uses['effect:dragon-fists']={turn:h.castingTurns.turn,count:3};
      if(outcome==='success'&&a.bookId==='mage-arcane'&&WarcraftPaths.perks(h).some(perk=>perk.name==='Energia astralna')){const marker='effect:astral-cooldown',state=validateTurns(h.castingTurns);if(state.uses[marker]?.turn!==state.turn){const target=A.byId['druid-restoration:1:orzezwienie'],reduced=reduceCooldown(target,h,c);if(reduced){h.castingTurns.uses[marker]={turn:state.turn,count:1};p.note=[p.note,'Energia astralna (str. 134): odnowienie Orzeźwienia −1 tura.'].filter(Boolean).join(' ');}}}
      if(outcome==='success'&&WarcraftTransformations.is(a)){const note=WarcraftTransformations.toggle(a,h);WarcraftTime.clampFormLife(h,c.stats.hp);p.note=[p.note,note].filter(Boolean).join(' ');}
     const dust=WarcraftStardust.onCast(a,h,outcome,returning);if(dust)p.note=[p.note,'Materia międzygwiezdna (str. 134): +'+dust+' GP.'].filter(Boolean).join(' ');
  if(a.sourceDetail?.includes('· Glify ·')&&WarcraftPaths.perks(h).some(perk=>perk.name==='Łańcuch Znaków Magicznych')){const before=h.current.energy;h.current.energy=Math.min(c.stats.energy,before+3);p.note=(p.note?p.note+' ':'')+'Łańcuch Znaków Magicznych (str. 166): +'+(h.current.energy-before)+' Energii (do maksimum).';}
   WarcraftCompanions.onCast(a,h,c,p,outcome,options.companion);
     const selfDamage=p.items.filter(i=>i.id==='hp'&&i.amount>0);if(selfDamage.length){const damage={parts:selfDamage.map(i=>({incoming:i.amount}))};WarcraftWarriorBooks.onDamage(h,c,damage);const racialDamageNote=WarcraftRaces.onDamage(h,c,damage,'self');if(racialDamageNote)p.note+=' '+racialDamageNote;}
     WarcraftWarriorBooks.onCast(a,h,c,p,outcome,options.warriorChoice);WarcraftBattleBard.onCast(a,h,c,p,outcome,options.warriorChoice);WarcraftWarrior.onCast(a,h,c,p,outcome);
     WarcraftKnight.onCast(a,h,c,p,outcome);
     WarcraftGladiator.onCast(a,h,c,p,outcome);
      WarcraftBerserker.onCast(a,h,c,p,outcome);
      WarcraftWarriorFurther.onCast(a,h,c,p,outcome);
       WarcraftSmithWork.onCast(a,h,outcome);
        WarcraftWildBarbarian.onCast(a,h,c,p,outcome);
         WarcraftFallenSoldier.onCast(a,h,c,p,outcome);
         WarcraftScrolls.onCast(a,h,c,p,outcome);
    if(typeof WarcraftMech!=='undefined')WarcraftMech.onCast(a,h,c,p,outcome);
   if(!returning){if(options.allowDailyLimit===true&&WarcraftDailyLimits.reason(a,h,c))p.note=[p.note,'Rzut ponad limit dzienny — użytkownik potwierdził wyjątek wymagający zgody MG; limit nie został odnowiony.'].filter(Boolean).join(' ');if(outcome==='success'||!/raz na (?:walke|dzien)|raz dziennie/.test(norm(E.effective(a,h,c))))WarcraftDailyLimits.record(a,h,c);}
    WarcraftCooking.onCast(a,h,c,p,outcome,options);
    WarcraftMage.onCast(a,h,c,p,outcome);
    WarcraftWarlock.onCast(a,h,c,p,outcome);
    WarcraftMageDecisions.onCast(a,h,c,p,outcome,options);
     WarcraftFeastBlessing.onCast(a,h,outcome);
      if(typeof WarcraftHumanNaga!=='undefined')WarcraftHumanNaga.onCast(a,h,c,p,outcome,options);
      if(options.racialDeterminationResult){const r=options.racialDeterminationResult;p.note+=' Determinacja — wynik końcowy: '+r.corrected+'; '+(r.success?'stopnie sukcesu: ':'stopnie porażki: ')+r.degrees+'.';}
      WarcraftRaces.onCast(a,h,c,p,outcome,options);
      WarcraftRaceChapter.onCast(a,h,c,p,outcome,options);
      WarcraftRaceReports.cast(a,h,c,outcome);
      WarcraftRaceFollowup.cast(a,h,c,p);
      WarcraftRaceDecisions.cast(a,h,c,outcome);
     if(typeof WarcraftTitanHeir!=='undefined')WarcraftTitanHeir.onCast(a,h,p,outcome);
     if(typeof WarcraftTitanPantheon!=='undefined')WarcraftTitanPantheon.onCast(a,h,outcome);
    if(lockedEnergy&&WarcraftMageDecisions.energyLocked(h)&&h.current.energy>energyAfterCosts)h.current.energy=energyAfterCosts;
    if(options.stagedCast){if(a.scrollId&&stage.finalHalves===1)p.note=[p.note,'Rzucanie wieloturowe zakończono ostatnią etapą za 0,5 tury; pozostała połowa obecnej tury jest dostępna.'].filter(Boolean).join(' ');else{const step=WarcraftTime.nextTurn(h,{combat:true});p.note=[p.note,'Rzucanie wieloturowe zakończono ostatnią etapą; przesunięto o 1 turę'+(step.messages?.length?' — '+step.messages.join(' '):'')+'.'].filter(Boolean).join(' ');}}
   return p;}
    function alternative(a,h,c){return a?.id==='mage-fire:1:kula-ognia'&&h.className==='Mag'&&WarcraftTalents.selected(h,5)?.name==='Ognisty Pocisk'?{...a,name:'Ognisty Pocisk',castCost:'0 Energii'}:WarcraftCompanions.alternatives(a,h,c)||WarcraftDruid.alternative(a,h,c)||WarcraftDragonChampion.alternative(a,h);}
    function castAlternative(a,h,c,outcome='success',options={}){const variant=alternative(a,h,c);if(!variant)return {ok:false,reason:'Brak dostępnego alternatywnego użycia.'};const result=cast(variant,h,c,outcome,options);if(!result.ok||outcome==='failure')return result;
    if(variant.name!=='Ognisty Pocisk')return result;
     const books=WarcraftTalents.mageBooks(h);if(books.includes('mage-fire')){h.castingTurns.uses['effect:firebolt-crit']={turn:h.castingTurns.turn,count:1};result.note+=' Ognisty Pocisk: +7 do szansy krytycznej w następnej turze.';}
     if(books.includes('mage-arcane')&&!WarcraftMageDecisions.energyLocked(h)){const before=typeof h.current.energy==='number'?h.current.energy:0;h.current.energy=Math.max(before,Math.min(c.stats.energy,before+1));result.note+=' Ognisty Pocisk: +'+(h.current.energy-before)+' bieżącej Energii.';}
     if(books.includes('mage-frost'))result.note+=' Spowolnienie celu (2,1), z ulepszeniami według opisu — rozlicz ręcznie.';
    return result;
   }
    function fireboltCrit(h){const turns=validateTurns(h.castingTurns);return h.className==='Mag'&&WarcraftTalents.selected(h,5)?.name==='Ognisty Pocisk'&&WarcraftTalents.mageBooks(h).includes('mage-fire')&&turns.uses['effect:firebolt-crit']?.turn===turns.turn-1?7:0;}
   function applyOutcome(a,h,c,result,outcome){
    if(outcome!=='failure')return;const notes={
    'hunter-survival:2:zaprzestanie-walki':'Postać przemieszcza się, ale wrogowie mogą wykonywać Ataki Okazji (str. 276).',
    'pal-light:3:swiete-uniesienie':'Możesz ponowić próbę w kolejnych turach (str. 263).',
    'tinker-general:2:mecha-zwierzak':'Mecha-Zwierzak powstaje z wadą sprzętową; ustala ją MG (str. 385).',
    'tinker-demolition:2:miny-sterowane':'Mina natychmiast wybucha bez przemieszczenia; każdy rzut rozpatruj dla osobnej miny (str. 388).',
    'tinker-demolition:3:ekspert-od-materialow-wybuchowych':'Detonujesz losowy posiadany granat/bombę i otrzymujesz obrażenia. Dla wyniku 98–100: 150% obrażeń. Wybór przedmiotu i obrażenia rozlicz ręcznie (str. 389).',
    'swamps:1:kompost':'Żywiołak Moczarów zostaje zniszczony, ale nie otrzymujesz Osłony (str. 446).'
   };if(notes[a.id])result.note=[result.note,notes[a.id]].filter(Boolean).join(' ');
    const state=A.state(h,c),owned=name=>[...state.owned].some(id=>norm(A.byId[id]?.name||'')===norm(name));
    for(const [target,passive,resource,loss]of [['Pocisk Pustki','Słowo Cienia: Widmo spoza Czasu','Widmo',2]])if(norm(a.name)===norm(target)&&owned(passive)){const pool=h.extraResources?.find(r=>norm(r.name)===norm(resource));if(pool)pool.current=Math.max(0,pool.current-loss);result.note+=' '+passive+': '+(pool?'odjęto '+loss+' ładunki.':'Uzupełnij zasób „'+resource+'”, aby automatycznie rozliczać utratę ładunków.');}
   }
    function reportCooldownEvent(h,c,event){const fist=A.byId['monk-wind:1:ognista-piesc'];if(!A.state(h,c).owned.has(fist.id))return 0;if(event==='basic-hit')return reduceCooldown(fist,h,c);const state=validateTurns(h.castingTurns),dragon=state.uses['effect:dragon-fists'];if(event==='offensive-critical'&&dragon&&state.turn-dragon.turn<dragon.count&&A.state(h,c).owned.has('monk-wind:3:zlamanie-limitu-piesci-smoka'))return reduceCooldown(fist,h,c);return 0;}
     return {active,outcomes,isOther,schismaPenalty,isBookAbility,costs,outcomeCosts,missingResources,plan,withRenderSnapshot,stageInfo,cast:(a,...args)=>[WarcraftMageDecisions.ids.portal,WarcraftMageDecisions.ids.shield,'mage-universal:2:utworzenie-krysztalow-komunikacji'].includes(a?.id)&&a.mageCost===undefined?{ok:false,reason:'Przed rzutem wybierz wariant zdolności.'}:cast(a,...args),validateTurns,nextTurn,turnLimit,cooldownInfo,cooldownMessage,reduceCooldown,reportCooldownEvent,alternative,castAlternative,fireboltCrit,budgetReason};
})();
