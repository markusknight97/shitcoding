'use strict';
// Osobne portfele PU: nigdy nie zasilają zwykłej ani podstawowej puli.
const WarcraftBookPools=(()=>{
 const A=WarcraftAbilities,allBooks=A.data.books.map(b=>b.id),mage=['mage-universal','mage-fire','mage-frost','mage-arcane'],shaman=['shaman-air','shaman-fire','shaman-earth','shaman-water'],tinker=['tinker-general','tinker-demolition','tinker-support','tinker-fortification'];
 const rules=[];
 let deep=0;
 let priorHero=null,priorSig='',priorCache=null,detectingPrior=0;
 function spt(h,c){const value=c?.a?.SPT;if(Number.isFinite(value))return value;if(deep||typeof WarcraftTest==='undefined')return 0;deep++;try{return WarcraftTest.calculate(h).a.SPT||0;}finally{deep--;}}
 // Dostęp sprzed rang 4/5 umiejętności. Liczony bez bloku rang, aby wykryć
 // wyłącznie wcześniejsze źródła (klasa, rasa, ścieżka, talent, inna księga).
 function priorSignature(h){return JSON.stringify([h.race,h.subrace,h.className,h.path,h.level,h.startingMastery,h.mbb,h.mbs,h.talents,h.pathBonuses,h.abilityState,h.restrictedPU,h.racialChapter,h.posthumous,h.forge,h.extraBooks,h.skills]);}
 function priorAccess(h,c){
  if(detectingPrior)return null;
  const next=priorSignature(h);if(priorHero===h&&priorSig===next)return priorCache;
  detectingPrior++;
  try{
   const allowed={...WarcraftAbilities.access(h,c,{ignoreSkillBooks:true}).allowed};
   if(h.abilityState?.purchases?.includes('warlock-destruction:1:zaklinanie')||typeof WarcraftForge!=='undefined'&&WarcraftForge.hasGift(h,'Zaklinanie'))allowed.enchanting=[...new Set([...(allowed.enchanting||[]),1,2])];
   priorHero=h;priorSig=next;priorCache=allowed;return allowed;
  }finally{detectingPrior--;}
 }
 function path(path,level,total,books,options={}){const className=options.className||Object.keys(CLASS_PATHS).find(c=>CLASS_PATHS[c].some(p=>p.name===path)),entry=CLASS_PATHS[className]?.find(p=>p.name===path);if(!entry)return;rules.push({id:'path-'+entry.page+'-'+level+'-'+(options.key||books.join('-')),name:path+' · poziom '+level,tag:'Ścieżka',level,total,books,circles:[1,2,3],accessCircles:options.circles||[1,2],grantAccess:true,test:h=>h.className===className&&h.path===path,...options});}
  path('Wojownik Żywiołów',1,3,shaman,{circles:[1]});
   path('Pogromca',1,h=>2+Math.floor(h.level/5),['harpoon']);
   path('Żołnierz Upadłych',22,3,['blood'],{test:h=>WarcraftFallenSoldier.has(h,'Mistrz Krwi'),circles:[1,2]});
 path('Wojownik Żywiołów',17,3,shaman,{chooseBook:true});
  path('Zwojownik',1,4,['inscription']);path('Technologiczna Piechota',1,2,['tinker-general','tinker-fortification'],{circles:[1]});
  for(const [name,book]of [['Pisarskie oświecenie','priest-light'],['Kaligraficzna równowaga','druid-balance'],['Mroczne natchnienie','warlock-affliction']])path('Zwojownik',7,2,[book],{key:'scroll-'+book,circles:[1,2],test:h=>WarcraftScrolls.has(h,name)});
 path('Słońcowierca',1,2,shaman,{circles:[1]});path('Szalony Naukowiec',1,3,['technology'],{only:'project'});
 path('Komandos',1,1,['hunter-marks'],{exclude:['hunter-marks:1:duchowy-strzal']});path('Komandos',3,2,['mage-universal']);
 path('Łowca Cieni',1,3,['hunter-marks'],{only:'active'});path('Strażnik Umarłych',1,2,['necromancy']);path('Dziedzic Starożytnych',1,3,['druid-restoration'],{circles:[1],conditional:true,name:'Opiekun Kolebki · wybór poziomu 1'});
 path('Droga Ziół',1,4,['alchemy']);path('Droga Ziół',19,3,['alchemy'],{circles:[1,2,3]});
 for(const book of ['shaman-air','shaman-earth','shaman-fire'])path('Droga Burzy, Ziemi i Ognia',1,2,[book]);
 path('Grzybomanta',1,2,['fungi']);path('Adept Astromancji',1,2,['mage-arcane']);path('Kaznodzieja Xaviusa',1,2,['warlock-demons']);
 path('Stróż Duchów Dziczy',1,2,['druid-feral'],{only:'form'});path('Stróż Duchów Dziczy',17,3,['druid-feral'],{circles:[1,2,3]});
 path('Mówca Duchów',4,2,['druid-restoration']);
 path('Goblińska Szkoła Szamanizmu',1,2,tinker,{circles:[1]});path('Czarnoksiężnik Czarnego Żniwa',1,4,mage,{circles:[1]});
 path('Prawnik z Piekła Rodem',1,2,['pacts'],{circles:[1],exclude:['pacts:1:duchowe-transakcje']});path('Łamacz Umysłów',1,2,['domination']);
  path('Spaczony Mag',1,3,['warlock-affliction']);path('Dziedzic Tytanów',1,4,['mage-arcane'],{test:h=>h.className==='Mag'&&h.path==='Dziedzic Tytanów'&&!(typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.is(h,'sargeras'))});
 path('Alchemik',6,h=>2+(h.level>=12?1:0)+(h.level>=18?1:0),['alchemy']);path('Alchemik',15,4,['alchemy'],{circles:[1,2,3]});
 path('Technomag',1,2,['tinker-general','tinker-demolition']);path('Technomag',16,2,['technology','tinker-general']);path('Tytaniczna Inżynieria',4,2,['technology'],{only:'project'});
 path('Truciciel',13,3,['alchemy'],{conditional:true,circles:[1,2,3],name:'Truciciel · Wielka Alchemia (wybór poziomu 13)'});
 path('Droga Cieni',7,2,['rogue-assassination'],{conditional:true,circles:[1],name:'Droga Cieni · bonus z Księgą Zabójstwa (poziom 7)'});
 path('Bukanier',1,2,['shaman-air','shaman-water','monk-brew','harpoon'],{chooseBook:true});
 path('Kleryk Kuźni',4,4,['technology'],{only:'project',name:'Inżynier · wybór poziomu 4',test:h=>WarcraftForge.hasPerk(h,'Inżynier')});path('Kleryk Kuźni',9,2,['mage-fire'],{conditional:true,name:'Ogień Kuźni · wybór poziomu 9'});
 path('Kleryk Kuźni',1,2,['enchanting'],{key:'forge-enchanting',name:'Zaklinanie · poznane Wzmocnienie',test:h=>WarcraftForge.hasGift(h,'Zaklinanie')});
 path('Słońcowierca',11,2,['druid-restoration'],{conditional:true,name:'Kapłan Matki Ziemi · wybór poziomu 11'});path('Słońcowierca',11,2,shaman,{conditional:true,chooseBook:true,circles:[2],key:'pasterz',name:'Pasterz Duchów · wybór poziomu 11',test:h=>WarcraftPaths.has(h,'Pasterz Duchów')});path('Mściciel',21,4,['chaos'],{conditional:true});
 path('Przedsiębiorca',17,3,['priest-light'],{conditional:true,choiceLimit:2,circles:[1],name:'Błogosławieństwo Banku Światowego · wybór poziomu 17'});path('Przedsiębiorca',17,2,['rogue-shadows'],{conditional:true,choiceLimit:2,circles:[1],name:'Księga Mistrzostwa Cieni · wybór poziomu 17 (warunek Reputacji)'});
 path('Szef Kuchni',19,3,['alchemy'],{conditional:true,name:'Musimy gotować! · wybór poziomu 19'});path('Kapłan Dzikich Bogów',8,2,['druid-balance','druid-feral','druid-restoration'],{conditional:true,choiceLimit:2,name:'Ścieżka Dzikich Ostępów · wybór poziomu 8'});
 path('Łowca Cieni',13,2,shaman,{conditional:true,circles:[1]});path('Łowca Cieni',13,3,['warlock-affliction'],{conditional:true});
 path('Droga Niebian',9,2,['pal-light','pal-protection','pal-retribution'],{conditional:true,circles:[1],only:'active',name:'Wojownik Złotego Lotosu · wybór poziomu 9'});
 path('Łamacz Zaklęć',9,3,['mage-fire','mage-arcane'],{conditional:true,circles:[1],name:'Znajomość wroga · wybór poziomu 9',test:h=>WarcraftPaths.has(h,'Znajomość wroga')});
  // Księga Modlitw (str. 76): 1+1/15 SPT PU na aktywne zdolności Kręgu I Ksiąg Światła i Dyscypliny Kapłana; od poziomu 18 +2 PU i Krąg II. Wymiana zdolności — 1 h modlitwy (rozliczaj ręcznie).
  path('Obrońca',12,(h,c)=>1+Math.floor(spt(h,c)/15)+(h.level>=18?2:0),['priest-light','priest-discipline'],{only:'active',circles:h=>h.level>=18?[1,2]:[1],name:'Księga Modlitw · wybór poziomu 12',test:h=>WarcraftPaths.has(h,'Księga Modlitw')});
  path('Droga Ziół',13,4,['druid-restoration'],{conditional:true,name:'Naturalny herbalista · wybór poziomu 13'});path('Adept Astromancji',21,5,['mage-arcane','cosmos'],{circles:[1,2,3],test:h=>h.className==='Druid'&&h.path==='Adept Astromancji'&&WarcraftPaths.perks(h).some(p=>p.name==='Objęcia Kosmosu')});
 path('Kaznodzieja Xaviusa',11,3,['warlock-destruction','warlock-affliction'],{conditional:true,name:'Sługa Legionu · wybór poziomu 11'});path('Kaznodzieja Xaviusa',11,3,['priest-shadow'],{conditional:true,name:'Sługa Pustki · wybór poziomu 11'});
 path('Goblińska Szkoła Szamanizmu',3,2,['pacts'],{conditional:true,circles:[1],name:'Aneks do umowy · wybór poziomu 3'});
 path('Czarnoksiężnik Czarnego Żniwa',12,2,['mage-fire','mage-frost','mage-arcane'],{conditional:true,chooseBook:true,circles:[1,2]});
 path('Prawnik z Piekła Rodem',7,3,['pacts'],{conditional:true,circles:[1],name:'Wybór poziomu 7 · warunek co najmniej 40 bazowej Charyzmy (MG)'});
  path('Mag Starszej Drogi',5,4,['shaman-air'],{conditional:true});path('Spaczony Mag',8,3,['warlock-demons'],{conditional:true});path('Dziedzic Tytanów',22,5,['cosmos'],{circles:[1,2,3],test:h=>h.className==='Mag'&&h.path==='Dziedzic Tytanów'&&WarcraftPaths.perks(h).some(p=>p.name==='Wywyższenie Konstelara')});
 path('Alchemik',4,3,['druid-balance',...shaman,'priest-shadow'],{conditional:true,circles:[1]});path('Alchemik',12,2,allBooks.filter(id=>!mage.includes(id)),{conditional:true,grantAccess:false});
 function validate(raw){const purchases=[],seen=new Set(),safe=s=>typeof s==='string'&&s.length<300&&!['__proto__','constructor','prototype'].includes(s);for(const p of (Array.isArray(raw?.purchases)?raw.purchases:[]).slice(0,1500)){if(!p||!safe(p.pool)||!safe(p.ability))continue;const ability=RULE_RELEASE.abilityAliases[p.ability]||p.ability;if(seen.has(ability))continue;seen.add(ability);purchases.push({pool:p.pool,ability});}const choices={};if(raw?.choices&&typeof raw.choices==='object')for(const [key,value]of Object.entries(raw.choices).slice(0,200))if(safe(key)&&A.bookById[value])choices[key]=value;const confirmed=Array.isArray(raw?.confirmed)?[...new Set(raw.confirmed.filter(safe))].slice(0,200):[];return {purchases,choices,confirmed};}
 function register(entries){for(const entry of Array.isArray(entries)?entries:[entries]){if(!entry?.id||rules.some(r=>r.id===entry.id))continue;rules.push(entry);ruleById.set(entry.id,entry);}}
 const engineer='tinker-general:1:zawodowy-inzynier';
 const hasEngineer=h=>h.className==='Majster'||h.className==='Mag'&&h.path==='Technomag'||h.abilityState?.purchases.includes(engineer)&&((h.abilityState.extraBooks||[]).some(token=>token.split('@')[0]==='tinker-general')||rules.some(r=>r.test(h)&&h.level>=r.level&&r.grantAccess&&r.books.includes('tinker-general')&&(!r.conditional||h.restrictedPU?.confirmed?.includes(r.id))));
 const spirit=h=>h.className==='Szaman'&&h.path!=='Kultysta Młota Zmierzchu';
 function available(h,c){
  const out=rules.filter(r=>{
   if(!r.test(h))return false;
   if(r.requiresPrior){const prior=priorAccess(h,c);if(!prior||!prior[r.skillBook]?.length)return false;}
   return true;
  }).map(r=>{const circles=typeof r.circles==='function'?r.circles(h):r.circles;
   return {...r,total:typeof r.total==='function'?r.total(h,c):r.total,circles,accessCircles:typeof r.accessCircles==='function'?r.accessCircles(h):r.accessCircles};});
  // Zakupione rangi są potrzebne tylko dwóm pulom Zaklinacza Bojowego.
  let paid=0;
  if(h.path==='Zaklinacz Bojowy'){
   const rank=WarcraftSkills.definitions.find(d=>d.name==='Mistycyzm');
   if(rank)paid=WarcraftSkills.state(h).skills[rank.id].activeCount;
  }
  const add=(id,name,total,books,options={})=>out.push({id,name,total,books,circles:[1,2,3],accessCircles:options.circles||[1,2],level:1,tag:'Rasowe',grantAccess:true,...options});
  if(['Gnomy','Gobliny'].includes(h.race))add('racial-technology','Inżynieria '+(h.race==='Gnomy'?'Gnomów':'Goblinów'),3,['technology'],{only:'project'});
  if(h.race==='Nocne Elfy'&&h.subrace==='Wysoko Urodzeni')add('racial-tricks','Sztuczki · Wysoko Urodzeni',(h.className==='Mag'||h.path==='Komandos'?3:2)+Math.floor(h.level/5),['mage-universal']);
    if(h.race==='Furbolgi'&&WarcraftPosthumous.enabled(h,'Dar Ursola'))add('racial-ursol','Dar Ursola',2,['shaman-earth','druid-restoration','priest-shadow'],{circles:[1],chooseBook:true});
   if(h.race==='Trolle Zandalari'&&WarcraftRaceChapter.patron(h)==='torga')add('racial-torga','Torga — zdolności aktywne',3,allBooks,{only:'active',grantAccess:false});
  if(hasEngineer(h))add('engineer-technology','Zawodowy Inżynier',3,['technology'],{tag:h.className==='Majster'?'Klasa':'Ścieżka',exclude:['technology:1:majster']});
  if(spirit(h))add('spirit-power','Moc Duchów',3+h.level+(h.path==='Mówca Duchów'?3:0)+(h.path==='Zaklinacz Bojowy'?paid:0),allBooks,{tag:'Klasa',only:'active',grantAccess:false,circles:[1,2,3]});
  if(h.path==='Zaklinacz Bojowy'&&paid)add('mystic-enchanting','Mistyk · wykupione rangi Mistycyzmu',paid,['enchanting'],{tag:'Ścieżka'});
   if(WarcraftTalents.selected(h,5)?.name==='Fachowiec')add('talent-specialist','Fachowiec · Księga Inżynierii (wybór z MG)',2,['technology',...tinker],{tag:'Talent',chooseBook:true,grantAccess:false});
    for(const mastery of WarcraftTalents.shamanMasteries(h).filter(m=>m.pu))add('shaman-mastery-'+mastery.level,'Mistrzostwo Żywiołów: Rozwój · poziom '+mastery.level,mastery.pu,[mastery.book],{tag:'Talent',level:mastery.level,grantAccess:false});
    if(typeof WarcraftTitanPantheon!=='undefined')out.push(...WarcraftTitanPantheon.pools(h));
  return out;
 }
 function pools(h,c){const counts=new Map();return available(h,c).filter(p=>{if(h.level<p.level||p.total<=0)return false;if(!p.conditional)return true;if(!h.restrictedPU?.confirmed?.includes(p.id))return false;const key=p.level,used=counts.get(key)||0;if(used>=(p.choiceLimit||1))return false;counts.set(key,used+1);return true;});}
 function books(h,pool){if(!pool.chooseBook)return pool.books;const chosen=h.restrictedPU?.choices?.[pool.id];return pool.books.includes(chosen)?[chosen]:[];}
 function accepts(h,p,a){return !!a&&a.cost>0&&!a.free&&books(h,p).includes(a.bookId)&&p.circles.includes(a.circle)&&(!p.only||p.only==='active'&&a.kind.includes('aktywna')||p.only==='project'&&a.kind==='projekt'||p.only==='form'&&/^Forma /i.test(a.name))&&!p.exclude?.includes(a.id);}
 const ruleById=new Map();
 for(const rule of rules)if(!ruleById.has(rule.id))ruleById.set(rule.id,rule);
 function allocate(h,granted=new Set(),c){
  const current=pools(h,c),remaining=new Map(current.map(p=>[p.id,p.total]));
  const active=new Set(),byAbility=new Map(),saved=validate(h.restrictedPU);
  const currentById=new Map(),generalPurchases=new Set(h.abilityState?.purchases||[]);
  // find() wybierał pierwszy wpis, nie ostatni. Zachowaj tę kolejność.
  for(const pool of current)if(!currentById.has(pool.id))currentById.set(pool.id,pool);
  for(const purchase of saved.purchases){
   const a=A.byId[purchase.ability],pool=currentById.get(purchase.pool);
   byAbility.set(purchase.ability,{...purchase,poolDefinition:pool,name:pool?.name||ruleById.get(purchase.pool)?.name||purchase.pool});
   if(!a||!pool||!accepts(h,pool,a)||generalPurchases.has(a.id))continue;
   if(granted.has(a.id)){active.add(a.id);continue;}
   const price=WarcraftMageDecisions.purchaseCost(h,a);
   if(remaining.get(pool.id)<price)continue;
   remaining.set(pool.id,Math.round((remaining.get(pool.id)-price)*10000)/10000);
   active.add(a.id);
  }
  return {pools:current,remaining,active,byAbility};
 }
 function freeGrants(h,c){
  const ids=[];
  if(['Gnomy','Gobliny'].includes(h.race)||hasEngineer(h))ids.push('technology:1:majster');
  if(h.path==='Komandos')ids.push('hunter-marks:1:duchowy-strzal');
  if(h.path==='Prawnik z Piekła Rodem')ids.push('pacts:1:duchowe-transakcje');
  const names=h.path==='Droga Ziół'?['Herbalizm']:h.path==='Strażnik Umarłych'?['Kolekcjoner Dusz']:h.path==='Technomag'?['Zawodowy Inżynier','Złom']:['Goblińska Szkoła Szamanizmu','Technologiczna Piechota'].includes(h.path)?['Złom']:[];
  for(const name of names){const a=A.data.abilities.find(a=>a.name===name);if(a)ids.push(a.id);}
  // Rangi 4/5: dostęp do księgi i darmowa zdolność tylko przy braku
  // wcześniejszego dostępu; inaczej pojawia się osobna pula PU.
  const rank=(h,id)=>typeof WarcraftSkillEffects!=='undefined'?WarcraftSkillEffects.rank(h,id):0;
  const conditional=[['tinkering','technology','Majster'],['mysticism','enchanting','Odczarowanie'],['craft','inscription','Odczarowanie'],['riding','riding','Swoboda w siodle']];
  const prior=conditional.some(([skill])=>rank(h,skill)>=4)?priorAccess(h,c):null;
  if(prior)for(const [skill,book,name]of conditional){
   if(rank(h,skill)<4||prior[book]?.length)continue;
   const a=A.data.abilities.find(a=>a.bookId===book&&a.name===name);
   if(a)ids.push(a.id);
  }
  const unique=[...new Set(ids.filter(id=>A.byId[id]))];
  if(WarcraftForge.hasGift(h,'Zaklinanie')){
   const a=A.data.abilities.find(a=>a.bookId==='enchanting'&&a.name==='Odczarowanie');
   if(a)unique.push(a.id);
  }
  return unique;
 }
 return {validate,register,available,pools,books,accepts,allocate,freeGrants,priorAccess,generalReduction:h=>spirit(h)?Math.max(0,h.level-1):0};
})();
