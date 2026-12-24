'use strict';
// Historia otrzymania + jawne, zweryfikowane nadpisania parametrów. Efekty warunkowe
// są pokazywane przy celu, ale nie włączają się bez spełnienia warunku w grze.
const WarcraftAbilityEffects=(()=>{
 const A=WarcraftAbilities,P=WarcraftPathBonuses,F=WarcraftAbilityFormulas;
 const byName=new Map();for(const a of A.data.abilities){const name=A.norm(a.name);if(!byName.has(name))byName.set(name,[]);byName.get(name).push(a);}
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const known=id=>A.byId[id]||P.byId[id]||WarcraftSourceAbilities.byId[id];
 let context=()=>null;
 function validate(raw){const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;for(const [id,level]of Object.entries(raw).slice(0,2000)){if(id.length>300||['__proto__','constructor','prototype'].includes(id))continue;const alias=RULE_RELEASE.abilityAliases[id]||id;if(level===null)out[alias]=null;else if(typeof level==='number'&&Number.isFinite(level))out[alias]=Math.max(1,Math.min(25,Math.trunc(level)));}return out;}
 function sync(h,c){h.abilityHistory||={};const state=A.state(h,c),ids=new Set([...state.owned,...state.purchased,...WarcraftSourceAbilities.owned(h).map(a=>a.id)]);const legacy=h.abilityHistoryVersion===0,starts=new Set(A.startingGroups(h).flat().map(a=>a.id));for(const id of ids)if(!Object.hasOwn(h.abilityHistory,id))h.abilityHistory[id]=legacy?(starts.has(id)&&state.granted.has(id)?1:null):h.level;h.abilityHistoryVersion=1;return state;}
   function acquired(h,id){const value=h.abilityHistory?.[id];if(h.race==='Zarodnikowce'&&A.byId[id]?.name==='Zgrzybiały Osobnik')return Math.max(8,typeof value==='number'&&Number.isFinite(value)?value:8);return typeof value==='number'&&Number.isFinite(value)?value:null;}
   function attributeBonuses(h,c){const id='pal-light:1:nauki-milosierdzia',state=A.state(h,c),received=acquired(h,id),active=state.owned.has(id)&&(state.granted.has(id)||received===null||received<=h.level),out=active?{SPT:6,CHA:6}:{};
    // Liczy się wykupienie, nie spełnienie bieżących wymagań użycia zdolności.
    // Nie liczymy archiwalnych zakupów z nieaktywnych pul ani darmowych grantów.
    if(h.className==='Druid'&&h.path==='Adept Astromancji')out.INT=Math.min(10,[...new Set([...(h.abilityState?.purchases||[]),...state.restricted.active])].filter(id=>{const a=A.byId[id];return !state.granted.has(id)&&a?.className==='Druid'&&a.kind.includes('aktywna');}).length);
    if(state.owned.has('mage-arcane:3:przyspieszenie-fazowe'))out.AGY=3;
    return out;}
 function recordLevelChange(h,from,calculate){if(h.level<=from)return;h.abilityHistory||={};for(let level=from+1;level<=h.level;level++)sync({...h,level},calculate({...h,level}));}
 function parts(text){
  const re=/^Awanse\s*\((\d+)\)\s*:[ \t]*|^[^\n]*?\((\d+)\s+Awans(?:e|ów|y)\)[^\n]*/gim,headers=[...text.matchAll(re)];if(!headers.length)return [{advance:0,text}];
  const out=[{advance:0,text:text.slice(0,headers[0].index).trimEnd()}];
  for(let i=0;i<headers.length;i++){const m=headers[i];let chunk=text.slice(m.index,headers[i+1]?.index??text.length).trimEnd(),tail='';const parameter=chunk.search(/\n(?=Typ:)/);if(parameter>=0){tail=chunk.slice(parameter+1);chunk=chunk.slice(0,parameter);}out.push({advance:Number(m[1]||m[2]),text:chunk});if(tail)out.push({advance:0,text:tail});}return out;
 }
  function status(h,id,advance,owned=true){const level=acquired(h,id),unlock=level===null?null:level+advance,sporeBase=advance===0&&h.race==='Zarodnikowce'&&A.byId[id]?.name==='Zgrzybiały Osobnik';return {unlock,active:owned&&(sporeBase|| (advance===0?level===null||h.level>=level:unlock!==null&&h.level>=unlock))};}
 const aliases={'świętego światła':'Święte Światło','obdarowania wiarą':'Obdarowanie Wiarą','modlitwy obrońcy':'Modlitwa Obrońcy','tarczy światłości':'Tarcza Światłości','lodowych sopli':'Lodowe Sople','kamienia życia':'Kamień Życia','pokuty':'Pokuta','słów mocy: tarcza':'Słowo Mocy: Tarcza','słowa mocy: tarcza':'Słowo Mocy: Tarcza','słowa mocy: bariera':'Słowo Mocy: Bariera'};
 const normalizedAliases=Object.fromEntries(Object.entries(aliases).map(([name,target])=>[A.norm(name),target]));
 for(const [name,target]of Object.entries({'Pędu Wiatru':'Pęd Wiatru','Błysku':'Błysk','Uderzenia Grzmotu':'Uderzenie Grzmotu','Grzmotnięcia Tarczą':'Grzmotnięcie tarczą','Bloku tarczą':'Blok tarczą','Płomiennego Ostrza':'Płomienne Ostrze','Bagiennego Podmuchu':'Bagienny Podmuch','Bagiennej Fali':'Bagienna Fala','Błotnistego Gejzeru':'Błotnisty Gejzer','Świetlistego Przechwycenia':'Świetliste przechwycenie','Ciosu Technicznego':'Cios Techniczny','Portalu':'Portal','Konsekracji':'Konsekracja','Porażenia':'Porażenie'}))normalizedAliases[A.norm(name)]=target;
 function resolve(name,source){const n=A.norm(normalizedAliases[A.norm(name)]||name),matches=byName.get(n)||[],same=matches.filter(a=>a.className===source.className);return same.length===1?same[0]:matches.length===1?matches[0]:null;}
 const rules=[];
 function rule(source,target,advance,field,value,add=false){const from=byName.get(A.norm(source))?.[0],to=byName.get(A.norm(target))?.[0];if(from&&to)rules.push({source:from.id,target:to.id,advance,field,value,add});}
 rule('Większa Pokuta','Pokuta',0,'Obrażenia','1d8+1/20 SPT');
 rule('Większa Pokuta','Pokuta',6,'Obrażenia','1d10+1/20 SPT');
 rule('Uświęcone Modlitwy','Święte Światło',0,'Czas rzucania','0,5 tury');
 rule('Uświęcone Modlitwy','Obdarowanie Wiarą',0,'Czas rzucania','1 tura');
 rule('Uświęcone Modlitwy','Obdarowanie Wiarą',5,'Wartość leczenia','1d12+2+1/10 CHA');
 rule('Uświęcone Modlitwy','Obdarowanie Wiarą',10,'Wartość leczenia','1d20+2+1/10 CHA');
 rule('Uświęcone Modlitwy','Święte Światło',5,'Zasięg','10+1/20 PER');
 rule('Uświęcone Modlitwy','Święte Światło',10,'Zasięg','12+1/20 PER');
 rule('Większa Modlitwa Obrońcy','Modlitwa Obrońcy',0,'Koszt','4 Energii');
 rule('Większa Modlitwa Obrońcy','Modlitwa Obrońcy',4,'Wartość leczenia','1d8+1/15 STA');
 rule('Większa Modlitwa Obrońcy','Modlitwa Obrońcy',8,'Wartość leczenia','1d10+1/15 STA');
  rule('Ulepszona Tarcza Światłości','Tarcza Światłości',0,'Obrażenia','1/20 CHA',true);
  rule('Prawdziwy Krzyżowiec','Cios Krzyżowca',0,'Czas rzucania','darmowe');
  rule('Prawdziwy Krzyżowiec','Cios Krzyżowca',0,'Szansa','pewne');
 rule('Piromania','Podpalenie',4,'Obrażenia','2d4+1+1/20 INT');
 rule('Piromania','Podpalenie',8,'Obrażenia','2d4+1+1/15 INT');
 rule('Lodowe Włócznie','Lodowe Sople',5,'Obrażenia','1d6+1/10 INT');
 rule('Nawałnica Grzmotu','Uderzenie Grzmotu',0,'Obrażenia','1/5 poziomu',true);
 rule('Potęga Pancerza','Grzmotnięcie tarczą',0,'Obrażenia','Pancerz',true);
 rule('Głębia Mułu','Bagienny Podmuch',0,'Obrażenia','1d6-1',true);
 rule('Głębia Mułu','Bagienna Fala',0,'Obrażenia','1d6-1',true);
 rule('Głębia Mułu','Błotnisty Gejzer',0,'Obrażenia','1d6-1',true);
 rule('Przełamanie Defensywy','Cios Techniczny',4,'Szansa','1/5 INT',true);
 rule('Kontrola Pól Kwantowych','Błysk',0,'Zasięg','4',true);
  function textRule(source,target,advance,pattern,value){const before=rules.length;rule(source,target,advance,'',value);if(rules.length>before)rules.at(-1).pattern=pattern;}
  textRule('Uświęcony Grunt','Konsekracja',5,/obszarowe \(4\)/,'obszarowe (5)');
  textRule('Oczyszczająca Łaska','Oczyszczenie',0,/Usuwa 1 wybrany negatywny efekt/,'Usuwa do 2 wybranych negatywnych efektów magicznych');
 textRule('Ostrze Żywego Ognia','Płomienne Ostrze',0,/1\+1\/20 INT/,'1d4+1/20 INT');
 textRule('Prowadzące Wiatry','Pęd Wiatru',0,/\+1\/\+1\/\+2/,'+2/+2/+4');
 textRule('Ekspert od materiałów wybuchowych','Smykałka do materiałów wybuchowych',0,/1\/15 INT/,'1/10 INT');
 for(const [advance,die]of [[0,8],[4,10],[8,12]])textRule('Światło Pokory','Świetliste przechwycenie',advance,/1d(?:6|8|10|12)\+1\/10 CHA/,'1d'+die+'+1/10 CHA');
  const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  // Pewność nie jest szansą liczbową — premie nie tworzą „pewne + 5”.
  const certainChance=F.certainChance;
 function model(h,c){const state=A.state(h,c),links=new Map(),activeRules=[];
   const sources=[...[...state.owned].map(id=>A.byId[id]),...WarcraftSourceAbilities.owned(h)];
   for(const source of sources){if(!source||!source.kind.includes('pasywna'))continue;const id=source.id;
   for(const part of parts(source.text)){
    const clean=part.text.replace(/^.*\([^\n]*pasywna[^\n]*\)[^\n]*\n?/i,'').replace(/\[[^\]]*(?:Wymagania|Brak kosztu PU)[^\]]*\]/gi,''),targets=new Set();
    for(const match of clean.matchAll(/„([^”]+)”/g)){const target=resolve(match[1],source);if(target&&target.id!==id)targets.add(target.id);}
     const info=source.sourceTag==='Ścieżka'?{active:true,unlock:null}:status(h,id,part.advance);
     for(const r of rules.filter(r=>r.source===id&&r.advance===part.advance)){targets.add(r.target);if(info.active)activeRules.push(r);}
     // Tajemna Mobilność: bazowy Błysk 1 Energii + 2 Energii (str. 166).
     if(h.className==='Mag'&&h.path==='Magiczne Ostrze'&&source.sourceTag==='Ścieżka'&&source.name==='Tajemna Mobilność'){
      const target='mage-arcane:1:blysk';targets.add(target);
      for(const [field,value]of [['Czas rzucania','darmowe'],['Koszt','3 Energii'],['Ograniczenie','Można użyć raz na turę.']])activeRules.push({source:id,target,advance:0,field,value,append:true});
     }
     for(const target of targets){if(!links.has(target))links.set(target,[]);links.get(target).push({source,part,...info,text:clean.trim()});}
   }
  }
    if(h.className==='Druid'&&h.path==='Adept Astromancji')for(const perk of WarcraftPaths.perks(h)){
     const source=WarcraftSourceAbilities.owned(h).find(a=>a.sourceTag==='Ścieżka'&&a.name===perk.name);
     if(!source)continue;
     const add=(target,field,value,extra={})=>{activeRules.push({source:source.id,target:target.id,advance:0,field,value,...extra});if(!links.has(target.id))links.set(target.id,[]);links.get(target.id).push({source,part:{advance:0},active:true,unlock:null,text:perk.text});};
     for(const target of A.data.abilities){
      if(perk.name==='Gwiazda północna'&&['druid-balance','mage-arcane'].includes(target.bookId)&&/^Zasięg:/m.test(target.text))add(target,'Zasięg','1/10 PER',{add:true});
      if(perk.name==='Światło poranka'&&A.norm(target.name)==='filar sloneczny')add(target,'Koszt','4 Energii');
      if(perk.name==='Duch nieba'&&['druid-balance:1:ksiezycowy-ogien','druid-balance:1:sloneczny-blask'].includes(target.id))add(target,'','obrażenia rosną o 2, a szansa na sukces o 20',{pattern:/obrażenia rosną o 1, a szansa na\s+sukces o 10/g,daylight:true});
     }
    }
     for(const target of A.data.abilities.filter(a=>/^Szansa:/m.test(a.text))){const spec=WarcraftTalents.specializations(h).find(s=>s.books.includes(target.bookId)&&s.book!=='rogue-combat');if(!spec)continue;const talent=spec.talent;activeRules.push({source:talent.id,target:target.id,advance:0,field:'Szansa',value:'5',add:true});if(!links.has(target.id))links.set(target.id,[]);links.get(target.id).push({source:talent,part:{advance:0},active:true,unlock:null,text:talent.text});}
    const cooldownRule=(source,target,oldTurns,newTurns)=>{if(!source||!target)return;activeRules.push({source:source.id,target:target.id,advance:0,field:'',pattern:new RegExp('Można użyć raz na '+oldTurns+' tur[ay]?\\b'),value:'Można użyć raz na '+newTurns+' tur',cooldownChange:true});if(!links.has(target.id))links.set(target.id,[]);links.get(target.id).push({source,part:{advance:0},active:true,unlock:null,text:source.text});};
    const fifth=WarcraftTalents.selected(h,5);
     if(h.className==='Druid'&&['Większe Orzeźwienie','Symbioza'].includes(fifth?.name))cooldownRule(fifth,A.byId['druid-restoration:1:orzezwienie'],4,fifth.name==='Symbioza'?5:3);
     const extraDruid=h.className!=='Druid'&&WarcraftTalents.forClass(h,'Druid',5);if(extraDruid&&['Większe Orzeźwienie','Symbioza'].includes(extraDruid.name))cooldownRule(extraDruid,A.byId['druid-restoration:1:orzezwienie'],4,extraDruid.name==='Symbioza'?5:3);
    if(h.className==='Paladyn'&&fifth?.name==='Uderzenie Sprawiedliwości')cooldownRule(fifth,A.byId['pal-retribution:2:piesc-sprawiedliwosci'],5,4);
    // Święty pośpiech (str. 304): wydrukowany efekt podpinamy pod oba słowa mocy.
    if(h.className==='Kapłan'&&fifth?.name==='Święty pośpiech')for(const targetId of ['priest-discipline:1:slowo-mocy-tarcza','priest-discipline:3:slowo-mocy-bariera']){if(!A.byId[targetId])continue;links.set(targetId,[{source:WarcraftSourceAbilities.byId['talent:'+fifth.id]||fifth,part:{advance:0},active:true,unlock:null,text:'Święty pośpiech — cel otrzymuje bonus do ruchów +1/+2/+3.',page:304,highlight:true}]);}
    const masteries=WarcraftTalents.shamanMasteries(h);if(masteries.length){const talent=WarcraftTalents.selected(h,10),source={...talent,name:'Mistrzostwa Żywiołów ('+masteries.length+')',text:'Pocisk Żywiołów (str. 333): 10 − '+masteries.length+' = '+(10-masteries.length)+' tur odnowienia. Wybrane żywioły: '+masteries.map(m=>WarcraftAbilities.bookById[m.book]?.name||m.book).join(', ')+'.'};cooldownRule(source,A.byId['shaman-harmony:3:pocisk-zywiolow'],10,Math.max(1,10-masteries.length));}
    const result={state,links,activeRules};WarcraftDruid.model(h,c,result);WarcraftBattleBard.model(h,c,result);WarcraftPaladin.model(h,c,result);WarcraftDragonChampion.model(h,c,result);WarcraftClericMonk.model(h,c,result);return result;
 }
    let renderSnapshot=null;
    function withRenderSnapshot(h,c,render){const previous=renderSnapshot;renderSnapshot={h,c,models:new WeakMap()};try{return render();}finally{renderSnapshot=previous;}}
    function effective(a,h,c,m=model(h,c)){
      const snapshot=renderSnapshot;
      if(!snapshot||snapshot.h!==h||snapshot.c!==c)return computeEffective(a,h,c,m);
      let cache=snapshot.models.get(m);if(!cache){cache=new Map();snapshot.models.set(m,cache);}
      if(!cache.has(a))cache.set(a,computeEffective(a,h,c,m));
      return cache.get(a);
    }
    function computeEffective(a,h,c,m){let text=a.text;
    if(WarcraftTalents.selected(h,20)?.id==='Kapłan:20:3'&&WarcraftTalentTasks.done(h,'Kapłan:20:3')&&a.id==='priest-light:1:porazenie')text=text.replace(/^Czas rzucania:.*$/m,'Czas rzucania: 0,5 tury').replace(/^(Typ:.*)$/m,'$1, prawdziwe')+'\nGrom z jasnego nieba (str. 304): zadanie ukończone — obrażenia prawdziwe.';
   const discharge=WarcraftStardust.discharge(a,h);if(discharge)text+='\nTyp: natychmiastowe, rozbłysk, Inne\nCzas rzucania: 0,5 tury\nKoszt: '+discharge.charges+' GP (wszystkie posiadane)\nObrażenia: '+discharge.formula+' [Magia Tajemna]\nLeczenie: tyle samo Życia sojusznikom — ten sam wynik co obrażenia\nPotencjał Wyładowania: '+discharge.charges+' GP → '+discharge.formula+'; od 0 do '+discharge.maximum+' obrażeń i tyle samo leczenia.';
  if(a.sourceTag==='Rasowe'&&h.race==='Krasnoludy'&&A.norm(a.name)==='pragnienie odkryc'){const items=WarcraftEquipment.magicalItems(h);text+='\nAutomatycznie (str. 22): '+items.length+' używanych przedmiotów magicznych / artefaktów / reliktów → +'+items.length+' SPT, +'+items.length+' STA.'+(items.length?'\nWliczone: '+items.join(', ')+'.':'');}
  if(a.id==='rogue-combat:1:nieczyste-zagrywki'&&h.className==='Mag'&&h.path==='Magiczne Ostrze')text+='\nOgraniczenie Szermierza (str. 166): nie możesz powtarzać w turze akcji typu „zdolność”.';
  if(a.sourceTag==='Ścieżka'&&h.className==='Mag'&&h.path==='Magiczne Ostrze'){
   if(a.name==='Wachlarz Mieczy')text+='\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nOgraniczenie: raz na dzień; miecze, bloki i czas trwania rozlicz ręcznie.';
   if(a.name==='Mur Ostrzy')text+='\nCzas rzucania: 1 tura\nKoszt: 6 Energii\nSzansa: pewne\nOgraniczenie: raz na 4 tury; czas trwania 3 tury rozlicz ręcznie.';
   if(a.name==='Gotowe znaki')text+='\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania\nOgraniczenie: raz na 4 tury; następnie użyj wybranego Glifu.';
  }
  if(a.bookId==='rogue-combat'&&a.kind.includes('aktywna')&&h.className==='Mag'&&h.path==='Magiczne Ostrze'&&WarcraftTalents.selected(h,10)?.name==='Największy Szermierz na całym Azeroth')text=text.replace(/^(Szansa:[^\n]*)/m,'$1 + 5');
  // Następujące progi tego samego źródła zastępują wcześniejszą wartość.
   for(const r of m.activeRules.filter(r=>r.target===a.id).sort((a,b)=>a.advance-b.advance)){
    if(r.append&&!text.split('\n').some(line=>line.startsWith(r.field+':'))){text+='\n'+r.field+': '+r.value;continue;}
   if(r.pattern){text=text.replace(r.pattern,r.value);continue;}
   const re=new RegExp('^('+escapeRegExp(r.field)+':)[ \\t]*([^\\n]*)','m');text=text.replace(re,(_,label,old)=>{const suffix=old.match(/\s+\[[^\n]+$/)?.[0]||'',base=suffix?old.slice(0,-suffix.length):old,value=typeof r.value==='function'?r.value(c):r.value;return label+' '+(r.add?base+' + '+value:value)+suffix;});
   }
   if(a.id==='mage-arcane:1:tajemny-wybuch'&&m.state.owned.has('mage-arcane:3:mistrzostwo-energii')){const charges=Math.max(0,Math.min(4,Math.floor(h.extraResources?.find(r=>A.norm(r.name)==='przeladowanie')?.current||0)));if(charges){text=text.replace(/^(Koszt:)\s*(\d+) Energii/m,(_,label,cost)=>label+' '+(Number(cost)*2**charges)+' Energii');text=text.replace(/^(Obrażenia:[^\n]*?)(\s*\[[^\n]+)?$/m,(_,base,type)=>base+' + '+charges+'d8'+(type||''));}}
    if(['pal-light:1:swiete-swiatlo','pal-light:1:obdarowanie-wiara','pal-light:1:oczyszczenie'].includes(a.id)&&m.state?.owned.has('pal-retribution:1:egzorcysta')){
     const healing=text.match(/^Wartość leczenia:\s*([^\n]+)/m)?.[1];
     if(healing)text+='\nEgzorcysta — obrażenia: '+healing+' + 2 [Moc Święta, przebijające; tylko Nieumarli, Demony i Istoty Pustki]';
    }
     const __base=WarcraftWarlock.effective(a,h,c,WarcraftMage.effective(a,h,c,WarcraftCooking.effective(a,h,WarcraftClericMonk.effective(a,h,c,WarcraftDragonChampion.effective(a,h,WarcraftPaladin.effective(a,h,WarcraftBattleBard.effective(a,h,c,WarcraftWarriorBooks.effective(a,h,c,WarcraftWarrior.effective(a,h,c,WarcraftTransformations.effective(a,h,text))))))))));
      const pantheonBase=typeof WarcraftTitanPantheon!=='undefined'?WarcraftTitanPantheon.effective(a,h,c,__base):__base;
        let titanBase=typeof WarcraftTitanHeir!=='undefined'?WarcraftTitanHeir.effective(a,h,c,pantheonBase):pantheonBase;
          for(const path of [WarcraftKnight,WarcraftGladiator,WarcraftBerserker,WarcraftWarriorFurther,WarcraftWarSmith,WarcraftSmithWork,WarcraftWildBarbarian,WarcraftFallenSoldier,WarcraftPaths])titanBase=path.effective(a,h,c,titanBase);
       const racialBase=WarcraftRaceDecisions.text(a,h,c,WarcraftRaceFollowup.effective(a,h,c,WarcraftRaceReports.text(a,h,c,WarcraftRaceChapter.effective(a,h,WarcraftRaces.effective(a,h,c,typeof WarcraftHumanNaga!=='undefined'?WarcraftHumanNaga.effective(a,h,c,titanBase):titanBase),c))));
       return certainChance(WarcraftScrolls.effective(a,h,c,typeof WarcraftWarlockDecisions!=='undefined'?WarcraftWarlockDecisions.effective(a,h,c,racialBase):racialBase));
 }
 function threshold(info,advance){if(info.active)return advance?'Odblokowane na poziomie '+info.unlock:'';if(info.unlock!==null)return 'Odblokowanie: poziom '+info.unlock;return 'Uzupełnij poziom otrzymania — odblokowanie po '+advance+' awansach.';}
 function render(a,h,c,m=model(h,c)){
  const owned=m.state.owned.has(a.id)||WarcraftSourceAbilities.owned(h).some(item=>item.id===a.id);
   const changed=new Set(m.activeRules.filter(r=>r.target===a.id&&r.field).map(r=>r.field));
   const originalLines=new Set(a.text.split('\n'));
     for(const path of [WarcraftKnight,WarcraftGladiator,WarcraftBerserker,WarcraftWarriorFurther,WarcraftWarSmith,WarcraftSmithWork,WarcraftWildBarbarian,WarcraftFallenSoldier,WarcraftPaths]){
    for(const line of path.effective(a,h,c,a.text).split('\n'))if(line.includes(':')&&!originalLines.has(line))changed.add(line.split(':')[0]);
   }
       for(const line of WarcraftClassBooks.effective(a,h,c,a.text).split('\n'))if(line.includes(':')&&!a.text.split('\n').includes(line))changed.add(line.split(':')[0]);
        for(const line of WarcraftMage.effective(a,h,c,a.text).split('\n'))if(line.includes(':')&&!a.text.split('\n').includes(line))changed.add(line.split(':')[0]);
        if(typeof WarcraftHumanNaga!=='undefined')for(const line of WarcraftHumanNaga.effective(a,h,c,a.text).split('\n'))if(line.includes(':')&&!a.text.split('\n').includes(line))changed.add(line.split(':')[0]);
        if(typeof WarcraftTitanHeir!=='undefined')for(const line of WarcraftTitanHeir.effective(a,h,c,a.text).split('\n'))if(line.includes(':')&&!a.text.split('\n').includes(line))changed.add(line.split(':')[0]);
        for(const line of WarcraftWarlock.effective(a,h,c,a.text).split('\n'))if(line.includes(':')&&!a.text.split('\n').includes(line))changed.add(line.split(':')[0]);
       if(h.className==='Wojownik'&&(a.warriorTalentId||WarcraftWarrior.has(h,15,4)&&a.types?.includes('okrzyk')))for(const field of ['Obrażenia','Leczenie','Strach','Smoczy ryk — obrażenia'])changed.add(field);
       if(WarcraftWarrior.has(h,25,2)&&h.castingTurns?.uses?.['warrior:calm']?.turn===(h.castingTurns?.turn||1))changed.add('Koszt');
      if(WarcraftStardust.discharge(a,h))for(const field of ['Koszt','Obrażenia','Leczenie','Potencjał Wyładowania'])changed.add(field);
     if(WarcraftTransformations.current(h)?.id===a.id){changed.add('Czas rzucania');changed.add('Koszt');changed.add('Powrót do postaci bazowej');}
    if(a.id==='mage-arcane:1:tajemny-wybuch'&&m.state.owned.has('mage-arcane:3:mistrzostwo-energii')&&h.extraResources?.some(r=>A.norm(r.name)==='przeladowanie'&&r.current>0)){changed.add('Koszt');changed.add('Obrażenia');}
   if(a.id==='rogue-combat:1:nieczyste-zagrywki'&&h.className==='Mag'&&h.path==='Magiczne Ostrze')changed.add('Ograniczenie Szermierza (str. 166)');
     const schisma=WarcraftCasting.schismaPenalty?.(a,h,c,m)||0,renderC={...c,schismaPenalty:schisma,globalChancePenalty:a.types?.includes('reakcja')?c.globalReactionPenalty:c.globalActionPenalty},spellC=c.mageHypothermiaPenalty?{...renderC,mageHypothermiaApplied:true}:renderC;
     for(const field of WarcraftWarriorBooks.changedFields(a,h,c))changed.add(field);
     if(m.state.owned.has('pal-retribution:1:egzorcysta'))changed.add('Egzorcysta — obrażenia');
     if(a.id==='pal-light:3:swiety-wstrzas'&&h.castingTurns?.uses?.['paladin:free-shock'])changed.add('Koszt');
     if(WarcraftDragonChampion.active(h)&&a.sourceTag==='Ścieżka'&&a.name==='Pomniejsze Zionięcie'&&h.level>=21)changed.add('Obrażenia');
    if(WarcraftBattleBard.ready(a,h))for(const field of ['Koszt','Mocny Akord — obrażenia','Mocny Akord — koszt'])changed.add(field);
    if(WarcraftBattleBard.has(h,'Chórzysta')&&!WarcraftBattleBard.instrument(h)&&a.types?.includes('okrzyk'))changed.add('Zasięg');
    const renderSong=text=>a.sourceTag==='Ścieżka'&&a.name==='Wojenna Pieśń'?WarcraftBattleBard.renderSong(text,h,spellC):F.render(text,h,spellC);
    const renderText=text=>changed.size?text.split('\n').map(line=>changed.has(line.split(':')[0])?'<span class="ability-effect-change">'+F.render(line,h,spellC)+'</span>':renderSong(line)).join('\n'):renderSong(text);
    let html=parts(effective(a,h,c,m)).map(part=>{if(!part.advance)return '<div class="ability-description-text">'+renderText(part.text)+'</div>';const info=status(h,a.id,part.advance,owned);return `<section class="ability-advance${info.active?'':' is-locked'}"><div class="ability-description-text">${renderText(part.text)}</div><small class="ability-unlock">${esc(threshold(info,part.advance))}</small></section>`;}).join('');
    if(m.activeRules.some(r=>r.target===a.id&&r.daylight))html=html.replace(/(obrażenia rosną o )2(, a szansa na sukces o )20/g,'$1<span class="ability-effect-change" title="Duch nieba · str. 134">2</span>$2<span class="ability-effect-change" title="Duch nieba · str. 134">20</span>');
    if(m.activeRules.some(r=>r.target===a.id&&r.cooldownChange))html=html.replace(/(Można użyć raz na )(\d+)( tur)/g,'$1<span class="ability-effect-change" title="Odnowienie po uwzględnieniu wybranych talentów">$2</span>$3');
   if(a.sourceTag==='Ścieżka'&&h.className==='Mag'&&h.path==='Magiczne Ostrze'&&/glif/i.test(a.text))html+='<a href="#podrecznik-529" data-handbook-page="529">Glify Magicznego Ostrza · podręcznik str. 529</a>';
  const links=m.links.get(a.id)||[];if(links.length)html+='<div class="ability-passive-effects"><h4>Wpływ posiadanych zdolności pasywnych</h4>'+links.map(link=>`<section class="ability-passive-effect${link.active?'':' is-locked'}${link.highlight?' ability-passive-highlight':''}"><b>${esc(link.source.name)}</b>${link.part.advance?` · Awanse (${link.part.advance})`:''}<div class="ability-description-text">${F.render(link.text,h,c)}</div>${!link.active||link.part.advance?`<small class="ability-unlock">${esc(link.note||threshold(link,link.part.advance))}</small>`:''}</section>`).join('')+'</div>';
    if(a.id==='mage-fire:1:kula-ognia'&&h.className==='Mag'&&WarcraftTalents.selected(h,5)?.name==='Ognisty Pocisk'){
     const dice=Math.floor(h.level/5)-1,extras={'mage-fire':'Rzucenie zwiększa szansę na trafienie krytyczne w kolejnej turze o 7%.','mage-frost':'Spowalnia trafiony cel (2,'+(m.state.owned.has('mage-frost:2:wzmocnione-spowolnienie')?2:1)+').','mage-arcane':'Rzucenie przywraca 1 punkt Energii (do maksimum).'},extra=WarcraftTalents.mageBooks(h).map(book=>extras[book]||'').join(' ');
    html+='<section class="ability-passive-effects"><h4>Alternatywne użycie: Ognisty Pocisk</h4><div class="ability-effect-change">'+F.render('Obrażenia: 1d10'+(dice?'+'+dice+'d4':'')+' [Ogień]\nKoszt: 0 Energii',h,c)+'</div><p>'+esc(extra)+'</p><small>Talent Maga · str. 383. Pozostałe parametry Kuli Ognia bez zmian; efekty trafienia rozlicz po trafieniu.</small></section>';
    }
    const druidAlternative=WarcraftDruid.alternative(a,h,c);if(druidAlternative)html+=druidAlternative.classMinutes?'<section class="ability-passive-effects"><h4>Alternatywa: Rytuał Przejrzystości</h4><p>30 minut rozliczane automatycznie. Dodatkowy Pył, cele i trzy testy UM rozlicz ręcznie; sukces wymaga wygrania co najmniej dwóch testów.</p></section>':'<section class="ability-passive-effects"><h4>Alternatywa: Jedność z naturą · Awanse (3)</h4><div class="ability-effect-change">Czas rzucania: darmowe\nKoszt: 2 Energii, 1 Kondycji</div><small>Str. 323. Zwykły wariant pozostaje dostępny.</small></section>';
    const druidNotice=WarcraftDruid.notice(a);if(druidNotice)html+='<p class="muted druid-automation-note"><b>Obsługa na karcie:</b> '+esc(druidNotice)+'</p>';
    return html;
 }
 function describe(a){const current=context();return current?render(a,current.h,current.c):F.render(a.text);}
  return {validate,sync,acquired,attributeBonuses,recordLevelChange,parts,status,model,effective,render,known,describe,withRenderSnapshot,setContext:provider=>{context=provider;}};
})();
