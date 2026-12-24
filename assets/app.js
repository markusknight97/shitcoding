'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const ATTR = {WS:'Walka wręcz',BS:'Strzelectwo',STR:'Siła',AGY:'Zręczność',STA:'Żywotność',INT:'Inteligencja',SPT:'Duch',PER:'Percepcja',CHA:'Charyzma'};
  const BASE = [14,16,18,18,20,20,22,22,24];
  const CLASSES = {
    'Wojownik':{page:51,bonus:{WS:2,STR:2},choice:true},
    'Paladyn':{page:51,bonus:{WS:2,SPT:2},choice:true},
    'Łowca':{page:52,bonus:{AGY:2,PER:2,CHA:2}},
    'Łotr':{page:52,bonus:{AGY:2,PER:2,SPT:2}},
    'Kapłan':{page:53,bonus:{SPT:4,CHA:2}},
    'Mnich':{page:53,bonus:{AGY:3,SPT:3}},
    'Druid':{page:54,bonus:{AGY:2,SPT:2,STA:2}},
    'Szaman':{page:54,bonus:{WS:2,INT:2,SPT:2}},
    'Czarnoksiężnik':{page:55,bonus:{INT:2,SPT:2},choice:true},
    'Mag':{page:55,bonus:{INT:3,SPT:3}},
    'Majster':{page:56,bonus:{AGY:3,INT:3}}
  };
  const STATS = {
    hp:['Maksymalne życie','1/5 STA + (poziom × STA) / 20 + rozmiar (8/10/12)'],
    energy:['Maksymalna energia / gniew','1/5 SPT + (poziom × SPT) / 50 + 4'],
    crit:['Trafienie krytyczne','10 + PER/5','%'],xpRate:['Współczynnik doświadczenia','100 + INT/5','%'],
    speed:['Szybkość','AGY/5'],move:['Ruch','1 + AGY/10',' j.'],charge:['Szarża','3 + AGY/10',' j.'],run:['Bieg','4 + AGY/5',' j.'],
    range:['Zasięg strzału','6 + PER/10',' j.'],throwRange:['Zasięg rzutu','5 + STR/20',' j.'],stamina:['Maksymalna kondycja','2 + STA/5'],
    load:['Obciążenie','STR/5 + STA/10 + rozmiar (1/3/5)',' j.'],courage:['Odwaga','20 + poziom + SPT/2'],
    preparation:['Punkty przygotowania','1 + CHA/20'],fate:['Punkty przeznaczenia','3'],melee:['Atak podstawowy','WS + 10 × ranga MBB + modyfikatory broni','%'],ranged:['Strzał podstawowy','BS + 10 × odpowiednie mistrzostwo + modyfikatory broni','%']
  };
  const KEY = 'warcraft-rpg-10.1-local-v1';
  const id = () => (globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2));
  const num = x => Number.isFinite(Number(x)) ? Number(x) : 0;
  const esc = x => String(x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = x => Number.isFinite(x) ? Number(x.toFixed(4)).toLocaleString('pl-PL',{maximumFractionDigits:4}) : '—';
  function fresh(fillResources=true){const h={id:id(),rulesVersion:1,migrationNote:'',inventory:[],extraResources:[],abilityHistory:{},abilityHistoryVersion:1,skills:WarcraftSkills.fresh(),startingMastery:'mbb',name:'Nowy bohater',player:'',race:'Ludzie',subrace:'',className:'Wojownik',path:'',size:'medium',level:1,classChoice:'STA',rounding:'floor',mbb:0,mbs:0,bum:'',sm:0,umBonus:0,armor:0,resist:0,shield:0,armorPieces:WarcraftEquipment.fresh(),hands:WarcraftWeapons.fresh(),weight:0,xp:0,abilities:'',equipment:'',notes:'',spentPU:0,spentBasic:0,extraPU:0,extraBasic:0,attrs:Object.fromEntries(Object.keys(ATTR).map((k,i)=>[k,{base:BASE[i],race:0,advances:0,other:0}])),bonuses:Object.fromEntries(Object.keys(STATS).map(k=>[k,0])),current:{hp:'',energy:'',stamina:'',preparation:'',fate:3}};if(fillResources){const stats=calculate(h).stats;for(const key of ['hp','energy','stamina','preparation','fate'])h.current[key]=Math.max(0,stats[key]);}return h;}
  function validateExtraResources(raw){const seen=new Set(),out=[];for(const source of (Array.isArray(raw)?raw:[]).slice(0,30)){if(!source||typeof source.name!=='string'||!source.name.trim())continue;let key=typeof source.id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(source.id)?source.id:id();if(seen.has(key))key=id();seen.add(key);const formula=WarcraftResourceFormulas.validate(source.formula),maximum=typeof source.maximum==='number'&&Number.isFinite(source.maximum)?Math.max(0,Math.min(1000000,Math.floor(source.maximum))):0,current=typeof source.current==='number'&&Number.isFinite(source.current)?Math.max(0,Math.min(formula||maximum<=0?1000000:maximum,Math.floor(source.current))):0;out.push({id:key,name:source.name.trim().slice(0,80),maximum,current,...(Number.isInteger(source.warriorBonus)&&source.warriorBonus>0&&source.warriorBonus<=3?{warriorBonus:source.warriorBonus}:{}),...(formula?{formula}:{})});}return out;}
  function validate(raw){
    if(!raw || typeof raw!=='object' || Array.isArray(raw)) throw Error('Brak prawidłowej postaci.');
    const h=fresh(false);
    h.protection=0;
    for(const k of Object.keys(h)){
      if(['attrs','bonuses','current','id'].includes(k))continue;
      if(typeof h[k]==='string' && typeof raw[k]==='string')h[k]=raw[k].slice(0,50000);
      if(typeof h[k]==='number' && typeof raw[k]==='number' && Number.isFinite(raw[k]))h[k]=Math.max(-1000000,Math.min(1000000,raw[k]));
    }
    if(raw.bum!=='' && Number.isFinite(Number(raw.bum)))h.bum=Math.max(-1000000,Math.min(1000000,Number(raw.bum)));
    if(!Object.hasOwn(CLASSES,h.className))h.className='Wojownik';
    if(!BOOK.races.some(r=>r.name===h.race))h.race='Ludzie';
    if(!RACE_DETAILS[h.race].subraces.some(s=>s.name===h.subrace))h.subrace='';
    if(!['small','medium','large'].includes(raw.size))h.size=raceSize(h);
    if(!['STA','CHA'].includes(h.classChoice))h.classChoice='STA';
    h.rounding='floor';
    h.armorPieces=WarcraftEquipment.validate(raw.armorPieces);
    h.hands=WarcraftWeapons.validate(raw.hands);
    h.basicAttackTarget=['ordinary','demon','void','undead','dragon','elemental'].includes(raw.basicAttackTarget)?raw.basicAttackTarget:'ordinary';
    h.inventory=WarcraftInventory.validate(raw.inventory);h.weight=Math.max(0,h.weight);h.abilityState=WarcraftAbilities.validate(raw.abilityState);h.wallet=WarcraftTrade.validate(raw.wallet);
    h.extraResources=validateExtraResources(raw.extraResources);
    h.summaryEdits=WarcraftSummaryEdits.validate(raw.summaryEdits);
    if(typeof raw.startingEquipmentClass==='string'&&Object.hasOwn(CLASSES,raw.startingEquipmentClass))h.startingEquipmentClass=raw.startingEquipmentClass;
    h.insanity=typeof raw.insanity==='number'&&Number.isFinite(raw.insanity)?Math.max(0,Math.min(Number.MAX_SAFE_INTEGER,Math.floor(raw.insanity))):0;
    for(const key of ['insanityMutation','insanityUndeadChoice','insanityBoundaryChoice','insanityAvatarChoice','sunshine'])h[key]=raw[key]===true;
    if(typeof WarcraftMounts!=='undefined')h.mount=WarcraftMounts.validateMount(raw.mount,raw.companions||[]);else h.mount=typeof raw.mount==='string'?raw.mount.slice(0,100):'';
    h.insanityAvatarBonus=typeof raw.insanityAvatarBonus==='number'&&Number.isFinite(raw.insanityAvatarBonus)?Math.max(0,Math.min(25,Math.floor(raw.insanityAvatarBonus))):0;
    h.insanityThresholdBonus=typeof raw.insanityThresholdBonus==='number'&&Number.isFinite(raw.insanityThresholdBonus)?Math.max(-1000000,Math.min(1000000,Math.floor(raw.insanityThresholdBonus))):0;
    h.insanityThresholdSource=typeof raw.insanityThresholdSource==='string'?raw.insanityThresholdSource.slice(0,500):'';
    h.phobiasManias=typeof raw.phobiasManias==='string'?raw.phobiasManias.slice(0,10000):'';
    h.restrictedPU=WarcraftBookPools.validate(raw.restrictedPU);
    h.identityCollapsed=raw.identityCollapsed===true;
    h.summaryOrder=Array.isArray(raw.summaryOrder)?[...new Set(raw.summaryOrder.filter(key=>typeof key==='string'&&key.length<=300))].slice(0,200):[];
    h.skillOrder=Array.isArray(raw.skillOrder)?[...new Set(raw.skillOrder.filter(key=>WarcraftSkills.definitions.some(d=>d.id===key&&d.group!=='advanced')))]:[];
    for(const key of ['smSource','umBonusSource'])h[key]=typeof raw[key]==='string'?raw[key].slice(0,500):'';
    h.abilityHistory=WarcraftAbilityEffects.validate(raw.abilityHistory);h.abilityHistoryVersion=raw.abilityHistoryVersion===1?1:0;
    h.pathBonuses=WarcraftPathBonuses.validate(raw.pathBonuses);
    h.talents=WarcraftTalents.validate(raw.talents);WarcraftTalents.migrate(h);
    h.talentTasks=WarcraftTalentTasks.validate(raw.talentTasks);h.companions=WarcraftCompanions.validate(raw.companions);h.combatEvents=WarcraftCombatEvents.validate(raw.combatEvents);
    h.dailyUses=WarcraftDailyLimits.validate(raw.dailyUses);
    h.grimoire=WarcraftGrimoire.validate(raw.grimoire);
    h.shamanMasteries=WarcraftTalents.validateShamanMasteries(raw.shamanMasteries);
    h.skills=WarcraftSkills.validate(raw.skills);
    if(!['mbb','mbs','magic'].includes(h.startingMastery))h.startingMastery='mbb';
    h.spentPU=Math.max(0,Math.floor(h.spentPU));h.spentBasic=Math.max(0,Math.floor(h.spentBasic));
    h.shield=Math.max(0,Math.floor(h.shield));h.resist=Math.max(0,h.resist);
    h.protection=Math.max(0,Math.min(30,Math.floor(h.protection)));
    h.level=Math.max(1,Math.min(25,Math.trunc(h.level)));
    for(const k of ['mbb','mbs'])h[k]=Math.max(0,Math.min(3,Math.trunc(h[k])));
    for(const k of Object.keys(ATTR))for(const f of ['base','race','advances','other']){
      const v=raw.attrs?.[k]?.[f];if(typeof v==='number'&&Number.isFinite(v))h.attrs[k][f]=Math.max(-100000,Math.min(100000,v));
      if(f==='advances')h.attrs[k][f]=Math.max(0,Math.min(4,Math.trunc(h.attrs[k][f])));
    }
    for(const k of Object.keys(ATTR))for(const f of ['otherSource','raceSource'])h.attrs[k][f]=typeof raw.attrs?.[k]?.[f]==='string'?raw.attrs[k][f].slice(0,500):'';
    for(const k of Object.keys(STATS)){const v=raw.bonuses?.[k];if(typeof v==='number'&&Number.isFinite(v))h.bonuses[k]=Math.max(-100000,Math.min(100000,v));}
    h.castingTurns=WarcraftCasting.validateTurns(raw.castingTurns);
    if(raw.classBooks)h.classBooks=WarcraftClassBooks.validate(raw.classBooks);
    if(raw.mageBooks)h.mageBooks=WarcraftMage.validate(raw.mageBooks);
    if(raw.mageDetails)h.mageDetails=WarcraftMageDecisions.validate(raw.mageDetails);
    if(raw.warlockDecisions)h.warlockDecisions=WarcraftWarlockDecisions.validate(raw.warlockDecisions);
    if(raw.feastBlessing)h.feastBlessing=WarcraftFeastBlessing.validate(raw.feastBlessing);
    if(raw.raceAutomation)h.raceAutomation=WarcraftHumanNaga.validate(raw.raceAutomation);
    if(raw.racialChapter)h.racialChapter=WarcraftRaceChapter.validate(raw.racialChapter);
    if(raw.racialReports)h.racialReports=WarcraftRaceReports.validate(raw.racialReports);
    if(raw.racialFollowup)h.racialFollowup=WarcraftRaceFollowup.validate(raw.racialFollowup);
     if(raw.racialDecisions)h.racialDecisions=WarcraftRaceDecisions.validate(raw.racialDecisions);
     if(raw.posthumous)h.posthumous=WarcraftPosthumous.validate(raw.posthumous);
     if(raw.fallenSoldier)h.fallenSoldier=WarcraftFallenSoldier.validateState(raw.fallenSoldier);
     if(raw.scrollwork)h.scrollwork=WarcraftScrolls.validate(raw.scrollwork);
     if(raw.mech)h.mech=WarcraftMech.validate(raw.mech);
    if(raw.titanHeir)h.titanHeir=WarcraftTitanHeir.validate(raw.titanHeir);
    if(raw.titanPantheon)h.titanPantheon=WarcraftTitanPantheon.validate(raw.titanPantheon);
    h.transformation=WarcraftTransformations.validate(raw.transformation);h.stardust=WarcraftStardust.validate(raw.stardust);h.environment=['land','water','air'].includes(raw.environment)?raw.environment:'land';h.formHidden=raw.formHidden===true;
    h.forge=WarcraftForge.validate(raw.forge);
    h.breakthrough=WarcraftBreakthrough.validate(raw.breakthrough);
    h.cooking=WarcraftCooking.validate(raw.cooking);
    for(const k of ['hp','energy','stamina','preparation','fate']){const v=raw.current?.[k];h.current[k]=typeof v==='number'&&Number.isFinite(v)?Math.floor(Math.max(-1000000,Math.min(1000000,v))):0;}
    if(raw.rulesVersion!==1){
      const choices=RULE_DATA.classes[h.className].choice;
      if(choices&&raw.startingMastery===undefined&&choices.mbs&&h.mbs>=choices.mbs&&(!choices.mbb||h.mbb<choices.mbb))h.startingMastery='mbs';
      const oldMBB=h.mbb,oldMBS=h.mbs;h.mbb=0;h.mbs=0;
      const initial=WarcraftSkills.state(h).skills;
      h.mbb=oldMBB>initial.mbb.free?oldMBB:0;h.mbs=oldMBS>initial.mbs.free?oldMBS:0;
      const auto=WarcraftSkills.racial(h).attributes;
      for(const key of Object.keys(ATTR))if(h.attrs[key].race!==0)h.attrs[key].race-=(auto[key]||0);
      const start=WarcraftSkills.state(h);
      if(h.extraBasic!==0)h.extraBasic-=start.basicPU;
      if(h.extraPU!==0)h.extraPU-=start.generalPU;
      h.migrationNote='Przeniesiono starszą postać. Dawne niezerowe bonusy rasowe i dodatkowe pule PU zachowano jako sumy (różnice zapisano jako korekty), a zerowe uzupełniono automatycznie. Rangi MBB/MBS pokryte przez startową rasę/klasę pochodzą teraz z tych źródeł; wyższe ręczne rangi i wydatki PU zachowano. Sprawdź korekty, notatki oraz ochronę: dawnych ręcznych efektów i zakupów nie można jednoznacznie przypisać do źródła.';
    }
    h.rulesVersion=1;
    if(raw.magicRulesVersion!==1&&h.sm!==0){h.sm-=WARCRAFT_BALANCE.magic.rankBonuses[WarcraftSkills.state(h).skills.magic.rank];h.migrationNote+=' Dawny ręczny bonus SM zachowano jako łączną wartość (różnica jest teraz korektą ponad automatyczne rangi).';}
    h.magicRulesVersion=1;
    return h;
  }
  let state,storageWarning='';
  // Przed migracją zachowaj oryginalny zapis, a nie dopiero przeliczoną postać.
  try{const text=localStorage.getItem(KEY),raw=text?JSON.parse(text):null;if(raw?.version===1&&Array.isArray(raw.heroes)&&raw.rulesEdition!==RULE_RELEASE.edition){const backupKey=KEY+'-before-rules-'+String(raw.rulesEdition||'legacy').slice(0,100);if(!localStorage.getItem(backupKey))localStorage.setItem(backupKey,text);}}catch(e){storageWarning='Nie udało się utworzyć kopii przed zmianą zasad. Automatyczny zapis wstrzymany — eksportuj postacie przed aktualizacją.';}
  try{const raw=JSON.parse(localStorage.getItem(KEY)||'null');if(raw?.version===1&&Array.isArray(raw.heroes)&&raw.heroes.length){const heroes=raw.heroes.slice(0,200).map(h=>{const v=validate(h);v.id=typeof h.id==='string'?h.id:id();return v;});state={version:1,heroes,selected:raw.selected};}}catch(e){storageWarning='Nie udało się odczytać zapisu. Nie nadpisujemy go automatycznie. Eksportuj postać przed zamknięciem.';}
  if(!state){const h=fresh();state={version:1,heroes:[h],selected:h.id};}
  if(!state.heroes.some(h=>h.id===state.selected))state.selected=state.heroes[0].id;
  const hero=()=>state.heroes.find(h=>h.id===state.selected);
  function saveStatus(message,warning=false){
    $('saveMessage').textContent=message;
    $('saveMessage').className=warning?'invalid':'valid';
  }
  function save(){
    state.rulesEdition=RULE_RELEASE.edition;
    if(storageWarning){saveStatus(storageWarning,true);return false;}
    try{localStorage.setItem(KEY,JSON.stringify(state));saveStatus('✓ Automatyczny zapis · '+new Date().toLocaleTimeString('pl-PL'));return true;}
    catch(e){saveStatus('⚠ Przeglądarka blokuje zapis lub brakuje miejsca. Zmiany nie są zapisane — użyj eksportu.',true);return false;}
  }
  function raceSize(h){if(h.race==='Murloki')return h.level>=18?'large':h.level>=3?'medium':'small';if(h.race==='Nagi'&&h.subrace==='Myrmidon'&&h.level>=20)return 'large';const r=RACE_DETAILS[h.race];return r.subraces.find(s=>s.name===h.subrace)?.size||r.size;}
  function subraceOptions(){
    const h=hero(),r=RACE_DETAILS[h.race];
    const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent=r.subraces.length?'Wybierz podrasę / pochodzenie…':'Brak podras w podręczniku';
    $('subraceSelect').replaceChildren(placeholder,...r.subraces.map(s=>{const o=document.createElement('option');o.value=s.name;o.textContent=s.name;return o;}));
    $('subraceSelect').value=h.subrace;
    $('subraceField').hidden=!r.subraces.length;
  }
  function roster(){const select=$('heroSelect');select.replaceChildren(...state.heroes.map(h=>{const o=document.createElement('option');o.value=h.id;o.textContent=`${h.name||'Bez imienia'} (Poziom ${h.level}, ${h.race}${h.subrace?' — '+h.subrace:''}, ${h.className}${h.path?', '+h.path:''})`;return o;}));select.value=state.selected;select.title=select.selectedOptions[0]?.textContent||'';}
  function classBonus(h,k){return (CLASSES[h.className].bonus[k]||0)+(CLASSES[h.className].choice&&h.classChoice===k?2:0);}
  function pathOptions(){
    const h=hero(),select=$('pathSelect');select.replaceChildren();
    const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Wybierz ścieżkę klasy '+h.className+'…';select.append(placeholder);
    for(const path of CLASS_PATHS[h.className]){const option=document.createElement('option');option.value=path.name;option.textContent=path.name;select.append(option);}
    if(h.path&&!CLASS_PATHS[h.className].some(p=>p.name===h.path)){const option=document.createElement('option');option.value=h.path;option.textContent=h.path+' (z wcześniejszego zapisu)';select.append(option);}
    select.value=h.path;
  }
  function startingOptions(){
    const h=hero(),choice=RULE_DATA.classes[h.className].choice,select=$('startingMasterySelect');
    $('startingMasteryField').hidden=!choice;select.replaceChildren();
    if(choice){if(!Object.hasOwn(choice,h.startingMastery))h.startingMastery=Object.keys(choice)[0];for(const [id,rank]of Object.entries(choice)){const o=document.createElement('option');o.value=id;o.textContent=WarcraftSkills.byId[id].name+' ('+rank+')';select.append(o);}select.value=h.startingMastery;}
  }
  function puBudget(h,c=calculate(h)){
    const pu=WARCRAFT_BALANCE.pu;
    const pool=pu.starting+pu.perLevel*(h.level-1)+(h.level>=pu.bonusLevel?pu.bonus:0)+h.extraPU+c.skillState.generalPU-WarcraftBookPools.generalReduction(h)+(WarcraftTalents.intellect(h)?1:0)+WarcraftDragonChampion.extraPU(h)+WarcraftTitanPantheon.generalPU(h)+WarcraftKnight.generalPU(h)+WarcraftPaths.generalPU(h)-WarcraftPosthumous.penalty(h)+(typeof WarcraftSkillEffects!=='undefined'?WarcraftSkillEffects.refundPU(h,c):0),basic=(h.level-1)*pu.basicPerLevel+h.extraBasic+c.skillState.basicPU;
    const abilities=WarcraftAbilities.state(h,c),precise=n=>Math.round(n*10000)/10000;
    return {pool,basic,free:precise(pool-c.advanceCost-h.spentPU-c.skillState.spentGeneral-abilities.spent),freeBasic:precise(basic-h.spentBasic-c.skillState.spentBasic-abilities.spentBasic)};
  }
  let noticeTimer;
  function puNotice(message,error=false){
    $('puMessage').textContent=message;$('puMessage').className=error?'invalid':'valid';
    $('actionNotice').textContent=message;$('actionNotice').hidden=false;$('actionNotice').className=error?'action-notice notice-error':'action-notice';
    clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('actionNotice').hidden=true,5000);
  }
  function developAttribute(key,direction){
    const h=hero(),rank=h.attrs[key].advances;
    if(direction===1){
      if(rank>=4){puNotice('Ta Cecha ma już maksymalne rozwinięcie +20.',true);return;}
      const free=puBudget(h).free,cost=rank+1;
      if(free<cost){puNotice(`Niewystarczająca ilość PU. Potrzebujesz ${cost} PU, masz ${free}.`,true);return;}
      h.attrs[key].advances++;
      puNotice(`${ATTR[key]}: Rozwinięcie Cechy +${h.attrs[key].advances*5}. Wydano ${cost} PU.`);
    }else {if(rank<=0)return;h.attrs[key].advances--;puNotice(`Cofnięto rozwinięcie Cechy ${key}. Zwrócono ${rank} PU.`);}
    update();save();
  }
  function buySkill(id,pool){
    const h=hero(),d=WarcraftSkills.byId[id],c=calculate(h),state=c.skillState.skills[id],rank=state.rank+1;
    if(rank>WarcraftSkills.maximum(d)){puNotice('Osiągnięto maksymalną rangę tej umiejętności.',true);return;}
    if(pool==='basic'&&d.group!=='basic')return;
    if(!['general','basic','racial'].includes(pool))return;
    const level=WarcraftSkills.required(d,rank),cost=WarcraftSkills.cost(d,rank,h),budget=puBudget(h,c);
    if(h.level<level){puNotice(`Ta ranga wymaga poziomu postaci ${level}.`,true);return;}
    if((pool==='racial'?c.skillState.racialRemaining[d.group]:pool==='basic'?budget.freeBasic:budget.free)<cost){puNotice(`Niewystarczająca ilość PU w wybranej puli. Koszt: ${cost} PU.`,true);return;}
    h.skills[id].purchases.push(pool);update();save();puNotice(`${d.name}: ranga ${rank}. Wydano ${cost} PU z puli ${pool==='racial'?'rasowej na umiejętności':pool==='basic'?'wyłącznie podstawowej':'zwykłej'}.`);
  }
  function refundSkill(id){
    const h=hero(),entry=h.skills[id],d=WarcraftSkills.byId[id];if(!entry.purchases.length){puNotice('Nie można cofnąć darmowej rangi rasowej lub klasowej.',true);return;}
    const state=calculate(h).skillState.skills[id],active=state.activeCount===entry.purchases.length,cost=active?WarcraftSkills.cost(d,state.rank,h):0,pool=entry.purchases.pop();update();save();puNotice(`Cofnięto zakup: ${d.name}. Zwrot ${cost} PU do puli ${pool==='racial'?'rasowej na umiejętności':pool==='basic'?'podstawowej':'zwykłej'}.`);
  }
  function calculate(h){
    const originalHero=WarcraftMageDecisions.calculationHero(h);h=WarcraftHumanNaga.calculationHero(WarcraftTransformations.calculationHero(originalHero));
    const skillState=WarcraftSkills.state(h),race=skillState.race;
    const equipment=WarcraftEquipment.totals(h.armorPieces);
    WarcraftHumanNaga.equipment(h,equipment);
    WarcraftWarriorFurther.equipment(h,equipment);
    WarcraftSmithWork.equipment(h,equipment);
    const handTotals=WarcraftWeapons.totals(h.hands,h);
    for(const key of Object.keys(ATTR))equipment.bonuses[key]+=handTotals.bonuses[key];
    equipment.armor+=handTotals.armor;
    const pathAttributes=WarcraftPathBonuses.attributes(h),talentBonuses=WarcraftTalents.bonuses(h);
    for(const [key,value]of Object.entries(WarcraftWildBarbarian.attributes(originalHero)))pathAttributes[key]=(pathAttributes[key]||0)+value;
    for(const [key,value]of Object.entries(WarcraftWarlock.attributes(originalHero)))pathAttributes[key]=(pathAttributes[key]||0)+value;
    for(const [key,value]of Object.entries(WarcraftPaths.bareAttributes?.(originalHero)||{}))pathAttributes[key]=(pathAttributes[key]||0)+value;
    for(const [key,value]of Object.entries(WarcraftPosthumous.attributes(originalHero)))pathAttributes[key]=(pathAttributes[key]||0)+value;
    const smithRewards=WarcraftWarSmith.rewards(h);pathAttributes.STR=(pathAttributes.STR||0)+smithRewards.STR;pathAttributes.STA=(pathAttributes.STA||0)+smithRewards.STA;
    const a=Object.fromEntries(Object.keys(ATTR).map(k=>[k,Math.floor(h.attrs[k].base+h.attrs[k].race+(race.attributes[k]||0)+classBonus(h,k)+(pathAttributes[k]||0)+5*h.attrs[k].advances+h.attrs[k].other+equipment.bonuses[k])]));
    for(const [key,value]of Object.entries(talentBonuses.attributes))a[key]+=value;
    const cookingAttributes=WarcraftCooking.attributes(originalHero);for(const [key,value]of Object.entries(cookingAttributes))a[key]+=value;
    const racialAttributes=WarcraftHumanNaga.attributes(h,skillState.skills.survival.rank);for(const [key,value]of Object.entries(racialAttributes))a[key]+=value;
    for(const [key,value]of Object.entries(WarcraftTitanPantheon.attributes(h)))a[key]+=value;
    const grimoireBonus=WarcraftGrimoire.bonus(h);a.INT+=grimoireBonus;a.SPT+=grimoireBonus;
    if(h.race==='Nagi'&&h.subrace==='Syrena')a.CHA+=Math.floor(1+a.INT/10);
    if(h.insanityMutation)a.INT-=5;
    // Mech-pancerz (str. 70): w siedzibie Mecha wszystkie wzory z Siły (umiejętności, przeliczniki zdolności, udźwig, zasięg rzutu, BUM) liczą z Inteligencji.
    if(WarcraftMech.occupied(h))a.STR=a.INT;
    const passiveAttributes=WarcraftAbilityEffects.attributeBonuses(h,{a,skillState});for(const [key,value]of Object.entries(passiveAttributes))a[key]+=value;
     for(const [key,value]of Object.entries(WarcraftRaceChapter.attributes(h,a,skillState,equipment,talentBonuses)))a[key]+=value;
     if(WarcraftScrolls.has(originalHero,'Pisarz zawodowy'))a.INT+=5+Math.floor(a.STR/5);
    // Ciało i duch (Tarczownik, str. 79): +1/5 końcowego SPT do STA.
    for(const [key,value]of Object.entries(WarcraftPaths.attributeBonuses?.(originalHero,a)||{}))a[key]+=value;
    const {STA,SPT,AGY,STR,PER,INT,CHA,WS,BS}=a,L=h.level;
    const warriorBooks=WarcraftWarriorBooks.base(h,{a,skillState});
    const lifeSTA=WarcraftPosthumous.lifeStamina(originalHero,a);
    const raw={hp:lifeSTA/5+L*lifeSTA/20+({small:8,medium:10,large:12}[h.size]),energy:SPT/5+L*SPT/50+4,crit:10+PER/5,xpRate:100+INT/5,speed:AGY/5,move:1+AGY/10,charge:3+AGY/10,run:4+AGY/5,range:6+PER/10,throwRange:5+STR/20,stamina:2+STA/5,load:STR/5+STA/10+({small:1,medium:3,large:5}[h.size]),courage:20+L+SPT/2,preparation:1+CHA/20,fate:3,melee:WS+10*h.mbb,ranged:BS+10*h.mbs};
    raw.xpRate+=smithRewards.xp;
    if(h.race==='Nagi'&&h.subrace)raw.load-=2;
    if(h.race==='Eteryczni')raw.hp+=SPT/3-10;
    if(WarcraftTitanPantheon.constellar(h))raw.energy=WarcraftTitanPantheon.energyBase(h,a);
    for(const [key,value]of Object.entries(warriorBooks.stats))raw[key]+=value;
    if(WarcraftTalents.intellect(h))raw.energy+=3;
    // Talenty Kapłana poziomu 5 (str. 304) — bonusy naliczane automatycznie.
    const talentNotes={...talentBonuses.notes};for(const [key,value]of Object.entries(warriorBooks.notes))talentNotes[key]=(talentNotes[key]||'')+value;
    for(const [key,value]of Object.entries(talentBonuses.stats))raw[key]+=value;
    const reservedEnergy=WarcraftCompanions.reservation(originalHero),reservationKey=WarcraftFallenSoldier.active(originalHero)?'hp':'energy';if(reservedEnergy)talentNotes[reservationKey]=(talentNotes[reservationKey]||'')+' − '+reservedEnergy+' (aktywne przywołania'+(reservationKey==='hp'?' — Moce śmierci':'')+')';
    raw.crit+=WarcraftCasting.fireboltCrit(h);
    if(WarcraftPaths.virtues?.(h))raw.crit+=2;
    const round=Math.floor;
    const ranks=skillState.skills,searchChoice=h.skills?.search?.choice,sailingAboard=!!h.skills?.sailing?.aboard,skillBonuses={armor:ranks.endurance.rank>=3?1:0,speed:ranks.perception.rank>=3?3:0,load:ranks.athletics.rank>=5?3:ranks.athletics.rank>=4?1:0,throwRange:ranks.athletics.rank>=4?1:0,stamina:(ranks.athletics.rank>=5?1:0)+(ranks.swimming.rank>=5?3:0),crit:ranks.search.rank>=4&&searchChoice==='crit'?1:0,energy:ranks.search.rank>=4&&searchChoice==='energy'?1:0,fate:ranks.sailing.rank>=4&&sailingAboard?1:0};
    const pathStats=WarcraftPaths.totals(h).stats;
    const pathAbilityStats=WarcraftPaths.abilityStats?.(originalHero,a)||{};
    const stats=Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,round(v+h.bonuses[k]+WarcraftSummaryEdits.bonus(h,'stat:'+k)+(race.stats[k]||0)+(skillBonuses[k]||0)+(pathStats[k]||0)+(pathAbilityStats[k]||0)+(equipment.stats[k]||0))]));
    if(reservedEnergy)stats[reservationKey]=Math.max(0,stats[reservationKey]-reservedEnergy);
    const advanceCost=Object.values(h.attrs).reduce((s,a)=>s+a.advances*(a.advances+1)/2,0);
    const secondary=WARCRAFT_BALANCE.magic.secondary[h.className];
    const bum=Math.floor((a.SPT+a[secondary])/2);
    const crownWiara=h.className==='Kapłan'&&WarcraftTalents.selected(h,5)?.name==='Wiara moją tarczą!',armorExact=Math.max(0,equipment.armor+h.armor+(race.stats.armor||0)+skillBonuses.armor+(pathStats.armor||0)+talentBonuses.armor-(crownWiara?0.5:0)),um=round(bum+WARCRAFT_BALANCE.magic.rankBonuses[ranks.magic.rank]+h.sm+h.umBonus+handTotals.um+WarcraftDragonChampion.umBonus(h));
    const scrap=typeof WarcraftScrap!=='undefined'?WarcraftScrap.resource(h):null,scrapWeight=scrap?0.15*(Number(scrap.current)||0):0;
    const inventoryWeight=WarcraftInventory.totalWeight(h.inventory)-WarcraftMageDecisions.bagWeight(h,{a,skillState}),equippedWeight=WarcraftInventory.equippedWeight(h),totalWeight=Number((Math.max(0,h.weight)+inventoryWeight+equippedWeight+scrapWeight).toFixed(8));
    const excess=Math.max(0,totalWeight-stats.load),overload=Math.floor(-5*excess),effective={...h,mbb:ranks.mbb.rank,mbs:ranks.mbs.rank,bonuses:{...h.bonuses,melee:h.bonuses.melee+overload,ranged:h.bonuses.ranged+overload}};
    const attacks=WarcraftWeapons.attacks(effective,a,um);stats.melee=attacks.basic.chance;stats.ranged=attacks.ranged[0]?.chance??null;
    const hasMelee=WarcraftWeapons.active(h.hands,h).some(([,it])=>['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind));
    const skillChances=WarcraftSkills.chances(h,a,skillState,{overload,hasMelee});
    for(const [key,value]of Object.entries(talentBonuses.skills))if(skillChances[key]?.chance!==null&&skillChances[key]){skillChances[key].chance+=value;skillChances[key].passiveSource='Talenty: +'+value+' · '+talentBonuses.sources;}
    const result={a,stats,warriorBooks,skillState,skillChances,race,bum,secondary,inventoryWeight,equippedWeight,totalWeight,scrapWeight,scrapCount:scrap?Number(scrap.current)||0:null,excess,overload,equipment,handTotals,attacks,armorExact,armor:Math.floor(armorExact),talentNotes,resist:Math.max(0,Math.floor(h.resist+handTotals.resist+equipment.resist+(race.stats.resist||0)+(pathStats.resist||0)+talentBonuses.resist+(crownWiara?2:0))),advanceCost,um,death:Math.floor(-(10+stats.hp/2))};if(crownWiara){result.wiaraArmor='Wiara moją tarczą! (str. 304): −0,5 Pancerza';result.wiaraResist='Wiara moją tarczą! (str. 304): +2 Odporności na Magię';}
    WarcraftWeaponEffects.apply(h,result);
    if(WarcraftFallenSoldier.active(originalHero))result.fallenMaximumReduction=reservedEnergy;
    WarcraftTransformations.apply(originalHero,result);
    const passiveState=WarcraftAbilities.state(h,result);
    WarcraftDruid.apply(originalHero,result,passiveState);
    WarcraftTime.apply(originalHero,result);
    WarcraftPaladin.apply(originalHero,result);
    WarcraftDragonChampion.apply(originalHero,result);
    WarcraftRogue.apply(originalHero,result);
    WarcraftClericMonk.apply(originalHero,result);
    WarcraftMage.apply(originalHero,result);
    WarcraftWarlock.apply(originalHero,result);
    WarcraftWarlockDecisions.apply(originalHero,result);
    WarcraftMageDecisions.apply(originalHero,result);
    WarcraftClassBooks.apply(originalHero,result);
    WarcraftForge.profiles(h,result);
    WarcraftCombatEvents.apply(originalHero,result);
    WarcraftWarrior.apply(originalHero,result);WarcraftBattleBard.apply(originalHero,result);WarcraftWarriorBooks.apply(originalHero,result);
    if(passiveState.owned.has('druid-balance:1:rownowaga-to-zycie')){result.skillChances.concentration.chance+=10;result.skillChances.concentration.passiveSource='Równowaga to życie (str. 318): +10';}
    result.protectionBonus=WarcraftDruid.blinkProtection(originalHero)+WarcraftWarrior.protection(originalHero);
    result.protection=Math.max(0,Number(originalHero.protection)||0)+result.protectionBonus;
    WarcraftCooking.apply(originalHero,result);result.cookingAttributes=cookingAttributes;
    WarcraftHumanNaga.apply(originalHero,result);
    WarcraftPaths.apply?.(originalHero,result);
    WarcraftTitanHeir.apply(originalHero,result);WarcraftKnight.apply(originalHero,result);
    WarcraftTitanPantheon.apply(originalHero,result);
    WarcraftRaces.apply(originalHero,result);
    WarcraftRaceChapter.apply(originalHero,result);
    WarcraftRaceReports.apply(originalHero,result);
    WarcraftRaceFollowup.apply(originalHero,result);
    WarcraftRaceDecisions.apply(originalHero,result);
    WarcraftGladiator.apply(originalHero,result);
    WarcraftBerserker.apply(originalHero,result);
    WarcraftWarriorFurther.apply(originalHero,result);
    WarcraftWildBarbarian.apply(originalHero,result);
    WarcraftPosthumous.apply(originalHero,result);
    WarcraftFallenSoldier.apply(originalHero,result);
    WarcraftFallenTalents.apply(originalHero,result);
    WarcraftScrolls.apply(originalHero,result);
    WarcraftMech.apply(h,result);
    WarcraftSmithWork.apply(h,result);
    if(typeof WarcraftMounts!=='undefined')WarcraftMounts.apply(h,result);
    result.passiveAttributes=passiveAttributes;result.talentBonuses=talentBonuses;
    result.grimoireBonus=grimoireBonus;
    result.reactionState=WarcraftReactions.state(h,result);result.stats.reactions=result.reactionState.total;
    return WarcraftSummaryEdits.apply(originalHero,WarcraftInsanity.apply(result,WarcraftInsanity.state(h,result)));
  }
  WarcraftDruid.setCalculator(calculate);
  WarcraftTime.setCalculator(calculate);
  if(typeof WarcraftScrap!=='undefined')WarcraftScrap.setCalculator(calculate);
  function row(name,value,formula,key=name){return `<div class="stat" data-summary-key="${esc(key)}"><div class="stat-top"><span>${esc(name)}</span><b>${esc(value)}</b></div><small class="formula">${esc(formula)}</small></div>`;}
  function chanceRow(name,attack){if(!attack||!attack.chanceSources?.length||attack.chance===null)return row(name,attack?(attack.chance===null?'Uzupełnij BUM':fmt(attack.chance)+'%'):'Brak broni',attack?attack.name+' · '+attack.formula:'Wyposaż broń dystansową lub miotaną w dłoniach.');const source=attack.chanceSources.join('; ');return `<div class="stat" data-summary-key="${esc(name)}"><div class="stat-top"><span>${esc(name)}</span><b><span class="weapon-effect-change" tabindex="0" title="${esc(source)}">${fmt(attack.chance)}%</span></b></div><small class="formula">${esc(attack.name)} · ${esc(attack.formula.replace(' + 7 (Mistrzostwo w różdżkach, str. 383)',' + 7'))}</small></div>`;}
  function damageRow(name,attack){
    if(attack.classDamage&&!attack.manualDamage)return `<div class="stat" data-summary-key="${esc(name+'|'+attack.slot)}" data-weapon-damage="${esc(attack.slot)}"><div class="stat-top"><span>${esc(name)}</span><b class="weapon-effect-change">${esc(attack.damage)}</b></div><small class="formula">${esc(attack.name+' · '+attack.damageFormula)}</small></div>`;
    if(attack.warriorDamage&&!attack.manualDamage)return `<div class="stat" data-summary-key="${esc(name+'|'+attack.slot)}" data-weapon-damage="${esc(attack.slot)}"><div class="stat-top"><span>${esc(name)}</span><b class="weapon-effect-change" title="${esc((attack.damageSources||[]).join('; '))}">${esc(attack.damage)}</b></div><small class="formula">${esc(attack.name+' · '+attack.damageFormula)}</small></div>`;
    if(attack.manualDamage){const key=attack.transformed?name+'|'+attack.name:attack.damageParts&&attack.baseDamageParts?name+'|'+attack.slot:name;return row(name,attack.damage,attack.name+' · '+attack.damageFormula,key);}
    if(attack.transformed)return `<div class="stat" data-summary-key="${esc(name+'|'+attack.name)}"><div class="stat-top"><span>${esc(name)}</span><b class="weapon-effect-change">${esc(attack.damage)}</b></div><small class="formula">${esc(attack.damageFormula)}</small></div>`;
    const p=attack.damageParts,b=attack.baseDamageParts;
    if(!p||!b)return row(name,attack.damage,attack.name+' · '+attack.damageFormula);
    const source=attack.damageSources?.join('; ')||'',wand=source.includes('Mistrzostwo w różdżkach');
    const die=n=>n?'1d'+n:'0',highlight=(value,changed,original)=>changed?`<span class="weapon-effect-change" tabindex="0" title="Bazowo: ${esc(original)}${source?' · '+esc(source):''}">${esc(value)}</span>`:esc(value);
    const dieChanged=p.die!==b.die,ratioChanged=p.attr!==b.attr||p.divisor!==b.divisor,modifierChanged=ratioChanged||p.modifier!==b.modifier;
    const sign=n=>n<0?' − '+Math.abs(n):' + '+n;
    const damage=highlight(die(p.die),dieChanged,die(b.die))+highlight(sign(p.modifier),modifierChanged,sign(b.modifier));
    const formula=highlight(die(p.die),dieChanged,die(b.die))+' + '+highlight(p.attr+'/'+p.divisor,ratioChanged,b.attr+'/'+b.divisor)+' + '+highlight(p.flat,p.flat!==b.flat,b.flat);
    return `<div class="stat" data-summary-key="${esc(name+'|'+attack.slot)}" data-weapon-damage="${esc(attack.slot)}"><div class="stat-top"><span>${esc(name)}</span><b>${damage}</b></div><small class="formula">${esc(attack.name)} · ${formula}${source&&!wand?' · '+esc(source):''}</small></div>`;
  }
  function arrangeSummary(h){
    const container=$('derived'),reactions=$('availableReactions');reactions.dataset.summaryKey='Dostępne Reakcje';container.prepend(reactions);
    const turnBudgetRow=$('turnBudgetRow');if(turnBudgetRow)reactions.after(turnBudgetRow);
    for(const el of container.children)if(!el.dataset.summaryKey)el.dataset.summaryKey=el.querySelector('label')?'Cel ataków i strzałów podstawowych':el.textContent.slice(0,200);
    const order=h.summaryOrder||[],items=[...container.children],defaults=new Map(items.map((el,index)=>[el.dataset.summaryKey,index])),rank=key=>order.includes(key)?order.indexOf(key):order.length+defaults.get(key);
    items.sort((a,b)=>rank(a.dataset.summaryKey)-rank(b.dataset.summaryKey));container.append(...items);
    items.forEach((el,index)=>{const controls=document.createElement('span');controls.className='summary-move-controls';for(const [direction,label]of [[-1,'↑'],[1,'↓']]){const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.moveSummary=String(direction);button.title=button.ariaLabel=(direction<0?'Przesuń w górę: ':'Przesuń w dół: ')+el.dataset.summaryKey;button.disabled=direction<0?index===0:index===items.length-1;controls.append(button);}el.querySelector('.summary-move-controls')?.remove();el.append(controls);});
  }
  document.addEventListener('click',e=>{const button=e.target.closest('[data-move-summary]');if(!button)return;const container=$('derived'),item=button.closest('[data-summary-key]'),items=[...container.children],index=items.indexOf(item),next=index+Number(button.dataset.moveSummary);if(!item||next<0||next>=items.length)return;const h=hero(),order=[...(h.summaryOrder||[])];for(const el of items)if(!order.includes(el.dataset.summaryKey))order.push(el.dataset.summaryKey);const a=order.indexOf(item.dataset.summaryKey),b=order.indexOf(items[next].dataset.summaryKey);[order[a],order[b]]=[order[b],order[a]];h.summaryOrder=order;const direction=button.dataset.moveSummary,key=item.dataset.summaryKey;update();save();[...container.children].find(el=>el.dataset.summaryKey===key)?.querySelector(`[data-move-summary="${direction}"]`)?.focus();});
  function talentDescription(text,h,c){const parts=text.split(/\n\s*[•]\s*/);return parts.length===1?WarcraftAbilityFormulas.render(text,h,c):WarcraftAbilityFormulas.render(parts[0],h,c)+'<ul>'+parts.slice(1).map(part=>'<li>'+WarcraftAbilityFormulas.render(part,h,c)+'</li>').join('')+'</ul>';}
  let abilitiesDirty=true;
  // Pola czysto opisowe (nazwy, notatki, źródła) nie zmieniają statystyk, więc
  // nie wymagają pełnego przeliczenia karty przy każdym znaku. Odświeżamy tylko
  // widoczną etykietę, a pełny update odkładamy do końca serii wpisywania.
  const textOnlyFields=new Set(['name','notes','abilities','equipment','phobiasManias','migrationNote']);
  let textUpdateTimer=0;
  // Ostatni wynik calculate pozwala odświeżyć pasek walki bez ponownego
  // przeliczania karty, gdy zmieniają się tylko bieżące punkty zasobów.
  let lastCalculation=null;
  function isTextOnlyEdit(el){
    if(el.dataset.attr)return /Source$/.test(el.dataset.part||'');
    if(el.dataset.piece)return ['name','effects'].includes(el.dataset.pieceField);
    if(el.dataset.hand)return ['name','effects'].includes(el.dataset.handField);
    if(el.dataset.field)return textOnlyFields.has(el.dataset.field)||/Source$/.test(el.dataset.field);
    return false;
  }
  // Pisanie z klawiatury w polu liczbowym odkłada pełne przeliczenie karty do
  // końca serii znaków. Ustawienie wartości przez skrypt lub import nie ma
  // zdarzenia keydown, więc nadal przelicza kartę natychmiast.
  const typingTargets=new WeakMap();
  document.addEventListener('keydown',e=>{const el=e.target;if(el instanceof HTMLInputElement&&el.type==='number')typingTargets.set(el,performance.now());},true);
  const typingRecently=el=>{const at=typingTargets.get(el);return at!==undefined&&performance.now()-at<1200;};
  function refreshTextEditPreview(el,h){
    if(el.dataset.field==='name'){$('summaryName').textContent=h.name||'Bez imienia';roster();}
    if(el.dataset.piece&&el.dataset.pieceField==='name'){const slot=el.dataset.piece,item=h.armorPieces[slot],target=$('piece-name-'+slot);if(target){target.textContent=WarcraftTrade.itemName(item)||'Brak nazwy przedmiotu';appendItemOverview(target,item);}}
    if(el.dataset.hand&&el.dataset.handField==='name'){const slot=el.dataset.hand,item=h.hands[slot],d=WarcraftWeapons.catalog[item.catalogId],target=$('hand-name-'+slot);if(target){target.textContent=WarcraftTrade.itemName(item)||d.name;appendItemOverview(target,item);}}
  }
  function scheduleTextUpdate(){
    clearTimeout(textUpdateTimer);
    textUpdateTimer=setTimeout(()=>{textUpdateTimer=0;update();},250);
  }
  // Bieżące punkty zasobów nie zmieniają statystyk, więc wystarczy odświeżyć
  // pasek walki i aktywne efekty; pełne przeliczenie i tak domknie debounce.
  function refreshCurrentPreview(h){
    const snapshot=lastCalculation;
    if(!snapshot||snapshot.h!==h)return;
    try{
      WarcraftHumanNaga.sync(h,snapshot.c);
      WarcraftRaceChapter.sync(h,snapshot.c);
      WarcraftRaceFollowup.sync(h,snapshot.c);
      WarcraftUI.refresh(h,snapshot.c);
    }catch{}
  }
  const resourceMaximumSnapshots=new WeakMap();
  function syncFullResources(h,stats,fallenReduction=0){
    const previous=resourceMaximumSnapshots.get(h);
    for(const key of ['hp','energy','stamina']){const maximum=Math.max(0,stats[key]),released=key==='hp'&&(previous?.fallenReduction||0)>fallenReduction;if(previous&&!released&&maximum>previous[key]&&h.current[key]===previous[key])h.current[key]=maximum;}
    resourceMaximumSnapshots.set(h,{...Object.fromEntries(['hp','energy','stamina'].map(key=>[key,Math.max(0,stats[key])])),fallenReduction});
  }
  function update(){
    if(textUpdateTimer){clearTimeout(textUpdateTimer);textUpdateTimer=0;}
    if(WarcraftDeathKnight.sync(hero())){const insanityInput=document.querySelector('[data-field=insanity]');if(insanityInput)insanityInput.value=hero().insanity;}
    if(WarcraftPosthumous.needsLedger(hero()))WarcraftPosthumous.sync(hero(),puBudget(hero(),calculate(hero())).free);
    if(WarcraftMageDecisions.frozen(hero())&&!(hero().shield>0))WarcraftMageDecisions.thaw(hero());
    WarcraftCooking.sync(hero());
    // Łańcuch synchronizacji czyta tylko statystyki i dopisuje zasoby, więc
    // wystarcza mu jeden wynik calculate. Świeży wynik powstaje niżej, po
    // synchronizacji transformacji, dla samego renderu karty.
    const syncC=calculate(hero());
    WarcraftHumanNaga.sync(hero(),syncC);
    WarcraftRaceChapter.sync(hero(),syncC);
    WarcraftRaceFollowup.sync(hero(),syncC);
    WarcraftRaceDecisions.sync(hero());
    WarcraftTitanHeir.sync(hero());WarcraftGladiator.sync(hero());WarcraftBerserker.sync(hero());if(WarcraftKnight.sync(hero())|WarcraftWarriorFurther.sync(hero(),WarcraftWarriorFurther.active(hero())?syncC:null))renderExtraResources();
     if(WarcraftWarSmith.sync(hero(),WarcraftWarSmith.active(hero())?syncC:null))renderExtraResources();
      if(WarcraftFallenSoldier.sync(hero(),WarcraftFallenSoldier.runicActive(hero())?syncC:null))renderExtraResources();
      if(WarcraftScrolls.sync(hero(),WarcraftScrolls.active(hero())?syncC:null))renderExtraResources();
      if(WarcraftMech.sync(hero(),WarcraftMech.active(hero())?syncC:null))renderExtraResources();
      if(typeof WarcraftScrap!=='undefined'&&WarcraftScrap.sync(hero()))renderExtraResources();
    if(WarcraftClassBooks.sync(hero(),syncC))renderExtraResources();
    if(WarcraftMage.sync(hero(),syncC))renderExtraResources();
    if(WarcraftWarrior.syncResources(hero())|WarcraftWarriorBooks.syncResources(hero(),syncC)|WarcraftPaladin.syncResources(hero(),syncC))renderExtraResources();
    const juchaPanel=$('juchaControls');if(juchaPanel){const h=hero(),known=WarcraftAbilities.state(h,syncC).owned,r=h.extraResources.find(r=>WarcraftAbilities.norm(r.name)==='jucha');juchaPanel.hidden=!known.has('war-fury:3:pragnienie-juchy');for(const b of juchaPanel.querySelectorAll('[data-jucha]')){b.hidden=b.dataset.jucha==='crush'&&!known.has('war-fury:3:pragnienie-zmiazdzenia');b.disabled=!r||r.current<7;}const remaining=h.castingTurns?.uses?.['warrior:crush']?.count||0,crush=juchaPanel.querySelector('[data-crush-hit]');crush.hidden=!remaining;crush.textContent='Zmiażdżenie: zgłoś akcję, która zadała obrażenia ('+remaining+' pozostało; Pancerz celu maks. 3)';}
    const h=hero();WarcraftStardust.sync(h);let c=calculate(h);WarcraftDruid.sync(h,c);const previousForm=h.transformation?.id;WarcraftTransformations.sync(h);if(previousForm&&!h.transformation)c=calculate(h);const s=c.stats;renderTransformationResources(h,c);
    lastCalculation={h,c};
    WarcraftTime.sync(h,c);WarcraftBattleBard.refreshUI(h,c);WarcraftPaladin.refreshUI(h,c);WarcraftDragonChampion.refreshUI(h);if($('energyRegenerationBlocked'))$('energyRegenerationBlocked').checked=WarcraftTime.regenerationBlocked(h);if($('activeTimeEffects'))$('activeTimeEffects').textContent=WarcraftTime.activeEffects(h).map(e=>e.label+' · pozostało '+e.remaining+' tur').join('; ');if($('reportBasicHit'))$('reportBasicHit').hidden=!WarcraftTime.basicRelevant(h,c);
    WarcraftResourceFormulas.apply(h,c);
    WarcraftScrolls.refresh(h,c);
    WarcraftMech.refresh(h);
    h.restrictedPU||=WarcraftBookPools.validate();
    WarcraftAbilityEffects.sync(h,c);
    h.rulesEdition=RULE_RELEASE.edition;
    h.magicRulesVersion=1;
    h.pathBonuses||={};h.talents||={};renderTalents(c);renderPathBonuses();
    $('reactionTotal').textContent=fmt(c.reactionState.total);$('reactionSources').textContent=c.reactionState.sources.join(' · ');$('reactionHelp').innerHTML=c.reactionState.notes.map(text=>`<p>${esc(text)}</p>`).join('');
        document.querySelectorAll('[data-report-combat]').forEach(b=>{const req=WarcraftCombatEvents.requirements(h,b.dataset.reportCombat);b.classList.toggle('is-cooling-down',req.reasons.length>0);b.style.opacity=req.reasons.length?'0.5':'';b.title=req.reasons.length?req.reasons.join(' ')+' Kliknij, aby potwierdzić zgodę MG.':'';});
    if(WarcraftTurnBudget.display){const tb=WarcraftTurnBudget.display(h),maxOut=$('turnBudgetMax');if(maxOut){maxOut.textContent=tb.max;$('turnBudgetLeft').textContent=tb.remaining;}}
    WarcraftTrade.render(h);
    $('magicNumbers').innerHTML=row('Umiejętności Magiczne (UM)',fmt(c.um),`${c.bum} BUM + ${WARCRAFT_BALANCE.magic.rankBonuses[c.skillState.skills.magic.rank]} SM + ${h.sm} korekta SM + ${h.umBonus} korekta UM + ${c.handTotals.um} przedmioty${WarcraftDragonChampion.umBonus(h)?' + 5 Dziedzictwo Porządku (str. 77)':''}`);
    if(WarcraftDragonChampion.umBonus(h))$('magicNumbers').querySelector('b')?.classList.add('ability-effect-change');
    if(c.actionPenalty)$('magicNumbers').innerHTML+=row('Szansa testu UM po Obłędzie',fmt(c.effectiveUm),`${fmt(c.um)} UM − ${c.actionPenalty} Obłęd`);
    const insanity=c.insanityState;$('insanityThreshold').textContent=fmt(insanity.threshold);$('insanityStatus').textContent=insanity.active?`Obłęd: −${insanity.penalty} do szans powodzenia wszystkich akcji (5 + ${fmt(insanity.excess)} ponad PO).`:insanity.immunities.length?'Wyjątek: brak zwykłej kary Obłędu — '+insanity.immunities.map(i=>i.name).join(', ')+'. Stosuj odrębne zasady z podręcznika.':'Brak Obłędu — Szaleństwo poniżej Progu Obłędu.';$('insanityStatus').className=insanity.active?'invalid':'muted';$('insanityPathNote').textContent=WarcraftDeathKnight.note(h);$('insanityThresholdSources').textContent='PO: 100'+insanity.bonuses.map(b=>' '+(b.amount>=0?'+ ':'− ')+fmt(Math.abs(b.amount))+' '+b.name).join('');$('insanitySoldierChoices').hidden=!(insanity.soldier&&h.level>=19);$('insanityAvatarChoice').hidden=!(insanity.soldier&&h.level>=22);
    for(const [field,level,value]of [['insanityUndeadChoice',19,insanity.undeadChoice],['insanityBoundaryChoice',19,insanity.boundaryChoice],['insanityAvatarChoice',22,insanity.avatarChoice]]){const input=document.querySelector(`[data-field="${field}"]`),explicit=insanity.soldier&&WarcraftPaths.explicitChoice(h,level);input.disabled=explicit;if(explicit)input.checked=!!value;input.title=explicit?'Wybór jest zarządzany w panelu ścieżki.':'';}
    const budget=puBudget(h,c);
    $('availablePU').textContent=`Dostępne PU: ${budget.free} · Dostępne PU na Umiejętności Podstawowe: ${budget.freeBasic}`;
    if(c.skillState.racialTotal.shared)$('availablePU').textContent+=' · Rasowe tylko na umiejętności: '+c.skillState.racialRemaining.basic+'/2 (wspólna pula)';else if(Object.values(c.skillState.racialTotal).some(Boolean)||Object.values(c.skillState.racialSpent).some(Boolean))$('availablePU').textContent+=' · Rasowe PU umiejętności (podstawowe/bitewne/zaawansowane): '+['basic','battle','advanced'].map(k=>c.skillState.racialRemaining[k]+'/'+c.skillState.racialTotal[k]).join(' / ');
    for(const k of Object.keys(ATTR)){$('total-'+k).textContent=fmt(c.a[k]);$('class-'+k).textContent='+'+classBonus(h,k);$('equipment-'+k).textContent=fmt(Math.floor(c.equipment.bonuses[k]));$('race-'+k).textContent=fmt((c.race.attributes[k]||0)+(k==='CHA'&&h.race==='Nagi'&&h.subrace==='Syrena'?Math.floor(1+c.a.INT/10):0));}
    for(const key of Object.keys(ATTR)){
      let cell=$('other-auto-'+key);
      if(!cell){cell=document.createElement('td');cell.id='other-auto-'+key;cell.className='attribute-auto-other ability-effect-change';$('class-'+key).after(cell);}
      const bonus=(c.talentBonuses.attributes[key]||0)+(c.passiveAttributes[key]||0)+(['INT','SPT'].includes(key)?c.grimoireBonus:0),sources=[];
      for(const level of WarcraftTalents.levels){const talent=WarcraftTalents.selected(h,level);if(!talent)continue;const amount=WarcraftTalents.bonuses({...h,talents:{[h.className]:{[level]:talent.id}}}).attributes[key]||0;if(amount)sources.push(talent.name+' (str. '+talent.page+'): '+(amount>0?'+':'')+fmt(amount));}
      if(c.passiveAttributes[key])sources.push((key==='INT'?'Moce niebios (str. 134)':key==='AGY'?'Przyspieszenie Fazowe (str. 381)':'Nauki Miłosierdzia (str. 261)')+': +'+fmt(c.passiveAttributes[key]));
      if(['INT','SPT'].includes(key)&&c.grimoireBonus)sources.push('Trzymany Grymuar: +'+fmt(c.grimoireBonus));
      cell.textContent=(bonus>0?'+':'')+fmt(bonus);cell.title=sources.join('\n');
      if(sources.length){const note=document.createElement('small');note.className='skill-source ability-effect-change';note.textContent=sources.join('; ');cell.append(note);}
    }
    for(const key of Object.keys(ATTR)){
      const total=$('total-'+key),bonus=c.passiveAttributes[key]||0,source=key==='INT'?'Moce niebios (str. 134)':key==='AGY'?'Przyspieszenie Fazowe (str. 381)':'Nauki Miłosierdzia (str. 261)';
      total.title=bonus?source+': +'+bonus:'';total.classList.toggle('ability-effect-change',!!bonus);
      if(bonus||key==='INT'&&h.className==='Druid'&&h.path==='Adept Astromancji'){
        const note=document.createElement('small');note.className='skill-source ability-effect-change';note.dataset.attributeSource=key;note.textContent=source+': +'+bonus+' '+key+(key==='INT'?' (maks. +10)':'');total.append(note);
      }
    }
    $('migrationNote').textContent=h.migrationNote;
    if(h.insanityMutation)$('class-INT').textContent+=' (−5 mutacja)';
    for(const [key,value]of Object.entries(WarcraftPathBonuses.attributes(h)))$('class-'+key).textContent+=` (${value>=0?'+':''}${value} ścieżka)`;
    $('masterySummary').textContent=`MBB: ranga ${c.skillState.skills.mbb.rank} (+${c.skillState.skills.mbb.rank*10}) · MBS: ranga ${c.skillState.skills.mbs.rank} (+${c.skillState.skills.mbs.rank*10}) · Sztuka Magiczna: ranga ${c.skillState.skills.magic.rank} · BUM: ${c.bum}`;
    updateSkills(c,budget);
    h.abilityState||=WarcraftAbilities.fresh();
    if($('character-abilities').hidden)abilitiesDirty=true;else updateAbilities(c,budget);
    for(const k of Object.keys(ATTR)){
      const rank=h.attrs[k].advances,next=rank+1,plus=$('advance-plus-'+k),minus=$('advance-minus-'+k);
      $('advance-value-'+k).textContent='+'+rank*5;plus.setAttribute('aria-disabled',String(rank>=4||budget.free<next));minus.setAttribute('aria-disabled',String(rank<=0));
      plus.title=rank>=4?'Maksymalne rozwinięcie +20':`Koszt: ${next} PU. Dostępne: ${budget.free} PU.`;
      $('advance-cost-'+k).textContent=rank>=4?'Maksimum':`Kolejne: ${next} PU`;
    }
    for(const slot of Object.keys(WarcraftEquipment.slots)){$('piece-value-'+slot).textContent=fmt(WarcraftEquipment.value(slot,h.armorPieces[slot]))+' pancerza';$('piece-name-'+slot).textContent=WarcraftTrade.itemName(h.armorPieces[slot])||'Brak nazwy przedmiotu';appendItemOverview($('piece-name-'+slot),h.armorPieces[slot]);}
    updateHands(c);
    $('armorTotal').textContent=fmt(c.armorExact);$('armorEffective').textContent='Redukcja obrażeń fizycznych i magicznych:';
    if(c.paladinResistSource)c.druidResistSource=[c.druidResistSource,c.paladinResistSource].filter(Boolean).join(' · ');
    $('armorTotal').classList.toggle('ability-effect-change',!!(c.transformation||c.timedArmorSource));$('armorTotal').title=(c.transformation?c.transformation.source+'; bonus pancerza: '+(c.transformation.armor||0)+(c.transformation.equipment?'':'; premie wyposażenia nieaktywne'):'')+(c.timedArmorSource?' · '+c.timedArmorSource:'');
    $('resistTotal').textContent=fmt(c.resist);
    $('resistTotal').classList.toggle('ability-effect-change',!!c.druidResistSource||!!c.wiaraResist);$('resistTotal').title=[c.druidResistSource,c.wiaraResist].filter(Boolean).join(' · ');if(c.druidArmorSource){$('armorTotal').classList.add('ability-effect-change');$('armorTotal').title+=' · '+c.druidArmorSource;}if(c.warriorArmorSource){$('armorTotal').classList.add('ability-effect-change');$('armorTotal').title+=' · '+c.warriorArmorSource;}if(c.wiaraArmor){$('armorTotal').classList.add('ability-effect-change');$('armorTotal').title+=($('armorTotal').title?' · ':'')+c.wiaraArmor;}if(c.warlockArmorSource){$('armorTotal').classList.add('ability-effect-change');$('armorTotal').title+=($('armorTotal').title?' · ':'')+c.warlockArmorSource;}if(c.pathArmorSource){$('armorTotal').classList.add('ability-effect-change');$('armorTotal').title+=($('armorTotal').title?' · ':'')+c.pathArmorSource;}
    $('shieldDefense').classList.toggle('defense-empty',h.shield<=0);$('shieldTotal').textContent=fmt(h.shield);
    h.protection=Math.max(0,Math.min(30,Math.floor(num(h.protection))));$('protectionDefense').classList.toggle('defense-empty',c.protection<=0);$('protectionTotal').textContent=fmt(c.protection);$('protectionTotal').classList.toggle('ability-effect-change',!!c.protectionBonus);
    let protectionSource=$('protectionAutoSource');if(!protectionSource){protectionSource=document.createElement('small');protectionSource.id='protectionAutoSource';protectionSource.className='skill-source ability-effect-change';document.querySelector('[data-field="protection"]').after(protectionSource);}protectionSource.hidden=!c.protectionBonus;protectionSource.textContent=c.protectionBonus?(WarcraftWarrior.protection(h)?'Utrzymanie Pozycji (str. 260): +7 Ochrony do końca tury, jeśli zgłoszono każdy Ruch/Szarżę.':'Migoczący na horyzoncie (str. 134): +5 Ochrony po Błysku · razem '+c.protection+'. Do twojej kolejnej tury.') :'';
    const valid=Object.values(h.attrs).map(a=>a.base).sort((a,b)=>a-b).join()===BASE.join();
    $('arrayStatus').className=valid?'valid':'invalid';$('arrayStatus').textContent=valid?'✓ Zestaw wartości startowych rozdany prawidłowo.':'⚠ Wartości bazowe nie odpowiadają zestawowi startowemu ze str. 15.';
    $('summaryName').textContent=h.name||'Bez imienia';$('summaryIdentity').textContent=`${h.race}${h.subrace?' — '+h.subrace:''} · ${h.className} · poziom ${h.level}${h.path?' · '+h.path:''}`;
    $('classHint').textContent='Cechy, darmowe rangi umiejętności i PU wyłącznie podstawowe z klasy naliczają się automatycznie.'+(CLASSES[h.className].choice?' Wybierz dodatkowe +2 STA lub +2 CHA.':'')+' Startowe zdolności i wyposażenie wprowadź według opisu klasy.';
    $('classChoiceField').hidden=!CLASSES[h.className].choice;
    document.querySelector('[data-field="classChoice"]').disabled=!CLASSES[h.className].choice;
    const path=CLASS_PATHS[h.className].find(p=>p.name===h.path);
    $('pathHint').textContent=(path?.note||'Lista ścieżek zależy od klasy. Bonusy i wymagania wybranej ścieżki nadal uzupełnij ręcznie.')+(path?' Opis: str. '+path.page+'.':'');
    const race=RACE_DETAILS[h.race];
    $('raceHint').textContent=(race.sizeNote?race.sizeNote+' ':'')+'Cechy i stałe rangi z rasy oraz podrasy naliczają się automatycznie (str. '+race.page+').';
    syncFullResources(h,s,c.fallenMaximumReduction||0);
    for(const k of ['hp','energy','stamina','preparation','fate']){
      if(k==='fate'){if(h.current.fate===undefined)h.current.fate=s.fate;if(document.activeElement!==$('max-fate'))$('max-fate').value=s.fate;}else $('max-'+k).textContent=fmt(s[k]);$('resource-formula-'+k).textContent=STATS[k][1]+` + bonus ${fmt(h.bonuses[k])}`;
      if(k==='energy'&&WarcraftTalents.intellect(h))$('resource-formula-'+k).innerHTML+='<span class="ability-effect-change"> + 3 (Tajemny Intelekt, str. 383)</span>';
      if(c.talentNotes?.[k])$('resource-formula-'+k).innerHTML+=' <span class="ability-effect-change">'+esc(c.talentNotes[k])+'</span>';
      if(k==='energy'&&c.druidSaturationActive)$('resource-formula-'+k).innerHTML+='<span class="ability-effect-change"> · Nasycenie (str. 326): na koniec tej tury odzyskasz '+c.druidSaturationRefund+' Energii z rozpoznanych kosztów (do maksimum).</span>';
      if(c.transformationSources?.[k])$('resource-formula-'+k).innerHTML+=' <span class="ability-effect-change">'+esc(c.transformationSources[k])+'</span>';
      if(c.racialStatSources?.[k])$('resource-formula-'+k).innerHTML+=' <span class="ability-effect-change"> · '+esc(c.racialStatSources[k])+'</span>';
      if(document.activeElement!==$('current-'+k))$('current-'+k).value=h.current[k];
    }
    updateExtraResources();WarcraftKnight.decorate(h);WarcraftWarriorFurther.decorate(h);
    WarcraftWarSmith.decorate(h);
    WarcraftWildBarbarian.decorate(h);
    WarcraftFallenSoldier.decorate(h);
    if(typeof WarcraftSloncowierca!=='undefined')WarcraftSloncowierca.decorate(h);
    if(typeof WarcraftObronca!=='undefined')WarcraftObronca.decorate(h);
    $('energyLabel').textContent=h.className==='Wojownik'?'Gniew':'Energia';
    let html='';for(const [k,[label,formula,unit='']]of Object.entries(STATS)){if(['hp','energy','stamina','preparation','fate','melee','ranged','load'].includes(k))continue;html+=row(label,fmt(s[k])+unit,formula+` + bonus ${fmt(h.bonuses[k])} + stałe bonusy rasy/umiejętności`+(c.talentNotes?.[k]?' · '+c.talentNotes[k]:''));}
    html+=c.attacks.basic.transformed||c.attacks.basic.chanceSources?.length?(c.attacks.basic.chance===null?row('Atak podstawowy','Brak w tej formie',c.attacks.basic.name):chanceRow('Atak podstawowy',c.attacks.basic)):row('Atak podstawowy',fmt(c.attacks.basic.chance)+'%',c.attacks.basic.name+' · '+c.attacks.basic.formula);
    html+=damageRow('Obrażenia ataku podstawowego',c.attacks.basic);
    if(c.combatEventNotes)html+='<p class="ability-effect-change">'+esc(c.combatEventNotes)+'</p>';
    if(c.dragonAttackNote)html+='<p class="ability-effect-change">'+esc(c.dragonAttackNote)+'</p>';
    for(const attack of c.attacks.melee.filter(attack=>attack!==c.attacks.basic&&(WarcraftBerserker.has(h,'Ramiona ponad bronie')||WarcraftForge.hasPerk(h,'Walka oburącz')||attack.damage!==c.attacks.basic.damage||attack.damageFormula!==c.attacks.basic.damageFormula)))html+=damageRow('Obrażenia ataku podstawowego · '+attack.name,attack);
    const shot=c.attacks.ranged[0];html+=chanceRow('Strzał podstawowy',shot);
    if(shot)html+=damageRow('Obrażenia strzału',shot);
    if(shot?.rangeSources?.length)html+=row('Zasięg strzału',fmt(shot.range)+' j.',`${shot.name} · ${shot.rangeSources.join(' · ')} · bazowo ${fmt(c.stats[WarcraftWeapons.catalog[h.hands[shot.slot].catalogId].kind==='thrown'?'throwRange':'range'])} j.`);
    for(const attack of c.attacks.ranged.filter(attack=>attack!==shot&&(attack.damage!==shot.damage||attack.damageFormula!==shot.damageFormula||attack.chance!==shot.chance))){html+=chanceRow('Strzał podstawowy · '+attack.name,attack);html+=damageRow('Obrażenia strzału · '+attack.name,attack);}
    if(c.handTotals.block||c.handTotals.blockBase)html+=row('Blok tarczą',fmt(c.handTotals.block)+'%','Wartość z tarczy'+(c.actionPenalty?' − '+c.actionPenalty+' Obłęd':'')+(c.paladinBlockSource?' · '+c.paladinBlockSource:'')+(typeof WarcraftMech!=='undefined'&&WarcraftMech.has(h,'Magnetyczna tarcza')?' · Magnetyczna tarcza (str. 70): Blok także wobec akcji w celach przyległych do Ciebie, maks. 2 razy na kolejkę':'')+'; wymagania zdolności i modyfikatory ścieżki sprawdź ręcznie.');
    html+=row('Obrażenia krytyczne',fmt(c.critical)+'%','Wartość bazowa 150%, str. 15; wyjątki sprawdź ręcznie');
    html+=row('Próg śmierci',fmt(c.death),'−(10 + maksymalne życie/2), str. 5; wynik w dół');
    if(c.mercyActive||WarcraftDragonChampion.has(h,'Świadectwa zeszłych wojen'))html+=`<div class="stat"><label>Cel ataków i strzałów podstawowych<select data-field="basicAttackTarget">${[['ordinary',c.mercyActive?'Zwykły cel (−2 obrażeń)':'Zwykły cel'],['demon','Demon'],['void','Istota Pustki'],['undead','Nieumarły'],['dragon','Smok'],['elemental','Żywiołak']].map(([value,label])=>`<option value="${value}"${(h.basicAttackTarget||'ordinary')===value?' selected':''}>${label}</option>`).join('')}</select></label><small class="formula">${c.mercyActive?'Nauki Miłosierdzia: −2 obrażeń poza Demonami, Istotami Pustki i Nieumarłymi (str. 261). ':''}${WarcraftDragonChampion.has(h,'Świadectwa zeszłych wojen')?'Świadectwa zeszłych wojen: +5 do ataku podstawowego i +3% jego krytyka przeciw Żywiołakom, Smokom i Demonom (str. 77).':''}</small></div>`;
    // Rozpiska UM znajduje się w zakładce Zdolności.
    $('loadSummary').innerHTML=row('Obciążenie — obecne',fmt(c.totalWeight)+' j.',`${fmt(h.weight)} pozostałe + ${fmt(c.inventoryWeight)} z plecaka + ${fmt(c.equippedWeight)} z założonych przedmiotów${c.scrapCount?' + '+fmt(c.scrapWeight)+' Złom ('+c.scrapCount+' × 0,15 j.)':''}`)+row('Obciążenie — limit',fmt(s.load)+' j.',STATS.load[1]+' + bonusy'+(c.talentNotes?.load?' · '+c.talentNotes.load:''))+row('Obciążenie — nadmiar',fmt(Math.floor(c.excess))+' j.',`Waga ${fmt(c.totalWeight)} − limit ${fmt(s.load)}; minimum 0`)+row('Kara z Obciążenia',fmt(c.overload),'−5 × nadmiar wagi, str. 6; wliczona w szanse umiejętności i ataków');
    const turnRow=document.getElementById('turnBudgetRow');if(turnRow)$('availableReactions').append(turnRow);
    $('derived').before($('availableReactions'));
    $('derived').innerHTML=html;
    for(const [key,note]of Object.entries(c.racialStatSources||{})){const label=key==='load'?'Obciążenie — limit':STATS[key]?.[0],el=[...$('derived').children,...$('loadSummary').children].find(el=>el.dataset.summaryKey===label);if(el){el.querySelector('b')?.classList.add('ability-effect-change');el.querySelector('.formula').textContent+=' · '+note;}}
    for(const [key,note]of Object.entries(c.talentNotes||{})){const label=key==='load'?'Obciążenie — limit':STATS[key]?.[0];for(const el of document.querySelectorAll('#derived [data-summary-key], #loadSummary [data-summary-key]'))if(el.dataset.summaryKey===label){el.querySelector('b')?.classList.add('ability-effect-change');el.querySelector('.formula').textContent+=note;}}
    if(c.paladinBlockSource)[...$('derived').children].find(el=>el.dataset.summaryKey==='Blok tarczą')?.querySelector('b')?.classList.add('ability-effect-change');
    for(const key of Object.keys(c.talentBonuses.attributes)){const el=$('total-'+key);el.classList.add('ability-effect-change');el.title+=(el.title?' · ':'')+'Talenty: +'+c.talentBonuses.attributes[key]+' · '+c.talentBonuses.sources;}
    if(c.grimoireBonus)for(const key of ['INT','SPT']){const el=$('total-'+key);el.classList.add('ability-effect-change');el.title+=(el.title?' · ':'')+'Grymuar (str. 366): +'+c.grimoireBonus;}
    for(const [key,value]of Object.entries(c.cookingAttributes||{})){const el=$('total-'+key);el.classList.add('ability-effect-change');el.title+=(el.title?' · ':'')+'Posiłek: '+(value>0?'+':'')+value;}
    for(const key of ['hp','xpRate'])if(WarcraftCooking.saved(h).effects.some(e=>e.recipe===(key==='hp'?'cooking:1:lekkostrawna-salatka':'cooking:1:wykwintny-dojrzewajacy-ser')))[...$('derived').children].find(el=>el.dataset.summaryKey===STATS[key][0])?.querySelector('b')?.classList.add('ability-effect-change');
    for(const [key,id]of [['armor','armorTotal'],['resist','resistTotal']])if(c.talentBonuses[key]){const el=$(id);el.classList.add('ability-effect-change');el.title+=(el.title?' · ':'')+'Talenty: +'+c.talentBonuses[key]+' · '+c.talentBonuses.sources;}
    if(c.transformation){for(const [key,source]of Object.entries(c.transformationSources||{})){const label=STATS[key]?.[0];for(const el of $('derived').querySelectorAll('[data-summary-key]'))if(el.dataset.summaryKey===label){el.querySelector('b')?.classList.add('ability-effect-change');el.querySelector('.formula').textContent+=' · '+source;}}}
    const critBonus=WarcraftCasting.fireboltCrit(h);if(critBonus){const crit=[...$('derived').children].find(el=>el.dataset.summaryKey===STATS.crit[0]);crit.querySelector('b').innerHTML=`<span class="weapon-effect-change" title="Ognisty Pocisk · Specjalizacja w Magii Ognia (str. 383)">${fmt(s.crit)}%</span>`;crit.querySelector('.formula').insertAdjacentHTML('afterend','<small class="ability-effect-change">+7% — Ognisty Pocisk, Specjalizacja w Magii Ognia (str. 383); premia na tę turę.</small>');}
    arrangeSummary(h);
    if(c.actionPenalty)for(const stat of $('derived').querySelectorAll('.stat'))if(stat.querySelector('.stat-top>span')?.textContent==='Odwaga')stat.querySelector('.formula').textContent+=' − '+c.actionPenalty+' Obłęd';
    const {pool,basic,free,freeBasic}=budget;
    $('progression').innerHTML=row('Pozostałe dowolne PU',fmt(free),`${pool} puli − ${c.advanceCost} za Cechy − ${c.skillState.spentGeneral} za umiejętności − ${h.spentPU} inne`)+row('Pozostałe dodatkowe PU podstawowe',fmt(freeBasic),`${basic} puli − ${c.skillState.spentBasic} zakupy − ${h.spentBasic} inne`)+row('Zwroty za nakładające się rangi',`${c.skillState.duplicateGeneral} ogólne / ${c.skillState.duplicateBasic} podstawowe`,'Uwzględnione już w pulach; str. 15.')+(free<0||freeBasic<0?'<p class="invalid">⚠ Przekroczono pulę PU po zmianie konfiguracji. Cofnij zakupy lub popraw ręczne korekty.</p>':'');
    const abilitySpent=WarcraftAbilities.state(h,c).spent;
    $('progression').querySelector('.formula').textContent+=` − ${abilitySpent} za zdolności`;
    $('progression').querySelectorAll('.formula')[1].textContent+=` − ${fmt(WarcraftAbilities.state(h,c).spentBasic)} za Księgę Kucharską`;
    if(Object.values(c.skillState.racialRemaining).some(v=>v<0)){const warning=document.createElement('p');warning.className='invalid';warning.textContent='Przekroczono rasową pulę PU na umiejętności po zmianie rasy lub Loa. Cofnij odpowiednie zakupy; nie przeniesiono ich do puli ogólnej.';$('progression').append(warning);}
    $('xpNext').textContent=h.level>=25?'Maksymalny poziom':fmt(WarcraftExperience.nextLevel(h));
    if($('levelUpBtn')){const cost=WarcraftExperience.levelCost(h);$('levelUpBtn').disabled=cost===null;$('levelUpBtn').title=cost===null?'Maksymalny poziom (25)':`Awans na poziom ${h.level+1}: ${cost} PD`;const warning=$('levelUpWarning');if(warning.dataset.hero!==h.id||cost===null||h.xp>=cost){warning.hidden=true;warning.textContent='';}else if(!warning.hidden)warning.textContent='! '+WarcraftExperience.advance(h).reason;}
    WarcraftUI.refresh(h,c);
    WarcraftClassBooks.refresh(h,c);
    WarcraftMage.refresh(h,c);
    WarcraftWarlock.refresh(h,c);
    WarcraftMageDecisions.refresh(h,c);
    WarcraftWarlockDecisions.refresh(h,c);
    WarcraftFeastBlessing.refresh(h);
    WarcraftHumanNaga.refresh(h,c);
    WarcraftRaceChapter.decorate(h);
    WarcraftRaceReports.ui(h);
    WarcraftRaceFollowup.ui(h,c);
    WarcraftRaceDecisions.ui(h,c);
    WarcraftTitanHeir.refresh(h);
    WarcraftCooking.refresh(h,c);
    WarcraftCompanions.render(h,c);
    if($('combatEventStatus'))$('combatEventStatus').textContent=h.combatEvents?.log?.at(-1)||'';
    WarcraftSummaryEdits.decorate(h,c,STATS);
    WarcraftResourceFormulas.refreshInline(document,h,c);
    WarcraftTitanPantheon.refresh(h,c);
  }
  function forgeItem(it){
    const ids=[...WarcraftForge.itemGifts(it.forgeGifts)],dragon=it.catalogId==='soul-dragon';
    const current=ids.find(id=>WarcraftForge.byId[id].name!=='Modyfikacja: Moździerz')||ids[0]||null;
    return {ids,dragon,current,canAddSecond:dragon&&ids.length===1};
  }
  function appendItemOverview(target,item){
    target.dataset.rarity=item.rarity||'ordinary';
    const record=item.type==='weapon'?item.weapon:item.type==='equipment'?item.armor:item;
    const parts=[];
    if(WarcraftForge.names(record).length)parts.push('Wzmocnienia Kuźni: '+WarcraftForge.names(record).join(', '));
    for(const [key,label]of Object.entries({armorBonus:'Pancerz',resistBonus:'Odporność na Magię',hitBonus:'Trafienie',damageBonus:'Obrażenia',umBonus:'UM'}))if(record[key])parts.push(`${label} ${record[key]>0?'+':''}${fmt(record[key])}`);
    const bonusParts=[];
    for(const [key,value]of Object.entries(record.bonuses||{}))if(value)bonusParts.push(`${value>0?'+':''}${fmt(value)} ${key}`);
    for(const [key,value]of Object.entries(record.statBonuses||{}))if(value)bonusParts.push(`${value>0?'+':''}${fmt(value)} ${STATS[key]?.[0]||key}`);
    if(bonusParts.length)parts.push(bonusParts.join(', '));
    const effect=WarcraftInventory.brief(item)||(record.catalogId?WarcraftWeapons.catalog[record.catalogId]?.effect:'');
    if(effect)parts.push(effect.replace(/\s+/g,' ').trim());
    if(!parts.length)return;
    const overview=document.createElement('span');overview.className='item-inline-overview';overview.innerHTML=WarcraftResourceFormulas.renderInline(' — '+parts.join(' · '));target.append(overview);
  }
  function addUnequipButtons(container){
    for(const summary of container.querySelectorAll('summary[data-slot]')){const button=document.createElement('button');button.type='button';button.className='primary unequip-item';button.textContent='Zdejmij przedmiot';button.setAttribute('aria-label','Zdejmij przedmiot: '+(summary.dataset.preview==='hand'?(summary.dataset.slot==='main'?'pierwsza dłoń':'druga dłoń'):WarcraftEquipment.slots[summary.dataset.slot]));button.onclick=e=>{e.preventDefault();e.stopPropagation();const h=hero(),slot=summary.dataset.slot,hand=summary.dataset.preview==='hand',source=hand?h.hands[slot]:h.armorPieces[slot];const present=hand?source.catalogId!=='none':WarcraftEquipment.active(slot,source)||source.name||source.effects||source.armorBonus||source.resistBonus||Object.values(source.bonuses).some(Boolean);if(!present)return;if(h.inventory.length>=500){alert('Plecak ma już 500 wpisów. Zwolnij miejsce przed zdjęciem przedmiotu.');return;}const item=WarcraftInventory.fresh();item.weight=source.weight||0;item.id=id();item.type=hand?'weapon':'equipment';item.slot=hand?'other':slot;item.name=source.name||(hand?WarcraftWeapons.catalog[source.catalogId].name:WarcraftEquipment.slots[slot]);item.rarity=source.rarity;item.effects=source.effects||(hand?WarcraftWeapons.catalog[source.catalogId].effect:'');if(hand){item.weapon=JSON.parse(JSON.stringify(source));h.hands[slot]=WarcraftWeapons.fresh()[slot];}else{item.armor=JSON.parse(JSON.stringify(source));h.armorPieces[slot]=WarcraftEquipment.fresh()[slot];}h.inventory.push(item);WarcraftHints.hide();render();save();};summary.append(button);}
  }
  function renderArmor(){
    const h=hero(),E=WarcraftEquipment;
    const options=(entries,selected)=>Object.entries(entries).map(([value,label])=>`<option value="${value}"${value===selected?' selected':''}>${esc(label)}</option>`).join('');
    $('armorPieces').innerHTML=Object.entries(E.slots).map(([slot,label])=>{
      const item=h.armorPieces[slot];
      return `<details class="armor-piece item-card"><summary class="item-summary" data-preview="armor" data-slot="${slot}" aria-describedby="itemTooltip"><span class="item-heading"><b>${label}</b><span id="piece-name-${slot}"></span></span><span id="piece-value-${slot}"></span></summary><div class="fields"><label>Nazwa elementu<input data-piece="${slot}" data-piece-field="name" maxlength="200" value="${esc(item.name)}" placeholder="Np. hełm strażnika"></label>${E.accessory(slot)?'':`<label>Rodzaj<select data-piece="${slot}" data-piece-field="type">${options(E.types,item.type)}</select></label>`}${slot==='legs'&&h.race==='Nagi'?`<label class="naga-belt-field" title="Zaznacz, gdy nogawice przerobiono na specjalny pas dla wężowego ciała (str. 542): bonusy przedmiotu działają poza bonusem Pancerza i typem. Odznaczenie przywraca zwykłe nogawice i pozwala zadeklarować modyfikację ponownie."><input data-piece="legs" data-piece-field="nagaBelt" type="checkbox"${item.nagaBelt===true?' checked':''}> Zmodyfikowany pancerz pod istotę pełzającą</label>`:''}<label>Rzadkość<select data-piece="${slot}" data-piece-field="rarity">${options(E.rarities,item.rarity)}</select></label><label>Dodatkowe efekty (notatka)<textarea data-piece="${slot}" data-piece-field="effects" maxlength="10000" rows="2">${esc(item.effects)}</textarea></label><label>Dodatkowy bonus Pancerza<input data-piece="${slot}" data-piece-field="armorBonus" type="number" step="any" value="${item.armorBonus}"></label><label>Bonus Odporności na Magię<input data-piece="${slot}" data-piece-field="resistBonus" type="number" step="any" value="${item.resistBonus}"></label></div>${E.accessory(slot)?'<p class="muted">Ten przedmiot nie ma rodzaju pancerza. Jego bazowy Pancerz wynosi 0; ewentualną ochronę wpisz jako dodatkowy bonus.</p>':''}<div class="armor-attributes">${Object.keys(ATTR).map(k=>`<label>${k} ±<input aria-label="${label}: bonus ${k}" data-piece="${slot}" data-piece-bonus="${k}" type="number" step="1" value="${item.bonuses[k]}"></label>`).join('')}</div><details class="forge-mini" id="piece-forge-${slot}" hidden><summary>Wzmocnienia Kuźni</summary><div id="piece-forge-applied-${slot}" class="forge-list"></div><label>Wzmocnienie (także od sojusznika — Kowala)<select id="piece-forge-gift-${slot}"></select></label><button type="button" id="piece-forge-add-${slot}">Dodaj Wzmocnienie</button><button type="button" id="piece-forge-remove-${slot}" hidden>Usuń Wzmocnienie</button><p id="piece-forge-notes-${slot}" class="muted"></p></details></details>`;
    }).join('');
    for(const summary of $('armorPieces').querySelectorAll('summary[data-preview="armor"]')){const card=summary.closest('.armor-piece');if(card)card.dataset.armorSlot=summary.dataset.slot;}
    addUnequipButtons($('armorPieces'));
    for(const slot of Object.keys(WarcraftEquipment.slots)){
      const h=hero(),target={key:'armor:'+slot,it:h.armorPieces[slot],slot},giftSelect=$('piece-forge-gift-'+slot),box=$('piece-forge-'+slot),add=$('piece-forge-add-'+slot),removeOne=$('piece-forge-remove-'+slot),appliedBox=$('piece-forge-applied-'+slot);
      const fill=()=>{
        const it=hero().armorPieces[slot],applied=[...WarcraftForge.itemGifts(it.forgeGifts)],current=giftSelect.value;
        const compatible=WarcraftForge.gifts.filter(a=>a.name!=='Kowal'&&WarcraftForge.compatible(a,{key:target.key,it,slot}));
        box.hidden=!compatible.length&&!applied.length;
        giftSelect.innerHTML='<option value="">— wybierz wzmocnienie —</option>'+[...new Set(compatible.map(a=>a.name))].map(name=>`<option value="${esc(name)}"${name===current?' selected':''}>${esc(name)}</option>`).join('');
        const notes=$('piece-forge-notes-'+slot);notes.textContent=WarcraftForge.description(it)?'Wzmocnienia Kuźni:\n'+WarcraftForge.description(it): '';notes.hidden=true;
        const flags=forgeItem(it);
        add.hidden=!(!applied.length||flags.canAddSecond);
        giftSelect.parentElement.hidden=add.hidden;
        add.textContent=flags.canAddSecond?'Dodaj drugie Wzmocnienie':'Dodaj Wzmocnienie';
        add.disabled=giftSelect.disabled=!compatible.length;
        removeOne.hidden=!applied.length;
        appliedBox.innerHTML=applied.map(id=>`<div class="forge-line"><span>${esc(WarcraftForge.description({forgeGifts:[id]}))}</span>${applied.length>1?`<button type="button" class="forge-remove" data-id="${id}" aria-label="Usuń Wzmocnienie: ${esc(WarcraftForge.byId[id].name)}">Usuń</button>`:''}</div>`).join('');
        for(const button of appliedBox.querySelectorAll('button'))button.onclick=()=>{
          const id=button.dataset.id;if(!confirm('Usunąć „'+WarcraftForge.byId[id].name+'” z tego elementu pancerza?'))return;
          if(WarcraftForge.remove(hero(),'armor:'+slot,id)){update();save();fill();}
        };
      };
      removeOne.onclick=()=>{
        const it=hero().armorPieces[slot],id=forgeItem(it).current;if(!id)return;
        if(!confirm('Usunąć „'+WarcraftForge.byId[id].name+'” z tego elementu pancerza?'))return;
        if(WarcraftForge.remove(hero(),'armor:'+slot,id)){update();save();fill();}
      };
      box.hidden=true;fill();giftSelect.addEventListener('focus',fill);giftSelect.addEventListener('mousedown',fill);
      add.onclick=()=>{
        fill();const name=giftSelect.value;if(!name)return;
        if(!WarcraftForge.active(hero())&&!confirm('Wzmocnienie można przyjąć tylko, jeśli otrzymujesz ten efekt od sojusznika (Kowala/Kleryka Kuźni). Czy chcesz mimo tego kontynuować?'))return;
        const result=WarcraftForge.applyAlly(hero(),'armor:'+slot,name);if(!result.ok){alert(result.reason);return;}update();save();box.open=true;fill();
      };
      giftSelect.addEventListener('change',fill);
    }
  }
  function updateArmorAccess(){
    const h=hero(),E=WarcraftEquipment,access=E.armorAccess(h),issues=[];
    for(const slot of Object.keys(E.slots)){
      const card=document.querySelector('#armorPieces .armor-piece[data-armor-slot="'+slot+'"]');
      if(!card)continue;
      const item=h.armorPieces[slot],info=!E.accessory(slot)&&E.active(slot,item)?access[item.type]:null,blocked=!!info&&!info.allowed;
      let warning=card.querySelector('.armor-access-warning');
      if(blocked){
        if(!warning){warning=document.createElement('p');warning.className='invalid armor-access-warning';warning.setAttribute('role','status');card.querySelector('summary').after(warning);}
        const text='Brak dostępu: '+info.label+' — '+info.reason;
        if(warning.textContent!==text)warning.textContent=text;
        warning.hidden=false;card.classList.add('armor-unavailable');
        issues.push(E.slots[slot]+' — '+info.label);
      }else{
        if(warning){warning.hidden=true;warning.textContent='';}
        card.classList.remove('armor-unavailable');
      }
    }
    const summary=$('armorAccessWarning');
    if(summary){
      if(issues.length){summary.textContent='Uwaga: wybrane elementy pancerza są niedostępne dla postaci: '+issues.join('; ')+'. Karta nie usuwa ich automatycznie — zmień rodzaj, zdejmij element lub uzgodnij wyjątek z MG.';summary.hidden=false;}
      else {summary.textContent='';summary.hidden=true;}
    }
  }
  function renderHands(){
    const h=hero(),W=WarcraftWeapons;
    $('handItems').innerHTML=['main','off'].map(slot=>{
      const it=h.hands[slot],label=slot==='main'?'Pierwsza dłoń (główna)':'Druga dłoń (pomocnicza)';
      const options=Object.entries(W.catalog).filter(([id,d])=>(!WarcraftForge.weapons[id]||id===WarcraftForge.saved(h).weapon||id===it.catalogId)).map(([id,d])=>`<option value="${id}"${it.catalogId===id?' selected':''}>${esc(d.name)}</option>`).join('');
      const field=(key,title)=>`<label>${title}<input data-hand="${slot}" data-hand-field="${key}" type="number" step="any" value="${it[key]}"></label>`;
      return `<details class="armor-piece item-card hand-item" id="hand-card-${slot}"><summary class="item-summary" data-preview="hand" data-slot="${slot}" aria-describedby="itemTooltip"><span class="item-heading"><b>${label}</b><span id="hand-name-${slot}"></span></span><span id="hand-status-${slot}"></span></summary><p class="invalid" id="hand-lock-${slot}" hidden>Druga dłoń zajęta przez broń dwuręczną. Jej zapis pozostaje zachowany, ale bonusy nie działają.</p><fieldset id="hand-fields-${slot}"><legend class="sr-only">${label}</legend><div class="fields"><label>Nazwa przedmiotu<input data-hand="${slot}" data-hand-field="name" maxlength="200" value="${esc(it.name)}"></label><label>Przedmiot / broń<select data-hand="${slot}" data-hand-field="catalogId">${options}</select></label><label>Chwyt<select id="hand-grip-${slot}" data-hand="${slot}" data-hand-field="grip"><option value="1"${it.grip===1?' selected':''}>Jedna dłoń</option><option value="2"${it.grip===2?' selected':''}>Dwie dłonie</option></select></label><label>Rzadkość<select data-hand="${slot}" data-hand-field="rarity">${Object.entries(WarcraftEquipment.rarities).map(([id,name])=>`<option value="${id}"${it.rarity===id?' selected':''}>${name}</option>`).join('')}</select></label></div><p id="hand-effect-${slot}" class="muted"></p><label>Dodatkowe efekty (notatka)<textarea data-hand="${slot}" data-hand-field="effects" maxlength="10000" rows="2">${esc(it.effects)}</textarea></label><div class="fields three">${field('hitBonus','Bonus do trafienia tej broni')}${field('damageBonus','Bonus do obrażeń tej broni')}${field('armorBonus','Dodatkowy Pancerz')}${field('resistBonus','Bonus Odporności na Magię')}${field('umBonus','Dodatkowy bonus UM')}</div><div class="fields three" id="hand-custom-${slot}"><label>Kostka (0 = brak)<input data-hand="${slot}" data-hand-field="die" type="number" min="0" max="100" step="1" value="${it.die}"></label><label>Cecha obrażeń<select data-hand="${slot}" data-hand-field="damageAttr">${Object.keys(ATTR).map(k=>`<option${k===it.damageAttr?' selected':''}>${k}</option>`).join('')}</select></label><label>Dzielnik Cechy<input data-hand="${slot}" data-hand-field="divisor" type="number" min="1" step="1" value="${it.divisor}"></label></div><div class="armor-attributes">${Object.keys(ATTR).map(k=>`<label>${k} ±<input aria-label="${label}: bonus ${k}" data-hand="${slot}" data-hand-bonus="${k}" type="number" step="1" value="${it.bonuses[k]}"></label>`).join('')}</div><details class="forge-mini" id="hand-forge-${slot}" hidden><summary>Wzmocnienia Kuźni</summary><div id="hand-forge-applied-${slot}" class="forge-list"></div><label>Wzmocnienie (także od sojusznika — Kowala)<select id="hand-forge-gift-${slot}"></select></label><button type="button" id="hand-forge-add-${slot}">Dodaj Wzmocnienie</button><button type="button" id="hand-forge-remove-${slot}" hidden>Usuń Wzmocnienie</button></details></fieldset></details>`;
    }).join('');
    addUnequipButtons($('handItems'));
    for(const slot of ['main','off']){
     {
      const card=$('hand-card-'+slot),button=document.createElement('button'),picker=document.createElement('label'),select=document.createElement('select');
      button.type='button';button.className='primary';button.textContent='Załóż przedmiot';button.dataset.equipEmptyHand=slot;
      button.setAttribute('aria-label','Załóż przedmiot: '+(slot==='main'?'pierwsza dłoń':'druga dłoń'));button.setAttribute('aria-expanded','false');
      picker.className='hand-equip-picker';picker.hidden=true;picker.textContent='Broń z ekwipunku — '+(slot==='main'?'pierwsza dłoń':'druga dłoń');
      picker.id='hand-equip-picker-'+slot;button.setAttribute('aria-controls',picker.id);select.dataset.handInventory=slot;picker.append(select);
      card.querySelector('summary').append(button);$('hand-fields-'+slot).before(picker);
      button.onclick=e=>{e.preventDefault();e.stopPropagation();picker.hidden=!picker.hidden;button.setAttribute('aria-expanded',String(!picker.hidden));if(!picker.hidden){card.open=true;select.focus();}};
      select.onchange=()=>{
        const h=hero(),W=WarcraftWeapons,item=h.inventory.find(it=>it.id===select.value),locked=slot==='off'&&W.hands(h.hands.main)===2&&!W.giant(h)&&!WarcraftKnight.has(h,'Obrońca Królestwa')&&!WarcraftPaths.has?.(h,'Ciężar Sprawiedliwości');
        if(!item||item.type!=='weapon'||h.hands[slot].catalogId!=='none'||locked||!W.canEquip(h,item.weapon,slot))return;
        const displaced=W.equipSlots(h,item.weapon,slot).filter(s=>h.hands[s].catalogId!=='none');
        if(displaced.length&&!confirm('Założyć „'+item.name+'”? Przedmioty z zajętych dłoni trafią do plecaka.')){select.value='';return;}
        if(!WarcraftInventory.equip(h,item.id,slot)){alert('Nie można założyć przedmiotu: sprawdź dłoń i miejsce w plecaku.');return;}
        WarcraftHints.hide();render();save();
      };
     }
      const select=$('hand-forge-gift-'+slot),box=$('hand-forge-'+slot),removeOne=$('hand-forge-remove-'+slot);
      $('hand-forge-add-'+slot).onclick=()=>{
        const h=hero(),name=select.value;if(!name)return;
        if(!WarcraftForge.active(h)&&!confirm('Wzmocnienie można przyjąć tylko, jeśli otrzymujesz ten efekt od sojusznika (Kowala/Kleryka Kuźni). Czy chcesz mimo tego kontynuować?'))return;
        const result=WarcraftForge.applyAlly(h,'hand:'+slot,name);if(!result.ok){alert(result.reason);return;}update();save();box.open=true;
      };
      removeOne.onclick=()=>{
        const it=hero().hands[slot],id=forgeItem(it).current;if(!id)return;
        if(!confirm('Usunąć „'+WarcraftForge.byId[id].name+'” z tej broni?'))return;
        if(WarcraftForge.remove(hero(),'hand:'+slot,id)){update();save();}
      };
    }
  }
  function extraTraitsBlock(nodes,open){
    nodes=nodes.filter(Boolean);if(!nodes.length||nodes[0].closest('.extra-traits'))return;
    const block=document.createElement('details');block.className='extra-traits';block.open=open;
    const summary=document.createElement('summary');summary.textContent='Dodatkowe cechy';block.append(summary);
    nodes[0].before(block);for(const node of nodes)block.append(node);
  }
  function updateHands(c){
    updateArmorAccess();
    for(const [slot,item]of Object.entries(hero().armorPieces)){
      const input=document.querySelector(`[data-piece="${slot}"][data-piece-field="armorBonus"]`),card=input?.closest('.armor-piece');
      if(!card)continue;
      extraTraitsBlock([input.closest('label'),card.querySelector(`[data-piece="${slot}"][data-piece-field="resistBonus"]`)?.closest('label'),card.querySelector('.armor-attributes')],!WarcraftEquipment.accessory(slot)||item.rarity!=='ordinary');
    }
    for(const slot of ['main','off']){const card=$('hand-card-'+slot);extraTraitsBlock([card?.querySelector('.armor-attributes')],true);}
    const h=hero(),W=WarcraftWeapons,giant=W.giant(h),locked=W.hands(h.hands.main)===2&&!giant&&!WarcraftKnight.has(h,'Obrońca Królestwa')&&!WarcraftPaths.has?.(h,'Ciężar Sprawiedliwości');
    for(const slot of ['main','off']){
      const it=h.hands[slot],d=W.catalog[it.catalogId],blocked=slot==='off'&&it.catalogId!=='none'&&!W.active(h.hands,h).some(([key])=>key===slot);
      $('hand-name-'+slot).textContent=WarcraftTrade.itemName(it)||d.name;
      appendItemOverview($('hand-name-'+slot),it);
      $('hand-status-'+slot).textContent=blocked?'Nieaktywna':W.hands(it)===2&&W.effectiveHands(it,h)===1?'Uścisk Giganta — jednoręcznie':W.hands(it)===2?'Dwuręczna':it.catalogId==='none'?'Pusta':'Jednoręczna';
      $('hand-fields-'+slot).disabled=slot==='off'&&locked;
      $('hand-lock-'+slot).hidden=!(slot==='off'&&locked);
      const equipButton=document.querySelector('[data-equip-empty-hand="'+slot+'"]'),picker=$('hand-equip-picker-'+slot),inventorySelect=picker.querySelector('select'),empty=it.catalogId==='none'&&!(slot==='off'&&locked);
      equipButton.hidden=!empty;
      if(!empty){picker.hidden=true;equipButton.setAttribute('aria-expanded','false');}
      const available=h.inventory.filter(item=>item.type==='weapon'&&item.quantity>0&&W.canEquip(h,item.weapon,slot)),selected=inventorySelect.value;
      inventorySelect.innerHTML='<option value="">'+(available.length?'Wybierz przedmiot…':'Brak pasujących broni w ekwipunku')+'</option>'+available.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.name)+'</option>').join('');
      inventorySelect.value=available.some(item=>item.id===selected)?selected:'';inventorySelect.disabled=!available.length;
      $('hand-grip-'+slot).disabled=!d.flexible||slot==='off'&&!giant||blocked;
      for(const option of document.querySelector(`[data-hand="${slot}"][data-hand-field="catalogId"]`).options){const item=W.catalog[option.value];option.disabled=slot==='off'&&item.hands===2&&!item.flexible&&!(giant&&item.kind==='melee');}
      $('hand-grip-'+slot).value=W.hands(it);
      $('hand-custom-'+slot).hidden=!d.custom;
      $('hand-effect-'+slot).textContent=d.effect+(WarcraftForge.description(it)?'\nWzmocnienia Kuźni:\n'+WarcraftForge.description(it):'');
      const forgeBox=$('hand-forge-'+slot),canForge=it.catalogId!=='none',forgeSelect=$('hand-forge-gift-'+slot),removeOne=$('hand-forge-remove-'+slot),appliedBox=$('hand-forge-applied-'+slot),target={key:'hand:'+slot,it,weapon:true,slot:''};
       forgeBox.hidden=!canForge;
      if(canForge){
        const applied=[...WarcraftForge.itemGifts(it.forgeGifts)],flags=forgeItem(it);
        const compatible=WarcraftForge.gifts.filter(a=>a.name!=='Kowal'&&WarcraftForge.compatible(a,target));
        const current=forgeSelect.value;
        forgeSelect.innerHTML='<option value="">— wybierz wzmocnienie —</option>'+[...new Set(compatible.map(a=>a.name))].map(name=>`<option value="${esc(name)}"${name===current?' selected':''}>${esc(name)}</option>`).join('');
        forgeSelect.disabled=!compatible.length;
        $('hand-forge-add-'+slot).hidden=!(!applied.length||flags.canAddSecond);
        forgeSelect.parentElement.hidden=$('hand-forge-add-'+slot).hidden;
        $('hand-forge-add-'+slot).textContent=flags.canAddSecond?'Dodaj drugie Wzmocnienie':'Dodaj Wzmocnienie';
        $('hand-forge-add-'+slot).disabled=forgeSelect.disabled;
        removeOne.hidden=!applied.length;
        appliedBox.innerHTML=applied.map(id=>`<div class="forge-line"><span>${esc(WarcraftForge.description({forgeGifts:[id]}))}</span>${applied.length>1?`<button type="button" class="forge-remove" data-id="${id}" aria-label="Usuń Wzmocnienie: ${esc(WarcraftForge.byId[id].name)}">Usuń</button>`:''}</div>`).join('');
        for(const button of $('hand-forge-applied-'+slot).querySelectorAll('button'))button.onclick=()=>{
          const id=button.dataset.id;if(!confirm('Usunąć „'+WarcraftForge.byId[id].name+'” z tej broni?'))return;
          if(WarcraftForge.remove(hero(),'hand:'+slot,id)){update();save();}
        };
      }
      $('hand-card-'+slot).classList.toggle('is-locked',blocked);
      const summary=$('hand-card-'+slot).querySelector('summary');let gripButton=summary.querySelector('.staff-grip-toggle');
      if(it.catalogId==='staff'){
        if(!gripButton){gripButton=document.createElement('button');gripButton.type='button';gripButton.className='staff-grip-toggle';summary.insertBefore(gripButton,summary.querySelector('.unequip-item'));gripButton.onclick=e=>{e.preventDefault();e.stopPropagation();const item=hero().hands[slot];item.grip=W.hands(item)===2?1:2;update();save();};}
        gripButton.textContent=W.hands(it)===2?'Używaj jednorącz':'Używaj oburącz';gripButton.disabled=blocked||slot==='off'&&!giant;gripButton.title='Kostur: jednorącz 1d6 + STR/20; oburącz 1d8 + STR/10. W obu chwytach +5 UM.';
      }else gripButton?.remove();
    }
    for(const select of document.querySelectorAll('[data-inventory-hand]')){const item=h.inventory.find(it=>it.id===select.dataset.inventoryHand),off=select.querySelector('option[value="off"]');if(item&&off)off.disabled=!W.canEquip(h,item.weapon,'off');}
    $('weaponAttacks').innerHTML=[...c.attacks.melee,...c.attacks.ranged].map(attack=>row((attack.mode==='melee'?'Atak podstawowy':'Strzał podstawowy')+' · '+attack.name,attack.chance===null?'Uzupełnij BUM':fmt(attack.chance)+'%',attack.formula)+damageRow('Obrażenia',attack)).join('');
  }
  function renderSkills(){
    const h=hero(),S=WarcraftSkills;
    $('skillsCatalog').innerHTML=Object.entries({basic:'Umiejętności Podstawowe',battle:'Umiejętności Bitewne',advanced:'Umiejętności Zaawansowane'}).map(([group,label])=>`<section class="skill-group"><h3>${label}</h3><div class="table-wrap"><table class="skills-table"><thead><tr><th>Umiejętność</th><th>Ranga</th><th>Cecha</th><th>Szansa / premia</th><th>Korekta szansy</th><th>Zakup / zwrot PU</th></tr></thead><tbody>${S.definitions.filter(d=>d.group===group).map(d=>`<tr><td><span tabindex="0" class="hint-target" data-rule-kind="skill" data-rule-key="${d.id}" aria-describedby="ruleTooltip">${esc(d.name)}</span><small class="skill-source" id="skill-source-${d.id}"></small></td><td><span class="skill-rank" id="skill-rank-${d.id}"></span></td><td>${group==='advanced'?'—':`<select aria-label="Cecha dla ${esc(d.name)}" data-skill-attribute="${d.id}" id="skill-attribute-${d.id}"></select>`}</td><td><span class="skill-chance" id="skill-chance-${d.id}"></span><small class="skill-source" id="skill-formula-${d.id}"></small>${d.id==='search'?`<div class="skill-option" id="skill-options-search" hidden><span>Oko do szczegółów:</span><label><input type="radio" name="skill-search-choice" data-skill-choice="search" value="crit"> +1% krytyka</label><label><input type="radio" name="skill-search-choice" data-skill-choice="search" value="energy"> +1 maks. Energii</label></div>`:''}${d.id==='sailing'?`<div class="skill-option" id="skill-options-sailing" hidden><label><input type="checkbox" data-skill-aboard="sailing"> Na pokładzie okrętu (+1 Przeznaczenia)</label></div>`:''}</td><td>${group==='advanced'?'—':`<input aria-label="Korekta szansy: ${esc(d.name)}" type="number" step="any" data-skill-bonus="${d.id}" value="${h.skills[d.id].bonus}">`}</td><td><div class="skill-buttons"><button id="skill-buy-${d.id}-general" data-buy-skill="${d.id}" data-pool="general"></button>${group==='basic'?`<button id="skill-buy-${d.id}-basic" data-buy-skill="${d.id}" data-pool="basic"></button>`:''}<button id="skill-refund-${d.id}" data-refund-skill="${d.id}" aria-label="Cofnij zakup: ${esc(d.name)}">−</button></div><small class="skill-level" id="skill-level-${d.id}"></small></td></tr>`).join('')}</tbody></table></div></section>`).join('');
  }
  function arrangeSkills(h){
    for(const body of document.querySelectorAll('#skillsCatalog tbody')){
      const rows=[...body.children],id=row=>row.querySelector('[data-rule-key]')?.dataset.ruleKey;
      if(!rows.length||WarcraftSkills.byId[id(rows[0])]?.group==='advanced')continue;
      const order=h.skillOrder||[],defaults=new Map(rows.map((row,index)=>[id(row),index])),rank=row=>order.includes(id(row))?order.indexOf(id(row)):order.length+defaults.get(id(row));
      const ordered=[...rows].sort((a,b)=>rank(a)-rank(b));
      // Przenosimy wiersze tylko przy rzeczywistej zmianie kolejności: samo
      // append() odłącza wiersz od dokumentu i odbiera fokus polu w tabeli.
      if(ordered.some((row,index)=>rows[index]!==row)){
        const active=document.activeElement,keep=body.contains(active)?{el:active,start:active.selectionStart,end:active.selectionEnd,dir:active.selectionDirection}:null;
        body.append(...ordered);
        if(keep&&keep.el.isConnected){keep.el.focus({preventScroll:true});try{keep.el.setSelectionRange(keep.start,keep.end,keep.dir);}catch{}}
      }
      ordered.forEach((row,index)=>{row.querySelector('[data-skill-move-controls]')?.remove();const controls=document.createElement('span');controls.className='summary-move-controls skill-move-controls';controls.dataset.skillMoveControls='';for(const direction of [-1,1]){const button=document.createElement('button');button.type='button';button.textContent=direction<0?'↑':'↓';button.dataset.moveSkill=String(direction);button.title=button.ariaLabel=(direction<0?'Przesuń w górę: ':'Przesuń w dół: ')+WarcraftSkills.byId[id(row)].name;button.disabled=direction<0?index===0:index===ordered.length-1;controls.append(button);}row.querySelector('[data-rule-key]').after(controls);});
    }
  }
  document.addEventListener('click',e=>{const button=e.target.closest('[data-move-skill]');if(!button)return;const row=button.closest('tr'),rows=[...row.parentElement.children],index=rows.indexOf(row),next=index+Number(button.dataset.moveSkill);if(next<0||next>=rows.length)return;[rows[index],rows[next]]=[rows[next],rows[index]];const h=hero(),id=row=>row.querySelector('[data-rule-key]').dataset.ruleKey,group=WarcraftSkills.byId[id(row)].group;h.skillOrder=[...(h.skillOrder||[]).filter(key=>WarcraftSkills.byId[key]?.group!==group),...rows.map(id)];arrangeSkills(h);save();row.querySelector('[data-move-skill="'+button.dataset.moveSkill+'"]')?.focus();});
  function updateSkills(c,budget){
    const h=hero(),S=WarcraftSkills;
    for(const d of S.definitions){const state=c.skillState.skills[d.id],chance=c.skillChances[d.id],next=state.rank+1,max=next>S.maximum(d),cost=max?0:S.cost(d,next,h),level=S.required(d,next);
      $('skill-rank-'+d.id).textContent=state.rank+'/'+S.maximum(d);
      $('skill-source-'+d.id).textContent=`Darmowe / przeniesione: ${state.free} · Zakupione: ${state.activeCount}${state.purchased>state.activeCount?' · Nadmiarowe zakupy nie pobierają PU':''}`;
      const value=d.group==='advanced'?'+'+(d.id==='magic'?WARCRAFT_BALANCE.magic.rankBonuses[state.rank]:state.rank*10)+(d.id==='magic'?' UM':''):fmt(chance.chance)+'%';
      $('skill-chance-'+d.id).textContent=value;
      $('skill-formula-'+d.id).textContent=d.group==='advanced'?(d.id==='magic'?'Premia wg tabeli rang SM; pełne obliczenie w Zdolnościach.':'Ranga × 10 do właściwych ataków.'):`${d.group==='basic'?15:10} + ${chance.attribute}/2 + ${chance.modifier} za rangę + bonusy + ${c.overload} Obciążenia`+(d.id==='parry'?' · bez broni wręcz szansa /2':'');
      if(c.actionPenalty&&d.group!=='advanced')$('skill-formula-'+d.id).textContent+=' − '+c.actionPenalty+' Obłęd';
      $('skill-chance-'+d.id).classList.toggle('ability-effect-change',!!(chance.transformationSource||chance.passiveSource));if(chance.transformationSource)$('skill-formula-'+d.id).textContent+=' · '+chance.transformationSource;if(chance.passiveSource)$('skill-formula-'+d.id).textContent+=' · '+chance.passiveSource;
      if(d.group!=='advanced'){
        const select=$('skill-attribute-'+d.id);if([...select.options].map(o=>o.value).join()!==chance.choices.join()){select.replaceChildren(...chance.choices.map(attr=>{const o=document.createElement('option');o.value=attr;o.textContent=attr;return o;}));}select.value=chance.attribute;
      }
      let racialButton=$('skill-buy-'+d.id+'-racial');if(!racialButton){racialButton=document.createElement('button');racialButton.id='skill-buy-'+d.id+'-racial';racialButton.dataset.buySkill=d.id;racialButton.dataset.pool='racial';$('skill-buy-'+d.id+'-general').after(racialButton);}racialButton.hidden=!(c.skillState.racialTotal.shared||c.skillState.racialTotal[d.group]);racialButton.textContent=max?'Maksimum':`- ${cost} PU rasowe`;racialButton.setAttribute('aria-disabled',String(max||h.level<level||c.skillState.racialRemaining[d.group]<cost));racialButton.title='Wyłącznie umiejętności; pozostało '+c.skillState.racialRemaining[d.group]+' PU'+(c.skillState.racialTotal.shared?' we wspólnej puli':' dla tej grupy');
      for(const pool of d.group==='basic'?['general','basic']:['general']){const button=$('skill-buy-'+d.id+'-'+pool),funds=pool==='basic'?budget.freeBasic:budget.free,blocked=max||h.level<level||funds<cost;button.textContent=max?'Maksimum':`- ${cost} PU${pool==='basic'?' podstawowe':''}`;button.setAttribute('aria-disabled',String(blocked));button.title=max?'Maksymalna ranga':h.level<level?`Wymagany poziom postaci ${level}`:`Koszt ${cost} PU; dostępne ${funds} PU`;
      }
      $('skill-refund-'+d.id).setAttribute('aria-disabled',String(!state.purchased));
      $('skill-level-'+d.id).textContent=max?'Maksymalna ranga':`Następna ranga: ${next} · wymagany poziom: ${level}`;
    }
    const searchOptions=$('skill-options-search');if(searchOptions){searchOptions.hidden=c.skillState.skills.search.rank<4;const choice=h.skills.search?.choice||'';for(const input of searchOptions.querySelectorAll('[data-skill-choice]'))input.checked=input.value===choice;}
    const sailingOptions=$('skill-options-sailing');if(sailingOptions){sailingOptions.hidden=c.skillState.skills.sailing.rank<4;const input=sailingOptions.querySelector('[data-skill-aboard]');if(input)input.checked=!!h.skills.sailing?.aboard;}
    WarcraftHumanNaga.refreshSkills(h);
    arrangeSkills(h);
  }
  function inventoryWeaponFormula(item){
    const d=WarcraftWeapons.catalog[item.catalogId];if(!d)return '';
    const oneStaff=item.catalogId==='staff'&&item.grip===1,die=d.custom?item.die:oneStaff?6:d.die,attr=d.custom?item.damageAttr:d.attr,divisor=d.custom?item.divisor:oneStaff?20:d.divisor,flat=d.flat+(item.damageBonus||0);
    return (die?'1d'+die:'0')+' + '+attr+'/'+divisor+(flat?' '+(flat<0?'−':'+')+' '+Math.abs(flat):'');
  }
  function refreshAbilityFilter(select){
    const dropdown=select.parentElement.querySelector('.ability-filter-dropdown');if(!dropdown)return;
    const summary=dropdown.querySelector('summary'),choices=dropdown.querySelector('.ability-filter-options'),options=[...select.options],chosen=options.filter(o=>o.selected);
    summary.textContent=chosen.length?chosen.map(o=>o.textContent).join(', '):'Wszystkie';summary.title=summary.textContent;
    const signature=JSON.stringify(options.map(o=>[o.value,o.textContent]));
    if(choices.dataset.signature!==signature){choices.innerHTML=options.map(o=>`<label><input type="checkbox" value="${esc(o.value)}"><span>${esc(o.textContent)}</span></label>`).join('')||'<p class="muted">Brak opcji</p>';choices.dataset.signature=signature;}
    for(const input of choices.querySelectorAll('input'))input.checked=chosen.some(o=>o.value===input.value);
  }
  function renderBookPools(h,c,s){
    const B=WarcraftBookPools,poolSelect=$('bookPool'),bookSelect=$('bookPoolBook'),abilitySelect=$('bookPoolAbility'),previousPool=poolSelect.value,previousAbility=abilitySelect.value,pools=s.restricted.pools;
    poolSelect.innerHTML='<option value="">— Wybierz pulę PU —</option>'+pools.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} · ${fmt(s.restricted.remaining.get(p.id))}/${fmt(p.total)} PU</option>`).join('');if(pools.some(p=>p.id===previousPool))poolSelect.value=previousPool;else if(pools.length)poolSelect.value=pools[0].id;
    const pool=pools.find(p=>p.id===poolSelect.value);$('bookPoolBookField').hidden=!pool?.chooseBook;bookSelect.innerHTML='<option value="">— Wybierz księgę —</option>'+(pool?.books||[]).map(id=>`<option value="${id}">${esc(WarcraftAbilities.bookById[id].name)}</option>`).join('');bookSelect.value=h.restrictedPU.choices[pool?.id]||'';bookSelect.disabled=!!pool&&h.restrictedPU.purchases.some(p=>p.pool===pool.id);
    abilitySelect.innerHTML='<option value="">— Wybierz zdolność —</option>'+(pool?WarcraftAbilities.data.abilities.filter(a=>B.accepts(h,pool,a)&&s.available(a)&&!s.purchased.has(a.id)&&!s.owned.has(a.id)).map(a=>{const req=WarcraftAbilities.requirements(a,h,c,s.owned),price=WarcraftMageDecisions.purchaseCost(h,a),blocked=!req.ok||price>s.restricted.remaining.get(pool.id);return `<option value="${a.id}"${blocked?' disabled':''}>${esc(WarcraftAbilities.bookById[a.bookId].name)} · Krąg ${a.circle} · ${esc(a.name)} (${fmt(price)} PU)${!req.ok?' — wymagania':price>s.restricted.remaining.get(pool.id)?' — brak PU':''}</option>`;}).join(''):'');
    if(previousPool===pool?.id&&[...abilitySelect.options].some(o=>o.value===previousAbility&&!o.disabled))abilitySelect.value=previousAbility;abilitySelect.disabled=!pool||pool.chooseBook&&!bookSelect.value;$('bookPoolBuy').disabled=!pool||!abilitySelect.value;$('bookPoolSummary').textContent=pools.length?'Zakupy z tych pul nie pobierają zwykłych ani podstawowych PU. Cofnięcie zakupu zwraca punkty do pierwotnej puli.':'Brak rozpoznanej, aktywnej puli PU ograniczonej do ksiąg.';
    const panel=$('bookPoolsPanel');let disclosure=$('bookPoolsDisclosure');
    if(!disclosure){
      disclosure=document.createElement('details');disclosure.id='bookPoolsDisclosure';
      const heading=panel.querySelector('h2'),summary=document.createElement('summary');summary.textContent=heading.textContent;heading.remove();
      disclosure.append(summary);const notice=$('bookPoolSummary');
      for(const child of [...panel.children])if(child!==notice)disclosure.append(child);
      panel.prepend(disclosure);
    }
    const hasPools=pools.length>0;
    if(disclosure.dataset.hasPools!==String(hasPools)){disclosure.open=hasPools;disclosure.dataset.hasPools=String(hasPools);}
    $('bookPoolSummary').style.color=hasPools?'':'#c62828';
    const conditional=B.available(h,c).filter(p=>p.conditional&&h.level>=p.level);$('bookPoolConditional').hidden=!conditional.length;$('bookPoolConditionalList').innerHTML=conditional.map(p=>`<label><input type="checkbox" data-confirm-book-pool="${esc(p.id)}"${h.restrictedPU.confirmed.includes(p.id)?' checked':''}>Wybrany bonus: ${esc(p.name)} · ${fmt(p.total)} PU</label>`).join('');
  }
  const expandedAbilityDescriptions=new Set();
  let ownedAbilityTab='active';
  function hydrateAbilityDescription(details){
    const placeholder=details.querySelector('[data-lazy-ability]');if(!placeholder)return;
    const a=WarcraftAbilityEffects.known(placeholder.dataset.lazyAbility),h=hero(),c=calculate(h);
    if(a)WarcraftAbilities.withRenderSnapshot(h,c,()=>{placeholder.innerHTML=WarcraftAbilityEffects.render(a,h,c,WarcraftAbilityEffects.model(h,c));delete placeholder.dataset.lazyAbility;});
  }
  document.addEventListener('click',e=>{const summary=e.target.closest('details[data-ability-details] > summary');if(summary&&!summary.parentElement.open)hydrateAbilityDescription(summary.parentElement);},true);
  function updateAbilities(c=calculate(hero()),budget=puBudget(hero(),c)){
    return WarcraftAbilities.withRenderSnapshot(hero(),c,()=>WarcraftAbilityEffects.withRenderSnapshot(hero(),c,()=>WarcraftCasting.withRenderSnapshot(hero(),c,()=>renderAbilities(c,budget))));
  }
  function renderAbilities(c,budget){
    abilitiesDirty=false;
    const h=hero(),A=WarcraftAbilities;h.abilityState||=A.fresh();const s=A.state(h,c),escOption=(value,label)=>`<option value="${esc(value)}">${esc(label)}</option>`;
    WarcraftUI.prepare(h,expandedAbilityDescriptions);
    const effects=WarcraftAbilityEffects.model(h,c);
    const norm=A.norm,techGrants=new Set([...s.owned].map(id=>A.byId[id]).filter(a=>a?.techPerk).map(a=>norm(a.name.replace(/\s*(?:—\s*)?\(str\.\s*\d+\)\s*$/i,''))));
    const sourceAbilities=WarcraftSourceAbilities.owned(h).filter(a=>!(a.sourceTag==='Ścieżka'&&techGrants.has(norm(a.name))));
    renderBookPools(h,c,s);
    const fill=(id,entries)=>{const el=$(id),values=[...el.selectedOptions].map(o=>o.value);el.innerHTML=entries.map(([v,l])=>escOption(v,l)).join('');for(const option of el.options)option.selected=values.includes(option.value);refreshAbilityFilter(el);};
    const catalogOpen=$('abilityCatalog').open;
    const available=catalogOpen?A.data.abilities.filter(a=>!a.techPerk&&!a.zlomSplit&&(s.available(a)||$('abilityStoryCatalog')?.checked)):[];
    const availableBooks=new Set(available.map(a=>a.bookId));
    if(catalogOpen)fill('abilityBook',A.data.books.filter(b=>availableBooks.has(b.id)).map(b=>[b.id,b.className+' — '+b.name]));
    const kinds={aktywna:'Aktywne',pasywna:'Pasywne','pasywna/aktywna':'Pasywne/Aktywne','aktywna/pasywna':'Pasywne/Aktywne'},kindOf=a=>a.kind==='aktywna/pasywna'?'pasywna/aktywna':a.kind;
    const typesOf=a=>A.types(a).filter(t=>!['aktywna','pasywna','aktywna/pasywna','pasywna/aktywna'].includes(t));
    if(catalogOpen){fill('abilityKind',[...new Set(available.map(kindOf))].sort().map(k=>[k,kinds[k]||k]));
    fill('abilityType',[...new Set(available.flatMap(typesOf))].sort().map(t=>[t,t]));fill('abilityCasting',[...new Set(available.map(a=>a.casting))].sort().map(t=>[t,t]));}
    $('abilityExtraBook').innerHTML=A.data.books.filter(b=>!b.custom).map(b=>escOption(b.id,b.className+' — '+b.name)).join('');
    WarcraftUI.restoreFilters(refreshAbilityFilter);
    $('abilityBudget').textContent=`Pozostałe PU: ${fmt(budget.free)} zwykłe / ${fmt(budget.freeBasic)} podstawowe · Wydane na zdolności: ${fmt(s.spent)} zwykłe / ${fmt(s.spentBasic)} podstawowe · Posiadane: ${s.owned.size+sourceAbilities.length}`;
    $('abilityAccess').innerHTML='<p class="muted">Jednoznaczne uprawnienia obecnej ścieżki są już uwzględnione. Poniżej tekst źródłowy także dla wyborów warunkowych (wybierz właściwą Księgę i Krąg poniżej).</p>'+s.candidates.map(p=>`<p class="muted">Poziom ${p.level}${p.choice?' · talent do wyboru':''}: ${esc(p.text)}</p>`).join('');
    const startingPanel=$('abilityStarting');startingPanel.innerHTML=A.startingGroups(h).filter(group=>group.length>1).map((group,index)=>`<label>Darmowa zdolność startowa<select data-starting-ability="${index}"><option value="">Wybierz jedną…</option>${group.map(a=>`<option value="${a.id}"${h.abilityState.starting?.includes(a.id)?' selected':''}>${esc(a.name)}</option>`).join('')}</select></label>`).join('');
    $('abilityExtraList').innerHTML=h.abilityState.extraBooks.map(token=>{const [id,circle]=token.split('@');return `<p>${esc(A.bookById[id].name)} · Krąg ${circle||'I–II'} <button type="button" data-revoke-book="${token}">Cofnij uprawnienie</button></p>`;}).join('');
    // Migawka tylko na to renderowanie: bez trwałego cache stanu postaci.
    const filters=new Map(['abilityKind','abilityType','abilityCasting','abilityBook','abilityCircle'].map(id=>[id,new Set([...$(id).selectedOptions].map(o=>o.value))]));
    const matches=(id,value)=>!filters.get(id).size||filters.get(id).has(String(value));
    const search=A.norm($('abilitySearch').value),view=$('abilityView').value;
    const list=available.filter(a=>(view==='purchased'?s.purchased.has(a.id):view==='owned'?s.owned.has(a.id):true)&&(!search||A.norm(a.text).includes(search))&&matches('abilityKind',kindOf(a))&&(!filters.get('abilityType').size||typesOf(a).some(t=>filters.get('abilityType').has(t)))&&matches('abilityCasting',a.casting)&&matches('abilityBook',a.bookId)&&matches('abilityCircle',a.circle));
    $('abilityCount').textContent=`Znaleziono: ${list.length}`;
    if(catalogOpen){refreshAbilityFilter($('abilityCircle'));
    $('abilityList').innerHTML=list.map(a=>{const req=A.requirements(a,h,c,s.owned),owned=s.owned.has(a.id),bought=s.purchased.has(a.id),canBuy=s.available(a)&&req.ok&&a.cost>0&&a.cost<=budget.free;return `<article class="ability-row"><div><span class="hint-target" tabindex="0" data-rule-kind="ability" data-rule-key="${esc(a.id)}" aria-describedby="ruleTooltip">${esc(a.name)}</span><small class="skill-source">${esc(A.bookById[a.bookId].name)} · Krąg ${a.circle} · ${esc(a.types.join(', '))} · ${esc(a.casting)}</small>${a.requirements?`<small class="skill-source">${esc(a.requirements)}</small>`:''}${a.requirements?`<small class="skill-source ${req.ok?'valid':''}">${req.overridden?'Wyjątek fabularny MG — wymagania pominięte':req.ok?'✓ Wymagania spełnione':req.unknown?'Warunki wymagają potwierdzenia MG':'Brak wymaganej zdolności lub innych wymagań'}</small>`:''}${!s.available(a)||!req.ok||req.unknown||h.abilityState.storyExceptions?.includes(a.id)?`<label class="accessory-enabled"><input type="checkbox" data-story-ability="${esc(a.id)}"${h.abilityState.storyExceptions?.includes(a.id)?' checked':''}>Wybór fabularny — wyjątek od wymagań i dostępu za zgodą MG</label>`:''}</div><div>${bought?`<span>${owned?'Zakupiona':'Zakupiona — nieaktywna'}</span><button type="button" data-refund-ability="${esc(a.id)}">Cofnij (+${a.cost} PU)</button>`:a.free?`<span class="${owned?'valid':'muted'}">${owned?'✓ Darmowa — przyznana':'Darmowa — niespełnione wymagania'}</span>`:`<button type="button" data-buy-ability="${esc(a.id)}"${canBuy?'':' disabled'}>Dodaj (${a.cost} PU)</button>${!req.ok?'<small class="skill-source">Niespełnione wymagania</small>':''}`}</div></article>`;}).join('')||'<p class="muted">Brak zdolności pasujących do filtrów.</p>';
    }else $('abilityList').replaceChildren();
    const metadata=a=>`${A.bookById[a.bookId]?.name||'Perki ścieżki'} · Krąg ${a.circle} · Rodzaj: ${kinds[kindOf(a)]||kindOf(a)} · Typ: ${typesOf(a).join(', ')||'—'} · Czas: ${a.casting}`;
    for(const article of $('abilityList').querySelectorAll('.ability-row')){const a=A.byId[article.querySelector('[data-rule-key]').dataset.ruleKey];article.querySelector('.skill-source').textContent=metadata(a);}
    for(const article of $('abilityList').querySelectorAll('.ability-row')){const a=A.byId[article.querySelector('[data-rule-key]').dataset.ruleKey];if(!a.forgeGift)continue;const learned=WarcraftForge.saved(h).learned.includes(a.id);article.children[1].innerHTML=a.id===WarcraftForge.smith.id?'<span class="valid">Kowal — darmowy, poza limitem</span>':learned?'<span class="valid">Poznane wzmocnienie</span>':`<button type="button" data-learn-forge="${a.id}"${WarcraftForge.canLearn(a,h,c)?'':' disabled'}>Naucz się (miejsce w limicie, bez PU)</button>`;}
    $('ownedAbilityList').innerHTML=A.data.abilities.filter(a=>s.owned.has(a.id)||s.purchased.has(a.id)).map(a=>`<article class="ability-row"><div><span class="hint-target" tabindex="0" data-rule-kind="ability" data-rule-key="${esc(a.id)}" aria-describedby="ruleTooltip">${esc(a.name)}</span><small class="skill-source">${esc(metadata(a))}</small></div><div><span class="${s.owned.has(a.id)?'valid':'muted'}">${!s.owned.has(a.id)?'Nieaktywna — sprawdź dostęp i wymagania':s.granted.has(a.id)?'Startowa — bez PU':a.free?'Darmowa — przyznana':'Zakupiona'}</span>${s.purchased.has(a.id)?`<button type="button" data-refund-ability="${esc(a.id)}">Cofnij (+${s.granted.has(a.id)?0:a.cost} PU)</button>`:''}</div></article>`).join('')||'<p class="muted">Nie masz jeszcze zdolności.</p>';
    for(const id of s.granted){const button=$('abilityList').querySelector(`[data-buy-ability="${id}"]`);if(button){const label=document.createElement('span');label.className='valid';label.textContent='✓ Startowa — bez PU';button.replaceWith(label);}const refund=$('abilityList').querySelector(`[data-refund-ability="${id}"]`);if(refund)refund.textContent='Usuń dawny zakup (już darmowa)';}
    for(const button of $('abilityList').querySelectorAll('[data-buy-ability]')){const a=A.byId[button.dataset.buyAbility];if(a.bookId!=='cooking'||s.granted.has(a.id))continue;button.textContent=`Dodaj (${fmt(a.cost)} PU zwykłe)`;const basic=document.createElement('button');basic.type='button';basic.dataset.buyAbility=a.id;basic.dataset.pool='basic';basic.textContent=`Dodaj (${fmt(a.cost)} PU podstawowe)`;basic.disabled=!s.available(a)||!A.requirements(a,h,c,s.owned).ok||a.cost<=0||a.cost>budget.freeBasic;button.after(basic);}
    for(const button of $('abilityList').querySelectorAll('[data-buy-ability]')){const a=A.byId[button.dataset.buyAbility],req=A.requirements(a,h,c,s.owned);if(!req.ok){button.disabled=true;button.title='Nie można kupić: niespełnione wymagania zdolności.';}else if(button.disabled)button.title='Nie można kupić: brak wystarczających PU lub dostępu.';}
    for(const button of document.querySelectorAll('[data-refund-ability]')){const a=A.byId[button.dataset.refundAbility],funding=s.restricted.byAbility.get(a.id);if(s.granted.has(a.id))button.textContent='Usuń dawny zakup (już darmowa)';else if(funding&&!h.abilityState.purchases.includes(a.id))button.textContent='Cofnij do puli: '+funding.name;else button.textContent=`Cofnij (+${fmt(a.cost)} PU ${s.basicPurchases.has(a.id)?'podstawowe':'zwykłe'})`;}
    for(const a of sourceAbilities){const card=document.createElement('article');card.className='ability-row';card.dataset.sourceAbility=a.id;if(WarcraftPathBonuses.byId[a.id])card.dataset.pathAbility=a.id;card.innerHTML=`<div><span class="hint-target" tabindex="0" data-rule-kind="${WarcraftPathBonuses.byId[a.id]?'path-ability':'source-ability'}" data-rule-key="${a.id}" aria-describedby="ruleTooltip">${esc(a.name)}</span><small class="skill-source">${esc(a.sourceDetail)} · Rodzaj: ${esc(a.kind)} · Czas: ${esc(a.casting)}</small>${a.energyCost!==undefined?`<small class="skill-source">Koszt: ${a.energyCost} Energii · Zasięg: ${a.range} j. · Szansa: ${a.chance}</small>`:''}</div><div><span class="valid ability-source-tag">${esc(a.sourceTag)}</span><a href="#podrecznik-${a.page}" data-handbook-page="${a.page}">Podręcznik · str. ${a.page}</a></div>`;$('ownedAbilityList').append(card);}
    if(h.abilityState.archivedPurchases?.length){const note=document.createElement('p');note.className='invalid';note.textContent='Zakupy spoza obecnego katalogu zachowane w archiwum (wymagają sprawdzenia po aktualizacji; nie pobierają teraz PU): '+h.abilityState.archivedPurchases.join(', ');$('ownedAbilityList').append(note);}
    for(const panelId of ['abilityList','ownedAbilityList'])for(const article of $(panelId).querySelectorAll('.ability-row')){
      const target=article.querySelector('[data-rule-key]'),a=WarcraftAbilityEffects.known(target.dataset.ruleKey);if(!a)continue;
      if(WarcraftTransformations.current(h)?.id===a.id){article.classList.add('active-transformation');const badge=document.createElement('small');badge.className='skill-source ability-effect-change';badge.textContent='✓ Aktywna transformacja · ponowny sukces = powrót';target.after(badge);}
      const casting=WarcraftAbilityEffects.effective(a,h,c,effects).match(/^Czas rzucania:[ \t]*(.+)$/m)?.[1],metadata=article.querySelector('.skill-source');if(casting&&metadata)metadata.textContent=metadata.textContent.replace(/Czas: .*/,'Czas: '+casting);
      for(const metadata of article.querySelectorAll('.skill-source')){const schisma=WarcraftCasting.schismaPenalty?.(a,h,c)||0,renderC=schisma?{...c,schismaPenalty:schisma}:c;metadata.innerHTML=WarcraftAbilityFormulas.render(metadata.textContent,h,renderC);}
      const key=panelId+'|'+a.id,details=document.createElement('details'),tracked=(s.owned.has(a.id)||s.purchased.has(a.id)||article.dataset.sourceAbility)&&WarcraftAbilityEffects.parts(WarcraftAbilityEffects.effective(a,h,c,effects)).some(part=>part.advance>0),received=WarcraftAbilityEffects.acquired(h,a.id);details.className='ability-description';details.dataset.abilityDetails=key;details.open=expandedAbilityDescriptions.has(key);details.innerHTML='<summary>Szczegółowy opis</summary>'+(tracked?`<label class="ability-acquired">Poziom otrzymania<input aria-label="Poziom otrzymania: ${esc(a.name)}" data-ability-acquired="${esc(a.id)}" type="number" min="1" max="25" step="1" value="${received??''}" placeholder="Nieznany"></label>${received===null?'<p class="muted">Starszy zapis nie zawiera poziomu otrzymania. Uzupełnij go, aby naliczać Awanse.</p>':''}`:'')+(details.open?WarcraftAbilityEffects.render(a,h,c,effects):`<div data-lazy-ability="${esc(a.id)}"></div>`);article.append(details);
      const name=article.querySelector('[data-rule-key]');
      if(name){const toggle=document.createElement('button');toggle.type='button';toggle.className='ability-details-toggle';toggle.setAttribute('aria-label','Szczegółowy opis: '+a.name);const sync=()=>{toggle.textContent=details.open?'▾':'▸';toggle.setAttribute('aria-expanded',String(details.open));};sync();toggle.onclick=()=>{if(!details.open)hydrateAbilityDescription(details);details.open=!details.open;sync();};details.addEventListener('toggle',sync);name.before(toggle);details.classList.add('has-name-toggle');}
      if(tracked&&received!==null&&received>h.level&&!(h.race==='Zarodnikowce'&&a.name==='Zgrzybiały Osobnik'&&received===8)){
        const message=`Poziom otrzymania (${received}) jest wyższy niż poziom postaci (${h.level}). Popraw poziom otrzymania lub poziom postaci. Awanse zdolności pozostają zablokowane do osiągnięcia wymaganych progów; podstawowe rzucanie nie jest blokowane.`,input=details.querySelector('[data-ability-acquired]'),warning=document.createElement('p'),marker=document.createElement('span');
        warning.id='acquired-warning-'+panelId+'-'+a.id.replace(/[^a-zA-Z0-9_-]/g,'-');warning.className='ability-acquired-warning';warning.textContent=message;input.classList.add('ability-acquired-invalid');input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby',warning.id);input.closest('label').classList.add('ability-acquired-invalid-label');input.closest('label').after(warning);
        marker.className='ability-acquired-marker';marker.textContent='!';marker.title=message;marker.setAttribute('role','img');marker.setAttribute('aria-label','Błędny poziom otrzymania: '+received+'; poziom postaci: '+h.level);target.after(marker);
      }
      const descriptionAnchor=[...article.firstElementChild.querySelectorAll('.skill-source')].at(-1);if(descriptionAnchor)descriptionAnchor.after(details);
      if(panelId==='ownedAbilityList'){
        if(a.sourceTag==='Rasowe'&&a.name==='Ścieżka przez Cienie'&&WarcraftTime.activeEffects(h).some(e=>e.key==='time:'+a.id)){const end=document.createElement('button');end.type='button';end.textContent='Zgłoś ujawnienie / zakończ Ukrycie';end.dataset.endRacialShadow=a.id;end.onclick=()=>{if(WarcraftRaces.endShadow(a,h)){update();save();}};article.children[1].append(end);}
        if(WarcraftCooking.byId[a.id]){const button=document.createElement('button');button.type='button';button.className='primary';button.dataset.craftFood=a.id;button.textContent='Stwórz';button.disabled=!s.owned.has(a.id);article.children[1].append(button);}
        const funding=s.restricted.byAbility.get(a.id);if(funding&&!h.abilityState.purchases.includes(a.id)){const badge=document.createElement('span');badge.className='valid ability-source-tag';badge.textContent=funding.poolDefinition?.tag||'Pula księgi';badge.title=funding.name;article.children[1].prepend(badge);}
        if(!a.sourceTag&&(a.free||s.granted.has(a.id))){const tags=new Set();if(WarcraftPathBonuses.grants(h).includes(a.id))tags.add('Ścieżka');if(WarcraftBookPools.freeGrants(h).includes(a.id))tags.add(a.id==='technology:1:majster'&&['Gnomy','Gobliny'].includes(h.race)?'Rasowe':h.className==='Majster'?'Klasa':'Ścieżka');else if(a.free)for(const source of s.sources.filter(source=>source.id===a.bookId)){if(['Rasa','Podrasa'].includes(source.reason))tags.add('Rasowe');if(source.reason==='Ścieżka')tags.add('Ścieżka');if(source.reason.startsWith('Talent')&&a.circle===3)tags.add('Talent');}for(const text of tags){const badge=document.createElement('span');badge.className='valid ability-source-tag';badge.textContent=text;article.children[1].prepend(badge);}}
        const refund=article.querySelector('[data-refund-ability]');if(refund)details.append(refund);
        const variant=WarcraftCasting.alternative(a,h,c);
        if(variant?.companionMode){const note=document.createElement('small');note.className='ability-effect-change';note.textContent='Rzut alternatywny: '+variant.name+' — rezerwacja maksymalnej Energii na czas przywołania. Szczegóły płatności w podpowiedzi przycisku.';article.children[1].append(note);}
        for(const spell of [a,...(variant?[variant]:[])])if(WarcraftCasting.active(spell)&&!WarcraftStardust.isMaterial(spell)&&(!spell.techPerk||spell.id==='p70-megafon')&&!(a.techPerk&&a.id===spell.id&&a.id!=='p70-megafon')){const pair=document.createElement('div');pair.className='cast-button-pair';article.children[1].append(pair);const reasons=new Set();for(const outcome of WarcraftCasting.outcomes(spell,h,c,effects)){const plan=WarcraftCasting.plan(spell,h,c,effects,outcome),button=document.createElement('button');button.type='button';button.className='primary';button.dataset.castAbility=a.id;button.dataset.castOutcome=outcome;if(spell===variant)button.dataset.castAlternative='true';button.textContent=(spell===variant?'Rzuć alternatywnie':'Rzuć')+' ('+(outcome==='success'?'sukces':'porażka')+')';button.disabled=!plan.ok;button.title=plan.ok?((plan.items.some(i=>i.amount)?'Koszt: '+plan.items.filter(i=>i.amount).map(i=>i.amount+' '+i.name).join(', '):'Bez kosztu zasobów')+(plan.note?' · '+plan.note:'')):plan.reason;pair.append(button);if(!plan.ok)reasons.add(plan.reason);}for(const reason of reasons){const note=document.createElement('small');note.className='cast-reason muted';note.textContent=reason;article.children[1].append(note);}}
        if(WarcraftStardust.isMaterial(a)){const plan=WarcraftCasting.plan({...a,stardustChoice:'healing'},h,c,effects),button=document.createElement('button');button.type='button';button.className='primary';button.dataset.materialAbility=a.id;button.textContent='Użyj — wybierz efekt';button.disabled=!plan.ok;button.title=plan.ok?'Darmowe · Inne · raz na turę · 2 lub 4 GP':plan.reason;article.children[1].append(button);const status=document.createElement('small');status.className='skill-source ability-effect-change';status.textContent=[h.castingTurns?.uses?.['stardust:healing']?'Następna zdolność lecząca: +1d4+1 Życia':'',h.castingTurns?.uses?.['stardust:true-damage']?'Następny promień lub atak podstawowy: obrażenia prawdziwe':''].filter(Boolean).join(' · ');article.children[1].append(status);if(h.castingTurns?.uses?.['stardust:true-damage']){const consume=document.createElement('button');consume.type='button';consume.dataset.druidEvent='stardust-basic';consume.textContent='Zgłoś wykonanie ataku podstawowego — zużyj obrażenia prawdziwe';article.children[1].append(consume);}}
      }
      if(WarcraftStardust.isMaterial(a)&&h.castingTurns?.uses?.['stardust:healing']){const status=article.children[1].querySelector('small.ability-effect-change'),charges=h.castingTurns.uses['stardust:healing'].count;if(status)status.textContent=status.textContent.replace('+1d4+1','+'+charges+'d4+'+charges);}
      if(WarcraftTransformations.current(h)?.id===a.id)for(const button of article.querySelectorAll('[data-cast-ability]')){const success=button.dataset.castOutcome==='success';button.textContent=success?'Rzuć (sukces) — powrót':'Rzuć (porażka) — powrót';button.title+=' · Powrót: '+(WarcraftTransformations.profile(h)?.exit||'czas ustal z MG')+'; akcja „Inne”.';}
      else if(WarcraftCasting.cooldownInfo(a,h,c,effects).remaining)for(const button of article.querySelectorAll('[data-cast-ability]')){button.disabled=!!WarcraftDailyLimits.reason(button.dataset.castAlternative==='true'?WarcraftCasting.alternative(a,h,c)||a:a,h,c,effects);button.classList.add('is-cooling-down');button.title=button.disabled?WarcraftDailyLimits.reason(a,h,c,effects):WarcraftCasting.cooldownMessage(a,h,c,effects)+' Kliknij, aby zobaczyć komunikat. Rzut jest zablokowany.';}
      if(WarcraftTransformations.current(h)?.id!==a.id)for(const button of article.querySelectorAll('[data-cast-ability]')){const spell=button.dataset.castAlternative==='true'?WarcraftCasting.alternative(a,h,c)||a:a,reason=WarcraftDailyLimits.reason(spell,h,c,effects);if(reason){const exception=WarcraftCasting.plan(spell,h,c,effects,button.dataset.castOutcome,{allowDailyLimit:true,allowCooldown:true,allowMissingTurns:true,allowUseLimit:true});button.disabled=!exception.ok;button.classList.add('is-cooling-down');button.title=reason+' Kliknij, aby potwierdzić dodatkowy rzut za zgodą MG.'+(!exception.ok?' '+exception.reason:'');}}
      if(WarcraftTransformations.current(h)?.id!==a.id)for(const button of article.querySelectorAll('[data-cast-ability]')){const spell=button.dataset.castAlternative==='true'?WarcraftCasting.alternative(a,h,c)||a:a,reason=WarcraftCasting.budgetReason?.(spell,h,c,effects)||'';if(reason){const exception=WarcraftCasting.plan(spell,h,c,effects,button.dataset.castOutcome,{allowMissingTurns:true,allowCooldown:true});button.disabled=!exception.ok;button.title=reason+' Kliknij, aby potwierdzić rzut ponad dostępną turę za zgodą MG.'+(!exception.ok?' '+exception.reason:'');}}
      for(const button of article.querySelectorAll('[data-cast-ability]')){const spell=button.dataset.castAlternative==='true'?WarcraftCasting.alternative(a,h,c)||a:a,opts={allowUseLimit:true,allowMissingTurns:true,allowCooldown:true,allowDailyLimit:true,allowMissingResources:true},normal=WarcraftCasting.plan(spell,h,c,effects,button.dataset.castOutcome),exception=WarcraftCasting.plan(spell,h,c,effects,button.dataset.castOutcome,opts);if(!normal.ok&&exception.ok){button.disabled=false;button.style.opacity='0.5';button.title=normal.reason+' Kliknij, aby potwierdzić wyjątek zatwierdzony przez MG.';}}
      for(const button of article.querySelectorAll('[data-cast-ability]')){const spell=button.dataset.castAlternative==='true'?WarcraftCasting.alternative(a,h,c)||a:a,cost=WarcraftCasting.outcomeCosts(spell,h,c,effects,button.dataset.castOutcome),missing=WarcraftCasting.missingResources(spell,h,cost);if(missing.length){const exception=WarcraftCasting.plan(spell,h,c,effects,button.dataset.castOutcome,{allowMissingResources:true,allowDailyLimit:true,allowCooldown:true,allowMissingTurns:true,allowUseLimit:true});button.disabled=!exception.ok;button.title+=' Brak zasobów: '+missing.map(i=>i.name+' ('+i.amount+')').join(', ')+'. Kliknij, aby uzgodnić z MG pominięcie całego kosztu brakujących zasobów.';}}
      if(panelId==='ownedAbilityList'&&a.id==='monk-wind:1:ognista-piesc'&&WarcraftCasting.cooldownInfo(a,h,c,effects).remaining){const controls=document.createElement('div');controls.className='cooldown-event-controls';const dragon=h.castingTurns.uses['effect:dragon-fists'],events=[['basic-hit','Zgłoś trafienie atakiem podstawowym: −1 tura']];if(dragon&&h.castingTurns.turn-dragon.turn<dragon.count)events.push(['offensive-critical','Zgłoś krytyk ofensywny (Pięści Smoka): −1 tura']);for(const [event,label]of events){const button=document.createElement('button');button.type='button';button.dataset.cooldownEvent=event;button.textContent=label;controls.append(button);}const hint=document.createElement('small');hint.className='muted';hint.textContent='Zgłoś wyłącznie rzeczywisty wynik rzutu. Trafienie podstawowe wymaga zadania obrażeń; przy jego krytyku podczas Pięści Smoka zgłoś oba efekty.';controls.append(hint);article.children[1].append(controls);}
      if(panelId==='ownedAbilityList'&&a.id===WarcraftDruid.ids.refresh){
        if(WarcraftDruid.pending(h,'correlation')){const button=document.createElement('button');button.type='button';button.dataset.druidEvent='basic-attack';button.textContent='Zgłoś wykonanie ataku podstawowego — zużyj Naturalną korelację';article.children[1].append(button);}
        if(WarcraftDruid.pending(h,'symbiosis-roll')){const controls=document.createElement('div');controls.className='cooldown-event-controls';controls.innerHTML='<small class="skill-source">Oczekujące wyniki Symbiozy: '+h.castingTurns.uses['druid:symbiosis-roll'].count+'</small><label>Symbioza — wynik 1d4 Energii dla Druida<input type="number" min="1" max="4" step="1" value="1" data-symbiosis-roll aria-label="Symbioza: wynik 1d4"></label><button type="button" data-druid-event="symbiosis-roll">Zastosuj wynik dla Druida (do maksimum)</button>';article.children[1].append(controls);}
      }
      if(panelId==='ownedAbilityList'&&s.owned.has(a.id)&&['druid-balance:1:perfekcjonizm','druid-feral:1:wejscie-w-cienie'].includes(a.id)){const controls=document.createElement('div');controls.className='cooldown-event-controls';const choices=a.id==='druid-balance:1:perfekcjonizm'?[['focus-basic','Skupienie — +10 do następnej umiejętności podstawowej (1 tura)'],['basic-skill','Zgłoś użycie umiejętności podstawowej — zużyj premię']]:c.transformation?.name==='Forma Kota'?[['leave-stealth','Zgłoś wyjście z Ukrycia — następny atak +2 obrażeń'],['basic-attack','Zgłoś wykonanie ataku podstawowego — zużyj premie']]:[];for(const [event,label]of choices){const button=document.createElement('button');button.type='button';button.dataset.druidEvent=event;button.textContent=label;controls.append(button);}article.children[1].append(controls);}
      if(article.dataset.pathAbility){const info=article.querySelectorAll('.skill-source')[1];info.innerHTML=WarcraftAbilityFormulas.render(`Koszt: ${a.energyCost} Energii · Zasięg: ${a.range} j. · Szansa: ${a.chance}`,h,c);}
    }
    const allowed={passive:true,active:true,cooking:!!s.allowed.cooking?.length,alchemy:!!s.allowed.alchemy?.length,inscription:!!s.allowed.inscription?.length,pacts:!!s.allowed.pacts?.length,technology:!!s.allowed.technology?.length,enchanting:!!s.allowed.enchanting?.length,glyphs:h.className==='Mag'&&h.path==='Magiczne Ostrze',upgrades:WarcraftBreakthrough.active(h),forge:h.className==='Paladyn'&&h.path==='Kleryk Kuźni'||h.className==='Majster'&&h.path==='Krasnoludzka Inżynieria',grimoire:WarcraftGrimoire.chosen(h)};
    for(const kind of Object.keys(allowed))$('owned-tab-'+kind).hidden=!allowed[kind];if(!allowed[ownedAbilityTab])ownedAbilityTab='active';
    const owned=$('ownedAbilityList'),rows=[...owned.querySelectorAll('.ability-row')],panels={};for(const kind of Object.keys(allowed)){const panel=document.createElement('section');panel.id='owned-'+kind;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','owned-tab-'+kind);panel.hidden=ownedAbilityTab!==kind;panels[kind]=panel;}
    for(const row of rows){const a=WarcraftAbilityEffects.known(row.querySelector('[data-rule-key]').dataset.ruleKey);if(s.grimoire.has(a.id))continue;if(['cooking','alchemy','inscription','pacts','technology','enchanting'].includes(a.bookId)&&!a.forgeGift&&!a.zlomSplit){panels[a.bookId].append(row);continue;}if(a.forgeGift){panels.forge.append(row);if(a.id!==WarcraftForge.smith.id&&WarcraftForge.active(h)){const forget=document.createElement('button');forget.type='button';forget.dataset.forgetForge=a.id;forget.textContent='Wymień wzmocnienie (1 na poziom)';forget.disabled=h.level<=1||WarcraftForge.saved(h).exchangedAt===h.level;row.children[1].append(forget);}continue;}if(a.sourceDetail?.includes('· Glify ·')){panels.glyphs.append(row);continue;}const active=WarcraftCasting.active(a),passive=!active||a.kind.includes('pasywna');if(passive){const copy=active?row.cloneNode(true):row;for(const button of copy.querySelectorAll('[data-cast-ability],.cast-reason'))button.remove();panels.passive.append(copy);}if(active)panels.active.append(row);}
    for(const button of panels.forge.querySelectorAll('[data-forget-forge]')){button.disabled=h.level<=1;const exceeded=WarcraftForge.saved(h).exchangedAt===h.level;if(!button.disabled&&!exceeded)continue;const note=document.createElement('small');note.className='skill-source forge-exchange-reason';note.textContent=h.level<=1?'Wymiana jest dostępna od 2. poziomu.':'Na tym poziomie wymieniono już wzmocnienie. Kolejną wymianę ustal najpierw z MG.';button.title=note.textContent;button.after(note);}
    for(const control of panels.glyphs.querySelectorAll('[data-cast-ability],.cast-reason,[data-handbook-page]'))control.remove();
    for(const field of panels.glyphs.querySelectorAll('.ability-acquired')){const note=field.nextElementSibling;if(note?.matches('p.muted')&&note.textContent.startsWith('Starszy zapis nie zawiera poziomu otrzymania.'))note.remove();field.remove();}
    const notes=[...owned.children].filter(el=>!el.classList.contains('ability-row'));owned.replaceChildren(...Object.values(panels));for(const kind of Object.keys(allowed)){const count=kind==='grimoire'?WarcraftGrimoire.validate(h.grimoire).spells.length:kind==='upgrades'?WarcraftBreakthrough.known(h).length:panels[kind].children.length;if(!count&&kind!=='grimoire'&&kind!=='upgrades'){const empty=document.createElement('p');empty.className='muted';empty.textContent='Brak zdolności w tej zakładce.';panels[kind].append(empty);}const button=$('owned-tab-'+kind);button.textContent=({passive:'Bierne',active:'Aktywne',cooking:'Księga Kucharska',alchemy:'Alchemia',inscription:'Inskrypcje',pacts:'Pakty',technology:'Inżynieria',enchanting:'Zaklinanie',glyphs:'Glify',upgrades:'Przełomowe',forge:'Wzmocnienia',grimoire:'Grymuar'}[kind])+' ('+count+')';button.setAttribute('aria-selected',String(ownedAbilityTab===kind));button.tabIndex=ownedAbilityTab===kind?0:-1;}if(allowed.grimoire)WarcraftGrimoire.render(panels.grimoire,h,c);if(allowed.upgrades)WarcraftBreakthrough.render(panels.upgrades,h,c);for(const note of notes)if(note.classList.contains('invalid'))owned.append(note);
    if(WarcraftForge.active(h)){const summary=document.createElement('p');summary.className='muted';summary.textContent=`Poznane: ${WarcraftForge.saved(h).learned.length}/${WarcraftForge.knownLimit(h)} (Kowal poza limitem). Utrzymywane na karcie: ${WarcraftForge.count(h)}/${WarcraftForge.maintainedLimit(h)}. Nakładaj po rozliczeniu czasu i kuźni. Ładunki zużywaj i naładuj poniżej; aktywacje i pozostałe efekty warunkowe rozliczaj ręcznie. Buty to miejsce Nogi, rękawice to Ręce. Źródło: str. 74, 525–528.`;panels.forge.prepend(summary);
      for(const row of panels.forge.querySelectorAll('.ability-row')){const a=WarcraftForge.byId[row.querySelector('[data-rule-key]')?.dataset.ruleKey];if(!a)continue;const ts=WarcraftForge.targets(h).filter(t=>WarcraftForge.canApply(h,c,a.id,t));if(!ts.length)continue;const label=document.createElement('label');label.textContent='Nałóż na przedmiot';const select=document.createElement('select');select.setAttribute('aria-label','Przedmiot dla: '+a.name);for(const t of ts){const o=document.createElement('option');o.value=t.key;o.textContent=t.label;select.append(o);}label.append(select);const button=document.createElement('button');button.type='button';button.textContent='Nałóż Wzmocnienie';button.onclick=()=>{if(!confirm('Nałożyć „'+a.name+'”? Potwierdź rozliczenie czasu wykonania oraz dostępu do kuźni (lub Wiernego Towarzysza Kowala).'))return;if(WarcraftForge.apply(h,calculate(h),a.id,select.value)){update();save();}};row.children[1].append(label,button);}
      for(const t of WarcraftForge.targets(h))for(const id of WarcraftForge.itemGifts(t.it.forgeGifts)){const line=document.createElement('p');line.textContent=t.label+' · '+WarcraftForge.byId[id].name;const b=document.createElement('button');b.type='button';b.textContent='Usuń Wzmocnienie';b.onclick=()=>{if(confirm('Usunąć Wzmocnienie z przedmiotu?')){WarcraftForge.remove(h,t.key,id);update();save();}};line.append(b);panels.forge.append(line);}
      for(const t of WarcraftForge.chargeTargets(h)){const counter=WarcraftForge.chargesOf(t.it,t.name),line=document.createElement('p');line.textContent=t.label+' · '+t.name+' — ładunki: '+counter+'/'+t.spec.cap+(t.name==='Utwardzona Tarcza'?' (użycie raz na dzień; odzyskaj Magicznym pyłem)':'');const use=document.createElement('button');use.type='button';use.textContent=t.name==='Utwardzona Tarcza'?'Oznacz zużycie (raz na dzień)':'Zużyj ładunek';use.disabled=!counter;use.onclick=()=>{WarcraftForge.spend(h,t.key,t.name);update();save();};const load=document.createElement('button');load.type='button';load.textContent='Naładuj 1 ładunek (1 j. Magicznego pyłu)';load.disabled=counter>=t.spec.cap;load.onclick=()=>{const result=WarcraftForge.load(h,t.key,t.name);if(!result.ok){alert(result.reason);return;}update();save();alert(result.note);};line.append(use,load);panels.forge.append(line);}
      for(const t of WarcraftForge.targets(h).filter(t=>!t.weapon&&t.slot==='arms')){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=t.it.forgeMechanical===true;input.onchange=()=>{t.it.forgeMechanical=input.checked;update();save();};label.append(input,document.createTextNode(t.label+' — mechaniczna ręka (projekty Technologii)'));panels.forge.append(label);}
    }
    WarcraftDragonChampion.decorateCatalog(h,c,s);WarcraftUI.abilities(h,c,effects);
    WarcraftClassBooks.refresh(h,c);
    WarcraftMageDecisions.decorate(h,c);
    WarcraftWarlockDecisions.decorate?.(h,c);
    WarcraftHumanNaga.refresh(h,c);
    WarcraftRaceChapter.decorate(h);
    WarcraftRaceReports.ui(h);
    WarcraftRaceFollowup.ui(h,c);
    WarcraftRaceDecisions.ui(h,c);
    WarcraftTitanHeir.decorate(h);
    WarcraftTitanPantheon.decorate(h,c);
    WarcraftGladiator.decorate(h,c);
    WarcraftWildBarbarian.decorate(h);
    WarcraftWybraniec.decorateAbilities(h,c);
    WarcraftMech.syncDetails?.(h);
  }
  function setupAbilities(){
    const catalogCard=$('abilityList').closest('section.card'),catalog=document.createElement('details'),catalogSummary=document.createElement('summary');
    catalog.id='abilityCatalog';catalog.className='card';catalogSummary.textContent='Katalog Zdolności - tutaj wykupisz zdolności';catalogCard.querySelector('h2').remove();catalog.append(catalogSummary,...catalogCard.childNodes);catalogCard.replaceWith(catalog);
    catalog.addEventListener('toggle',()=>{if(catalog.open)updateAbilities();});
    $('abilityView').querySelector('option[value="purchased"]').textContent='Zakupione z dostępnych ksiąg';
    const storyLabel=document.createElement('label');storyLabel.className='accessory-enabled';storyLabel.innerHTML='<input id="abilityStoryCatalog" type="checkbox"> Pokaż również zdolności bez dostępu — wybór fabularny';$('abilityCount').before(storyLabel);$('abilityStoryCatalog').onchange=()=>updateAbilities();
    const catalogHelp=document.createElement('p');catalogHelp.className='muted';catalogHelp.textContent='Domyślnie katalog pokazuje wyłącznie zdolności z dostępnych ksiąg i kręgów — również w widokach Posiadane i Zakupione. Dostępy klasy, rasy i rozpoznanych bonusów ścieżki są automatyczne. Dodatkowe księgi i konkretne kręgi przyznasz ręcznie w sekcji „Uprawnienia z rasy, ścieżki i talentów”.';$('abilityCount').before(catalogHelp);
    document.addEventListener('click',e=>{const button=e.target.closest('[data-owned-tab]');if(!button||button.hidden)return;ownedAbilityTab=button.dataset.ownedTab;for(const kind of ['passive','active','cooking','alchemy','inscription','pacts','technology','enchanting','glyphs','upgrades','forge','grimoire']){$('owned-'+kind).hidden=ownedAbilityTab!==kind;const tab=$('owned-tab-'+kind);tab.setAttribute('aria-selected',String(ownedAbilityTab===kind));tab.tabIndex=ownedAbilityTab===kind?0:-1;}WarcraftHints.hide();});
    document.addEventListener('keydown',e=>{if(!e.target.matches('[data-owned-tab]')||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const kinds=['passive','active','cooking','alchemy','inscription','pacts','technology','enchanting','glyphs','upgrades','forge','grimoire'].filter(kind=>!$('owned-tab-'+kind).hidden),index=kinds.indexOf(ownedAbilityTab),kind=e.key==='Home'?kinds[0]:e.key==='End'?kinds.at(-1):kinds[(index+(e.key==='ArrowRight'?1:kinds.length-1))%kinds.length],button=$('owned-tab-'+kind);button.click();button.focus();});
    WarcraftAbilityFormulas.setContext(()=>({h:hero(),c:calculate(hero())}));
    WarcraftResourceFormulas.setContext(()=>({h:hero(),c:calculate(hero())}));
    WarcraftAbilityEffects.setContext(()=>({h:hero(),c:calculate(hero())}));
    const castStatus=document.createElement('p');castStatus.id='abilityCastStatus';castStatus.setAttribute('role','status');castStatus.setAttribute('aria-live','polite');$('abilityBudget').after(castStatus);
    const materialDialog=document.createElement('dialog');materialDialog.id='stardustActionDialog';materialDialog.innerHTML='<form id="stardustActionForm"><h2>Materia międzygwiezdna</h2><p>Darmowe · Inne · raz na turę. Wybierz jeden efekt.</p><div id="stardustActionChoices"></div><p id="stardustActionError" role="status"></p><div class="dialog-actions"><button type="button" id="cancelStardustAction">Anuluj</button><button type="submit" class="primary">Użyj wybranego efektu</button></div></form>';document.body.append(materialDialog);$('cancelStardustAction').onclick=()=>materialDialog.close();
    $('character-abilities').addEventListener('click',e=>{const button=e.target.closest('[data-material-ability]');if(!button)return;const h=hero(),c=calculate(h),a=WarcraftAbilityEffects.known(button.dataset.materialAbility);if(!a||!WarcraftStardust.isMaterial(a))return;materialDialog.dataset.ability=a.id;$('stardustActionError').textContent='';$('stardustActionChoices').innerHTML=WarcraftStardust.choices.map(choice=>{const plan=WarcraftCasting.plan({...a,stardustChoice:choice.id},h,c);return '<label style="display:block"><input type="radio" name="stardustChoice" value="'+choice.id+'" required'+(plan.ok?'':' disabled')+'> '+esc(choice.label)+' — '+choice.cost+' GP'+(!plan.ok?'<small class="skill-source">'+esc(plan.reason)+'</small>':'')+'</label>';}).join('');materialDialog.showModal();});
    $('stardustActionForm').addEventListener('submit',e=>{e.preventDefault();const choice=materialDialog.querySelector('[name="stardustChoice"]:checked')?.value;if(!choice)return;const h=hero(),a=WarcraftAbilityEffects.known(materialDialog.dataset.ability);if(!a)return;const result=WarcraftCasting.cast({...a,stardustChoice:choice},h,calculate(h));if(!result.ok){$('stardustActionError').textContent=result.reason;return;}materialDialog.close();castStatus.textContent=result.note+' Zużyto '+result.materialChoice.cost+' GP.';update();save();});
    const nextTurn=document.createElement('button');nextTurn.type='button';nextTurn.id='nextCastingTurn';nextTurn.textContent='Następna tura';castStatus.before(nextTurn);nextTurn.addEventListener('click',async()=>{const h=hero();nextTurn.disabled=true;try{if(!await WarcraftTitanHeir.prompt(h)||hero()!==h)return;if(!await WarcraftHumanNaga.beforeAdvanceUI(h)||hero()!==h)return;const beforeGP=h.stardust?.current||0,result=WarcraftTime.nextTurn(h),delta=(h.stardust?.current||0)-beforeGP;if(result.blocked){castStatus.textContent=result.messages.join(' ');return;}castStatus.textContent='Tura '+result.turn+'. Odnowiono limity na turę'+(WarcraftTurnBudget.display?', pula tur odtworzona: '+WarcraftTurnBudget.display(h).remaining.replace('Pozostało: ',''):'')+(h.className==='Wojownik'?'. Gniew: +1 na początku tury, do maksimum.':'. Energia: regeneracja 1 do maksimum, o ile nie jest wstrzymana.')+(delta?' Materia międzygwiezdna: '+(delta>0?'+':'')+delta+' GP.':'')+' '+result.messages.join(' ');update();save();if(result.messages.length)alert(result.messages.join('\n'));if(hero()===h)await WarcraftTitanHeir.prompt(h);if(hero()===h)await WarcraftHumanNaga.nextTurnUI(h);if(hero()===h)await WarcraftClassBooks.nextTurnUI(h);if(hero()===h)await WarcraftFeastBlessing.prompt(h);if(hero()===h)await WarcraftMageDecisions.nextTurnUI(h);if(hero()===h)await WarcraftWarlockDecisions.nextTurnUI(h);}finally{nextTurn.disabled=false;}});
    const reactionDialog=document.createElement('dialog');reactionDialog.id='reactionOutcomeDialog';reactionDialog.innerHTML='<h2>Czy akcja została zniweczona reakcją?</h2><p>Dotyczy trafienia co najmniej jednego celu.</p><div class="dialog-actions"><button type="button" data-reaction="yes">Tak</button><button type="button" data-reaction="no">Nie</button></div>';document.body.append(reactionDialog);reactionDialog.addEventListener('cancel',e=>e.preventDefault());
    const reactionAbility=id=>['basic','shot'].includes(id)?{id,name:id==='basic'?'Atak podstawowy':'Strzał podstawowy'}:WarcraftAbilityEffects.known(id);
    function askReaction(){const h=hero(),id=Object.keys(h.castingTurns?.uses||{}).find(k=>k.startsWith('pending-hit:'))?.slice(12),a=id&&reactionAbility(id);if(!a||reactionDialog.open)return;reactionDialog.dataset.ability=id;reactionDialog.showModal();}
    reactionDialog.addEventListener('click',e=>{const button=e.target.closest('[data-reaction]');if(!button)return;const h=hero(),a=reactionAbility(reactionDialog.dataset.ability);if(a)castStatus.textContent=WarcraftTime.resolveReaction(a,h,calculate(h),button.dataset.reaction==='yes');reactionDialog.close();update();save();askReaction();});
    const timeDialog=document.createElement('dialog');timeDialog.id='endCombatDialog';timeDialog.innerHTML='<form id="endCombatForm"><h2>Upływ czasu</h2><p>Podaj czas, który teraz upłynął poza walką. Nie wpisuj ponownie wcześniej rozliczonego czasu.</p><label>Godziny <input id="elapsedHours" type="number" min="0" max="168" step="1"></label><label>Minuty <input id="elapsedMinutes" type="number" min="0" max="59" step="1"></label><label><input id="startNewDay" type="checkbox"> Odpoczynek - zacznij nowy dzień</label><p class="muted">Nowy dzień odnawia limity dzienne, dobowe i na 24 godziny. Samo wpisanie czasu ich nie odnawia. Leczenie i uzupełnianie zasobów po odpoczynku rozlicz osobno.</p><div class="dialog-actions"><button type="button" id="cancelEndCombat">Anuluj</button><button type="submit" class="primary">Zatwierdź</button></div></form>';document.body.append(timeDialog);$('cancelEndCombat').onclick=()=>timeDialog.close();
    $('endCombatForm').addEventListener('submit',e=>{e.preventDefault();if(!$('endCombatForm').checkValidity()||timeDialog.dataset.hero!==hero().id)return;const result=WarcraftTime.passTime(hero(),{hours:Number($('elapsedHours').value),minutes:Number($('elapsedMinutes').value),newDay:$('startNewDay').checked});timeDialog.close();castStatus.textContent='Upływ czasu: '+result.elapsed+' min. '+result.messages.join(' ');update();save();if(result.messages.length)alert(result.messages.join('\n'));});
    queueMicrotask(askReaction);
    reactionDialog.querySelector('h2').textContent='Czy trafiono co najmniej jeden cel?';reactionDialog.querySelector('p').textContent='Nietrafienie, skuteczny blok lub zniweczenie reakcją nie zużywa premii wymagających trafienia.';reactionDialog.querySelector('[data-reaction="yes"]').textContent='Nie';reactionDialog.querySelector('[data-reaction="no"]').textContent='Tak';
    const basicHit=document.createElement('button');basicHit.type='button';basicHit.id='reportBasicHit';basicHit.textContent='Atak podstawowy';basicHit.onclick=()=>{let slot;if(WarcraftWarriorBooks.targeted(hero())||WarcraftClassBooks.targeted(hero(),calculate(hero()))){const answer=prompt('Którą ręką wykonano atak? 1 — główna, 2 — pomocnicza.');if(answer===null||!['1','2'].includes(answer.trim()))return;slot=answer.trim()==='1'?'main':'off';}const result=WarcraftTime.reportBasic(hero(),slot,'melee',{free:$('reportBasicFree').checked});if(result.note)castStatus.textContent=result.note;update();save();askReaction();};
    const jucha=document.createElement('section');jucha.id='juchaControls';jucha.innerHTML='<h4>Pragnienie Juchy</h4><p>Ładunki aktualizuj w dodatkowym zasobie Jucha po rozliczeniu obrażeń z wybranym celem.</p><button type="button" data-jucha="normal">Zużyj 7 Juchy: +2 Gniewu, +5 Życia</button><button type="button" data-jucha="crush">Zużyj 7 Juchy: Zmiażdżenie, +5 Życia</button><button type="button" data-crush-hit hidden></button>';castStatus.after(jucha);jucha.onclick=e=>{const b=e.target.closest('[data-jucha]');if(b&&WarcraftWarriorBooks.useJucha(hero(),calculate(hero()),b.dataset.jucha==='crush')){update();save();}if(e.target.closest('[data-crush-hit]')){const u=hero().castingTurns?.uses?.['warrior:crush'];if(u&&--u.count<=0)delete hero().castingTurns.uses['warrior:crush'];update();save();}};
    const castingHelp=document.createElement('p');castingHelp.className='muted';castingHelp.textContent='Sukces pobiera zwykły koszt, porażka połowę każdego kosztu (w dół), z wyjątkami opisu. Sukces rzucenia nie oznacza trafienia: gdy jest to istotne dla efektu, odpowiedz, czy akcję zniweczono reakcją. Niedarmowe zdolności współdzielą limit z wyjątkami Druida. „Następna tura” kończy obecną i rozpoczyna kolejną własną turę: rozlicza Nasycenie, regenerację Energii (+1), odnowienia i obsługiwane koszty form. Kondycja regeneruje się 1 punkt na minutę odpoczynku — wyłącznie poza walką, przy „Koniec walki” z podanym czasem; 10 tur walki nie daje regeneracji Kondycji. Brak zasobów kończy formę bez częściowego pobrania kosztu. 1 tura = 6 sekund; 1 minuta = 10 tur. „Koniec walki” rozlicza wyłącznie czas podany dla tej walki, bez sumowania poprzednich zgłoszeń. Leczenie, Osłony, wyniki kości i efekty na innych istotach rozliczaj ręcznie. Nieobsługiwane stany i koszty wariantowe nadal wymagają ręcznego rozliczenia.';castStatus.after(castingHelp);
    const voidPaymentDialog=amount=>new Promise(resolve=>{const dialog=document.createElement('dialog');dialog.innerHTML='<form method="dialog"><h2>Energia z pustki</h2><button type="button" class="void-payment-close" aria-label="Anuluj — rzucaj bez tego okienka" title="Anuluj — wróć bez rzucania zdolności">×</button><p>Zdolność może być rzucona bez Energii — w zamian pojawia się '+amount+' punktów Szaleństwa (str. 304).</p><div class="dialog-actions"><button type="submit" value="insanity" class="primary">+'+amount+' Szaleństwa</button><button type="button" id="voidPayEnergy">Zapłać Energią</button></div></form>';document.body.append(dialog);const done=value=>{dialog.remove();resolve(value);};dialog.addEventListener('close',()=>done(dialog.returnValue==='insanity'?'insanity':dialog.returnValue==='energy'?'energy':'cancel'));dialog.querySelector('#voidPayEnergy').onclick=()=>{dialog.returnValue='energy';dialog.close();};dialog.querySelector('.void-payment-close').onclick=()=>{dialog.returnValue='';dialog.close();};dialog.showModal();});
    $('character-abilities').addEventListener('click',async e=>{
      const button=e.target.closest('[data-cast-ability]');if(!button)return;const h=hero();let a=WarcraftAbilityEffects.known(button.dataset.castAbility);if(!a)return;
      const racialPrepared=await WarcraftHumanNaga.prepare(a,h,button.dataset.castOutcome);if(!racialPrepared||hero()!==h)return;
      const raceOptions=await WarcraftRaces.prepare(a,h,racialPrepared.outcome);if(!raceOptions||hero()!==h)return;Object.assign(racialPrepared.options,raceOptions);
      const chapterOptions=await WarcraftRaceChapter.prepare(a,h,racialPrepared.outcome);if(!chapterOptions||hero()!==h)return;Object.assign(racialPrepared.options,chapterOptions);
      const warriorChoice=WarcraftWarriorBooks.choose(a,h,calculate(h),button.dataset.castOutcome);if(!warriorChoice)return;a=WarcraftWarriorBooks.variant(a,h,warriorChoice);
         const prepared=await WarcraftClassBooks.prepare(a,h,calculate(h),racialPrepared.outcome);if(!prepared||hero().id!==h.id)return;a=prepared.a;Object.assign(prepared.options,racialPrepared.options);
         const magePrepared=await WarcraftMageDecisions.prepare(a,h,calculate(h),racialPrepared.outcome);if(!magePrepared||hero()!==h)return;a=magePrepared.a;Object.assign(prepared.options,magePrepared.options);
          const warlockPrepared=await WarcraftWarlockDecisions.prepare(a,h,calculate(h),racialPrepared.outcome);if(!warlockPrepared||hero()!==h)return;a=warlockPrepared.a;Object.assign(prepared.options,warlockPrepared.options);
           a=WarcraftKnight.prepare(a,h,calculate(h));
           a=WarcraftWarriorFurther.prepare(a,h);if(!a)return;
            a=WarcraftSmithWork.prepare(a,h);
             a=WarcraftWildBarbarian.prepare(a,h,calculate(h));
             a=WarcraftBattleBard.prepare(a,h,calculate(h),racialPrepared.outcome);
             a=WarcraftScrolls.prepare(a,h,calculate(h),racialPrepared.outcome);if(!a)return;
             a=WarcraftFallenSoldier.prepare(a,h,calculate(h),racialPrepared.outcome);if(!a)return;
            if(WarcraftWildBarbarian.isRoar(a)&&!confirm('Zwierzęcy Ryk: czy według MG w promieniu 0,5 km może przebywać dzikie zwierzę? Po udanej próbie bestię wybierzesz na początku następnej tury.'))return;
        const foodPrepared=await WarcraftCooking.prepare(a,h,racialPrepared.outcome);if(!foodPrepared||hero().id!==h.id)return;
         const alt=button.dataset.castAlternative==='true',outcome=magePrepared.outcome??foodPrepared.outcome;let c=calculate(h);const cast=options=>alt?WarcraftCasting.castAlternative(a,h,c,outcome,options):WarcraftCasting.cast(a,h,c,outcome,options);
       WarcraftHints.hide();const spell=alt?WarcraftCasting.alternative(a,h,c)||a:a,message=WarcraftCasting.cooldownMessage(spell,h,c),returning=WarcraftTransformations.current(h)?.id===a.id;let options={warriorChoice,...prepared.options,...foodPrepared.options};
        const stage=WarcraftCasting.stageInfo?.(spell,h,c,options)||null,stagedInterim=!!stage&&stage.at+1<stage.total;
       if(stage||options.castTurns>1){if(!await WarcraftTitanHeir.prompt(h)||hero()!==h)return;if(!await WarcraftHumanNaga.beforeAdvanceUI(h)||hero()!==h)return;c=calculate(h);}
      const dailyReason=returning?'':WarcraftDailyLimits.reason(spell,h,c);if(dailyReason&&!stagedInterim){if(!confirm(dailyReason+'\n\nDodatkowe użycie wymaga zgody MG. Czy MG zezwala na rzut pomimo osiągniętego limitu?')){castStatus.textContent='Anulowano rzut ponad limit — bez kosztu i zużycia użycia.';return;}options.allowDailyLimit=true;}
      if(message&&!returning&&!stagedInterim){if(!confirm(message+'\n\nCzy chcesz rzucić zdolność mimo Czasu Odnowienia? Ustal z MG czy jest to zgodne z zasadami.'))return;options={...options,allowCooldown:true};}
      const budgetReason=returning||stagedInterim?'':(WarcraftCasting.budgetReason?.(spell,h,c)||'');if(budgetReason){if(!confirm(budgetReason+'\n\nWykonanie akcji ponad dostępną turę wymaga zgody MG. Czy potwierdzasz rzut mimo braku dostępnej tury? Po akceptacji nastąpi rzut, a limity tych samych akcji na turę zostaną osobno sprawdzone.')){castStatus.textContent='Anulowano akcję ponad dostępną turę — bez kosztu i zużycia.';return;}options.allowMissingTurns=true;}
      if(outcome==='success'&&!options.companion&&!stagedInterim&&WarcraftCompanions.summonSpec(spell,h,c)){const choice=await WarcraftCompanions.choose(spell,h,c);if(!choice){castStatus.textContent='Anulowano przywołanie — bez kosztu i odnowienia.';return;}if(hero().id!==h.id)return;options.companion=choice;}
      if(!stagedInterim&&h.className==='Kapłan'&&WarcraftTalents.selected(h,5)?.name==='Energia z pustki'){const pre=WarcraftCasting.outcomeCosts(spell,h,c,undefined,outcome),energy=pre.ok?pre.items.find(i=>i.id==='energy'&&i.amount>0):null;if(energy){const payment=await voidPaymentDialog(energy.amount);if(payment==='cancel'){castStatus.textContent='Anulowano rzut „'+(spell===a?a.name:WarcraftCasting.alternative(a,h,c)?.name||a.name)+'”.';return;}options.voidPayment=payment;}}
      const resourceCost=stagedInterim?{ok:true,items:[],raw:'',note:''}:WarcraftCasting.outcomeCosts(spell,h,c,undefined,outcome),missing=stagedInterim?[]:WarcraftCasting.missingResources(spell,h,resourceCost,options);if(missing.length){if(!confirm('Brak zasobów: '+missing.map(i=>i.name+' (wymagany koszt: '+i.amount+')').join(', ')+'.\n\nCzy MG zezwala na ten rzut? Cały koszt każdego brakującego zasobu zostanie pominięty; jego dostępne punkty pozostaną bez zmian. Pozostałe koszty zostaną pobrane normalnie.')){castStatus.textContent='Anulowano rzut mimo braku zasobów — bez kosztu i zużycia użycia.';return;}options.allowMissingResources=true;}
      const beforeLimit=stagedInterim?{ok:true,items:[],raw:'',note:''}:WarcraftCasting.plan(spell,h,c,undefined,outcome,options);if(!stagedInterim&&!beforeLimit.ok&&WarcraftCasting.plan(spell,h,c,undefined,outcome,{...options,allowUseLimit:true}).ok){if(!confirm(beforeLimit.reason+'\n\nCzy MG zatwierdził przekroczenie tego limitu użyć?'))return;options.allowUseLimit=true;}
       if(outcome==='success'&&!stagedInterim&&WarcraftPaladin.healingPrompt(spell,h,c)){options.paladinHealing=await WarcraftPaladin.chooseHealing(spell,h,c);if(!options.paladinHealing||hero().id!==h.id)return;}
       if(a.knightAlly&&options.paladinHealing&&options.paladinHealing.target!=='ally'){alert('Ferwor wymaga leczenia sojusznika (nie siebie). Wybrano inny cel — anulowano bez kosztu. Ponów rzut z właściwym celem.');return;}
      const result=cast(options);if(!result.ok){castStatus.textContent=result.reason;updateAbilities();return;}
          update();save();WarcraftKnight.afterCast(spell,h,c,result,outcome);WarcraftWarriorFurther.afterCast(spell,h,c,result,outcome);WarcraftWildBarbarian.afterCast(spell,h,c,result,outcome);WarcraftFallenSoldier.afterCast(spell,h,c,result,outcome);update();save();await WarcraftClassBooks.afterCast(spell,h,c,result,outcome);if(hero().id!==h.id)return;
        await WarcraftCooking.afterCast(spell,h,result,outcome);if(hero().id!==h.id)return;
        await WarcraftMageDecisions.afterCast(spell,h,c,result,outcome);if(hero()!==h)return;
         await WarcraftWarlockDecisions.afterCast(spell,h,c,result,outcome,warlockPrepared.options);if(hero()!==h)return;
         await WarcraftHumanNaga.afterCast(spell,h,c,outcome);if(hero()!==h)return;await WarcraftHumanNaga.finishCastingUI(h);if(hero()!==h)return;if(stage){await WarcraftHumanNaga.nextTurnUI(h);if(hero()!==h)return;}
         if(stage||magePrepared.options.castTurns>1){await WarcraftTitanHeir.prompt(h);if(hero()!==h)return;}
         await WarcraftTitanHeir.finishCastingUI(h);if(hero()!==h)return;
        if(magePrepared.options.castTurns>1||options.stagedCast){await WarcraftFeastBlessing.prompt(h);if(hero()!==h)return;}
      const skillEffectNote=await WarcraftSkillEffects.afterCast(spell,h,c,result,outcome);if(hero()!==h)return;
      castStatus.textContent=`${outcome==='failure'?'Porażka':'Sukces'} rzucenia „${alt?(WarcraftCasting.alternative(a,h,c)?.name||a.name):a.name}”. `+(result.items.some(i=>i.amount)?'Zużyto: '+result.items.filter(i=>i.amount).map(i=>i.amount+' '+i.name).join(', ')+'.':'Bez kosztu zasobów.')+(result.note?' '+result.note:'')+(skillEffectNote?' '+skillEffectNote:'');
      update();save();if(WarcraftDragonChampion.greenPrompt(spell,h,outcome)){const choice=await WarcraftDragonChampion.chooseGreen();if(hero().id!==h.id)return;const summoned=WarcraftDragonChampion.summonGreen(h,calculate(h),choice);if(summoned.note)castStatus.textContent+=' '+summoned.note;update();save();}const info=WarcraftCasting.cooldownInfo(a,h,calculate(h));if(info.remaining&&(info.interval>1||WarcraftCasting.turnLimit(a,h,calculate(h)).some(limit=>limit.interval>1)))alert(WarcraftCasting.cooldownMessage(a,h,calculate(h)));askReaction();
    });
    $('character-abilities').addEventListener('click',e=>{const button=e.target.closest('[data-wybraniec-moon]');if(!button)return;const h=hero(),a=WarcraftAbilityEffects.known(WarcraftWybraniec.ids.moon);if(!a)return;if(!WarcraftWybraniec.moonCount(h)){castStatus.textContent='Brak darmowego rzucenia Księżycowego Ognia — zdobądź je Księżycowym Ostrzem lub Strzałami.';return;}const outcome=confirm('Księżycowy Ogień — darmowe rzucenie (Księżycowe Ostrze/Strzały, str. 80).\n\nCzy rzut na sukces się powiódł?\nOK — sukces.\nAnuluj — porażka (darmowe użycie zostanie zużyte).')?'success':'failure';const result=WarcraftCasting.cast(WarcraftWybraniec.freeMoon(a),h,calculate(h),outcome);if(!result.ok){castStatus.textContent=result.reason;updateAbilities();return;}castStatus.textContent='Darmowe rzucenie „Księżycowy Ogień” — '+(outcome==='success'?'sukces':'porażka')+'. Bez kosztu Energii i puli tur.'+(result.note?' '+result.note:'');update();save();askReaction();});
    $('character-abilities').addEventListener('click',e=>{const button=e.target.closest('[data-cooldown-event]');if(!button)return;const h=hero(),amount=WarcraftCasting.reportCooldownEvent(h,calculate(h),button.dataset.cooldownEvent);castStatus.textContent=amount?'Ognista Pięść: odnowienie skrócone o '+amount+' turę po zgłoszonym wyniku.':'Brak aktywnego odnowienia lub wymaganego efektu.';update();save();});
    $('character-abilities').addEventListener('click',e=>{const button=e.target.closest('[data-druid-event]');if(!button)return;const h=hero(),value=Number(button.parentElement.querySelector('[data-symbiosis-roll]')?.value);if(button.dataset.druidEvent==='basic-attack'){WarcraftTime.reportBasic(h);update();save();askReaction();return;}castStatus.textContent=WarcraftDruid.event(h,calculate(h),button.dataset.druidEvent,value);update();save();});
    $('character-abilities').addEventListener('change',e=>{const el=e.target;if(!el.matches('[data-ability-acquired]'))return;const id=el.dataset.abilityAcquired,h=hero();if(!WarcraftAbilityEffects.known(id)||!h.abilityHistory||!Object.hasOwn(h.abilityHistory,id))return;h.abilityHistory[id]=el.value===''?null:Math.max(1,Math.min(25,Math.floor(num(el.value))));WarcraftHints.hide();update();save();});
    $('character-abilities').addEventListener('click',e=>{const refund=e.target.closest('[data-refund-ability]');if(!refund)return;const h=hero(),id=refund.dataset.refundAbility,s=WarcraftAbilities.state(h,calculate(h));if(s.purchased.has(id)&&!s.granted.has(id))delete h.abilityHistory?.[id];if(h.restrictedPU)h.restrictedPU.purchases=h.restrictedPU.purchases.filter(p=>p.ability!==id);},true);
    document.addEventListener('toggle',e=>{const details=e.target;if(!details.matches?.('details[data-ability-details]')||!details.isConnected)return;if(details.open){expandedAbilityDescriptions.add(details.dataset.abilityDetails);const placeholder=details.querySelector('[data-lazy-ability]');if(placeholder){const a=WarcraftAbilityEffects.known(placeholder.dataset.lazyAbility),h=hero(),c=calculate(h);if(a)WarcraftAbilities.withRenderSnapshot(h,c,()=>{placeholder.innerHTML=WarcraftAbilityEffects.render(a,h,c,WarcraftAbilityEffects.model(h,c));delete placeholder.dataset.lazyAbility;});}}else expandedAbilityDescriptions.delete(details.dataset.abilityDetails);},true);
    const talents=document.createElement('section');talents.className='card talents-card';talents.id='talentsCard';talents.innerHTML='<h2>Talenty</h2><p class="muted">Wybierz po jednym talencie na poziomach 5, 10, 15, 20 i 25. Przyszłe wybory są zablokowane. Wybory nie kosztują PU i zapisują się osobno dla każdej klasy. Dostępy do III kręgu, premie specjalizacji do szansy oraz wdrożone stałe premie do parametrów liczą się automatycznie. Nie wszystkie efekty są zautomatyzowane: zadania, warunki celu, rzuty i niewdrożone efekty rozliczaj według opisu. Samo wyświetlenie karty w Biernych nie oznacza automatyzacji jej całego działania.</p><div id="talentChoices"></div>';$('character-abilities').prepend(talents);
    const talentsDetails=document.createElement('details'),talentsSummary=document.createElement('summary');talentsDetails.id='talentsCard';talentsDetails.className=talents.className;talentsDetails.open=true;talentsSummary.textContent='Talenty';talents.querySelector('h2').remove();talentsDetails.append(talentsSummary,...talents.childNodes);talents.replaceWith(talentsDetails);
    const ownedPanel=document.createElement('div');ownedPanel.className='owned-abilities';ownedPanel.innerHTML='<h3>Posiadane zdolności</h3><p class="muted">Zakupione, startowe i automatycznie przyznane zdolności. Najedź na nazwę na sekundę, aby przeczytać opis. Lista nie zależy od filtrów katalogu.</p><div id="ownedAbilityList"></div>';const abilitiesCard=$('abilityBudget').closest('section.card');abilitiesCard.querySelector('h2').textContent='Twoje zdolności';abilitiesCard.append(ownedPanel);
    const poolsCard=document.createElement('section');poolsCard.className='card';poolsCard.id='bookPoolsPanel';poolsCard.innerHTML='<h2>PU na konkretne księgi</h2><p id="bookPoolSummary" class="muted"></p><div class="book-pool-fields"><label>Źródło i pozostałe PU<select id="bookPool"></select></label><label id="bookPoolBookField" hidden>Księga (wybór z opisu)<select id="bookPoolBook"></select></label><label>Zdolność / krąg<select id="bookPoolAbility"></select></label><button id="bookPoolBuy" type="button" class="primary">Wykup z tej puli</button></div><details id="bookPoolConditional" hidden><summary>Pule wymagające wyboru bonusu</summary><p class="muted">Zaznacz wyłącznie bonus faktycznie wybrany z danej ścieżki. Wybór innego bonusu tego samego progu dezaktywuje poprzednią pulę, nie usuwa jednak jej zakupów.</p><div id="bookPoolConditionalList"></div></details><p class="muted">Lista respektuje księgę, krąg, typ zdolności, wymagania i dostępne PU. Wymagane zdolności są sprawdzane automatycznie. Wyjątek fabularny potwierdź z MG w katalogu. Nieopisane jednoznacznie, dodatkowe warianty źródeł nadal wymagają ręcznego sprawdzenia.</p>';abilitiesCard.before(poolsCard);
    poolsCard.addEventListener('change',e=>{const h=hero(),B=WarcraftBookPools,c=calculate(h);if(e.target.id==='bookPool'){renderBookPools(h,c,WarcraftAbilities.state(h,c));return;}if(e.target.id==='bookPoolAbility'){$('bookPoolBuy').disabled=!e.target.value;return;}if(e.target.id==='bookPoolBook'){const pool=B.pools(h).find(p=>p.id===$('bookPool').value);if(!pool?.chooseBook||h.restrictedPU.purchases.some(p=>p.pool===pool.id)||!pool.books.includes(e.target.value))return;h.restrictedPU.choices[pool.id]=e.target.value;}else if(e.target.dataset.confirmBookPool){const id=e.target.dataset.confirmBookPool,pool=B.available(h).find(p=>p.id===id&&p.conditional&&h.level>=p.level);if(!pool)return;const group=B.available(h).filter(p=>p.conditional&&p.level===pool.level).map(p=>p.id),limit=pool.choiceLimit||1;if(e.target.checked&&limit>1&&h.restrictedPU.confirmed.filter(x=>group.includes(x)&&x!==id).length>=limit){e.target.checked=false;return;}h.restrictedPU.confirmed=h.restrictedPU.confirmed.filter(x=>limit===1?!group.includes(x):x!==id);if(e.target.checked)h.restrictedPU.confirmed.push(id);}else return;WarcraftHints.hide();update();save();});
    $('bookPoolBuy').onclick=()=>{const h=hero(),c=calculate(h),s=WarcraftAbilities.state(h,c),B=WarcraftBookPools,pool=s.restricted.pools.find(p=>p.id===$('bookPool').value),a=WarcraftAbilities.byId[$('bookPoolAbility').value];if(!pool||!B.accepts(h,pool,a)||!s.available(a)||s.purchased.has(a.id)||s.owned.has(a.id)||!WarcraftAbilities.requirements(a,h,c,s.owned).ok||a.cost>s.restricted.remaining.get(pool.id))return;h.restrictedPU.purchases.push({pool:pool.id,ability:a.id});h.abilityHistory[a.id]=h.level;$('bookPoolAbility').value='';WarcraftHints.hide();update();save();};
    poolsCard.querySelector('#bookPoolConditional p').textContent='Zaznacz wyłącznie bonus faktycznie wybrany i taki, którego dodatkowe warunki są obecnie spełnione (np. Reputacja, zadanie, warunek fabularny). Potwierdź je z MG. Wyłączenie puli zachowuje jej zakupy jako nieaktywne.';
    const ownedTabs=document.createElement('div');ownedTabs.className='owned-ability-tabs';ownedTabs.setAttribute('role','tablist');ownedTabs.setAttribute('aria-label','Posiadane zdolności');ownedTabs.innerHTML='<button id="owned-tab-passive" data-owned-tab="passive" role="tab" aria-controls="owned-passive">Bierne</button><button id="owned-tab-active" data-owned-tab="active" role="tab" aria-controls="owned-active">Aktywne</button><button id="owned-tab-glyphs" data-owned-tab="glyphs" role="tab" aria-controls="owned-glyphs">Glify</button>';$('ownedAbilityList').before(ownedTabs);
    for(const [kind,label]of [['cooking','Księga Kucharska'],['alchemy','Alchemia'],['inscription','Inskrypcje'],['pacts','Pakty'],['technology','Inżynieria'],['enchanting','Zaklinanie']]){const button=document.createElement('button');button.id='owned-tab-'+kind;button.dataset.ownedTab=kind;button.setAttribute('role','tab');button.setAttribute('aria-controls','owned-'+kind);button.textContent=label;$('owned-tab-glyphs').before(button);}
    const ownedToolbar=document.createElement('div');ownedToolbar.className='owned-ability-toolbar';ownedTabs.before(ownedToolbar);nextTurn.classList.add('primary');const castingControls=document.createElement('section');castingControls.className='owned-casting-controls';castingControls.id='timePassage';const timeTitle=document.createElement('h3');timeTitle.textContent='Upływ czasu';const endCombat=document.createElement('button');endCombat.type='button';endCombat.id='endCombat';endCombat.className='primary';endCombat.textContent='Koniec walki';endCombat.onclick=()=>{$('elapsedHours').value='';$('elapsedMinutes').value='';timeDialog.showModal();};const regenLabel=document.createElement('label');const regenBlock=document.createElement('input');regenBlock.type='checkbox';regenBlock.id='energyRegenerationBlocked';regenBlock.addEventListener('change',()=>{const h=hero();h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);if(regenBlock.checked)h.castingTurns.uses['state:no-energy-regeneration']={turn:h.castingTurns.turn,count:1};else delete h.castingTurns.uses['state:no-energy-regeneration'];update();save();});regenLabel.append(regenBlock,document.createTextNode(' Wstrzymana bazowa regeneracja Energii (np. Mówca zwierząt)'));const timeEffects=document.createElement('p');timeEffects.id='activeTimeEffects';timeEffects.className='muted';castingControls.append(timeTitle,castingHelp,nextTurn,endCombat,regenLabel,timeEffects);ownedToolbar.append(ownedTabs,castingControls);
    endCombat.onclick=()=>{const h=hero();if(WarcraftTime.activeEffects(h).length&&!confirm('Masz aktywne efekty. Koniec walki zakończy efekty walki, ale zachowa długie efekty z ponad 10 turami pozostałego czasu. Nie przesunie czasu. Czy chcesz kontynuować?'))return;const result=WarcraftTime.endCombat(h);castStatus.textContent='Koniec walki. '+result.messages.join(' ');update();save();if(result.messages.length)alert(result.messages.join('\n'));};
    const passTime=document.createElement('button');passTime.type='button';passTime.id='passTime';passTime.className='primary';passTime.textContent='Upływ czasu';passTime.onclick=()=>{$('elapsedHours').value='';$('elapsedMinutes').value='';$('startNewDay').checked=false;timeDialog.dataset.hero=hero().id;timeDialog.showModal();};endCombat.after(passTime);
    castingHelp.textContent=castingHelp.textContent.replace('przy „Koniec walki” z podanym czasem','przy „Upływ czasu” z podanym czasem').replace('„Koniec walki” rozlicza wyłącznie czas podany dla tej walki, bez sumowania poprzednich zgłoszeń.','„Koniec walki” kończy walkę bez upływu czasu. Osobny „Upływ czasu” odlicza wpisany czas bez kończenia walki i bez resetowania numeru tury. Limity dzienne odnawia wyłącznie „Odpoczynek - zacznij nowy dzień”.');
    castingControls.append(basicHit);WarcraftBattleBard.initUI({hero,update,save},castingControls);WarcraftPaladin.initUI({hero,update,save,calculate},castingControls);WarcraftDragonChampion.initUI({hero,update,save,calculate},castingControls);
    WarcraftClassBooks.init({hero,update,save,calculate});
    WarcraftSmithWork.init({hero,update,save,calculate,render,status:text=>{castStatus.textContent=text;}});
     WarcraftWildBarbarian.init({hero,update,save,calculate,status:text=>{castStatus.textContent=text;}});
     WarcraftFallenSoldier.init({hero,update,save,calculate});
     WarcraftSloncowierca.init({hero,update,save,calculate});
     WarcraftObronca.init({hero,update,save,calculate});
     WarcraftScrolls.init({hero,update,save,calculate,renderInventory});
     WarcraftMech.init({hero,update,save,calculate});
     WarcraftBreakthrough.init({hero,update,save,calculate});
    WarcraftRaceChapter.init({hero,update,save,calculate});
    WarcraftRaceReports.init({hero,update,save,calculate});
    WarcraftRaceFollowup.init({hero,update,save,calculate,renderInventory});
    WarcraftRaceDecisions.init({hero,update,save,calculate,renderInventory,status:text=>{castStatus.textContent=text;}});
    WarcraftMage.init({hero,update,save,calculate});
    WarcraftWarlock.init({hero,update,save,calculate});
    WarcraftMageDecisions.init({hero,update,save,calculate,renderInventory,puBudget});
    WarcraftWarlockDecisions.init({hero,update,save,calculate});
    WarcraftFeastBlessing.init({hero,update,save,calculate});
    WarcraftHumanNaga.init({hero,update,save,calculate});
    WarcraftTitanHeir.init({hero,update,save,calculate});
    WarcraftTitanPantheon.init({hero,update,save,calculate});
    const basicShot=document.createElement('button');basicShot.type='button';basicShot.id='reportBasicShot';basicShot.textContent='Strzał podstawowy';castingControls.append(basicShot);basicShot.onclick=()=>{let slot;if(WarcraftClassBooks.targeted(hero(),calculate(hero()),'ranged')){const answer=prompt('Którą ręką wykonano strzał? 1 — główna, 2 — pomocnicza.');if(answer===null||!['1','2'].includes(answer.trim()))return;slot=answer.trim()==='1'?'main':'off';}WarcraftTime.reportBasic(hero(),slot,'ranged',{free:$('reportBasicFree').checked});update();save();askReaction();};
    basicHit.textContent='Atak podstawowy';
    $('character-abilities').addEventListener('click',e=>{const b=e.target.closest('[data-buy-ability]');if(!b)return;const h=hero(),id=b.dataset.buyAbility;queueMicrotask(()=>{if(hero().id===h.id&&WarcraftAbilities.state(h,calculate(h)).purchased.has(id))WarcraftClassBooks.purchased(h,id);});});
    const eventMenu=document.createElement('section');eventMenu.id='combatEventMenu';eventMenu.className='combat-event-menu';eventMenu.setAttribute('aria-label','Zgłoszenia zdarzeń walki');eventMenu.innerHTML='<span>Zgłoś:</span>'+Object.entries(WarcraftCombatEvents.names).map(([id,label])=>'<button type="button" data-report-combat="'+id+'">'+esc(label)+'</button>').join('')+'<small id="combatEventStatus" role="status"></small>';castingControls.append(eventMenu);
    eventMenu.querySelector('[data-report-combat="critical"]').after(basicHit,basicShot);
    const freeBasic=document.createElement('label');freeBasic.innerHTML='<input type="checkbox" id="reportBasicFree"> Darmowy atak / strzał (tylko z efektu)';basicShot.after(freeBasic);
    for(const button of [basicHit,basicShot])button.addEventListener('click',()=>{$('reportBasicFree').checked=false;});
    eventMenu.addEventListener('click',e=>{
      const b=e.target.closest('[data-report-combat]');if(!b)return;const h=hero(),event=b.dataset.reportCombat,c=calculate(h);
      if(['move','charge','run'].includes(event)){const jumpRun=event==='run'&&WarcraftRaceDecisions.meta(h,'Odnóża skoczne')&&confirm('Użyć Odnóży skocznych? Bieg +3 zasięgu, 0,5 tury, łącznie 3 Kondycji (1 bazowa +2). Nie — zwykły Bieg.'),taran=event==='charge'&&WarcraftBerserker.has(h,'Niezniszczalny Taran')&&confirm('Niezniszczalny Taran: dopłacić 1 Kondycji za dodatkowe 1d6 obrażeń Szarży?');const req=WarcraftCombatEvents.requirements(h,event,{jumpRun,taran,calculated:c});if(req.reasons.length&&!confirm(req.reasons.join(' ')+'\n\nCzy MG zatwierdził zgłoszenie mimo braku zasobu? Brakująca Kondycja nie zostanie pobrana.'))return;const r=WarcraftCombatEvents.report(h,c,event,{allowException:req.reasons.length>0,jumpRun,taran});$('combatEventStatus').textContent=r.note;update();save();return;}
      const d=document.createElement('dialog');d.id='combatEventDialog';const owned=WarcraftAbilities.state(h,c).owned;
      d.innerHTML='<form><h2>'+esc(WarcraftCombatEvents.names[event])+'</h2>'+(event==='critical'?'<label>Zdolność (lub atak / strzał podstawowy)<select name="ability"><option value="">Atak / strzał podstawowy</option>'+[...owned].map(id=>WarcraftAbilities.byId[id]).filter(a=>a&&a.kind.includes('aktywna')).map(a=>'<option value="'+esc(a.id)+'">'+esc(a.name)+'</option>').join('')+'</select></label>':'')+(event==='critical'&&WarcraftPaladin.combo(h,c)?'<label>Czy krytycznie trafił atak wzmocniony Ciosem Krzyżowca?<select name="crusader" required><option value="">Wybierz</option><option value="no">Nie</option><option value="yes">Tak — +3 Mocy Pomsty i +'+WarcraftPaladin.vengeanceRules(h).step+'% krytyka</option></select></label><small>Ten krytyk rozlicza całe trafienie. Nie zgłaszaj go ponownie przyciskiem trafienia Ciosem Krzyżowca.</small>':'')+'<p>Potwierdź rzeczywiste zdarzenie przy stole. Sam sukces rzucenia nie oznacza trafienia ani obrażeń.</p><div class="dialog-actions"><button type="button" data-cancel>Anuluj</button><button type="submit">Zgłoś</button></div></form>';
      document.body.append(d);d.querySelector('[data-cancel]').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.querySelector('form').onsubmit=e=>{e.preventDefault();if(!e.target.reportValidity()||hero().id!==h.id)return;const r=WarcraftCombatEvents.report(h,calculate(h),event,{ability:e.target.elements.ability?.value||'',crusader:e.target.elements.crusader?.value==='yes'});$('combatEventStatus').textContent=r.note;d.close();update();save();};d.showModal();
    });
    const upgradeTab=document.createElement('button');upgradeTab.id='owned-tab-upgrades';upgradeTab.dataset.ownedTab='upgrades';upgradeTab.setAttribute('role','tab');upgradeTab.setAttribute('aria-controls','owned-upgrades');upgradeTab.textContent='Przełomowe';ownedTabs.append(upgradeTab);
    const forgeTab=document.createElement('button');forgeTab.id='owned-tab-forge';forgeTab.dataset.ownedTab='forge';forgeTab.setAttribute('role','tab');forgeTab.setAttribute('aria-controls','owned-forge');forgeTab.textContent='Wzmocnienia';ownedTabs.append(forgeTab);
    const grimoireTab=document.createElement('button');grimoireTab.id='owned-tab-grimoire';grimoireTab.dataset.ownedTab='grimoire';grimoireTab.setAttribute('role','tab');grimoireTab.setAttribute('aria-controls','owned-grimoire');grimoireTab.textContent='Grymuar';ownedTabs.append(grimoireTab);
    $('character-abilities').addEventListener('click',e=>{const learn=e.target.closest('[data-learn-forge]'),forget=e.target.closest('[data-forget-forge]');if(!learn&&!forget)return;const h=hero();if(learn)WarcraftForge.learn(learn.dataset.learnForge,h,calculate(h));else{const exceeded=WarcraftForge.saved(h).exchangedAt===h.level,message=exceeded?'Na tym poziomie wymieniono już wzmocnienie — przekraczasz limit jednej wymiany na poziom. Ustal najpierw dodatkową wymianę z MG. Czy na pewno chcesz wymienić to wzmocnienie mimo przekroczenia limitu? Nowe wybierzesz w katalogu.':'Wymienić to wzmocnienie? W tym poziomie można wymienić jedno. Nowe wybierzesz w katalogu.';if(!confirm(message))return;WarcraftForge.forget(forget.dataset.forgetForge,h,exceeded);}update();save();});
    const kindLabel=document.createElement('label');kindLabel.textContent='Rodzaj';const kindSelect=document.createElement('select');kindSelect.id='abilityKind';kindLabel.append(kindSelect);$('abilityType').closest('label').before(kindLabel);
    for(const id of ['abilityKind','abilityType','abilityCasting','abilityBook','abilityCircle']){
      const select=$(id),oldLabel=select.closest('label'),name=oldLabel.firstChild.textContent.trim(),field=document.createElement('div');field.className='ability-filter-field';const caption=document.createElement('span');caption.textContent=name;caption.id=id+'-caption';field.append(caption);oldLabel.before(field);select.multiple=true;select.hidden=true;select.setAttribute('aria-label',name);for(const option of [...select.options])if(option.value==='')option.remove();select.selectedIndex=-1;field.append(select);oldLabel.remove();
      const dropdown=document.createElement('details');dropdown.className='ability-filter-dropdown';dropdown.innerHTML=`<summary aria-labelledby="${id}-caption ${id}-summary" id="${id}-summary">Wszystkie</summary><div class="ability-filter-options"></div>`;field.append(dropdown);refreshAbilityFilter(select);
      dropdown.addEventListener('change',e=>{if(e.target.type!=='checkbox')return;const option=[...select.options].find(o=>o.value===e.target.value);if(option){option.selected=e.target.checked;select.dispatchEvent(new Event('change',{bubbles:true}));}});
      dropdown.addEventListener('toggle',()=>{if(dropdown.open)for(const other of document.querySelectorAll('.ability-filter-dropdown'))if(other!==dropdown)other.open=false;});
    }
    document.addEventListener('click',e=>{for(const dropdown of document.querySelectorAll('.ability-filter-dropdown[open]'))if(!dropdown.parentElement.contains(e.target))dropdown.open=false;});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const dropdown of document.querySelectorAll('.ability-filter-dropdown[open]')){dropdown.open=false;dropdown.querySelector('summary').focus();}});
    const filterHelp=document.createElement('p');filterHelp.className='muted';filterHelp.textContent='Rozwiń filtr i zaznacz dowolne pozycje. Ponowne kliknięcie odznacza. Brak zaznaczenia oznacza wszystkie. W obrębie filtra działa „lub”, pomiędzy filtrami „i”.';const reset=document.createElement('button');reset.type='button';reset.textContent='Wyczyść filtry';reset.onclick=()=>{for(const id of ['abilityKind','abilityType','abilityCasting','abilityBook','abilityCircle'])for(const option of $(id).options)option.selected=false;$('abilitySearch').value='';$('abilityView').value='available';$('abilityStoryCatalog').checked=false;WarcraftHints.hide();updateAbilities();};$('abilityCount').before(filterHelp,reset);
    const startingPanel=document.createElement('div');startingPanel.id='abilityStarting';$('abilityBudget').before(startingPanel);
    const advancementHelp=document.createElement('p');advancementHelp.className='muted';advancementHelp.textContent='Awanse liczymy od poziomu otrzymania zdolności (podręcznik, str. 12). Poziom zapisuje się automatycznie; można go poprawić w szczegółowym opisie. W starszych kartach nieznane daty trzeba uzupełnić. Opisy zdolności pokazują powiązane pasywy; efekty zależne od sytuacji w walce pozostają warunkowe.';$('abilityBudget').after(advancementHelp);
    startingPanel.addEventListener('change',e=>{const h=hero(),group=WarcraftAbilities.startingGroups(h).find(group=>group.some(a=>a.id===e.target.value))||WarcraftAbilities.startingGroups(h).filter(g=>g.length>1)[Number(e.target.dataset.startingAbility)];if(!group)return;h.abilityState.starting=(h.abilityState.starting||[]).filter(id=>!group.some(a=>a.id===id));if(e.target.value)h.abilityState.starting.push(e.target.value);update();save();});
    const circleLabel=document.createElement('label');circleLabel.textContent='Przyznany Krąg';const circleSelect=document.createElement('select');circleSelect.id='abilityGrantCircle';circleSelect.innerHTML='<option value="1">I</option><option value="2">II</option><option value="3">III</option>';circleLabel.append(circleSelect);$('abilityGrantBook').before(circleLabel);
    for(const id of ['abilitySearch','abilityKind','abilityType','abilityCasting','abilityBook','abilityCircle','abilityView'])$(id).addEventListener(id==='abilitySearch'?'input':'change',()=>{WarcraftHints.hide();updateAbilities();});
    $('character-abilities').addEventListener('click',e=>{const A=WarcraftAbilities,h=hero();h.abilityState||=A.fresh();h.abilityState.basicPurchases||=[];const buy=e.target.closest('[data-buy-ability]'),refund=e.target.closest('[data-refund-ability]'),revoke=e.target.closest('[data-revoke-book]');if(buy){const a=A.byId[buy.dataset.buyAbility],c=calculate(h),s=A.state(h,c),basic=buy.dataset.pool==='basic';if(!a||basic&&a.bookId!=='cooking'||s.purchased.has(a.id)||s.granted.has(a.id)||!s.available(a)||!A.requirements(a,h,c,s.owned).ok||a.cost>(basic?puBudget(h,c).freeBasic:puBudget(h,c).free)||!(a.cost>0))return;h.abilityState.purchases.push(a.id);h.abilityState.basicPurchases=h.abilityState.basicPurchases.filter(id=>id!==a.id);if(basic)h.abilityState.basicPurchases.push(a.id);}else if(refund){h.abilityState.purchases=h.abilityState.purchases.filter(id=>id!==refund.dataset.refundAbility);h.abilityState.basicPurchases=h.abilityState.basicPurchases.filter(id=>id!==refund.dataset.refundAbility);}else if(revoke)h.abilityState.extraBooks=h.abilityState.extraBooks.filter(id=>id!==revoke.dataset.revokeBook);else if(e.target.id==='abilityGrantBook'){if(!confirm('Potwierdzasz z MG dostęp do wybranego Kręgu tej Księgi na podstawie rasy, ścieżki lub talentu?'))return;const id=$('abilityExtraBook').value+'@'+$('abilityGrantCircle').value;if(!h.abilityState.extraBooks.includes(id))h.abilityState.extraBooks.push(id);}else return;WarcraftHints.hide();update();save();});
    $('character-abilities').addEventListener('change',e=>{const id=e.target.dataset.storyAbility;if(!id)return;const h=hero(),a=WarcraftAbilities.byId[id];if(!a)return;const enabled=e.target.checked;if(enabled&&!confirm('Czy MG zatwierdził wybór fabularny „'+a.name+'” mimo niespełnionych wymagań lub braku dostępu do księgi/kręgu?\n\nZgoda dotyczy tylko tej zdolności. Nie przyznaje wymaganych zdolności, nie otwiera całej księgi i nie pomija kosztu PU.')){e.target.checked=false;return;}h.abilityState.storyExceptions=(h.abilityState.storyExceptions||[]).filter(x=>x!==id);if(enabled)h.abilityState.storyExceptions.push(id);WarcraftHints.hide();update();save();});
    $('character-abilities').addEventListener('change',e=>{const h=hero(),path=e.target.dataset.abilityPath,confirmId=e.target.dataset.confirmAbility;if(!path&&!confirmId)return;const key=path?'pathChoices':'confirmed',id=path||confirmId;h.abilityState[key]=h.abilityState[key].filter(x=>x!==id);if(e.target.checked)h.abilityState[key].push(id);update();save();});
  }
  function renderInventory(){
    const h=hero(),E=WarcraftEquipment,W=WarcraftWeapons;
    $('inventoryList').innerHTML=h.inventory.length?h.inventory.map(item=>{
      if(item.type==='consumable')return `<details class="inventory-item"><summary><b>${esc(item.name)}</b><small>Przedmiot Używalny · ${fmt(item.quantity)} szt. · ${fmt(item.weight*item.quantity)} j.</small></summary><p class="inventory-description">${esc(E.rarities[item.rarity])} · Obciążenie jednej sztuki: ${fmt(item.weight)} j.</p><p class="inventory-effect">${esc(item.effects||'Brak dodatkowego efektu.')}</p><div class="fields"><label>Ilość<input type="number" min="0" max="1000000" step="1" required data-inventory-quantity="${esc(item.id)}" aria-label="Ilość: ${esc(item.name)}" value="${item.quantity}"></label></div><div class="dialog-actions"><button type="button" data-inventory-adjust="${esc(item.id)}" data-delta="-1" aria-label="Zmniejsz ilość: ${esc(item.name)}"${item.quantity===0?' disabled':''}>−</button><button type="button" data-inventory-adjust="${esc(item.id)}" data-delta="1" aria-label="Zwiększ ilość: ${esc(item.name)}"${item.quantity>=1000000?' disabled':''}>+</button><button type="button" data-edit-inventory="${esc(item.id)}">Edytuj</button><button type="button" class="danger" data-delete-inventory="${esc(item.id)}">Usuń</button></div><p class="muted">Zmiana ilości nie uruchamia efektu przedmiotu. Przy ilości 0 wpis pozostaje w plecaku.</p></details>`;
      const record=item.type==='weapon'?item.weapon:item.armor;
      const parameters=item.type==='weapon'?`${W.catalog[record.catalogId].name} · ${W.hands(record)} dłoń/dłonie · ${W.catalog[record.catalogId].effect}`:`${E.slots[item.slot]}${E.accessory(item.slot)?'':' · '+E.types[record.type]} · Pancerz po założeniu: ${fmt(E.value(item.slot,record))}`;
      const weapon=item.type==='weapon'?`<p class="inventory-description">Obrażenia: ${esc(inventoryWeaponFormula(record))}<br>Bonus trafienia: ${fmt(record.hitBonus)} · obrażeń: ${fmt(record.damageBonus)} · UM: ${fmt(record.umBonus)}</p>`:'';
      return `<details class="inventory-item"><summary><b>${esc(item.name)}</b><small>${item.type==='weapon'?'Broń':'Wyposażenie'} · ${fmt(item.weight)} j.</small></summary><p class="inventory-description">${esc(E.rarities[item.rarity])} · ${esc(parameters)}</p><p class="inventory-effect">${esc(item.effects||'Brak dodatkowego efektu.')}</p>${weapon}<p class="inventory-description">Dodatkowy Pancerz: ${fmt(record.armorBonus)} · Odporność na Magię: ${fmt(record.resistBonus)}</p><div class="preview-attributes">${Object.keys(ATTR).filter(k=>record.bonuses[k]).map(k=>`<span>${record.bonuses[k]>0?'+':''}${fmt(record.bonuses[k])} ${k}</span>`).join(', ')}</div><p class="muted">W bagażu — nie aktywuje bonusów do statystyk.</p><div class="dialog-actions"><button type="button" data-edit-inventory="${esc(item.id)}">Edytuj</button><button type="button" class="danger" data-delete-inventory="${esc(item.id)}">Usuń</button></div></details>`;
    }).join(''):'<p class="muted">Nie dodano jeszcze przedmiotów do bagażu.</p>';
    for(const [index,card]of [...$('inventoryList').children].entries()){
      const item=h.inventory[index];if(!item)continue;const name=card.querySelector('summary>b');name.textContent=WarcraftTrade.itemName(item);appendItemOverview(name,item);
      if(h.className==='Wojownik'&&h.path==='Karczemny Awanturnik'&&WarcraftWarriorFurther.mugItem(item)){const b=document.createElement('button');b.type='button';b.dataset.convertMug=item.id;b.textContent=item.type==='weapon'?'Zmień na talizman':'Zmień na broń';card.querySelector('.dialog-actions').append(b);}
      if(WarcraftTrade.needsCreatorInt(item)){const label=document.createElement('label');label.textContent='INT twórcy mikstury (opcjonalnie — można uzupełnić później)';const input=document.createElement('input');input.type='number';input.min='0';input.max='1000000';input.step='1';input.placeholder='Nie podano';input.value=item.creatorInt??'';input.dataset.creatorInt=item.id;label.append(input);card.querySelector('.dialog-actions').before(label);}
      if(item.type==='consumable'&&item.cookingFraction&&item.quantity>0){const amount=WarcraftCooking.ingredientQuantity(item);card.querySelector('summary small').textContent='Przedmiot Używalny · '+fmt(amount)+' szt. · '+fmt(item.weight*amount)+' j.';const note=document.createElement('p');note.className='muted';note.textContent='W liczbie sztuk uwzględniono napoczęte opakowanie; pozostała część ostatniej sztuki: '+fmt(item.cookingFraction)+'.';card.querySelector('.fields').before(note);}
      if(WarcraftCooking.recipeFor(item)){const b=document.createElement('button');b.type='button';b.className='primary';b.dataset.useFood=item.id;b.textContent='Użyj';b.disabled=item.quantity<=0;card.querySelector('.dialog-actions').prepend(b);}
      else if(item.type==='consumable'&&!WarcraftTalentTasks.potion(item)){const b=document.createElement('button');b.type='button';b.className='primary';b.dataset.consumeInventory=item.id;b.textContent='Zużyj';b.disabled=item.quantity<=0;b.title='Zużyj 1 sztukę. Efekt rozlicz ręcznie.';card.querySelector('.dialog-actions').prepend(b);}
      const attributes=card.querySelector('.preview-attributes');
      if(attributes)extraTraitsBlock([attributes.previousElementSibling,attributes],item.type==='weapon'||!E.accessory(item.slot)||item.rarity!=='ordinary');
      const old=card.querySelector('.inventory-effect'),description=document.createElement('div');description.className='inventory-effect';description.innerHTML=WarcraftInventory.effectsHTML([WarcraftTrade.itemEffects(item),WarcraftForge.description(item.type==='weapon'?item.weapon:item.armor||{})].filter(Boolean).join('\n'));old.replaceWith(description);
    }
    for(const [index,card]of [...$('inventoryList').children].entries()){const item=h.inventory[index];if(!item||!WarcraftInventory.wearable(item))continue;const actions=card.querySelector('.dialog-actions'),button=document.createElement('button');button.type='button';button.className='primary';button.dataset.equipInventory=item.id;button.textContent='Załóż';button.title='Załóż przedmiot z zachowaniem zapisanych premii i efektów';if(item.type==='weapon'){const label=document.createElement('label');label.textContent='Dłoń';const hand=document.createElement('select');hand.dataset.inventoryHand=item.id;hand.setAttribute('aria-label','Dłoń dla: '+item.name);hand.innerHTML='<option value="main">Pierwsza dłoń</option>'+((!WarcraftForge.weapons[item.weapon.catalogId])?`<option value="off"${!W.canEquip(h,item.weapon,'off')?' disabled':''}>Druga dłoń</option>`:'');label.append(hand);actions.prepend(label);}actions.append(button);}
    for(const [index,card]of [...$('inventoryList').children].entries()){const item=h.inventory[index];if(!WarcraftTalentTasks.potion(item))continue;const b=document.createElement('button');b.type='button';b.className='primary';b.dataset.drinkPotion=item.id;b.textContent='Wypij';b.disabled=item.quantity<=0;b.title='Zużyj 1 miksturę i zalicz postęp Częstego Konsumenta. Efekt wpisz ręcznie.';card.querySelector('.dialog-actions').prepend(b);}
    WarcraftMageDecisions.decorate(h,calculate(h));
    WarcraftScrolls.decorateInventory(h,calculate(h));
  }
  let inventoryEditingId=null,inventoryPreviousCatalog='';
  function configureInventoryForm(){
    const consumable=$('bagType').value==='consumable';
    $('bagAlchemyPotionLabel').hidden=!consumable;$('bagAlchemyPotion').disabled=!consumable;
    $('bagQuantityLabel').hidden=!consumable;$('bagQuantity').disabled=!consumable;
    $('bagWeightLabel').textContent=consumable?'Obciążenie jednej sztuki (j.)':'Obciążenie (j.)';
    $('bagBonusFields').hidden=consumable;$('bagBonusFields').disabled=consumable;
    const weapon=$('bagType').value==='weapon',d=WarcraftWeapons.catalog[$('bagWeaponCatalog').value],accessory=WarcraftEquipment.accessory($('bagSlot').value);
    $('bagExtraTraits').open=weapon||!accessory||$('bagRarity').value!=='ordinary';
    $('bagWeaponFields').hidden=!weapon;$('bagWeaponFields').disabled=!weapon;
    $('bagEquipmentFields').hidden=weapon||consumable;$('bagEquipmentFields').disabled=weapon||consumable;
    $('bagArmorTypeLabel').hidden=weapon||accessory;$('bagArmorType').disabled=weapon||accessory;
    $('bagAccessoryHint').hidden=weapon||!accessory;
    $('bagCustomFields').hidden=!weapon||!d?.custom;$('bagCustomFields').disabled=!weapon||!d?.custom;
    $('bagGrip').disabled=!weapon||!d?.flexible;if(d&&!d.flexible)$('bagGrip').value=d.hands;
    $('bagWeaponEffect').textContent=d?d.effect+' Obrażenia bazowe: '+inventoryWeaponFormula({catalogId:$('bagWeaponCatalog').value,grip:num($('bagGrip').value),die:num($('bagDie').value),damageAttr:$('bagDamageAttr').value,divisor:num($('bagDivisor').value),damageBonus:0}):'Wybierz rodzaj broni.';
  }
  let inventoryFormulaClose=()=>{};
  function updateCreatorIntField(){const field=$('bagCreatorInt');if(!field)return;field.closest('label').hidden=!WarcraftTrade.needsCreatorInt({type:$('bagType').value,effects:$('bagEffects').value});}
  function setupInventoryFormula(){
    const effect=$('bagEffects'),button=document.createElement('button');button.type='button';button.id='bagAddFormula';button.className='bag-add-formula';button.textContent='Dodaj wzór';effect.closest('label').after(button);
    const creatorLabel=document.createElement('label');creatorLabel.hidden=true;creatorLabel.innerHTML='Podaj INT twórcy mikstury (opcjonalnie)<input id="bagCreatorInt" type="number" min="0" max="1000000" step="1" placeholder="Pomiń — uzupełnisz w szczegółach przedmiotu">';button.after(creatorLabel);effect.addEventListener('input',updateCreatorIntField);$('bagType').addEventListener('change',updateCreatorIntField);
    $('inventoryList').addEventListener('change',e=>{const field=e.target.closest('[data-creator-int]');if(!field||!field.reportValidity())return;const item=hero().inventory.find(item=>item.id===field.dataset.creatorInt);if(!item)return;if(field.value==='')delete item.creatorInt;else item.creatorInt=Number(field.value);const open=[...$('inventoryList').children].map(card=>card.open);renderInventory();[...$('inventoryList').children].forEach((card,i)=>{card.open=!!open[i];});update();save();});
    const panel=document.createElement('section');panel.id='bagFormulaPanel';panel.hidden=true;button.after(panel);
    const clone=$('resourceFormulaEditor').cloneNode(true),elements={};clone.querySelector('.resource-formula-keypad')?.remove();
    for(const element of [clone,...clone.querySelectorAll('[id]')]){elements[element.id]=element;element.id='bag-'+element.id;}
    elements.resourceFormulaTokens.replaceChildren();elements.resourceFormulaValue.replaceChildren();clone.querySelector('h3').textContent='Wzór w opisie efektu';
    const maximum=document.createElement('input');maximum.type='number';maximum.hidden=true;elements.resourceMaximum=maximum;
    const toggle=document.createElement('button');toggle.type='button';toggle.hidden=true;elements.resourceFormulaToggle=toggle;
    panel.append(clone,maximum,toggle);
    const actions=document.createElement('div');actions.className='dialog-actions';const insert=document.createElement('button'),cancel=document.createElement('button');insert.type=cancel.type='button';insert.textContent='Wstaw wzór';insert.id='bagInsertFormula';cancel.textContent='Anuluj wzór';cancel.id='bagCancelFormula';actions.append(insert,cancel);panel.append(actions);
    const builder=WarcraftResourceFormulas.editor({hero,calculate,onMaximum:()=>{},lookup:id=>elements[id]});let start=0,end=0;
    inventoryFormulaClose=()=>{panel.hidden=true;builder.open(null);};
    button.onclick=()=>{start=effect.selectionStart;end=effect.selectionEnd;panel.hidden=false;builder.open({version:1,tokens:[]});elements.resourceFormulaTokens.focus();};
    cancel.onclick=()=>{inventoryFormulaClose();effect.focus();effect.setSelectionRange(start,end);};
    insert.onclick=()=>{try{const formula=builder.read(),value='{{'+formula.tokens.map(token=>token.type==='value'?(token.key.startsWith('attr:')?token.key.slice(5):WarcraftResourceFormulas.variables.find(v=>v.key===token.key)?.label.split(' — ')[0]||token.key):String(token.value).replace('.',',')).join(' ')+'}}';if(effect.value.length-(end-start)+value.length>effect.maxLength){elements.resourceFormulaResult.textContent='Opis z wzorem jest za długi.';return;}effect.setRangeText(value,start,end,'end');effect.dispatchEvent(new Event('input',{bubbles:true}));inventoryFormulaClose();effect.focus();}catch(error){elements.resourceFormulaResult.textContent=error.message;}};
    $('inventoryDialog').addEventListener('close',inventoryFormulaClose);
  }
  function openInventory(itemId=null){
    inventoryFormulaClose();
    const source=itemId?hero().inventory.find(item=>item.id===itemId):null;if(itemId&&!source)return;
    const item=source||WarcraftInventory.fresh(),record=item.type==='weapon'?item.weapon:item.armor;
    inventoryEditingId=source?.id||null;$('inventoryTitle').textContent=source?'Edytuj ekwipunek':'Dodaj ekwipunek';
    $('bagQuantity').value=item.quantity??1;
    $('bagAlchemyPotion').checked=WarcraftTalentTasks.potion(item);
    $('bagName').setCustomValidity('');$('bagName').value=item.name;$('bagType').value=item.type;$('bagWeight').value=source?item.weight:'';$('bagEffects').value=item.effects;$('bagRarity').value=item.rarity;$('bagSlot').value=item.slot;
    $('bagCreatorInt').value=item.creatorInt??'';updateCreatorIntField();
    $('bagWeaponCatalog').value=source?.type==='weapon'?item.weapon.catalogId:'';inventoryPreviousCatalog=$('bagWeaponCatalog').value;$('bagGrip').value=item.weapon.grip;
    $('bagHit').value=item.weapon.hitBonus;$('bagDamage').value=item.weapon.damageBonus;$('bagUM').value=item.weapon.umBonus;
    $('bagDie').value=item.weapon.die;$('bagDamageAttr').value=item.weapon.damageAttr;$('bagDivisor').value=item.weapon.divisor;
    $('bagArmorType').value=['cloth','leather','light','plate'].includes(item.armor.type)?item.armor.type:'';
    $('bagArmorBonus').value=record.armorBonus;$('bagResist').value=record.resistBonus;
    for(const key of Object.keys(ATTR))$('bag-attr-'+key).value=record.bonuses[key];
    configureInventoryForm();WarcraftHints.hide();hideItemTooltip();$('inventoryDialog').showModal();
  }
  function saveInventory(e){
    e.preventDefault();if(!$('bagName').value.trim()){$('bagName').setCustomValidity('Podaj nazwę przedmiotu.');$('bagName').reportValidity();return;}
    if(!$('inventoryForm').reportValidity())return;
    const h=hero();if(!inventoryEditingId&&h.inventory.length>=500){alert('Limit wynosi 500 przedmiotów na postać.');return;}
    const item=WarcraftInventory.fresh();item.id=inventoryEditingId||id();item.name=$('bagName').value.trim();item.type=$('bagType').value;item.effects=$('bagEffects').value;item.weight=num($('bagWeight').value);item.rarity=$('bagRarity').value;item.slot=$('bagSlot').value;
    if(item.type==='consumable')item.quantity=num($('bagQuantity').value);
    if(item.type==='consumable'&&$('bagCreatorInt').value!==''&&WarcraftTrade.needsCreatorInt(item))item.creatorInt=Number($('bagCreatorInt').value);
    if(item.type==='consumable'&&$('bagAlchemyPotion').checked)item.alchemyPotion=true;
    const bonuses=Object.fromEntries(Object.keys(ATTR).map(k=>[k,Math.floor(num($('bag-attr-'+k).value))]));
    const shared={name:item.name,effects:item.effects,rarity:item.rarity,armorBonus:num($('bagArmorBonus').value),resistBonus:num($('bagResist').value),bonuses};
    if(item.type==='weapon')item.weapon={...item.weapon,...shared,catalogId:$('bagWeaponCatalog').value,grip:num($('bagGrip').value),hitBonus:num($('bagHit').value),damageBonus:num($('bagDamage').value),umBonus:num($('bagUM').value),die:num($('bagDie').value),damageAttr:$('bagDamageAttr').value,divisor:num($('bagDivisor').value)};
    else item.armor={...WarcraftEquipment.fresh()[item.slot],...shared,type:WarcraftEquipment.accessory(item.slot)?'accessory':$('bagArmorType').value,equipped:true};
    const original=h.inventory.find(entry=>entry.id===inventoryEditingId);if(item.type==='equipment'&&original?.armor.statBonuses)item.armor.statBonuses=WarcraftEquipment.statBonuses(original.armor.statBonuses);
    if(item.type==='weapon'&&original?.weapon.soulId)item.weapon.soulId=original.weapon.soulId;
    if(item.type==='weapon'&&original?.weapon.smithWork)item.weapon.smithWork=WarcraftSmithWork.validate(original.weapon.smithWork);
    if(item.type==='equipment'&&original?.armor.smithWork)item.armor.smithWork=WarcraftSmithWork.validate(original.armor.smithWork);
     if(item.type==='consumable'&&original?.cookingRecipe)item.cookingRecipe=original.cookingRecipe;
     if(item.type==='consumable'&&original?.spellScroll)item.spellScroll=WarcraftScrolls.validateItem(original.spellScroll);
    if(item.type==='consumable'&&original?.cookingFraction&&item.quantity>0)item.cookingFraction=original.cookingFraction;
    if(original?.mageStowed)item.mageStowed=true;
    if(original?.mageProduct)item.mageProduct=WarcraftMageDecisions.validateProduct(original.mageProduct);
    if(original?.janiExpires)item.janiExpires=original.janiExpires;
    if(original&&item.type===original.type){const key=item.type==='weapon'?'weapon':'armor';item[key].forgeGifts=WarcraftForge.itemGifts(original[key]?.forgeGifts);if(original[key]?.forgeMechanical)item[key].forgeMechanical=true;}
    const validated=WarcraftInventory.validate([item])[0];if(!validated)return;
    const index=h.inventory.findIndex(entry=>entry.id===inventoryEditingId);if(index>=0)h.inventory[index]=validated;else h.inventory.push(validated);
    $('inventoryDialog').close();inventoryEditingId=null;renderInventory();update();save();
  }
  function setupInventoryForm(){
    const potionLabel=document.createElement('label');potionLabel.id='bagAlchemyPotionLabel';potionLabel.innerHTML='<input id="bagAlchemyPotion" type="checkbox"> Mikstura alchemiczna do wypicia (przycisk Wypij, postęp Częstego Konsumenta)';$('bagQuantityLabel').after(potionLabel);const useStatus=document.createElement('p');useStatus.id='inventoryUseStatus';useStatus.setAttribute('role','status');$('inventoryList').after(useStatus);
    $('inventoryList').addEventListener('click',e=>{const b=e.target.closest('[data-drink-potion]');if(!b)return;const h=hero(),item=h.inventory.find(i=>i.id===b.dataset.drinkPotion);if(!item||!confirm('Wypić 1 × „'+item.name+'”? Zmniejszy to ilość o 1. Efekt mikstury wpiszesz ręcznie.'))return;const r=WarcraftTalentTasks.drink(h,item.id);useStatus.textContent=r.note;renderInventory();update();save();});
    const options=entries=>Object.entries(entries).map(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;return option;});
    $('bagRarity').replaceChildren(...options(WarcraftEquipment.rarities));$('bagSlot').replaceChildren(...options(WarcraftEquipment.slots));
    const empty=document.createElement('option');empty.value='';empty.textContent='Wybierz rodzaj broni…';
    $('bagWeaponCatalog').replaceChildren(empty,...options(Object.fromEntries(Object.entries(WarcraftWeapons.catalog).filter(([,d])=>['melee','ranged','thrown'].includes(d.kind)).map(([key,d])=>[key,d.name]))));
    const armorEmpty=document.createElement('option');armorEmpty.value='';armorEmpty.textContent='Wybierz rodzaj pancerza…';$('bagArmorType').replaceChildren(armorEmpty,...options(Object.fromEntries(Object.entries(WarcraftEquipment.types).filter(([key])=>['cloth','leather','light','plate'].includes(key)))));
    $('bagDamageAttr').replaceChildren(...options(Object.fromEntries(Object.keys(ATTR).map(k=>[k,k]))));
    $('bagAttributes').innerHTML=Object.keys(ATTR).map(k=>`<label>${k} ±<input id="bag-attr-${k}" type="number" step="1" value="0" required></label>`).join('');
    $('addInventoryBtn').onclick=()=>openInventory();$('cancelInventory').onclick=()=>$('inventoryDialog').close();$('inventoryForm').addEventListener('submit',saveInventory);
    $('bagName').addEventListener('input',()=>$('bagName').setCustomValidity(''));
    const setQuantity=(item,value)=>{const card=[...$('inventoryList').children].find(card=>card.querySelector('[data-inventory-quantity]')?.dataset.inventoryQuantity===item.id),open=card?.open;item.quantity=Math.max(0,Math.min(1000000,Math.floor(value)));if(!item.quantity)delete item.cookingFraction;renderInventory();const restored=[...$('inventoryList').children].find(card=>card.querySelector('[data-inventory-quantity]')?.dataset.inventoryQuantity===item.id);if(restored)restored.open=!!open;update();save();};
    $('inventoryList').addEventListener('change',e=>{const input=e.target.closest('[data-inventory-quantity]');if(!input)return;const item=hero().inventory.find(it=>it.id===input.dataset.inventoryQuantity&&it.type==='consumable');if(!item)return;if(!input.value||!input.checkValidity()){input.value=item.quantity;return;}setQuantity(item,Number(input.value));});
    $('inventoryList').addEventListener('click',e=>{const button=e.target.closest('[data-inventory-adjust]');if(!button)return;const item=hero().inventory.find(it=>it.id===button.dataset.inventoryAdjust&&it.type==='consumable');if(item)setQuantity(item,item.quantity+Number(button.dataset.delta));});
    $('inventoryList').addEventListener('click',e=>{const button=e.target.closest('[data-consume-inventory]');if(!button)return;const item=hero().inventory.find(it=>it.id===button.dataset.consumeInventory&&it.type==='consumable');if(item&&item.quantity>0)setQuantity(item,item.quantity-1);});
    for(const field of ['bagType','bagSlot','bagGrip','bagDie','bagDamageAttr','bagDivisor'])$(field).addEventListener('change',configureInventoryForm);
    $('bagWeaponCatalog').addEventListener('change',()=>{const old=WarcraftWeapons.catalog[inventoryPreviousCatalog],d=WarcraftWeapons.catalog[$('bagWeaponCatalog').value];if(d){if(!$('bagName').value.trim()||$('bagName').value===old?.name)$('bagName').value=d.name;$('bagGrip').value=d.hands;if(d.custom){$('bagDie').value=d.die;$('bagDamageAttr').value=d.attr;$('bagDivisor').value=d.divisor;}}inventoryPreviousCatalog=$('bagWeaponCatalog').value;configureInventoryForm();});
    $('inventoryList').addEventListener('click',e=>{const equip=e.target.closest('[data-equip-inventory]');if(equip){const h=hero(),item=h.inventory.find(it=>it.id===equip.dataset.equipInventory);if(!item)return;const card=equip.closest('.inventory-item'),hand=card.querySelector('[data-inventory-hand]')?.value||'main',weapon=item.type==='weapon',slots=weapon?WarcraftWeapons.equipSlots(h,item.weapon,hand):[item.slot],occupied=slots.some(slot=>weapon?h.hands[slot].catalogId!=='none':WarcraftEquipment.active(slot,h.armorPieces[slot])||h.armorPieces[slot].name);if(occupied&&!confirm('Założyć „'+item.name+'”? Poprzednie przedmioty z zajętych miejsc trafią do plecaka.'))return;const soul=weapon&&WarcraftForge.weapons[item.weapon.catalogId]&&WarcraftForge.active(h),ok=soul?WarcraftForge.equip(h,item.weapon.catalogId):WarcraftInventory.equip(h,item.id,hand);if(!ok){alert('Nie można założyć przedmiotu: sprawdź wolną dłoń, rodzaj pancerza i miejsce w plecaku.');return;}if(!weapon&&item.slot==='legs'&&h.race==='Nagi')WarcraftHumanNaga.promptLegsBelt(h.armorPieces.legs);WarcraftHints.hide();render();save();return;}const edit=e.target.closest('[data-edit-inventory]'),remove=e.target.closest('[data-delete-inventory]');if(edit)openInventory(edit.dataset.editInventory);if(remove){const item=hero().inventory.find(item=>item.id===remove.dataset.deleteInventory);if(item&&confirm('Usunąć z bagażu przedmiot „'+item.name+'”?')){hero().inventory=hero().inventory.filter(entry=>entry.id!==item.id);renderInventory();update();save();}}});
  }
  let resourceLevelEdit=null,editingResourceId=null,resourceDialogHero=null,resourceCurrentTouched=false,resourceFormulaEditor=null;
  function levelResourceSnapshot(h){return {heroId:h.id,level:h.level,maximum:calculate(h).stats,current:{...h.current}};}
  function applyLevelResources(h,before){if(before.heroId!==h.id)return;const after=calculate(h).stats;for(const key of ['hp','energy','stamina']){const value=before.current[key];h.current[key]=h.level>before.level?Math.min(after[key],value+Math.max(0,after[key]-before.maximum[key])):value;}const previous=resourceMaximumSnapshots.get(h);resourceMaximumSnapshots.set(h,{...Object.fromEntries(['hp','energy','stamina'].map(key=>[key,Math.max(0,after[key])])),fallenReduction:previous?.fallenReduction||0});}
  function renderExtraResources(){
    const h=hero();h.extraResources||=[];
    $('extraResources').innerHTML=h.extraResources.map(r=>{const unbounded=!(r.maximum>0)&&!r.formula;return `<div class="resource extra-resource"><div class="resource-top"><label for="extra-current-${r.id}">${esc(r.name)}</label><div><input id="extra-current-${r.id}" aria-label="Bieżące: ${esc(r.name)}" type="number" min="0" max="${unbounded?'1000000':r.maximum}" step="1" data-extra-resource-id="${r.id}" data-extra-resource-part="current" value="${r.current}">${unbounded?' <small class="muted">(bez maksimum)</small>':' / <input id="extra-max-'+r.id+'" aria-label="Maksimum: '+esc(r.name)+'" type="number" min="0" max="1000000" step="1" data-extra-resource-id="'+r.id+'" data-extra-resource-part="maximum" value="'+r.maximum+'"'+(r.formula?' readonly title="Maksimum wyliczane ze wzoru. Zmień wzór przez Edytuj."':'')+'>'}</div></div><div class="extra-resource-actions"><small class="formula" id="extra-formula-${r.id}"></small><button type="button" data-edit-resource="${r.id}" aria-label="Edytuj zasób ${esc(r.name)}">Edytuj</button><button type="button" class="danger" data-delete-resource="${r.id}" aria-label="Usuń zasób ${esc(r.name)}">Usuń</button></div></div>`}).join('');
    $('addResourceBtn').disabled=h.extraResources.length>=30;
    updateExtraResources();WarcraftKnight.decorate(h);WarcraftWarriorFurther.decorate(h);
    WarcraftWarSmith.decorate(h);
  }
  function renderTransformationResources(h,c){
    let panel=$('transformationResources');if(!panel){panel=document.createElement('div');panel.id='transformationResources';$('extraResources').before(panel);}
    const form=c.transformation,active=WarcraftStardust.active(h);panel.hidden=!form&&!active;
    panel.innerHTML=(active?`<div class="resource"><div class="resource-top"><label for="stardustCurrent">Gwiezdny Pył (GP)</label><div><input id="stardustCurrent" type="number" min="0" max="${WarcraftStardust.maximum(h)}" value="${h.stardust.current}" aria-label="Bieżące: Gwiezdny Pył"> / <b class="ability-effect-change">${WarcraftStardust.maximum(h)}</b></div></div><small class="formula">Materia międzygwiezdna · str. 134: 5 + ⌊poziom/5⌋${WarcraftPaths.perks(h).some(p=>p.name==='Poszerzenie firmamentu')?' + 2 (Poszerzenie firmamentu)':''}. Automatycznie +1 GP po sukcesie Równowagi/Mocy Tajemnych lub na końcu tury w formie zwierzęcej. Zakładamy walkę.</small><button type="button" id="stardustQuiet">Minęło 10 minut bez walki — wyzeruj GP</button><small class="formula">Zużycie GP i losowe efekty rozlicz ręcznie.</small></div>`:'')+(form?`<div class="resource active-transformation"><b>✓ ${esc(form.name)}</b><small class="skill-source">${esc(form.source)} · Powrót: ${esc(form.exit||'czas ustal z MG')} · akcja „Inne”. Wróć przez „Rzuć (sukces)” tej zdolności.</small><small class="skill-source">${esc(form.note||'')}${form.equipment?'':' Premie broni i założonych przedmiotów są wyłączone; wyposażenie pozostaje zapisane.'}</small><label>Środowisko <select id="formEnvironment"><option value="land" ${h.environment!=='water'&&h.environment!=='air'?'selected':''}>Ląd</option><option value="water" ${h.environment==='water'?'selected':''}>Woda</option><option value="air" ${h.environment==='air'?'selected':''}>Lot</option></select></label>${form.name==='Forma Krokoliszka'?`<label><input type="checkbox" id="formHidden" ${h.formHidden?'checked':''}> Atak z Ukrycia</label>`:''}${form.upkeep?'<small class="formula">„Następna tura” odlicza podtrzymanie: '+Object.entries(form.upkeep).map(([k,v])=>v+' '+({energy:'Energii',stamina:'Kondycji'}[k])).join(', ')+'.</small>':''}</div>`:'');
    if(form){const note=document.createElement('small');note.className='skill-source ability-effect-change';const changes=[];if(form.hp)changes.push('+'+form.hp+' maks. Życia');if(form.armor)changes.push('+'+form.armor+' pancerza');if(form.crit)changes.push('+'+form.crit+'% krytyka');for(const [id,value]of Object.entries(form.skills||{}))changes.push((value>0?'+':'')+value+' '+(WarcraftSkills.byId[id]?.name||id));note.textContent='Efekty formy: '+(changes.join(', ')||'zmienione obrażenia i ruch')+'.';panel.querySelector('.active-transformation').append(note);}
    if(active){$('stardustCurrent').addEventListener('change',e=>{h.stardust.current=Math.max(0,Math.min(WarcraftStardust.maximum(h),Math.floor(num(e.target.value))));update();save();});$('stardustQuiet').addEventListener('click',()=>{h.stardust.current=0;update();save();});}
    if(form){$('formEnvironment').addEventListener('change',e=>{h.environment=e.target.value;update();save();});$('formHidden')?.addEventListener('change',e=>{h.formHidden=e.target.checked;update();save();});}
  }
  function updateExtraResources(){for(const r of hero().extraResources||[]){if(!Number.isFinite(r.current))r.current=0;if(!Number.isFinite(r.maximum))r.maximum=0;const current=$('extra-current-'+r.id);if(!current)continue;const unboundedHint=!(r.maximum>0)&&!r.formula;const maximum=$('extra-max-'+r.id);current.max=r.maximum>0?r.maximum:'1000000';if(document.activeElement!==current)current.value=Number.isFinite(r.current)?r.current:0;if(maximum){if(document.activeElement!==maximum||r.formula)maximum.value=r.maximum;maximum.readOnly=!!r.formula;}const hint=$('extra-formula-'+r.id),error=WarcraftResourceFormulas.error(r);hint.textContent=(r.formula?'Wzór: '+WarcraftResourceFormulas.text(r.formula)+(error?' — '+error+' Zachowano ostatnie maksimum.':' = '+r.maximum):unboundedHint?'Bieżąca wartość — bez maksimum':'Bieżąca / maksimum — własny zasób')+(r.warriorBonus?' · Premie ścieżki/talentów: +'+r.warriorBonus+' maksimum Triumfu, bez odnawiania punktów.':'');hint.classList.toggle('invalid',!!error);hint.classList.toggle('ability-effect-change',!!r.warriorBonus);}}
  function openResource(key=null){const h=hero(),r=key?h.extraResources.find(r=>r.id===key):null;if(key&&!r)return;editingResourceId=r?.id||null;resourceDialogHero=h.id;resourceCurrentTouched=false;$('resourceTitle').textContent=r?'Edytuj zasób':'Dodaj zasób';$('resourceName').setCustomValidity('');$('resourceName').value=r?.name||'';$('resourceMaximum').value=r?.maximum??10;$('resourceCurrent').value=r?.current??10;$('resourceCurrent').max=r&&r.maximum>0?r.maximum:1000000;resourceFormulaEditor.open(r?.formula||null);WarcraftHints.hide();$('resourceDialog').showModal();}
  function setupResources(){
    resourceFormulaEditor=WarcraftResourceFormulas.editor({hero,calculate,onMaximum:()=>$('resourceMaximum').dispatchEvent(new Event('input',{bubbles:true}))});
    setupInventoryFormula();
    $('addResourceBtn').onclick=()=>openResource();$('cancelResource').onclick=()=>$('resourceDialog').close();$('resourceName').oninput=()=>$('resourceName').setCustomValidity('');$('resourceCurrent').oninput=()=>{resourceCurrentTouched=true;};
    $('resourceMaximum').oninput=()=>{if($('resourceMaximum').value===''){$('resourceCurrent').max=1000000;return;}const max=Math.max(0,Math.min(1000000,Math.floor(num($('resourceMaximum').value))));$('resourceCurrent').max=max>0?max:1000000;if(max>0&&(!editingResourceId&&!resourceCurrentTouched||num($('resourceCurrent').value)>max))$('resourceCurrent').value=max;};
    $('resourceForm').onsubmit=e=>{e.preventDefault();const h=hero();if(h.id!==resourceDialogHero){$('resourceDialog').close();return;}if(!$('resourceName').value.trim()){$('resourceName').setCustomValidity('Podaj nazwę zasobu.');$('resourceName').reportValidity();return;}let formula;try{formula=resourceFormulaEditor.read();}catch(error){$('resourceFormulaResult').textContent=error.message;return;}if(!$('resourceForm').reportValidity())return;if(!editingResourceId&&h.extraResources.length>=30)return;const item=validateExtraResources([{id:editingResourceId||id(),name:$('resourceName').value,maximum:num($('resourceMaximum').value),current:num($('resourceCurrent').value),formula,warriorBonus:h.extraResources.find(r=>r.id===editingResourceId)?.warriorBonus}])[0];if(!item)return;const index=h.extraResources.findIndex(r=>r.id===editingResourceId);if(editingResourceId&&index<0)return;if(index<0)h.extraResources.push(item);else h.extraResources[index]=item;$('resourceDialog').close();renderExtraResources();update();save();};
    $('extraResources').addEventListener('click',e=>{const edit=e.target.closest('[data-edit-resource]'),remove=e.target.closest('[data-delete-resource]');if(edit)openResource(edit.dataset.editResource);if(remove){const h=hero(),r=h.extraResources.find(r=>r.id===remove.dataset.deleteResource);if(r&&confirm('Usunąć zasób „'+r.name+'”?')){h.extraResources=h.extraResources.filter(item=>item.id!==r.id);renderExtraResources();update();save();}}});
    document.addEventListener('focusin',e=>{if(e.target.dataset.field==='level')resourceLevelEdit=levelResourceSnapshot(hero());});
    document.addEventListener('focusout',e=>{if(e.target.dataset.field==='level')resourceLevelEdit=null;if(e.target.dataset.current)e.target.value=hero().current[e.target.dataset.current]??0;if(e.target.dataset.extraResourceId){const r=hero().extraResources.find(r=>r.id===e.target.dataset.extraResourceId);if(r)e.target.value=r[e.target.dataset.extraResourcePart];}});
  }
  let pathBonusSignature='';
  function renderAllPathBonuses(){
    const h=hero(),P=WarcraftPaths,p=P.entry(h),panel=$('pathBonuses');
    const signature=JSON.stringify([h.id,h.className,h.path,h.level,h.pathBonuses,h.talents,h.abilityState?.purchases,h.forge,h.dailyUses,h.titanPantheon,WarcraftWybraniec.signature(h),WarcraftLowcaGrubegoZwierza.signature(h),WarcraftWladcaBestii.signature(h),WarcraftJazdaPartyzancka.signature(h),WarcraftSzalonyNaukowiec.signature(h)]);
    if(signature===pathBonusSignature)return;pathBonusSignature=signature;
    panel.hidden=!p;$('pathBonusesDetails').hidden=!p;if(!p){panel.innerHTML='';return;}
    const soulChoice=WarcraftForge.active(h)?`<label>Wybierz Broń Duszy (suplement str. 525)<select id="forgeSoulWeapon"><option value="">— Wybierz broń —</option>${Object.entries(WarcraftForge.weapons).map(([id,w])=>`<option value="${id}"${WarcraftForge.saved(h).weapon===id?' selected':''}>${esc(w.name)} — ${w.hands===2?'oburącz':'jednoręczna'}</option>`).join('')}</select></label><small class="muted">Wybór od razu wyposaża broń i przelicza Cechy oraz obrażenia ataku/strzału. Możesz mieć tylko jedną Broń Duszy — poprzednia zostaje usunięta, nie trafia do plecaka. Pozostałe przedmioty z zajętych dłoni są zachowywane w plecaku. Premia do Cech broni: 1 + poziom/5 (w dół), tylko podczas dzierżenia. Węglowy Smok daje także +1 rangę MBS. Źródło: str. 525.</small>`:'';
    const saved=P.saved(h),perk=(a,locked)=>{
      const d=P.definition(h,a),automatic=[...Object.entries(d.attributes).map(([k,v])=>`${v>=0?'+':''}${v} ${k}`),...Object.entries(d.stats).map(([k,v])=>`${v>=0?'+':''}${v} ${STATS[k]?.[0]||({resist:'Odporność na Magię',armor:'Pancerz'}[k])||k}`),...Object.entries(d.skills).map(([k,v])=>`${WarcraftSkills.byId[k]?.name||k} (${v})`)];
      const choices=d.attributeChoices.map((options,i)=>`<label>Cecha ${i+1}<select data-path-attribute="${esc(a.id)}" data-path-slot="${i}"${locked?' disabled':''}><option value="">— Wybierz cechę —</option>${options.map(o=>`<option value="${o.key}"${saved.attributes[a.id]?.[i]===o.key?' selected':''}>${o.amount>=0?'+':''}${o.amount} ${o.key}</option>`).join('')}</select></label>`).join('');
      const gifts=PATH_GRANTS[P.key(h)]?.[a.name]||[],missing=gifts.filter(g=>!P.resolveGift(g));
      for(const gift of gifts){const ability=WarcraftAbilities.byId[P.resolveGift(gift)];if(ability)automatic.push('darmowa zdolność: '+ability.name);}
      if(a.id==='p79-l1-0-0'&&P.key(h)==='Paladyn|Tarczownik')for(const id of WarcraftTarczownik.grants(h)){const ability=WarcraftAbilities.byId[id];if(ability)automatic.push('darmowa zdolność (Droga wyrozumiałości): '+ability.name);}
   if(a.id==='p80-l1-0-0'&&P.key(h)==='Łowca|Wybraniec Dzikich Ostępów')for(const id of WarcraftWybraniec.gifts(h)){const ability=WarcraftAbilities.byId[id];if(ability)automatic.push('darmowa zdolność (Dar Niebios): '+ability.name);}
      automatic.push(...WarcraftLowcaGrubegoZwierza.automatic(h,a));
      automatic.push(...WarcraftWladcaBestii.automatic(h,a));
       automatic.push(...WarcraftJazdaPartyzancka.automatic(h,a));
       automatic.push(...WarcraftSzalonyNaukowiec.automatic(h,a));
      if(a.id==='p75-l11-2-1'&&saved.duchGift){const giftAb=WarcraftAbilities.byId[saved.duchGift];if(giftAb)automatic.push('darmowa zdolność (Pasterz Duchów): '+giftAb.name);}
      const glyph=P.key(h)==='Mag|Magiczne Ostrze'&&/glif/i.test(a.text)?'<a href="#podrecznik-529" data-handbook-page="529">Glify Magicznego Ostrza · str. 529</a>':'';
      const pasterz=a.id==='p75-l11-2-1'&&P.key(h)==='Paladyn|Słońcowierca'?(()=>{const book=h.restrictedPU?.choices?.['path-75-11-pasterz'];if(!book)return'<small class="muted">Pasterz Duchów: najpierw potwierdź perk w pulach PU i wybierz Księgę Żywiołów („Słońcowierca · poziom 11”).</small>';const options=ABILITY_DATA.abilities.filter(x=>x.bookId===book&&x.circle===2&&x.cost>0);return'<label>Pasterz Duchów — darmowa zdolność Kręgu II<select data-pasterz-gift'+(locked?' disabled':'')+'><option value="">— Wybierz zdolność —</option>'+options.map(x=>'<option value="'+esc(x.id)+'"'+(saved.duchGift===x.id?' selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></label>';})():''
const shieldGift=a.id==='p79-l1-0-0'&&P.key(h)==='Paladyn|Tarczownik'?(()=>{const ids=WarcraftTarczownik.gifts;return'<label>Niegodziwe narzędzia — darmowa zdolność<select data-tarczownik-gift'+(locked?' disabled':'')+'><option value="">— Wybierz jedną —</option>'+ids.map(id=>{const view=WarcraftAbilities.byId[id];return view?'<option value="'+esc(id)+'"'+(saved.shieldGift===id?' selected':'')+'>'+esc(view.name)+'</option>':'';}).join('')+'</select></label>';})():'';
const tyra=a.id==='p71-l22-5-1'&&P.key(h)==='Paladyn|Rycerz Srebrnej Dłoni'?`<label>Mądrość Tyra — nagroda zadania<select data-tyra-wisdom${locked?' disabled':''}><option value="">— Rozlicz zadanie i wybierz mądrość —</option>${Object.entries({'odwaga':'Odwaga Tyra — przytomność poniżej 0 Życia (rozliczana na stole)','poswiecenie':'Poświęcenie Tyra — przekierowanie obrażeń sojusznika (na stole, 1/turę)','niezachwianie':'Niezachwianie Tyra — testy Szaleństwa zawsze zdane, +12 SPT','swiatlo':'Światło Tyra — co 3 ciosy bez krytyka bonus do następnego ataku'}).map(([id,label])=>`<option value="${id}"${saved.tyraWisdom===id?' selected':''}>${esc(label)}</option>`).join('')}</select></label>`:'';
      return `<li><b>${esc(a.name)}</b><p>${a.name==='Wojenna Pieśń'&&WarcraftBattleBard.active(h)?WarcraftBattleBard.renderSong(WarcraftBattleBard.song(h,calculate(h)),h,calculate(h)):/Odgrywanie i Występy/i.test(a.text)?WarcraftAbilityFormulas.render(a.text,h,calculate(h)):esc(a.text)}</p>${a.name==='Broń Duszy'?soulChoice:''}${glyph}${tyra}${pasterz}${shieldGift}${automatic.length?`<small class="valid">Automatycznie${locked?' po odblokowaniu':''}: ${esc(automatic.join(', '))}.</small>`:''}${missing.length?`<p class="warning">Brak jednoznacznego wpisu zdolności w katalogu: ${esc(missing.map(g=>Array.isArray(g)?g[0]:g).join(', '))}. Sprawdź nazwę z MG; grant nie został naliczony.</p>`:''}${choices}</li>`;
    };
    panel.innerHTML=`<p class="muted">${esc(p.intro||p.note||'')} Opisy i wybrane perki trafiają do Zdolności. Automatyczne wartości wymieniono przy perkach. Pozostałe efekty (warunki, zadania, przedmioty, modyfikacje zdolności) rozliczaj według opisu; sam poziom nie potwierdza wykonania zadania.</p><a href="#podrecznik-${p.page}" data-handbook-page="${p.page}">${esc(p.name)} · str. ${p.page}</a>`;
    panel.innerHTML+=WarcraftDragonChampion.markup(h);panel.innerHTML+=WarcraftKnight.markup(h);
    panel.innerHTML+=WarcraftWybraniec.markup(h);
    panel.innerHTML+=WarcraftLowcaGrubegoZwierza.markup(h);
    panel.innerHTML+=WarcraftWladcaBestii.markup(h);
    panel.innerHTML+=WarcraftJazdaPartyzancka.markup(h);
    panel.innerHTML+=WarcraftSzalonyNaukowiec.markup(h);
    panel.innerHTML+=WarcraftWarriorFurther.markup(h);
     panel.innerHTML+=WarcraftWarSmith.markup(h);
     panel.innerHTML+=WarcraftPosthumous.markup(h);
     panel.innerHTML+=WarcraftFallenSoldier.markup(h);
    if(p.branches)panel.innerHTML+=`<label>Podścieżka (od poziomu 16)<select data-path-branch${h.level<16?' disabled':''}><option value="">— Wybierz podścieżkę —</option>${p.branches.map(b=>`<option${saved.branch===b?' selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
    panel.innerHTML+=p.milestones.map(m=>{
      const locked=h.level<m.level||m.branch&&saved.branch!==m.branch,selected=P.selected(h,m),chosen=saved.choices[m.id]||[],dragonBoth=WarcraftDragonChampion.bothLevelOne(h,m);
      // Obrońca (str. 76): Draenei z rodzimym „Dar/Gniew Naaru” — poziom 1 wybiera opcję z poziomu 7.
      const obroSwap=P.key(h)==='Paladyn|Obrońca'&&m.id==='l1-0'&&WarcraftObronca?.raceReplacesLevelOne?.(h),swapMilestone=obroSwap?p.milestones.find(x=>x.id==='l7-2'):null;
      const l1Chosen=P.key(h)==='Paladyn|Obrońca'&&m.id==='l7-2'?(saved.choices['l1-0']||[]):[],l7Chosen=P.key(h)==='Paladyn|Obrońca'&&m.id==='l1-0'?(saved.choices['l7-2']||[]):[];
      let content='';
      if(m.choose&&!dragonBoth){const options=(swapMilestone?.perks||m.perks).filter(a=>!m.fixed?.includes(a.id)&&!l1Chosen.includes(a.id)&&!l7Chosen.includes(a.id));content=Array.from({length:m.choose},(_,i)=>`<label>Wybór ${i+1} z ${m.choose}<select data-path-choice="${m.id}" data-path-slot="${i}"${locked?' disabled':''}><option value="">— Wybierz perk —</option>${options.map(a=>`<option value="${a.id}"${chosen[i]===a.id?' selected':''}${chosen.includes(a.id)&&chosen[i]!==a.id?' disabled':''}>${esc(a.name)}</option>`).join('')}</select></label>`).join('');}
      if(m.conditional)content+=`<p class="muted">Premia zależy od wcześniejszego wyboru lub talentu specjalizacji; nie jest osobnym wyborem.${!selected.length?' Najpierw wybierz wymagany talent/perk.':''}</p>`;
      const shown=swapMilestone?(saved.choices[m.id]||[]).map(id=>swapMilestone.perks.find(a=>a.id===id)).filter(Boolean):(m.choose||m.conditional)&&selected.length?selected:m.perks;
      const titanGiftMarkup=(typeof WarcraftTitanPantheon!=='undefined'&&p.name==='Dziedzic Tytanów')?WarcraftTitanPantheon.summaryMarkup(h):'';
    return `<section class="path-milestone${locked?' path-locked':''}" data-path-level="${m.level}"><h4>Poziom ${m.level}${m.branch?' · '+esc(m.branch):''}${locked?' · niedostępne':''}</h4><p>${esc(dragonBoth?'Oba perki przyznane razem — aktualne ustalenie użytkownika.':obroSwap?'Rasa dostarcza zdolności „Dar Naaru” lub „Gniew Naaru” — zamiast bonusu poziomu 1 wybierz jedną z opcji poziomu 7 (str. 76).':m.intro)}</p>${content}<ul>${shown.map(a=>perk(a,locked||!dragonBoth&&!!m.choose&&!chosen.includes(a.id)&&!m.fixed?.includes(a.id)||m.conditional&&!selected.includes(a))).join('')}</ul>${m.level===13?titanGiftMarkup:''}</section>`;
    }).join('');
  }
  document.addEventListener('click',e=>{const button=e.target.closest('[data-further-mug],[data-convert-mug]');if(!button)return;const itemId=button.dataset.convertMug;if(!WarcraftWarriorFurther.convertMug(hero(),itemId))return;render();save();if(itemId)document.querySelector('[data-convert-mug="'+CSS.escape(itemId)+'"]')?.closest('details')?.setAttribute('open','');});
  document.addEventListener('click',e=>{const button=e.target.closest('[data-wybraniec-charge]');if(!button)return;const note=WarcraftWybraniec.charge(hero(),calculate(hero()),button.dataset.wybraniecCharge);pathBonusSignature='';update();save();const status=$('wybraniecNote');if(status)status.textContent=note;});
  document.addEventListener('click',e=>{const button=e.target.closest('[data-lowca-charge]');if(!button)return;const note=WarcraftLowcaGrubegoZwierza.charge(hero(),calculate(hero()),button.dataset.lowcaCharge);pathBonusSignature='';update();save();const status=$('lowcaNote');if(status)status.textContent=note;});
  document.addEventListener('click',e=>{const button=e.target.closest('[data-wladca-charge]');if(!button)return;const note=WarcraftWladcaBestii.charge(hero(),calculate(hero()),button.dataset.wladcaCharge);pathBonusSignature='';update();save();const status=$('wladcaNote');if(status)status.textContent=note;});
  document.addEventListener('click',e=>{const button=e.target.closest('[data-mad-tech]');if(!button)return;const h=hero(),slot=button.dataset.madTech,blocked=WarcraftSzalonyNaukowiec.weaponModifyReason(h,slot);if(blocked){const status=$('madNote');if(status)status.textContent=blocked;return;}if(!confirm('Modyfikacja „Technologiczne Bronie” (str. 84): pobrać 1 Punkt Przygotowania, 30 minut i części za 10 srebra? Broń zacznie liczyć obrażenia z INT i tylko Szalony Naukowiec będzie mógł jej używać.'))return;const result=WarcraftSzalonyNaukowiec.modifyWeapon(h,slot,true);pathBonusSignature='';update();save();const status=$('madNote');if(status)status.textContent=result.note;});
  document.addEventListener('change',e=>{
    if(e.target.matches('[data-smith-progress]')){if(WarcraftWarSmith.setSpent(hero(),Number(e.target.value))){render();save();}return;}
    if(e.target.matches('[data-posthumous-loss]')){if(WarcraftPosthumous.choose(hero(),e.target.value)){render();save();}return;}
    if(e.target.matches('[data-fallen-blood]')){if(WarcraftFallenSoldier.selectBlood(hero(),e.target.value)){render();save();}return;}
    if(e.target.id==='pathTitanGift'){const h=hero();if(!WarcraftTitanPantheon.selectGift(h,e.target.value))e.target.value=WarcraftTitanPantheon.saved(h).gift||'';return;}
    if(e.target.matches('[data-titan-choice]')){const h=hero(),key=e.target.dataset.titanChoice;if(WarcraftTitanPantheon.setChoice(h,key,e.target.value)){WarcraftHints.hide();update();save();}else e.target.value=WarcraftTitanPantheon.saved(h).choices[key]||'';return;}
    if(e.target.id==='dragonChampionFlight'){if(WarcraftDragonChampion.setFlight(hero(),e.target.value)){WarcraftHints.hide();update();save();}return;}
    if(e.target.matches('[data-knight-book],[data-knight-gift]')){WarcraftKnight.choice(hero(),e.target.hasAttribute('data-knight-book')?'book':'gift',e.target.value,Number(e.target.dataset.knightGift));render();save();return;}
    if(e.target.matches('[data-wybraniec-book],[data-wybraniec-gift]')){WarcraftWybraniec.choice(hero(),e.target.hasAttribute('data-wybraniec-book')?'book':'gift',e.target.value,Number(e.target.dataset.wybraniecGift));render();save();return;}
    if(e.target.id==='forgeSoulWeapon'){const h=hero(),value=e.target.value;if(!value)return;const occupied=h.hands.main.catalogId!=='none'||WarcraftForge.weapons[value].hands===2&&h.hands.off.catalogId!=='none';if(occupied&&!confirm('Wyposażyć Broń Duszy? Poprzednia Broń Duszy i jej kopie w plecaku zostaną usunięte. Pozostałe przedmioty z zajętych dłoni trafią do plecaka.')){e.target.value=WarcraftForge.saved(h).weapon;return;}WarcraftForge.equip(h,value);render();save();return;}
    const el=e.target;if(!el.matches('[data-path-choice],[data-path-attribute],[data-path-branch],[data-tyra-wisdom],[data-pasterz-gift],[data-tarczownik-gift]'))return;
    const h=hero(),P=WarcraftPaths,p=P.entry(h);if(!p||WarcraftPathBonuses.active(h))return;
    const saved=P.saved(h),slot=Number(el.dataset.pathSlot);
    if(el.hasAttribute('data-tyra-wisdom')){if(h.level<22)return;saved.tyraWisdom=el.value;}
    else if(el.hasAttribute('data-pasterz-gift')){if(h.level<11)return;saved.duchGift=el.value;}
    else if(el.hasAttribute('data-tarczownik-gift')){if(h.level<1)return;saved.shieldGift=WarcraftTarczownik.gifts.includes(el.value)?el.value:'';}
    else if(el.hasAttribute('data-path-branch')){if(h.level<16)return;saved.branch=el.value;}
    else if(el.hasAttribute('data-path-choice')){const m=p.milestones.find(m=>m.id===el.dataset.pathChoice);if(!m||h.level<m.level||slot<0||slot>=m.choose)return;const values=[...(saved.choices[m.id]||[])];values[slot]=el.value;saved.choices[m.id]=values;}
    else {const a=P.perks(h).find(a=>a.id===el.dataset.pathAttribute);if(!a)return;const values=[...(saved.attributes[a.id]||[])];values[slot]=el.value;saved.attributes[a.id]=values;}
    h.pathBonuses=WarcraftPathBonuses.validate({...h.pathBonuses,[P.key(h)]:saved});WarcraftHints.hide();update();save();
  });
  let talentSignature='';
  function renderTalents(c){
    const h=hero(),T=WarcraftTalents,signature=JSON.stringify([h.id,h.className,h.level,h.talents,h.talentTasks,h.abilityState?.purchases,h.shamanMasteries,c.a,c.um,c.skillChances,c.skillState.skills]);if(signature===talentSignature)return;talentSignature=signature;
    $('talentChoices').innerHTML=T.levels.map(level=>{const entries=T.options(h,level),locked=h.level<level,chosen=entries.find(t=>t.id===h.talents?.[h.className]?.[level]);return `<section class="talent-tier${locked?' path-locked':''}" data-talent-level="${level}"><h3>Poziom ${level}${locked?' · niedostępne':''}</h3><label>Talent poziomu ${level}<select data-talent-level="${level}"${locked||!entries.length?' disabled':''}><option value="">— Wybierz talent —</option>${entries.map(t=>`<option value="${esc(t.id)}"${chosen?.id===t.id?' selected':''}>${esc(t.name)}</option>`).join('')}</select></label>${chosen?`<div class="talent-description">${talentDescription(chosen.text,h,c)}</div>`:''}${entries.length?`<a href="#podrecznik-${chosen?.page||entries[0].page}" data-handbook-page="${chosen?.page||entries[0].page}">Talenty ${esc(h.className)} · podręcznik str. ${chosen?.page||entries[0].page}</a>`:'<p class="muted">Brak zweryfikowanego katalogu dla tej klasy.</p>'}</section>`;}).join('');
    for(const level of T.levels){const t=T.selected(h,level);if(!t)continue;const tier=$('talentChoices').querySelector('section[data-talent-level="'+level+'"]');tier.insertAdjacentHTML('beforeend',WarcraftTalentTasks.markup(h,t));if(t.id==='Łotr:5:1'&&['athletics','acrobatics'].some(id=>c.skillState.skills[id].rank>=WarcraftSkills.maximum(WarcraftSkills.byId[id])))tier.insertAdjacentHTML('beforeend','<p class="invalid">Treningi sprawnościowe: osiągnięto maksymalną rangę umiejętności — talent nie podnosi jej ponad limit.</p>');}
    renderShamanMasteries();
  }
  document.addEventListener('change',e=>{const el=e.target;if(!el.matches('[data-talent-task]'))return;const h=hero(),t=WarcraftTalents.levels.map(l=>WarcraftTalents.selected(h,l)).find(t=>t?.id===el.dataset.talentTask);if(!t)return;h.talentTasks||={};h.talentTasks[t.id]={...(h.talentTasks[t.id]||{count:0}),done:el.checked};update();save();});
  function renderShamanMasteries(){const h=hero(),T=WarcraftTalents;if(h.className!=='Szaman')return;const active=T.shamanMasteries(h);for(const level of [15,20,25]){if(T.selected(h,level)?.name!=='Mistrzostwo Żywiołów: Rozwój')continue;const used=new Set(active.filter(m=>m.level!==level).map(m=>m.talent.id)),value=h.shamanMasteries?.[level]||'',tier=$('talentChoices').querySelector(`section[data-talent-level="${level}"]`);tier.insertAdjacentHTML('beforeend',`<label>Dodatkowe Mistrzostwo Żywiołów<select data-shaman-mastery="${level}"><option value="">— Wybierz kolejny żywioł —</option>${T.options(h,10).map(t=>`<option value="${esc(t.id)}"${t.id===value?' selected':''}${used.has(t.id)?' disabled':''}>${esc(t.name)}</option>`).join('')}</select></label><p class="muted">Dostęp do III kręgu wybranej księgi oraz ${level===25?2:1} PU wyłącznie na jej zdolności (str. 352).${value&&!active.some(m=>m.level===level)?' Ten żywioł jest już wybrany — wybierz inny.':''}</p>`);}}
  document.addEventListener('change',e=>{const el=e.target;if(!el.matches('[data-shaman-mastery]'))return;const h=hero(),T=WarcraftTalents,level=Number(el.dataset.shamanMastery);if(h.className!=='Szaman'||T.selected(h,level)?.name!=='Mistrzostwo Żywiołów: Rozwój')return;if(el.value&&(!T.options(h,10).some(t=>t.id===el.value)||T.shamanMasteries(h).some(m=>m.level!==level&&m.talent.id===el.value)))return;h.shamanMasteries||={};if(el.value)h.shamanMasteries[level]=el.value;else delete h.shamanMasteries[level];update();save();});
  document.addEventListener('change',e=>{const el=e.target;if(!el.matches('select[data-talent-level]'))return;const h=hero(),level=Number(el.dataset.talentLevel),entries=WarcraftTalents.options(h,level);if(h.level<level||!entries)return;h.talents||={};h.talents[h.className]||={};if(entries.some(t=>t.id===el.value))h.talents[h.className][level]=el.value;else delete h.talents[h.className][level];WarcraftHints.hide();update();save();});
  document.addEventListener('click',e=>{const link=e.target.closest('[data-handbook-page]');if(link){e.preventDefault();WarcraftHints.hide();openPage(link.dataset.handbookPage);}if(e.target.closest('[data-open-talents]')){characterTab('abilities');$('talentsCard').scrollIntoView({behavior:'smooth',block:'start'});}});
  function renderPathBonuses(){
    if(!WarcraftPathBonuses.active(hero())){renderAllPathBonuses();return;}
    const h=hero(),P=WarcraftPathBonuses,panel=$('pathBonuses'),signature=JSON.stringify([h.id,h.className,h.path,h.level,h.pathBonuses,h.talents]);if(signature===pathBonusSignature)return;pathBonusSignature=signature;panel.hidden=!P.active(h);$('pathBonusesDetails').hidden=panel.hidden;if(panel.hidden){panel.innerHTML='';return;}const saved=P.validate(h.pathBonuses)[P.key]||{},perkName=p=>Array.isArray(p)?p[0]:p.name,perkId=p=>Array.isArray(p)?p[0]:p.id,perk=(p)=>`<li><b${perkName(p)==='Święta Uczta'?' tabindex="0" class="hint-target" data-rule-kind="feast" aria-describedby="ruleTooltip"':''}>${esc(perkName(p))}</b>${perkName(p)!==(Array.isArray(p)?p[1]:p.text)?' — '+esc(Array.isArray(p)?p[1]:p.text):''}${perkName(p)==='Święta Uczta'?' <a href="#podrecznik-556" data-handbook-page="556">Tabela Świątecznych Uczt · str. 556</a>':''}</li>`;
    panel.innerHTML=P.milestones.map(m=>{
      const locked=h.level<m.level;
      let content=m.choice?`<label>Wybierz 1 z poniższych:<select data-path-perk="${m.level}"${locked?' disabled':''}><option value="">—</option>${m.perks.map(p=>`<option value="${esc(perkId(p))}"${Array.isArray(saved[m.level])?saved[m.level].includes(perkId(p)):saved[m.level]===perkId(p)?' selected':''}>${esc(perkName(p))}</option>`).join('')}</select></label><ul>${m.perks.filter(p=>!saved[m.level]||(Array.isArray(saved[m.level])?saved[m.level].includes(perkId(p)):perkId(p)===saved[m.level])).map(perk).join('')}</ul>`:`<ul>${m.perks.map(perk).join('')}</ul>`;
      if(m.conditional){const selected=P.selectedAbility(h),index=P.abilities.findIndex(a=>a.id===selected?.id);content=`<p>Otrzymujesz 1 z poniższych [w zależności od <button type="button" data-open-talents>wybranego talentu specjalizacji poziomu 10-tego</button>]:</p>${index>=0?`<ul>${perk(m.perks[index])}</ul>`:`<ul class="talent-preview">${m.perks.map(perk).join('')}</ul>`}`;}
      if(m.level===1)content+=[0,1].map(i=>`<label>Darmowy przepis ${i+1} (I krąg)<select data-path-recipe="${i}"><option value="">— Wybierz przepis —</option>${P.recipes().map(a=>`<option value="${esc(a.id)}"${saved.recipes?.[i]===a.id?' selected':''}${saved.recipes?.[1-i]===a.id?' disabled':''}>${esc(a.name)}</option>`).join('')}</select></label>`).join('');
      return `<section class="path-milestone${locked?' path-locked':''}" data-path-level="${m.level}"><h4>Poziom ${m.level}:</h4>${content}</section>`;
    }).join('');
  }
  document.addEventListener('change',e=>{const el=e.target,P=WarcraftPathBonuses,h=hero();if(!el.matches('[data-path-perk],[data-path-recipe]')||!P.active(h))return;const saved=P.validate(h.pathBonuses)[P.key]||{recipes:['','']};if(el.hasAttribute('data-path-perk')){const level=Number(el.dataset.pathPerk),m=P.milestones.find(m=>m.level===level&&m.choice);if(!m||h.level<level)return;const id=p=>Array.isArray(p)?p[0]:p.id;saved[level]=m.perks.some(p=>id(p)===el.value)?el.value:'';}else{const index=Number(el.dataset.pathRecipe);if(![0,1].includes(index))return;saved.recipes[index]=el.value;}h.pathBonuses=P.validate({...h.pathBonuses,[P.key]:saved});update();save();});
  function setupExperience(){
    document.addEventListener('click',e=>{if(e.target.closest('#levelUpBtn'))return;const warning=$('levelUpWarning');if(warning){warning.hidden=true;warning.textContent='';}});
    const xpInput=document.querySelector('[data-field="xp"]'),xpOutput=document.createElement('output');xpOutput.dataset.field='xp';xpOutput.id='xpCurrent';xpOutput.value=xpInput.value;xpInput.replaceWith(xpOutput);
    const actions=document.createElement('div');actions.className='xp-level-actions';$('xpChangeBtn').before(actions);actions.append($('xpChangeBtn'));const advance=document.createElement('button');advance.id='levelUpBtn';advance.type='button';advance.className='primary';advance.innerHTML='Awans! <img src="durnog.png" alt="" width="32" height="32">';actions.append(advance);const warning=document.createElement('span');warning.id='levelUpWarning';warning.className='level-up-warning';warning.hidden=true;warning.setAttribute('role','status');warning.setAttribute('aria-live','polite');actions.append(warning);
    advance.onclick=()=>{const h=hero(),result=WarcraftExperience.advance(h);if(!result.ok){warning.dataset.hero=h.id;warning.textContent='! '+result.reason;warning.hidden=false;return;}const before=levelResourceSnapshot(h),previousSize=raceSize(h),from=h.level;h.level=result.level;h.xp=result.xp;if(h.size===previousSize)h.size=raceSize(h);WarcraftAbilityEffects.recordLevelChange(h,from,calculate);applyLevelResources(h,before);warning.hidden=true;warning.textContent='';render();roster();$('xpChangeStatus').textContent=`Awans na poziom ${h.level}! Zużyto ${result.cost} PD. Pozostało ${h.xp} PD.`;save();};
    let dialogHero=null;
    function preview(){const h=hero(),input=$('xpAmount');input.setCustomValidity('');if(input.value===''){$('xpPreview').textContent='Wpisz liczbę PD.';return null;}try{const rate=calculate(h).stats.xpRate,result=WarcraftExperience.change(h.xp,Number(input.value),rate);$('xpPreview').textContent=(Number(input.value)>0?`${fmt(Number(input.value))} × ${fmt(rate)}% = ${fmt(result.applied)} PD. `:`Zmiana: ${fmt(result.applied)} PD (bez mnożnika). `)+`Po zmianie: ${fmt(result.next)} PD.`;return result;}catch(e){input.setCustomValidity(e.message);$('xpPreview').textContent=e.message;return null;}}
    $('xpChangeBtn').onclick=()=>{dialogHero=hero().id;$('xpAmount').value=0;preview();$('xpDialog').showModal();};$('xpCancel').onclick=()=>$('xpDialog').close();$('xpAmount').addEventListener('input',preview);
    $('xpForm').addEventListener('submit',e=>{e.preventDefault();if(dialogHero!==hero().id){$('xpDialog').close();return;}const result=preview();if(!result||!$('xpForm').reportValidity())return;hero().xp=result.next;document.querySelector('[data-field="xp"]').value=result.next;$('xpChangeStatus').textContent=`Zmieniono doświadczenie o ${fmt(result.applied)} PD. Obecnie: ${fmt(result.next)} PD.`;$('xpDialog').close();update();save();});
    $('identityDetails').addEventListener('toggle',()=>{hero().identityCollapsed=!$('identityDetails').open;save();});
  }
  function render(){
    for(const key of ['insanityThresholdBonus','insanityAvatarBonus'])hero()[key]??=0;hero().insanityThresholdSource??='';
    hero().phobiasManias??='';
    hero().insanity??=0;
    $('identityDetails').open=!hero().identityCollapsed;$('xpChangeStatus').textContent='';
    $('abilityCastStatus').textContent='';
    hero().smSource??='';hero().umBonusSource??='';
    hero().protection??=0;
    const h=hero();resourceLevelEdit=null;roster();subraceOptions();pathOptions();startingOptions();hideItemTooltip();WarcraftHints.hide();$('actionNotice').hidden=true;clearTimeout(noticeTimer);
    document.querySelectorAll('[data-field]').forEach(el=>{if(el.type==='checkbox')el.checked=!!h[el.dataset.field];else el.value=h[el.dataset.field];});
    $('attributes').innerHTML=Object.entries(ATTR).map(([k,label])=>`<tr><td><span tabindex="0" class="hint-target" data-rule-kind="attribute" data-rule-key="${k}" aria-describedby="ruleTooltip"><b>${k}</b><small>${label}</small></span></td><td><input aria-label="${label}: baza" type="number" step="any" data-attr="${k}" data-part="base" value="${h.attrs[k].base}"></td><td><span id="race-${k}" class="racial-auto"></span></td><td class="class-val" id="class-${k}"></td><td><div class="advance-controls"><button id="advance-minus-${k}" data-advance="${k}" data-direction="-1" aria-label="Cofnij rozwinięcie Cechy ${label}">−</button><output id="advance-value-${k}"></output><button id="advance-plus-${k}" data-advance="${k}" data-direction="1" aria-label="Kup rozwinięcie Cechy ${label}">+</button></div><small id="advance-cost-${k}" class="advance-cost"></small></td><td class="equipment-val" id="equipment-${k}"></td>${['other','race'].map((part,i)=>`<td><div class="attribute-other"><input aria-label="${label}: inne bonusy ${i+1}" type="number" step="any" data-attr="${k}" data-part="${part}" value="${h.attrs[k][part]}"><input aria-label="${label}: źródło innych bonusów ${i+1}" type="text" maxlength="500" placeholder="Źródło efektu" data-attr="${k}" data-part="${part}Source" value="${esc(h.attrs[k][part+'Source']||'')}"></div></td>`).join('')}<td id="total-${k}"></td></tr>`).join('');
    $('statBonuses').innerHTML=Object.entries(STATS).map(([k,[label]])=>`<label>${label}<input type="number" step="any" data-bonus="${k}" value="${h.bonuses[k]}"></label>`).join('');
    $('resources').innerHTML=[['hp','Życie'],['energy',h.className==='Wojownik'?'Gniew':'Energia'],['stamina','Kondycja'],['preparation','Punkty Przygotowania'],['fate','Punkty Przeznaczenia']].map(([k,label])=>`<div class="resource"><div class="resource-top"><label for="current-${k}" ${k==='energy'?'id="energyLabel"':''}>${label}</label><div><input id="current-${k}" aria-label="Bieżące: ${label}" type="number" step="1" placeholder="Bieżące" data-current="${k}" value="${h.current[k]??''}"> / ${k==='fate'?'<input id="max-fate" aria-label="Maksimum: Punkty Przeznaczenia" type="number" min="0" step="1" data-resource-maximum="fate">':`<b id="max-${k}"></b>`}</div></div><small id="resource-formula-${k}" class="formula"></small></div>`).join('');renderArmor();renderHands();renderSkills();renderInventory();$('damageStatus').textContent='';$('puMessage').textContent='';update();
    renderExtraResources();
    WarcraftSummaryEdits.decorate(h,calculate(h),STATS);
  }
  // Zakończenie edycji (blur) domyka odroczone przeliczenie od razu, ale już po
  // bieżącym zdarzeniu — inaczej przebudowa karty odłącza kliknięty przycisk,
  // zanim dotrze do niego zdarzenie click.
  function flushTextUpdate(){
    if(!textUpdateTimer)return;
    clearTimeout(textUpdateTimer);
    textUpdateTimer=setTimeout(()=>{textUpdateTimer=0;update();},0);
  }
  document.addEventListener('change',flushTextUpdate,true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter')flushTextUpdate();},true);
  document.addEventListener('input',e=>{
    const el=e.target,h=hero();let changed=false;
    if(['className','path'].includes(el.dataset.field)&&el.value!==h[el.dataset.field]){
      const plan=WarcraftAbilities.professionChangePlan(h,el.dataset.field,el.value,calculate);
      if(plan.hasPurchases){
        const restricted=Object.entries(plan.refund.restricted).map(([pool,amount])=>`${fmt(amount)} PU do puli „${plan.poolNames[pool]||pool}”`);
        const message='Wydano już PU na zdolności. Zmiana klasy lub ścieżki może odebrać dostęp do ksiąg i wymagań.\n\n'+(plan.removed.length?'System usunie nieaktywne lub niedostępne zakupy ('+plan.removed.length+') i automatycznie zwróci: '+[`${fmt(plan.refund.general)} PU zwykłe`,`${fmt(plan.refund.basic)} PU podstawowe`,...restricted].join(', ')+'.\n'+plan.removed.map(id=>WarcraftAbilities.byId[id]?.name||id).join(', '):'Wszystkie wykupione zdolności pozostają dostępne — brak zwrotów.')+'\n\nNadal dostępne zdolności zostaną zachowane. Punkty z pul ograniczonych nie przechodzą do zwykłych PU; będą dostępne w swojej puli, gdy ta pula jest aktywna.\n\nZatwierdzić zmianę?';
        if(!confirm(message)){el.value=h[el.dataset.field];return;}
        h.abilityState=plan.after.abilityState;h.restrictedPU=plan.after.restrictedPU;h.abilityHistory=plan.after.abilityHistory;
      }
    }
    if(el.dataset.field){const k=el.dataset.field,previous=h[k],previousSize=raceSize(h);if(k==='level'&&(resourceLevelEdit?.heroId!==h.id||document.activeElement!==el))resourceLevelEdit=levelResourceSnapshot(h);if(el.type==='checkbox')h[k]=el.checked;else if(el.type==='number'){
      if(k==='bum'&&el.value==='')h[k]='';else {let v=num(el.value);if(el.min!=='')v=Math.max(num(el.min),v);if(el.max!=='')v=Math.min(num(el.max),v);if(el.step==='1')v=Math.trunc(v);h[k]=v;}
    }else h[k]=el.value;
      if((k==='spentPU'||k==='spentBasic')&&h[k]>previous){const budget=puBudget(h),free=k==='spentPU'?budget.free:budget.freeBasic;if(free<0){h[k]=previous;el.value=previous;puNotice('Niewystarczająca ilość PU. Nie można wydać więcej punktów, niż jest dostępnych.',true);return;}}
      if(k==='race'){h.subrace='';subraceOptions();h.size=raceSize(h);document.querySelector('[data-field="size"]').value=h.size;}
      if(k==='subrace'){h.size=raceSize(h);document.querySelector('[data-field="size"]').value=h.size;}
      if(k==='className'){h.path='';pathOptions();startingOptions();if(previous!==h.className){if(h.startingEquipmentClass)alert('Przedmioty startowe nie zmienią się po zmianie klasy. Musisz ręcznie usunąć wcześniejsze przedmioty i dodać nowe.');else WarcraftStartingEquipment.open(h,{save,render});}}
      if(k==='level'&&h.size===previousSize){h.size=raceSize(h);document.querySelector('[data-field="size"]').value=h.size;}
      if(k==='level'){WarcraftAbilityEffects.recordLevelChange(h,previous,calculate);applyLevelResources(h,resourceLevelEdit);}if(k==='insanity'){h.insanity=Math.min(Number.MAX_SAFE_INTEGER,h.insanity);if(WarcraftFallenSoldier.has(h,'Granica Poczytalności')&&h.insanity>previous){const requested=h.insanity;h.insanity=previous;WarcraftFallenSoldier.gainInsanity(h,calculate(h),requested-previous);el.value=h.insanity;}}
      changed=true;}
    if(el.dataset.attr){const {attr,part}=el.dataset;if(part==='advances')return;h.attrs[attr][part]=['otherSource','raceSource'].includes(part)?el.value.slice(0,500):num(el.value);changed=true;}
    if(el.dataset.bonus){h.bonuses[el.dataset.bonus]=num(el.value);changed=true;}
    if(el.dataset.resourceMaximum==='fate'){const desired=Math.max(0,Math.floor(num(el.value))),base=calculate(h).stats.fate-num(h.bonuses.fate);h.bonuses.fate=desired-base;changed=true;}
    if(el.dataset.current){const key=el.dataset.current;const value=Math.floor(num(el.value));if(key==='fate'&&value>=0&&value<h.current.fate)WarcraftRaceFollowup.fate(h,h.current.fate-value);h.current[key]=value;changed=true;}
    if(el.dataset.extraResourceId){const r=h.extraResources.find(r=>r.id===el.dataset.extraResourceId),part=el.dataset.extraResourcePart;if(!Number.isFinite(r.current))r.current=0;if(!Number.isFinite(r.maximum))r.maximum=0;if(r&&['current','maximum'].includes(part)&&!(r.formula&&part==='maximum')&&(el.value!==''||part==='current')){const ceiling=part==='maximum'?1000000:r.maximum<=0?1000000:r.maximum;r[part]=Math.max(0,Math.min(ceiling,Math.floor(num(el.value))));if(r.maximum>0)r.current=Math.min(r.current,r.maximum);changed=true;}}
    if(el.dataset.piece){const item=h.armorPieces[el.dataset.piece];if(el.dataset.pieceBonus)item.bonuses[el.dataset.pieceBonus]=Math.floor(num(el.value));else item[el.dataset.pieceField]=el.type==='checkbox'?el.checked:el.type==='number'?num(el.value):el.value;changed=true;}
    if(el.dataset.skillBonus){h.skills[el.dataset.skillBonus].bonus=num(el.value);changed=true;}
    if(el.dataset.skillAttribute){h.skills[el.dataset.skillAttribute].attribute=el.value;changed=true;}
    if(el.dataset.skillChoice&&el.checked){h.skills[el.dataset.skillChoice].choice=el.value;changed=true;}
    if(el.dataset.skillAboard){h.skills[el.dataset.skillAboard].aboard=!!el.checked;changed=true;}
    if(el.dataset.skillChoice||el.dataset.skillAboard){const stats=calculate(h).stats;for(const key of ['energy','fate'])if(h.current[key]!==''&&h.current[key]!==undefined)h.current[key]=Math.min(Number(h.current[key])||0,Math.max(0,stats[key]));}
    if(el.dataset.hand){
      const slot=el.dataset.hand;if(slot==='off'&&WarcraftWeapons.hands(h.hands.main)===2&&!WarcraftWeapons.giant(h)&&!WarcraftKnight.has(h,'Obrońca Królestwa')&&!WarcraftPaths.has?.(h,'Ciężar Sprawiedliwości'))return;
      const item=h.hands[slot],field=el.dataset.handField;
      if(el.dataset.handBonus)item.bonuses[el.dataset.handBonus]=Math.floor(num(el.value));
      else if(field==='catalogId'){
        const old=WarcraftWeapons.catalog[item.catalogId];item.catalogId=el.value;const d=WarcraftWeapons.catalog[item.catalogId];
        if(!item.name||item.name===old.name){item.name=d.kind==='none'?'':d.name;document.querySelector(`[data-hand="${slot}"][data-hand-field="name"]`).value=item.name;}
        item.grip=slot==='off'?1:d.hands;
        if(d.custom){item.die=d.die;item.damageAttr=d.attr;item.divisor=d.divisor;for(const key of ['die','damageAttr','divisor'])document.querySelector(`[data-hand="${slot}"][data-hand-field="${key}"]`).value=item[key];}
      }else if(el.type==='number'){let value=num(el.value);if(el.min!=='')value=Math.max(num(el.min),value);if(el.max!=='')value=Math.min(num(el.max),value);item[field]=el.step==='1'?Math.floor(value):value;}
      else item[field]=field==='grip'?(slot==='off'&&!WarcraftWeapons.giant(h)?1:num(el.value)):el.value;
      changed=true;
    }
    if(changed){
      if(el.dataset.field==='notes'){/* notatka: zapis bez przeliczania statystyk */}
      else if(isTextOnlyEdit(el)){refreshTextEditPreview(el,h);scheduleTextUpdate();}
      else if(el.dataset.current&&!el.dataset.field){refreshCurrentPreview(h);scheduleTextUpdate();}
      else if(el.type==='number'&&typingRecently(el)){scheduleTextUpdate();}
      else {if(textUpdateTimer){clearTimeout(textUpdateTimer);textUpdateTimer=0;}update();}
      if(['name','level','race','subrace','className','path'].includes(el.dataset.field))roster();
      save();
    }
  });
  // Naga — specjalny pas: każde rozpoczęcie edycji nogawic (nazwa, rodzaj, rzadkość, cechy, bonusy) pyta raz.
  document.addEventListener('change',e=>{
    const el=e.target;if(!el.matches?.('[data-piece]')||el.dataset.piece!=='legs'||el.dataset.pieceField==='nagaBelt')return;
    const h=hero();if(h.race!=='Nagi')return;
    if(WarcraftHumanNaga.promptLegsBelt(h.armorPieces.legs,true)){WarcraftHints.hide();update();save();}
  });
  function tab(name){const book=name==='book';if(book)name='hero';document.querySelectorAll('.tab').forEach(el=>el.hidden=el.id!==name);document.querySelectorAll('[data-tab]').forEach(el=>{el.classList.toggle('active',el.dataset.tab===name);el.setAttribute('aria-current',el.dataset.tab===name?'page':'false');});if(book)characterTab('book');else if(name==='hero'&&!$('book').hidden)characterTab('overview');}
  let currentPage=15,query='';
  function highlight(text){
    const fragment=document.createDocumentFragment();if(!query){fragment.append(document.createTextNode(text));return fragment;}
    const source=text.toLocaleLowerCase('pl'),q=query.toLocaleLowerCase('pl');let start=0,pos;
    while((pos=source.indexOf(q,start))!==-1){fragment.append(document.createTextNode(text.slice(start,pos)));const mark=document.createElement('mark');mark.textContent=text.slice(pos,pos+q.length);fragment.append(mark);start=pos+q.length;}
    fragment.append(document.createTextNode(text.slice(start)));return fragment;
  }
  function formattedRuns(runs){
    const fragment=document.createDocumentFragment(),text=runs.map(r=>r[0]).join('');
    const matches=[];
    if(query){const source=text.toLocaleLowerCase('pl'),q=query.toLocaleLowerCase('pl');let start=0,at;while((at=source.indexOf(q,start))!==-1){matches.push([at,at+q.length]);start=at+q.length;}}
    let offset=0;
    for(const [str,bold]of runs){
      const container=bold?document.createElement('strong'):document.createDocumentFragment();
      let cursor=0;
      for(const [from,to]of matches){const a=Math.max(0,from-offset),b=Math.min(str.length,to-offset);if(b<=a)continue;
        container.append(document.createTextNode(str.slice(cursor,a)));const mark=document.createElement('mark');mark.textContent=str.slice(a,b);container.append(mark);cursor=b;
      }
      container.append(document.createTextNode(str.slice(cursor)));fragment.append(container);offset+=str.length;
    }
    return fragment;
  }
  function formattedPage(p){
    const blocks=typeof BOOK_FORMAT!=='undefined'?BOOK_FORMAT[p.number-1]:null;
    if(!blocks){$('pageText').classList.remove('formatted-book');$('pageText').replaceChildren(highlight(p.text));return;}
    const fragment=document.createDocumentFragment();let list=null;
    for(const block of blocks){
      const type=['h3','h4','li'].includes(block.type)?block.type:'p',element=document.createElement(type);
      element.append(formattedRuns(block.runs));
      if(type==='li'){if(!list){list=document.createElement('ul');fragment.append(list);}list.append(element);}
      else {list=null;fragment.append(element);}
    }
    $('pageText').classList.add('formatted-book');$('pageText').replaceChildren(fragment);
  }
  function page(n){const target=Math.max(1,Math.min(BOOK.pages.at(-1).number,Math.trunc(num(n))||1));const p=BOOK.pages.find(p=>p.number>=target)||BOOK.pages.at(-1);currentPage=p.number;$('pageInput').value=currentPage;$('pageTitle').textContent=`Strona ${currentPage} · ${p.title}`;formattedPage(p);$('pdfPage').href='../'+encodeURIComponent(RULE_RELEASE.sourceFile)+'#page='+currentPage;$('prevPage').disabled=currentPage===BOOK.pages[0].number;$('nextPage').disabled=currentPage===BOOK.pages.at(-1).number;}
  function openPage(n){tab('book');page(n);window.scrollTo({top:0,behavior:'smooth'});}
  function search(){query=$('search').value.trim();const results=$('searchResults');results.replaceChildren();if(!query){results.textContent='Wpisz hasło, aby znaleźć odpowiednie strony.';page(currentPage);return;}
    const q=query.toLocaleLowerCase('pl');const matches=BOOK.pages.filter(p=>p.text.toLocaleLowerCase('pl').includes(q));const info=document.createElement('p');info.className='muted';info.textContent=`Znaleziono stron: ${matches.length}.`;results.append(info);
    for(const p of matches){const btn=document.createElement('button');const title=document.createElement('b');title.textContent=`Strona ${p.number} · ${p.title}`;const small=document.createElement('small');const at=p.text.toLocaleLowerCase('pl').indexOf(q);small.textContent='…'+p.text.slice(Math.max(0,at-45),at+query.length+85).replace(/\s+/g,' ')+'…';btn.append(title,small);btn.addEventListener('click',()=>page(p.number));results.append(btn);}
    page(matches[0]?.number||currentPage);
  }
  let tabLoadingVersion=0;
  function characterTab(name){hideItemTooltip();WarcraftHints.hide();if(name==='abilities'&&!WarcraftCooking.saved(hero()).combat){WarcraftCooking.startCombat(hero(),calculate(hero()),[],{manual:true});abilitiesDirty=true;save();}document.querySelectorAll('.character-page').forEach(el=>el.hidden=el.id!==(name==='book'?'book':'character-'+name));document.querySelectorAll('[data-character-tab]').forEach(button=>{const active=button.dataset.characterTab===name;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});if(name==='abilities'&&abilitiesDirty)updateAbilities();WarcraftUI.visibility();}
  function loadCharacterTab(name){
   const version=++tabLoadingVersion;
   const settle=()=>{const pending=$('tabLoading');if(pending)pending.hidden=true;document.querySelector('.character-tabs').removeAttribute('aria-busy');};
   if(name!=='abilities'||!abilitiesDirty){settle();characterTab(name);return;}
   const indicator=$('tabLoading')||(()=>{const ind=document.createElement('div');ind.id='tabLoading';ind.hidden=true;ind.setAttribute('role','status');ind.innerHTML='<span aria-hidden="true"></span> Ładowanie…';document.body.append(ind);return ind;})();
   // Render synchronny: wcześniejsze opóźnianie przez requestAnimationFrame zostawiało zakładkę ukrytą,
   // gdy wywołanie było nadpisane przez kolejną akcję (testy i szybkie kliknięcia).
   try{characterTab(name);}finally{settle();}
  }
  document.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;if(btn.dataset.buySkill)buySkill(btn.dataset.buySkill,btn.dataset.pool);if(btn.dataset.refundSkill)refundSkill(btn.dataset.refundSkill);if(btn.dataset.characterTab)loadCharacterTab(btn.dataset.characterTab);if(btn.dataset.advance)developAttribute(btn.dataset.advance,num(btn.dataset.direction));if(btn.dataset.tab)tab(btn.dataset.tab);if(btn.dataset.page)openPage(btn.dataset.page);if(btn.dataset.die){const sides=num(btn.dataset.die);$('diceResult').textContent=`d${sides} → ${roll(sides)}`;}});
  document.querySelector('.character-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const buttons=[...document.querySelectorAll('[data-character-tab]')],index=buttons.indexOf(document.activeElement);if(index<0)return;e.preventDefault();const target=buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(index+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];loadCharacterTab(target.dataset.characterTab);target.focus();});
  function roll(sides){const range=4294967296,limit=range-range%sides;let x;do{x=crypto.getRandomValues(new Uint32Array(1))[0];}while(x>=limit);return x%sides+1;}
  $('heroSelect').onchange=e=>{state.selected=e.target.value;render();save();};
  const selectedActionHeroes=()=>{const ids=new Set([...$('characterActionChoices').querySelectorAll('input:checked')].map(input=>input.dataset.characterActionId));return state.heroes.filter(h=>ids.has(h.id));};
  $('newBtn').onclick=()=>{const h=fresh();state.heroes.push(h);state.selected=h.id;$('characterActionsMenu').open=false;render();save();};
  $('duplicateBtn').onclick=()=>{const selected=selectedActionHeroes();if(!selected.length)return;const copies=selected.map(source=>{const h=validate(source);h.name=(h.name+' — kopia').slice(0,150);return h;});state.heroes.push(...copies);state.selected=copies[0].id;$('characterActionsMenu').open=false;render();save();};
  $('deleteBtn').onclick=()=>{const selected=selectedActionHeroes();if(!selected.length||!confirm('Usunąć zaznaczone postacie ('+selected.length+')?\n'+selected.map(h=>'• '+(h.name||'Bez imienia')).join('\n')+'\nTo nie usuwa wyeksportowanych plików.'))return;const ids=new Set(selected.map(h=>h.id));state.heroes=state.heroes.filter(h=>!ids.has(h.id));if(!state.heroes.length)state.heroes.push(fresh());if(!state.heroes.some(h=>h.id===state.selected))state.selected=state.heroes[0].id;$('characterActionsMenu').open=false;render();save();};
  $('exportBtn').onclick=()=>{const h=hero();const blob=new Blob([JSON.stringify({application:'Warcraft Karta Bohatera',version:1,exportedAt:new Date().toISOString(),hero:h},null,2)],{type:'application/json'});const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download=(h.name||'bohater').replace(/[^\p{L}\p{N}_-]/gu,'_')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);};
  $('importBtn').onclick=()=>$('importFile').click();
  $('importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>2000000)throw Error('Plik jest zbyt duży (maksymalnie 2 MB).');const data=JSON.parse(await f.text());if(data.application!=='Warcraft Karta Bohatera'||data.version!==1||!data.hero?.attrs)throw Error('To nie jest obsługiwany eksport karty postaci.');const h=validate(data.hero);state.heroes.push(h);state.selected=h.id;render();save();alert('Postać zaimportowana jako nowa kopia.');}catch(err){alert('Nie udało się wczytać pliku: '+err.message);}e.target.value='';};
  $('printBtn').onclick=()=>{tab('hero');window.print();};
  $('raceRead').onclick=()=>openPage(BOOK.races.find(r=>r.name===hero().race)?.page||20);
  $('classRead').onclick=()=>openPage(CLASSES[hero().className].page);
  $('pathRead').onclick=()=>openPage(CLASS_PATHS[hero().className].find(p=>p.name===hero().path)?.page||CLASS_PATHS[hero().className][0].page);
  $('menuToggle').onclick=()=>{const collapsed=document.body.classList.toggle('menu-collapsed'),label=collapsed?'Rozwiń pomoc':'Zwiń pomoc';$('menuToggle').setAttribute('aria-expanded',String(!collapsed));$('menuToggle').title=label;$('menuToggle').setAttribute('aria-label',label);};
  $('search').addEventListener('input',search);$('pageInput').onchange=e=>page(e.target.value);$('prevPage').onclick=()=>page(BOOK.pages.filter(p=>p.number<currentPage).at(-1)?.number||1);$('nextPage').onclick=()=>page(currentPage+1);$('chapter').onchange=e=>{if(e.target.value)page(e.target.value);};
   function damageValues(){const h=hero(),c=calculate(h),values={physical:num($('damagePhysical').value),magic:num($('damageMagic').value),piercing:num($('damagePiercing').value),trueDamage:num($('damageTrue').value),hp:num($('damageHP').value),shield:h.shield,armor:c.armor,resist:c.resist,ignorePain:WarcraftWarriorBooks.painActive(h)},mech=WarcraftMech.damage(h,values);if(mech)return mech;const base=WarcraftFallenTalents.damage(h,c,values,{magicalMixed:$('damageFallenMagic')?.checked===true});return {...WarcraftSmithWork.mitigateDamage(h,c,base,$('damageSmithShield')?.checked===true),previousHP:num($('damageHP').value),damageOverTime:$('damageDot')?.checked===true};}
   function damagePreview(){
     const valid=$('damageForm').checkValidity(),result=damageValues();
     if(result.mech){$('applyDamage').disabled=!valid||!result.parts.some(p=>p.incoming>0);$('damagePreview').textContent='Cel: Mech-pancerz (Pancerz 4, bez redukcji i Osłony pilota). Utrata Życia Mecha: '+result.total+' · pozostanie: '+result.hp+(result.explodes?' · WYBUCH: 2d12+4 w 3 j. — rozlicz osobno.':'');return;}
    $('applyDamage').disabled=!valid||!result.parts.some(p=>p.incoming>0)||result.smithShieldDenied===true;
    $('damagePreview').innerHTML=result.parts.map(p=>`<div class="damage-part">${p.name}: ${p.incoming} − ${p.absorbed} Osłony − ${p.reduction} redukcji${p.mitigated?' − '+p.mitigated+' (Ignorowanie Bólu)':''} = <b>${p.loss}</b></div>`).join('')+(valid?`<div class="damage-result">Utrata ${WarcraftTitanPantheon.constellar(hero())?'Energii':'Życia'}: ${result.total} · Pozostanie: ${result.hp}</div><small>Osłona po trafieniach: ${result.shield}</small>`:'<p class="invalid">Podaj aktualny zasób i nieujemne wartości obrażeń.</p>');
  }
  const damageSources=document.createElement('div');damageSources.id='damageSources';damageSources.innerHTML='<label><input id="damageOwn" type="checkbox"> Obrażenia własne</label><label><input id="damageEnemy" type="checkbox"> Obrażenia nie od wroga</label>';damageSources.title='Domyślnie obrażenia od wroga. Zaznaczenie dowolnego pola wyłącza naliczanie Męczeńskiego Żywota.';$('cancelDamage').before(damageSources);
  const smithShieldLabel=document.createElement('label');smithShieldLabel.hidden=true;smithShieldLabel.innerHTML='<input id="damageSmithShield" type="checkbox"> Nieudany Blok strzału/pocisku — Kunsztowna Tarcza';smithShieldLabel.title='Potwierdzasz warunki efektu. Po Osłonie i istniejących redukcjach pozostałe obrażenia są dzielone przez 2, w dół. Zatwierdzenie zużywa użycie na 10 minut; podgląd i anulowanie nie.';$('cancelDamage').before(smithShieldLabel);
  $('damageForm').querySelector('p.muted').textContent='Jedno zatwierdzenie formularza to jedna instancja obrażeń, również przy kilku typach. Kolejność rozliczania: fizyczne → magiczne → przebijające → prawdziwe. Osłona działa przed redukcją. Magiczne redukuje suma Pancerza i Odporności na Magię. Liczby zaokrąglamy w dół.';
  for(const [id,other]of [['damageOwn','damageEnemy'],['damageEnemy','damageOwn']])$(id).addEventListener('change',()=>{if($(id).checked)$(other).checked=false;});
  const damageDotLabel=document.createElement('label');damageDotLabel.innerHTML='<input id="damageDot" type="checkbox"> Obrażenia w czasie';damageSources.append(damageDotLabel);
  const fallenMagicLabel=document.createElement('label');fallenMagicLabel.hidden=true;fallenMagicLabel.innerHTML='<input id="damageFallenMagic" type="checkbox"> Przebijające i prawdziwe w tej instancji są magiczne (Tarcza Antymagiczna)';$('cancelDamage').before(fallenMagicLabel);
  $('damageBtn').addEventListener('click',()=>{fallenMagicLabel.hidden=!WarcraftFallenTalents.shield(hero());$('damageFallenMagic').checked=false;});
  $('damageBtn').addEventListener('click',()=>{$('damageDot').checked=false;});
  $('damageBtn').onclick=()=>{for(const field of ['damagePhysical','damageMagic','damagePiercing','damageTrue'])$(field).value=0;$('damageOwn').checked=false;$('damageEnemy').checked=false;$('damageSmithShield').checked=false;const c=calculate(hero());smithShieldLabel.hidden=!WarcraftSmithWork.shieldTargets(hero(),c,false).length;$('damageSmithShield').disabled=!WarcraftSmithWork.shieldTargets(hero(),c).length;damageSources.classList.toggle('source-sensitive',WarcraftRaces.damageSourceSensitive(hero(),c));$('damageHP').value=hero().current[WarcraftTitanPantheon.vitalKey(hero())];damagePreview();$('damageDialog').showModal();};
  $('cancelDamage').onclick=()=>$('damageDialog').close();
  $('damageForm').addEventListener('input',damagePreview);
  $('damageForm').addEventListener('submit',e=>{e.preventDefault();if(!$('damageForm').checkValidity())return;const result=damageValues();if(!result.parts.some(p=>p.incoming>0))return;const h=hero(),before=calculate(h),key=WarcraftTitanPantheon.vitalKey(h);if($('damageSmithShield').checked&&(!result.smithShieldKey||!WarcraftSmithWork.consumeShield(h,before,result.smithShieldKey))){alert('Kunsztowna Tarcza jest niedostępna; nie zmieniono Życia ani odnowienia.');return;}h.current[key]=result.hp;h.shield=result.shield;WarcraftFallenTalents.onDamage(h,before,result,result.previousHP);WarcraftDruid.onDamage(h,before,result);WarcraftWarrior.damage(h,before,result);const damageSource=$('damageOwn').checked?'self':$('damageEnemy').checked?'other':'enemy',racialNote=WarcraftRaces.onDamage(h,before,result,damageSource),deathKnightNote=typeof WarcraftDeathKnight!=='undefined'?WarcraftDeathKnight.onDamage(h,before,result,damageSource):'';$('current-'+key).value=h.current[key];document.querySelector('[data-field="shield"]').value=h.shield;$('damageDialog').close();update();const death=calculate(h).death;$('damageStatus').textContent=`Przyjęto ${result.total} obrażeń. ${key==='energy'?'Energia':'Życie'}: ${h.current[key]}. Osłona: ${result.shield}.`+(result.smithShieldKey?' Kunsztowna Tarcza: obrażenia przepołowione, odnowienie 10 min.':'')+(racialNote?' '+racialNote:'')+(deathKnightNote?' '+deathKnightNote:'')+(result.hp<=death?' Osiągnięto próg śmierci.':result.hp<=0?(WarcraftWarriorBooks.conscious(h)?' Ostatni Bastion: postać zachowuje przytomność.':' Postać jest nieprzytomna.'):'');save();});
  function hideItemTooltip(){$('itemTooltip').hidden=true;}
  function showItemTooltip(anchor){
    const h=hero(),slot=anchor.dataset.slot,isArmor=anchor.dataset.preview==='armor',it=isArmor?h.armorPieces[slot]:h.hands[slot],box=$('itemTooltip');
    const heading=isArmor?WarcraftEquipment.slots[slot]:slot==='main'?'Pierwsza dłoń':'Druga dłoń';
    const d=isArmor?null:WarcraftWeapons.catalog[it.catalogId];
    let html=`<h3>${esc(WarcraftTrade.itemName(it)||(isArmor?'Bez nazwy':d.name))}</h3><p>${esc(heading)} · ${esc(WarcraftEquipment.rarities[it.rarity])}</p>`;
    if(isArmor)html+=`<p>${WarcraftEquipment.accessory(slot)?'':esc(WarcraftEquipment.types[it.type])+' · '}Pancerz: <b>${fmt(WarcraftEquipment.value(slot,it))}</b><br>Dodatkowy Pancerz: ${fmt(it.armorBonus)} · Odporność na Magię: ${fmt(it.resistBonus)}</p>`;
    else {
      const active=WarcraftWeapons.active(h.hands,h).some(([key])=>key===slot),c=calculate(h),attacks=[...c.attacks.melee,...c.attacks.ranged].filter(a=>a.slot===slot);
      html+=`<p>${esc(d.name)} · ${WarcraftWeapons.hands(it)} dłoń/dłonie · ${active?'Aktywny':'Nieaktywny'}</p><p>${esc(d.effect)}</p>`;
      for(const attack of attacks)html+=`<p>${attack.mode==='melee'?'Atak podstawowy':'Strzał'}: ${attack.chance===null?'Brak BUM':fmt(attack.chance)+'%'} · ${esc(attack.damage)}${attack.range!==undefined?' · Zasięg: '+fmt(attack.range)+' j.':''}</p>`;
      html+=`<p>Bonus trafienia: ${fmt(it.hitBonus)} · obrażeń: ${fmt(it.damageBonus)}<br>Pancerz: ${fmt(it.armorBonus)} · Odporność: ${fmt(it.resistBonus)} · UM: ${fmt(it.umBonus+(d.um||0))}</p>`;
      if(d.custom)html+=`<p>Własne parametry: 1d${it.die} + ${esc(it.damageAttr)}/${it.divisor}</p>`;
    }
    html+=`<div class="preview-attributes">${Object.keys(ATTR).filter(k=>it.bonuses[k]).map(k=>`<span>${it.bonuses[k]>0?'+':''}${fmt(it.bonuses[k])} ${k}</span>`).join(', ')}</div><h4>Dodatkowe efekty</h4><p class="preview-effects">${esc(it.effects||'Brak dodatkowych efektów.')}</p>`;
    if(WarcraftForge.description(it))html+='<h4>Wzmocnienia Kuźni</h4>'+WarcraftInventory.effectsHTML(WarcraftForge.description(it));
    if(isArmor&&!WarcraftEquipment.active(slot,it))html+='<p>Element nie jest założony — bonusy nie działają.</p>';
    box.innerHTML=html;const effects=box.querySelector('.preview-effects');if(effects){const description=document.createElement('div');description.className='preview-effects';description.innerHTML=WarcraftInventory.effectsHTML(WarcraftTrade.itemEffects(it));effects.replaceWith(description);}box.hidden=false;
    const rect=anchor.getBoundingClientRect();box.style.left=Math.max(10,Math.min(rect.left,innerWidth-box.offsetWidth-10))+'px';
    box.style.top=Math.max(10,rect.bottom+8+box.offsetHeight>innerHeight?rect.top-box.offsetHeight-8:rect.bottom+8)+'px';
  }
  document.addEventListener('pointerover',e=>{const anchor=e.target.closest('[data-preview]');if(anchor&&!anchor.contains(e.relatedTarget))showItemTooltip(anchor);});
  document.addEventListener('pointerout',e=>{const anchor=e.target.closest('[data-preview]');if(anchor&&!anchor.contains(e.relatedTarget)&&!$('itemTooltip').contains(e.relatedTarget))hideItemTooltip();});
  document.addEventListener('focusin',e=>{const anchor=e.target.closest('[data-preview]');if(anchor)showItemTooltip(anchor);else hideItemTooltip();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideItemTooltip();});
  $('itemTooltip').addEventListener('pointerleave',hideItemTooltip);
  window.addEventListener('scroll',e=>{if($('itemTooltip').contains(e.target))return;const anchor=document.activeElement?.closest?.('[data-preview]');if(anchor&&!$('itemTooltip').hidden)showItemTooltip(anchor);else hideItemTooltip();},true);window.addEventListener('resize',hideItemTooltip);
  for(const r of BOOK.races){const o=document.createElement('option');o.textContent=r.name;$('raceSelect').append(o);}
  for(const c of Object.keys(CLASSES)){const o=document.createElement('option');o.textContent=c;$('classSelect').append(o);}
  for(const [title,n]of BOOK.chapters){const o=document.createElement('option');o.value=n;o.textContent=`${title} · str. ${n}`;$('chapter').append(o);}
  WarcraftCompanions.init({hero,calculate,update,save});
  WarcraftAdvancedSummons.init({hero,calculate,update,save});
  WarcraftGrimoire.init({hero,calculate,update,save,render});
  WarcraftSummaryEdits.init({hero,refresh:()=>{renderExtraResources();update();},save});WarcraftTrade.init({hero,update,save,renderInventory});WarcraftStartingEquipment.init({hero,save,render},STATS);setupResources();setupAbilities();setupInventoryForm();WarcraftCooking.init({hero,calculate,update,save,renderInventory});setupExperience();WarcraftUI.init({hero,characters:()=>state.heroes,refreshAbilities:updateAbilities});render();page(15);save();
  // Udostępnione wyłącznie lokalnie do testów wzorów; aplikacja nie wykonuje żądań sieciowych.
  window.WarcraftTest={calculate,validate,fresh,puBudget,levelResourceSnapshot,applyLevelResources,validateExtraResources,CLASSES,STATS,equipment:WarcraftEquipment,weapons:WarcraftWeapons,skills:WarcraftSkills,inventory:WarcraftInventory};
  window.dispatchEvent(new Event('warcraft-ready'));
})();
