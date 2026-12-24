'use strict';
const WarcraftAbilities=(()=>{
 const data=ABILITY_DATA,byId=Object.fromEntries(data.abilities.map(a=>[a.id,a])),bookById=Object.fromEntries(data.books.map(b=>[b.id,b]));
 if(byId['priest-light:1:skok-wiary'])byId['priest-light:1:skok-wiary'].text=byId['priest-light:1:skok-wiary'].text.replace('można obraż za cel','można obrać za cel');
 function types(a){const text=a.types.join(', '),entries=[];let depth=0,start=0;for(let i=0;i<text.length;i++){if(text[i]==='(')depth++;if(text[i]===')')depth=Math.max(0,depth-1);if(text[i]===','&&depth===0){entries.push(text.slice(start,i));start=i+1;}}entries.push(text.slice(start));return [...new Set(entries.map(t=>t.replace(/\s*\([^)]*\)/g,'').trim()).filter(t=>t&&!/^[\d\s,.)+-]+$/.test(t)))];}
 // Nazwy i wymagania katalogu powtarzają się przy każdym przeliczeniu karty.
 // Ograniczony cache dotyczy tylko czystej normalizacji tekstu, nie stanu postaci.
 const normalizedText=new Map();
 const norm=s=>{
  if(normalizedText.has(s))return normalizedText.get(s);
  const value=s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[„”"'!]/g,'').replace(/\s+/g,' ').trim();
  if(normalizedText.size>=8192)normalizedText.clear();
  normalizedText.set(s,value);return value;
 };
  const fresh=()=>({purchases:[],archivedPurchases:[],pathChoices:[],confirmed:[],extraBooks:[],starting:[],basicPurchases:[],storyExceptions:[]});
 const starts={
  'Wojownik':[['Gniew'],['Heroiczny Cios'],['Triumf']], 'Paladyn':[['Święte Światło','Cios Krzyżowca']], 'Łowca':[['Duchowy Strzał','Cios Mangusty'],['Zwierzęcy Towarzysz']], 'Łotr':[],
  'Kapłan':[['Uzdrowienie','Uderzenie Umysłu'],['Słowo Mocy: Tarcza']], 'Mnich':[['Cios „Gasimy Światło”','Detoks','Ognista Pięść']], 'Druid':[['Orzeźwienie']], 'Szaman':[['Pocisk Błyskawic'],['Moc Duchów']], 'Czarnoksiężnik':[['Pocisk Chaosu','Demoniczny Pocisk']], 'Mag':[['Kula Ognia','Lodowy Pocisk'],['Błysk']], 'Majster':[['Zawodowy Inżynier'],['Złom'],['Genialny Strzał','Cios Techniczny']]
 };
 // Katalog jest już po korektach i grantach Kuźni. Indeks zachowuje pierwsze
 // dopasowanie (jak find), a każda odpowiedź nadal otrzymuje nowe tablice grup.
 const startingCatalog=new Map();
 for(const a of data.abilities){
  const key=a.className+'|'+norm(a.name);
  if(!startingCatalog.has(key))startingCatalog.set(key,a);
 }
 function startingGroups(h){return (starts[h.className]||[]).map(names=>names.map(name=>startingCatalog.get(h.className+'|'+norm(name))).filter(Boolean));}
 // Prekompilowane wzorce wymagań umiejętności i indeks nazw zdolności — budowane raz,
 // zamiast nowego RegExp / pełnego skanu katalogu przy każdym wywołaniu wymagań.
 const skillRequirementRes=WarcraftSkills.definitions.map(def=>[def,new RegExp('[„"]?'+def.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*\\((\\d)\\)[”"]?','gi')]);
 const requirementNameKey=name=>norm(name.replace(/\s*\((?:aktywna|pasywna)\)/gi,'')).replace(/^wskrzszenie$/,'wskrzeszenie');
 const knownAbilityNames=new Map();for(const a of data.abilities){const key=requirementNameKey(a.name);if(!knownAbilityNames.has(key))knownAbilityNames.set(key,a.name);}
 function validate(raw){const out=fresh();for(const key of Object.keys(out))out[key]=Array.isArray(raw?.[key])?[...new Set(raw[key].filter(x=>typeof x==='string').map(x=>x.slice(0,300)).slice(0,1500))]:[];const resolve=id=>{const seen=new Set();while(RULE_RELEASE.abilityAliases[id]&&!seen.has(id)){seen.add(id);id=RULE_RELEASE.abilityAliases[id];}return id;};const purchases=[...new Set([...out.purchases,...out.archivedPurchases].map(resolve))];out.archivedPurchases=purchases.filter(id=>!byId[id]);out.purchases=purchases.filter(id=>byId[id]&&byId[id].cost>0);out.confirmed=out.confirmed.filter(id=>byId[id]);out.storyExceptions=out.storyExceptions.filter(id=>byId[id]);out.extraBooks=out.extraBooks.filter(id=>bookById[id]||/^[a-z-]+@[123]$/.test(id)&&bookById[id.split('@')[0]]);return out;}
 function access(h,c,{ignoreSkillBooks=false}={}){
  const saved=h.abilityState||fresh(),allowed={},sources=[];
  const add=(id,circles,reason)=>{if(!bookById[id])return;allowed[id]=[...new Set([...(allowed[id]||[]),...circles])];sources.push({id,reason});};
   if(WarcraftForge.active(h))add(WarcraftForge.book,[1],'Ścieżka');
   if(WarcraftForge.active(h)&&WarcraftPaths.perks(h).some(p=>norm(p.name)==='ogien kuzni'))add('mage-fire',[1,2],'Ścieżka · Ogień Kuźni (str. 74)');
    for(const specialization of WarcraftTalents.unlockedBooks(h))add(specialization,[3],'Talent specjalizacji · '+(h.className==='Szaman'?'Mistrzostwo Żywiołów / Rozwój (str. 352)':WarcraftTalents.selected(h,10)?.name||'Dar Panteonu (str. 519)'));
  for(const book of data.books)if(book.className===h.className)add(book.id,[1,2],'Klasa');
  const racial={'Gnomy':['technology'],'Gobliny':['technology'],'Pandareni':['cooking'],'Tortollanie':['inscription'],'Zarodnikowce':['fungi']};
   for(const id of racial[h.race]||[])add(id,[1,2],'Rasa');
   if(!ignoreSkillBooks){const skillRanks=WarcraftSkills.state(h).skills;for(const [skill,book]of [['craft','inscription'],['tinkering','technology'],['mysticism','enchanting'],['survival','cooking'],['riding','riding']])if(skillRanks[skill].rank>=4)add(book,[1,2],'Umiejętność podstawowa · '+WarcraftSkills.byId[skill].name+' (4)');}
  if(h.race==='Nocne Elfy'&&norm(h.subrace)==='wysoko urodzeni')add('mage-universal',[1,2],'Podrasa');
  const candidates=(data.paths[h.className+'|'+h.path]||[]).filter(p=>p.level<=h.level);
  const pathRules={
   'Wojownik|Pogromca':[[1,'harpoon']], 'Wojownik|Wojownik Żywiołów':[[1,'shaman-air,shaman-fire,shaman-earth,shaman-water',1]],'Wojownik|Karczemny Awanturnik':[[1,'monk-brew',12,'war-protection']], 'Wojownik|Dziki Barbarzyńca':[[1,'druid-feral',12,'war-protection'],[7,'hunter-beasts']], 'Wojownik|Żołnierz Upadłych':[[1,'death']], 'Wojownik|Zwojownik':[[1,'inscription'],[1,'mage-universal,mage-fire,mage-frost,mage-arcane',1]], 'Wojownik|Technologiczna Piechota':[[1,'tinker-general,tinker-fortification']],
   'Wojownik|Rycerz':[[1,'pal-light,pal-protection,pal-retribution',1]],
   'Paladyn|Słońcowierca':[[1,'shaman-air,shaman-fire,shaman-earth,shaman-water',1]], 'Paladyn|Rycerz Śmierci':[[3,'death',123,'pal-light']], 'Paladyn|Tarczownik':[[1,'shieldbearer',12,'pal-retribution']],
   'Łowca|Wybraniec Dzikich Ostępów':[[1,'druid-balance,druid-restoration',1]],'Łowca|Władca Bestii':[[3,'riding']],'Łowca|Jazda Partyzancka':[[1,'war-arms,riding',12,'hunter-marks']], 'Łowca|Szalony Naukowiec':[[1,'technology']], 'Łowca|Łowca Głów':[[1,'war-fury,war-arms,war-protection',1,'hunter-marks']], 'Łowca|Demoniczny Tropiciel':[[1,'chaos']],
   'Łotr|Truciciel':[[1,'alchemy']], 'Łotr|Przedsiębiorca':[[1,'',12,'rogue-shadows']], 'Łotr|Zwadźca':[[1,'duels',12,'rogue-assassination']], 'Łotr|Komandos':[[1,'hunter-marks'],[3,'mage-universal']], 'Łotr|Bukanier':[[1,'',12,'rogue-shadows']], 'Łotr|Szef Kuchni':[[1,'cooking']],
   'Kapłan|Kapłan Tytanów':[[1,'mage-arcane',12,'priest-shadow']], 'Kapłan|Kapłan Dzikich Bogów':[[1,'druid-balance,druid-feral,druid-restoration',1]], 'Kapłan|Krwawy Apostoł':[[1,'blood',12,'priest-discipline']], 'Kapłan|Łowca Cieni':[[1,'hunter-marks,warlock-affliction',12,'priest-light']], 'Kapłan|Mentalista':[[1,'domination',12,'priest-light']], 'Kapłan|Opiekun Świętych Płomieni':[[1,'mage-fire',12,'priest-shadow']], 'Kapłan|Kapłan Uczty':[[1,'cooking']],
   'Mnich|Droga Ostrza':[[1,'war-arms']], 'Mnich|Droga Cieni':[[1,'rogue-shadows']], 'Mnich|Droga Ziół':[[1,'alchemy'],[19,'alchemy',3]], 'Mnich|Droga Pokoju':[[8,'cooking']], 'Mnich|Droga Burzy, Ziemi i Ognia':[[1,'shaman-air,shaman-earth,shaman-fire']], 'Mnich|Droga Płomienia':[[1,'mage-fire',1]],
   'Druid|Mówca Lasu':[[1,'',12,'druid-feral']], 'Druid|Mieszkaniec Moczarów':[[1,'swamps',12,'druid-balance']], 'Druid|Grzybomanta':[[1,'fungi',12,'druid-balance']], 'Druid|Druid Płomieni':[[1,'mage-fire',12,'druid-restoration']], 'Druid|Adept Astromancji':[[1,'mage-arcane']], 'Druid|Druid Kła':[[1,'shaman-air']], 'Druid|Kaznodzieja Xaviusa':[[1,'warlock-demons',12,'druid-balance']],
   'Szaman|Stróż Duchów Dziczy':[[1,'druid-feral']], 'Szaman|Mędrzec Głębin':[[1,'mage-frost',12,'shaman-fire'],[4,'priest-light,priest-discipline',1]], 'Szaman|Kultysta Młota Zmierzchu':[[1,'twilight',12,'shaman-harmony']], 'Szaman|Mówca Duchów':[[4,'druid-restoration']], 'Szaman|Bagienny Pustelnik':[[1,'swamps',12,'shaman-fire']], 'Szaman|Goblińska Szkoła Szamanizmu':[[1,'tinker-general,tinker-demolition,tinker-support,tinker-fortification',1]],
   'Czarnoksiężnik|Czarnoksiężnik Czarnego Żniwa':[[1,'mage-universal,mage-fire,mage-frost,mage-arcane',1]], 'Czarnoksiężnik|Łowca Demonów':[[1,'chaos',12,'warlock-demons']], 'Czarnoksiężnik|Prawnik z Piekła Rodem':[[1,'pacts',1]], 'Czarnoksiężnik|Czarownik Pustki':[[1,'priest-shadow']], 'Czarnoksiężnik|Łamacz Umysłów':[[1,'domination',12,'warlock-demons']], 'Czarnoksiężnik|Plugawiciel Krwi':[[1,'blood']],
   'Mag|Akolita Kultu Potępionych':[[1,'necromancy',12,'mage-arcane']], 'Mag|Spaczony Mag':[[1,'warlock-affliction',12,'mage-frost']], 'Mag|Magiczne Ostrze':[[1,'rogue-combat']], 'Mag|Alchemik':[[1,'alchemy'],[15,'alchemy',3]], 'Mag|Technomag':[[1,'tinker-general,tinker-demolition']], 'Mag|Piromanta':[[1,'shaman-fire',12,'mage-frost'],[22,'shaman-fire',3]],
   'Majster|Inżynieria Draenei':[[3,'enchanting']], 'Majster|Inżynieria Plagi':[[1,'necromancy',12,'tinker-support']], 'Majster|Inżynieria Płonącego Legionu':[[1,'warlock-destruction,warlock-affliction,warlock-demons',1],[9,'warlock-destruction,warlock-affliction,warlock-demons',2]], 'Majster|Inżynieria Mogu':[[1,'blood',12,'tinker-demolition'],[8,'shaman-air']], 'Majster|Inżynieria Saperska':[[1,'hunter-survival',12,'tinker-support']]
  };
   for(const [level,ids,circles=12,remove='']of pathRules[h.className+'|'+h.path]||[])if(h.level>=level){for(const id of ids.split(',').filter(Boolean))add(id,String(circles).split('').map(Number),'Ścieżka');for(const id of remove.split(','))delete allowed[id];}
    // Tarczownik (str. 473): talent „Tarcza to życie” odblokowuje III krąg Księgi Tarczownika.
    if(typeof WarcraftTarczownik!=='undefined'&&WarcraftTarczownik.circleThree(h))add('shieldbearer',[3],'Talent Tarczownika · Tarcza to życie (str. 473)');
    for(const [id,circles]of WarcraftPaths.rights(h)){if(circles.length)add(id,circles,'Ścieżka');else delete allowed[id];}
    for(const [id,circles]of WarcraftKnight.rights(h))add(id,circles,'Święty Wojownik / Pełne Uświęcenie');
   for(const token of saved.extraBooks){const [id,circle]=token.split('@');add(id,circle?[Number(circle)]:[1,2],'Potwierdzone uprawnienie z rasy / ścieżki / talentu');}
    for(const pool of WarcraftBookPools.pools(h,c))if(pool.grantAccess)for(const id of WarcraftBookPools.books(h,pool))add(id,pool.accessCircles||pool.circles,pool.tag==='Rasowe'?'Rasa':pool.tag==='Ścieżka'?'Ścieżka':pool.tag);
    if(h.level>=10&&allowed.inscription?.length&&!allowed.inscription.includes(3))add('inscription',[3],'Księga Inskrypcji · poziom 10 (str. 430)');
   if(h.className==='Mag'&&h.path==='Magiczne Ostrze'&&WarcraftTalents.selected(h,10)?.name==='Największy Szermierz na całym Azeroth')add('rogue-combat',[3],'Szermierz · talent poziomu 10 (str. 166, 291)');
    if(typeof WarcraftTitanPantheon!=='undefined'){for(const [id,circles]of WarcraftTitanPantheon.rights(h))add(id,circles,'Dar Panteonu (str. 519)');if(WarcraftTitanPantheon.is(h,'sargeras'))delete allowed['mage-arcane'];}
    return {allowed,sources,candidates};
 }
    // Cache per-zdolność w obrębie jednego wywołania domykania. Wymagania
    // niezależne od zbioru posiadanych zdolności cache'ujemy bezwarunkowo,
    // zależne — wraz z rozmiarem zbioru (owned rośnie tylko, więc rozmiar
    // jednoznacznie określa jego zawartość).
    const ownedDependency=new Map();
    const ownedDep=a=>{let v=ownedDependency.get(a.id);if(v===undefined){v=!!(a.limitBreak||a.forgeGift||/\[!nie można wykupić|inne zdolności z księgi Odnowienia|różne zwierzęce formy|zdolności lub talentów typu/i.test(a.requirements||''));ownedDependency.set(a.id,v);}return v;};
    function requirements(a,h,c,owned,opts={}){const cache=opts.cache;if(!cache)return requirementsEval(a,h,c,owned,opts);
      const key=(opts.ignoreStory?'~':'')+a.id,size=ownedDep(a)?owned.size:0;
      const hit=cache.get(key);if(hit&&hit.size===size)return hit.res;
      const res=requirementsEval(a,h,c,owned,opts);cache.set(key,{size,res});return res;}
    function requirementsEval(a,h,c,owned,{ignoreStory=false}={}){
      if(h.race==='Zarodnikowce'&&a.name==='Grzyb z Wnętrza')return {ok:false,unknown:false,reason:'Magia Zarodników: tej zdolności nie można wykupić (str. 50).'};
   if(!ignoreStory&&h.abilityState?.storyExceptions?.includes(a.id)){const automatic=requirements(a,h,c,owned,{ignoreStory:true});return {...automatic,ok:true,overridden:!automatic.ok};}
   if(a.limitBreak&&[...owned].some(id=>id!==a.id&&byId[id]?.limitBreak))return {ok:false,unknown:false,text:'Możesz wykupić tylko jedno Złamanie Limitu.'};
  if(a.forgeGift)return {ok:WarcraftForge.requirements(a,h,c,owned),unknown:false,text:a.requirements};
  let text=a.requirements;if(!text)return {ok:true,unknown:false};const original=text;let ok=true,unknown=false;
  if(/INT\s*>=\s*30[\s\S]*\slub\sINT/i.test(text)){const branches=text.replace(/^\[Brak kosztu PU;\s*Wymagania:\s*/i,'').replace(/\]$/,'').split(/\s+lub\s+/i).map(requirementsText=>requirements({...a,requirements:requirementsText.replace(/\s*\+\s*zdolność/gi,', zdolność')},h,c,owned,{ignoreStory}));return {ok:branches.some(b=>b.ok),unknown:branches.every(b=>b.unknown),text:original};}
     if(/\slub\s+[„"]/.test(text)){const body=text.replace(/^\[?(?:Brak kosztu PU;\s*)?Wymagania:?\s*/i,'').replace(/\]$/,''),parts=body.split(/\s+lub\s+/i),comma=parts[0].lastIndexOf(','),prefix=comma>=0?parts[0].slice(0,comma+1):'';const branches=parts.map((part,i)=>requirements({...a,requirements:(i?prefix:'')+part},h,c,owned,{ignoreStory}));return {ok:branches.some(b=>b.ok),unknown:branches.every(b=>b.unknown),text:original};}
   text=text.replace(/(>=|>\/=|≥|>)\s*(\d+)\s*(SPT|INT|STR|AGY|CHA|STA|PER|WS|BS)/g,'$3 $1 $2').replace(/poziom\s*(?:>=|>\/=|≥)\s*/gi,'poziom ');
  // Źródła (pochodzenia/talenty) i indeksy nazw są budowane leniwie — większość
  // wymagań to same bramy atrybutów/poziomu/umiejętności, które ich nie dotykają.
  const nameKey=name=>norm(name.replace(/\s*\((?:aktywna|pasywna)\)/gi,'')).replace(/^wskrzszenie$/,'wskrzeszenie');
  let sourceList=null,sourceKeys=null,ownedKeysRef=null,ownedKeysSize=-1,ownedKeys=null;
  const sources=()=>sourceList??(sourceList=WarcraftSourceAbilities.owned(h));
  const sourceKeySet=()=>sourceKeys??(sourceKeys=new Set(sources().map(a=>nameKey(a.name))));
  const has=name=>{if(ownedKeysRef!==owned||ownedKeysSize!==owned.size||!ownedKeys){ownedKeysRef=owned;ownedKeysSize=owned.size;ownedKeys=new Set();for(const id of owned){const a2=byId[id];if(a2)ownedKeys.add(nameKey(a2.name));}}return ownedKeys.has(nameKey(name))||sourceKeySet().has(nameKey(name));};
  const known=name=>knownAbilityNames.has(nameKey(name))||sourceKeySet().has(nameKey(name));
   text=text.replace(/\[!nie można wykupić[^\]]*\]/gi,block=>{const names=[...block.matchAll(/„([^”]+)”/g)].map(m=>m[1]);if(names.length&&names.every(has))ok=false;if(!names.length||!/^\[!nie można wykupić, jeśli wykupiono „[^”]+”!?\]$/i.test(block))unknown=true;return '';});
  text=text.replace(/(?:SPT|INT|STR|AGY|CHA|STA|PER|WS|BS)(?:\s*\+\s*(?:SPT|INT|STR|AGY|CHA|STA|PER|WS|BS))*\s*(?:>=|>\/=|>\s*=|≥|>)\s*\d+/g,part=>{const split=part.match(/^(.*?)\s*(>=|>\/=|>\s*=|≥|>)\s*(\d+)$/);const value=split[1].match(/SPT|INT|STR|AGY|CHA|STA|PER|WS|BS/g).reduce((s,k)=>s+c.a[k],0);if(split[2]==='>'?value<=Number(split[3]):value<Number(split[3]))ok=false;return '';});
  text=text.replace(/poziom(?: postaci)?\s*:?\s*(\d+)/gi,(_,n)=>{if(h.level<Number(n))ok=false;return '';});
  text=text.replace(/(\d+) PU wydane na zdolności z księgi Cienia/gi,(_,n)=>{const spent=(h.abilityState?.purchases||[]).reduce((sum,id)=>sum+(byId[id]?.bookId==='priest-shadow'?byId[id].cost:0),0);if(spent<Number(n))ok=false;return '';});
  text=text.replace(/(\d+) inne zdolności z księgi Odnowienia/gi,(_,n)=>{if([...owned].filter(id=>id!==a.id&&byId[id]?.bookId==='druid-restoration').length<Number(n))ok=false;return '';});
  text=text.replace(/wykupione przynajmniej (\d+) różne zwierzęce formy/gi,(_,n)=>{if([...owned].filter(id=>byId[id]?.bookId==='druid-feral'&&/^Forma /i.test(byId[id]?.name||'')).length<Number(n))ok=false;return '';});
  for(const [def,re] of skillRequirementRes){text=text.replace(re,(_,n)=>{if(c.skillState.skills[def.id].rank<Number(n))ok=false;return '';});}
   text=text.replace(/posiadanie co najmniej (\d+) zdolności lub talentów typu „([^”]+)”/gi,(_,n,type)=>{const count=[...new Map([...owned].map(id=>byId[id]).filter(Boolean).concat(sources()).map(a=>[a.id,a])).values()].filter(a=>a.types?.some(t=>norm(t)===norm(type))||new RegExp('Typ:[^\\n]*'+type,'i').test(a.text||'')).length;if(count<Number(n))ok=false;return '';});
   // Nazwy wymagań występują także bez słowa „zdolność” (np. Łańcuch Błyskawic).
   // Tolerujemy brak zamykającego cudzysłowu przed średnikiem/końcem wpisu PDF.
   text=text.replace(/[„“"]([^”";\]\n]+)(?:[”"]|(?=[;\]\n]|$))/g,(_,name)=>{const knownName=known(name);if(knownName){if(!has(name))ok=false;}else unknown=true;return '';});
  text=text.replace(/\[|\]|Brak kosztu PU|Wymagania|umiejętności|umiejętność|podstawowa|bitewna|zaawansowana|zdolności|zdolność|posiadanie|opanowanie|poziom|oraz| i |[:;,\s]/gi,'');
  if(text.length)unknown=true;
  if(unknown&&!h.abilityState?.confirmed.includes(a.id))ok=false;
  return {ok,unknown,text:original};
 }
  let renderSnapshot=null;
  function withRenderSnapshot(h,c,render){
    const previous=renderSnapshot;renderSnapshot={h,c,states:new Map()};
    try{return render();}finally{renderSnapshot=previous;}
  }
  function state(h,c,{ignoreGrimoire=false}={}){
    const snapshot=renderSnapshot;
    if(snapshot&&snapshot.h===h&&snapshot.c===c){
      if(!snapshot.states.has(ignoreGrimoire))snapshot.states.set(ignoreGrimoire,computeState(h,c,{ignoreGrimoire}));
      return snapshot.states.get(ignoreGrimoire);
    }
    return computeState(h,c,{ignoreGrimoire});
  }
  function computeState(h,c,{ignoreGrimoire=false}={}){
    const saved=h.abilityState||fresh(),rights=access(h,c),dragonKnowledge=WarcraftDragonChampion.knowledge(h,c);for(const book of dragonKnowledge.books){rights.allowed[book]=[...new Set([...(rights.allowed[book]||[]),1])];rights.sources.push({id:book,reason:'Uderzenie Aspektu — osobna pula zdolności INT/5 − 3, bez PU'});}
  // Sprawdzenia per-tytan/per-talent wynoszone poza predykat: is()/selected()
  // walidują stan przy każdym wywołaniu, a domykanie odpytuje dostęp tysiące razy.
  const sargerasBlocked=typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.is(h,'sargeras');
  const bladeTalent=h.className==='Mag'&&h.path==='Magiczne Ostrze'&&WarcraftTalents.selected(h,10)?.name==='Największy Szermierz na całym Azeroth';
  const available=a=>!(sargerasBlocked&&a.bookId==='mage-arcane')&&(saved.storyExceptions?.includes(a.id)||rights.allowed[a.bookId]?.includes(a.circle)||(a.id==='rogue-shadows:2:zabojcza-kombinacja'&&bladeTalent)),purchased=new Set([...saved.purchases,...dragonKnowledge.selected]),owned=new Set(),granted=new Set();
    // Jawny grant jest wyjątkiem dostępu do konkretnej zdolności, nie całej księgi.
     for(const id of WarcraftPathBonuses.grants(h)){const a=byId[id];if(a){owned.add(id);granted.add(id);}}
     for(const id of WarcraftRaceChapter.grants(h)){if(byId[id]){owned.add(id);granted.add(id);}}
     for(const id of WarcraftForge.owned(h,c)){owned.add(id);granted.add(id);}
      for(const id of WarcraftWarrior.grants(h)){owned.add(id);granted.add(id);}
      if(typeof WarcraftMech!=='undefined')for(const id of WarcraftMech.abilityGrants(h)){const a=byId[id];if(a){owned.add(id);granted.add(id);}}
      const knightGifts=new Set(WarcraftKnight.gifts(h));for(const id of knightGifts)granted.add(id);
      if(typeof WarcraftTitanPantheon!=='undefined')for(const id of WarcraftTitanPantheon.grants(h)){owned.add(id);granted.add(id);}
    if(h.className==='Mag'&&h.path==='Magiczne Ostrze'&&WarcraftTalents.selected(h,10)?.name==='Największy Szermierz na całym Azeroth'){owned.add('rogue-shadows:2:zabojcza-kombinacja');granted.add('rogue-shadows:2:zabojcza-kombinacja');}
    for(const id of WarcraftBookPools.freeGrants(h,c)){const a=byId[id];if(a&&available(a)){owned.add(id);granted.add(id);}}
   for(const group of startingGroups(h)){const a=group.length===1?group[0]:group.find(a=>saved.starting?.includes(a.id));if(a&&available(a)){owned.add(a.id);granted.add(a.id);}}
   const restricted=WarcraftBookPools.allocate(h,granted,c);for(const id of restricted.byAbility.keys())if(byId[id])purchased.add(id);
   // Dependency closure: automatic grants depend on already active prerequisites.
   const grimoireIds=new Set(ignoreGrimoire?[]:WarcraftGrimoire.selectedIds(h));
   const savedPurchases=new Set(saved.purchases);
   // Kandydaci domykania są stali w obrębie wywołania — filtrujemy raz, nie w każdej próbie.
   const closureCandidates=data.abilities.filter(a=>a.free||knightGifts.has(a.id)||savedPurchases.has(a.id)||restricted.active.has(a.id)||grimoireIds.has(a.id)||dragonKnowledge.eligible.has(a.id));
   const reqCache=new Map();
   for(let pass=0;pass<=data.abilities.length;pass++){let changed=false;
     if(owned.has('warlock-destruction:1:zaklinanie')){
      if(!rights.allowed.enchanting?.includes(2)){rights.allowed.enchanting=[...new Set([...(rights.allowed.enchanting||[]),1,2])];rights.sources.push({id:'enchanting',reason:'Zaklinanie · Księga Zniszczenia (str. 355)'});changed=true;}
      const disenchant=data.abilities.find(a=>a.bookId==='enchanting'&&a.name==='Odczarowanie');if(disenchant&&!owned.has(disenchant.id)){owned.add(disenchant.id);granted.add(disenchant.id);changed=true;}
     }
    for(const a of closureCandidates)if(!owned.has(a.id)&&available(a)&&requirements(a,h,c,owned,{cache:reqCache}).ok){owned.add(a.id);changed=true;}if(!changed)break;
    }
    // Aktywna forma nie traci samej siebie po wyłączeniu premii wyposażenia,
    // które mogły wcześniej spełniać wymagania wejścia (np. Forma Jelenia).
    const currentForm=WarcraftTransformations.current(h);if(currentForm&&byId[currentForm.id])owned.add(currentForm.id);
    const basicPurchases=new Set((saved.basicPurchases||[]).filter(id=>purchased.has(id)&&byId[id]?.bookId==='cooking'));
   let spent=0,spentBasic=0;
   // Iteruj po oryginalnej tablicy: walidacja usuwa duplikaty, ale samo
   // obliczenie nadal zachowuje dotychczasowe sumowanie surowych zakupów.
   for(const id of saved.purchases){
    if(granted.has(id))continue;
    const cost=WarcraftMageDecisions.purchaseCost(h,byId[id]);
    if(basicPurchases.has(id))spentBasic+=cost;else spent+=cost;
   }
   const grimoire=new Set([...grimoireIds].filter(id=>owned.has(id)&&!savedPurchases.has(id)&&!restricted.active.has(id)&&!granted.has(id)&&!byId[id].free));
   return {owned,purchased,granted,spent,spentBasic,basicPurchases,restricted,grimoire,...rights,available,dragonKnowledge};
 }
   // Plan liczony na kopii: anulowanie dialogu nie może zmieniać danych ani historii.
   function professionChangePlan(h,field,value,calculate){
    const before=state(h,calculate(h)),after=JSON.parse(JSON.stringify(h));
    after[field]=value;if(field==='className')after.path='';
    after.abilityState=validate(after.abilityState);after.restrictedPU=WarcraftBookPools.validate(after.restrictedPU);after.abilityHistory||={};
    const original=validate(h.abilityState),restricted=WarcraftBookPools.validate(h.restrictedPU),removed=new Set();
    // Usunięcie jednego zakupu może odebrać wymagania kolejnemu lub dostęp do księgi.
    const limit=original.purchases.length+restricted.purchases.length+1;
    for(let pass=0;pass<limit;pass++){
      const current=state(after,calculate(after)),lost=new Set(after.abilityState.purchases.filter(id=>!current.available(byId[id])||!current.owned.has(id)));
      for(const p of after.restrictedPU.purchases)if(byId[p.ability]&&(!current.available(byId[p.ability])||!current.owned.has(p.ability)||!current.restricted.active.has(p.ability)))lost.add(p.ability);
      if(!lost.size)break;for(const id of lost)removed.add(id);
      after.abilityState.purchases=after.abilityState.purchases.filter(id=>!lost.has(id));after.abilityState.basicPurchases=after.abilityState.basicPurchases.filter(id=>!lost.has(id));
      after.restrictedPU.purchases=after.restrictedPU.purchases.filter(p=>!lost.has(p.ability));
    }
    const final=state(after,calculate(after)),refund={general:0,basic:0,restricted:{}},poolNames={};
    for(const id of original.purchases)if(removed.has(id)&&!before.granted.has(id))refund[original.basicPurchases.includes(id)?'basic':'general']+=WarcraftMageDecisions.purchaseCost(h,byId[id]);
    for(const p of restricted.purchases)if(removed.has(p.ability)&&before.restricted.active.has(p.ability)&&!before.granted.has(p.ability)&&!original.purchases.includes(p.ability)){refund.restricted[p.pool]=(refund.restricted[p.pool]||0)+WarcraftMageDecisions.purchaseCost(h,byId[p.ability]);poolNames[p.pool]=before.restricted.byAbility.get(p.ability)?.name;}
    for(const id of removed)if(!final.owned.has(id))delete after.abilityHistory[id];
    return {after,removed:[...removed],refund,poolNames,hasPurchases:!!(original.purchases.length||restricted.purchases.length)};
   }
   function registerBook(book){if(book&&book.id&&!bookById[book.id]){data.books.push(book);bookById[book.id]=book;}}
   function register(entries){for(const a of Array.isArray(entries)?entries:[entries]){if(!a?.id||byId[a.id])continue;data.abilities.push(a);byId[a.id]=a;}}
  return {data,byId,bookById,norm,fresh,validate,access,requirements,state,withRenderSnapshot,startingGroups,types,professionChangePlan,register,registerBook};
})();
