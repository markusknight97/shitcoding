'use strict';
// Opisy są kompletne; automatykę ograniczamy do jawnych, stałych reguł.
// Zdarzeń przy stole, zadań i efektów czasowych nie zamieniamy na stałe premie.
const WarcraftPaths=(()=>{
 const attrs=['STR','AGY','STA','INT','SPT','CHA','PER','WS','BS'],feast='Kapłan|Kapłan Uczty';
 const norm=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[„”"“”'!]/g,'').replace(/\s+/g,' ').trim();
 const key=h=>h.className+'|'+h.path,entry=h=>PATH_DATA[key(h)]||null;
  const named={
   'Wojownik|Pieśniarz Bitewny':{'Ciężka muzyka, nie pancerz':{skills:{performance:2}}},
  'Wojownik|Rycerz':{'Giermek':{attributes:{SPT:5},skills:{concentration:1}},'Samotna walka':{attributes:{STA:4}},'Duma Komandora':{attributes:{CHA:4}}},
   'Wojownik|Pogromca':{'Wilk Morski':{skills:{swimming:1,sailing:1}},'Okrzyk Pogromcy':{attributes:{CHA:5}},'Bez litości!':{skills:{mbs:3}}},
   'Wojownik|Kowal Wojenny':{'Zaklęty arsenał':{attributes:{INT:4}},'Oleje na bronie':{attributes:{INT:5}},'Pas na narzędzia':{stats:{load:5}}},
    'Wojownik|Żołnierz Upadłych':{'Kontrola Posoki':{attributes:{SPT:4}}},
    'Wojownik|Zwojownik':{'Pisarskie oświecenie':{attributes:{SPT:2}},'Kaligraficzna równowaga':{attributes:{STA:2}},'Mroczne natchnienie':{attributes:{INT:2}}},
   'Wojownik|Gladiator':{'Zawodowiec':{attributes:{STR:4},skills:{parry:2}},'Niewolnik':{attributes:{STA:4},skills:{endurance:2}},'Awanturnik':{attributes:{CHA:6},skills:{martial:2}}},
   'Wojownik|Berserker':{'Zmniejsza współczynnik doświadczenia o 10%.':{stats:{xpRate:-10}}},
  'Paladyn|Łamacz Zaklęć':{'Łowca Magów':{attributes:{PER:5},skills:{aura:2}},'Błyskawiczna Ochrona przed Magią':{attributes:{INT:4}},'Nieprzenikniona Ochrona':{stats:{resist:1}}},
  'Paladyn|Kleryk Kuźni':{'Walka oburącz':{attributes:{WS:3}}},
  'Paladyn|Słońcowierca':{'Dzielna Dusza':{stats:{courage:20}},'Bezinteresowność':{attributes:{SPT:5}},'Słoneczny Ruch':{attributes:{PER:5}}},
  'Paladyn|Rycerz Śmierci':{'Upadły':{attributes:{STR:3,STA:3,SPT:3}},'Moc Krwi':{stats:{crit:4}}},
  'Paladyn|Rycerz Srebrnej Dłoni':{'Błogosławieni Pokorni':{attributes:Object.fromEntries(attrs.map(k=>[k,-1]))},'Wiara nad nauką':{stats:{xpRate:-5}},'Ciężar Sprawiedliwości':{stats:{armor:-1}}},
  'Łowca|Łowca Grubego Zwierza':{'Treser':{attributes:{CHA:3}},'Myśliwy':{attributes:{PER:3},skills:{search:1}},'Poszukiwacz Przygód':{attributes:{AGY:3},skills:{world:1}},'Pustelnik':{attributes:{SPT:3},skills:{concentration:1}}},
  'Łowca|Władca Bestii':{'Treser':{attributes:{CHA:4}},'Myśliwy':{attributes:{PER:4},skills:{search:1}},'Poszukiwacz Przygód':{attributes:{AGY:4},skills:{world:1}},'Pustelnik':{attributes:{SPT:4},skills:{concentration:1}},'Adept jeździectwa':{skills:{riding:2}}},
  'Łowca|Jazda Partyzancka':{'Dosiadanie Przyjaciela':{skills:{riding:2}}},
  'Łowca|Treser Cyrkowy':{'Profesjonalna tresura':{skills:{sleight:2,performance:2}}},
  'Łotr|Zawodowiec':{'Wszechstronny':{attributes:{WS:5,BS:5}}},
  'Łotr|Truciciel':{'Wytrwały Zielarz':{attributes:{INT:3}}},
  'Łotr|Komandos':{'Pełna Skuteczność w walce w zwarciu':{attributes:{WS:10}}},
  'Mag|Magiczne Ostrze':{'Pancerze Lekkie':{stats:{energy:-4}},'Gotowe znaki':{stats:{preparation:1}}},
  'Kapłan|Kultysta Przedwiecznych Bogów':{'Pierwsze Wizje':{attributes:{SPT:5}}},
  'Kapłan|Dziedzic Starożytnych':{'Plaga Krwi':{attributes:{STA:3}},'Straż Obelisku Słońca':{attributes:{CHA:4,STA:4}},'Kroniki Obelisku Księżyca':{attributes:{INT:6,SPT:3}}},
  'Mnich|Droga Równowagi':{'Pustelnik':{attributes:{STA:5},skills:{survival:1}},'Pielgrzym':{attributes:{AGY:5},skills:{world:1}},'Zakonnik':{attributes:{SPT:5},skills:{concentration:1}}},
  'Mnich|Droga Ziół':{'Znawca roślin':{skills:{medicine:2,survival:1}}},
  'Mnich|Droga Burzy, Ziemi i Ognia':{'Rozsądek mędrca':{attributes:{INT:10}}},
  'Druid|Nauki Cenariusa':{'Druid Pazura':{attributes:{STA:4}},'Druid Szponu':{attributes:{PER:5}},'Druid Księżyca':{attributes:{SPT:4}}},
  'Druid|Dinomanta':{'Akolita Loa':{attributes:{CHA:4,SPT:4,INT:4}}},
  'Druid|Grzybomanta':{'Arcygrzybnia':{attributes:{STA:4},stats:{resist:2}}},
  'Szaman|Kultysta Młota Zmierzchu':{'Dziedzictwo Cho’Galla':{attributes:{WS:5}}},
  'Czarnoksiężnik|Czarnoksiężnik Czarnego Żniwa':{'Perfekcyjne Przygotowanie':{attributes:{CHA:5},stats:{preparation:1}},'Bezpiecznie kroczący w mrok':{stats:{resist:2}}},
  'Czarnoksiężnik|Służebnik Legionu':{'Dary Otchłani':{attributes:{INT:4},stats:{hp:2}}},
  'Czarnoksiężnik|Nekrolita':{'Nekromanta Legionu':{attributes:{STA:2,INT:3,SPT:3}},'Rycerz Zagłady':{attributes:{WS:4,STR:4,STA:4}}},
  'Czarnoksiężnik|Łowca Demonów':{'Łowca Czarnoksiężników':{stats:{resist:2}}},
  'Majster|Tytaniczna Inżynieria':{'Wyczucie żył magii':{attributes:{SPT:2,INT:2},skills:{aura:1}}},
  'Majster|Inżynieria Płonącego Legionu':{'Technologia z kosmosu':{attributes:{INT:3},skills:{magic:1}}},
  'Majster|Inżynieria Mogu':{'Tytaniczna Inspiracja':{skills:{mysticism:1}}}
 };
 const targets={
  'zycia':'hp','maksymalnego zycia':'hp','maksymalne punkty zycia':'hp','energii':'energy','maksymalnej energii':'energy','kondycji':'stamina',
  'punkt przygotowania':'preparation','punkty przygotowania':'preparation','punktow przygotowania':'preparation',
  'punkt przeznaczenia':'fate','punkty przeznaczenia':'fate','odpornosci na magie':'resist','pancerza':'armor',
  'odwagi':'courage','do odwagi':'courage','maksymalnego obciazenia':'load',
  '% wspolczynnika doswiadczenia':'xpRate','% wspolczynnik doswiadczenia':'xpRate','% do szansy na trafienie krytyczne':'crit'
 };
 function numeric(text){
  const out={attributes:{},stats:{},attributeChoices:[]};
  if(!/^[+−-]\s*\d/.test(text))return out;
  // Każdy element musi stanowić samodzielny, liczbowy bonus. Nic z dalszego opisu.
  for(const part of text.replace(/−/g,'-').replace(/[.,]+$/,'').split(/,\s*(?=[+\-])/)){
   const alternatives=part.split(/\s+lub\s+/i);
   if(alternatives.length>1&&alternatives.every(s=>/^[+-]\s*\d+\s+(STR|AGY|STA|INT|SPT|CHA|PER|WS|BS)$/.test(s.trim()))){out.attributeChoices.push(alternatives.map(s=>{const m=s.trim().match(/^([+-]\s*\d+)\s+(\w+)$/);return {key:m[2],amount:Number(m[1].replace(/\s/g,''))};}));continue;}
   const m=part.trim().match(/^([+-]\s*\d+)\s*(.*?)\s*$/);if(!m)continue;
   const amount=Number(m[1].replace(/\s/g,'')),target=m[2];
   if(attrs.includes(target)){out.attributes[target]=(out.attributes[target]||0)+amount;continue;}
   if(/^(?:do )?wszystkich cech$/i.test(target)){for(const k of attrs)out.attributes[k]=(out.attributes[k]||0)+amount;continue;}
   if(/wybran.*cech/i.test(target)){const count=target.match(/(?:do\s+)?(3|trzech|dwóch|2)\s+wybran/i),n=count?(/3|trzech/.test(count[1])?3:2):1;for(let i=0;i<n;i++)out.attributeChoices.push(attrs.map(key=>({key,amount})));continue;}
   const stat=targets[norm(target)];if(stat)out.stats[stat]=(out.stats[stat]||0)+amount;
  }return out;
 }
  function definition(h,p){
     const a=numeric(p.text),b=named[key(h)]?.[p.name]||{},skills={...b.skills};
     // Mądrość Tyra „Niezachwianie” (str. 72): +12 SPT od razu po wyborze.
     if(h.level>=22&&p.id==='p71-l22-5-1'&&key(h)==='Paladyn|Rycerz Srebrnej Dłoni'&&saved(h).tyraWisdom==='niezachwianie')a.attributes.SPT=(a.attributes.SPT||0)+12;
     if(['Wojownik|Wojownik Żywiołów','Wojownik|Karczemny Awanturnik'].includes(key(h)))delete a.stats.energy;
    if(key(h)==='Wojownik|Berserker'&&p.name==='Ramiona ponad bronie'&&WarcraftBerserker.unarmed(h))for(const k of attrs)a.attributes[k]=1+Math.floor(h.level/5);
   if(key(h)==='Wojownik|Pieśniarz Bitewny'&&p.name==='Godna Prezencja'&&!['head','torso','arms','legs'].some(slot=>h.armorPieces?.[slot]?.type==='light'))a.attributes.CHA=10;
  if(/^Otrzymujesz (?:umiejętno|[„“]?Sztuka Przetrwania)/i.test(p.text)){
   const text=norm(p.text).replace(/koncentacja/g,'koncentracja');
   for(const d of WarcraftSkills.definitions){const name=norm(d.name),pos=text.indexOf(name+' (');if(pos<0)continue;const ranks=text.slice(pos+name.length).match(/^ \(([1-5](?:\s*(?:i|,)\s*[1-5])*)\)/);if(ranks)skills[d.id]=Math.max(...ranks[1].match(/[1-5]/g).map(Number));}
  }
  return WarcraftDragonChampion.definition(h,p,{...a,attributes:{...a.attributes,...b.attributes},stats:{...a.stats,...b.stats},skills});
 }
 const giftCache=new Map();
 function resolveGift(gift){const [name,book]=Array.isArray(gift)?gift:[gift],n=s=>norm(s).replace(/\s*\((?:pasywna|aktywna)\)$/,'');
  // resolveGift jest czystą funkcją nazwy/księgi — wyniki trzymamy w cache,
  // bo grants() wywołuje ją dla każdego talentu przy każdym przeliczeniu karty.
  const cacheKey=(book?book+'|':'')+name;let cached=giftCache.get(cacheKey);if(cached!==undefined)return cached;
  const matches=ABILITY_DATA.abilities.filter(a=>n(a.name)===n(name)&&(!book||a.bookId===book)&&a.id!=='tinker-general:1:zlom-aktywna');cached=matches.length===1?matches[0].id:null;giftCache.set(cacheKey,cached);return cached;}
  function grants(h){return [...new Set([...perks(h).flatMap(p=>(PATH_GRANTS[key(h)]?.[p.name]||[]).map(resolveGift)).filter(Boolean),...WarcraftFallenSoldier.grants(h),pasterzGift(h),...(typeof WarcraftTarczownik!=='undefined'?WarcraftTarczownik.grants(h):[]),...(typeof WarcraftWybraniec!=='undefined'?WarcraftWybraniec.gifts(h):[])].filter(Boolean))];}
  // Pasterz Duchów (str. 75): darmowa zdolność Kręgu II Księgi Żywiołów wybranej w puli PU („path-75-11-pasterz”).
  function pasterzGift(h){if(key(h)!=='Paladyn|Słońcowierca'||!has(h,'Pasterz Duchów'))return null;
   const book=h.restrictedPU?.choices?.['path-75-11-pasterz'],gift=saved(h).duchGift;
   if(!book||!gift)return null;return WarcraftBookPools.accepts(h,{id:'path-75-11-pasterz',books:[book],circles:[2],chooseBook:true},ABILITY_DATA.abilities.find(a=>a.id===gift))?gift:null;}
 function validatePath(k,p,source){
   const saved={choices:{},attributes:{}};
   if(p.branches?.includes(source.branch))saved.branch=source.branch;
   if(k==='Paladyn|Smoczy Czempion'&&['red','green','bronze','blue','black'].includes(source.flight))saved.flight=source.flight;
    if(k==='Paladyn|Smoczy Czempion')Object.assign(saved,WarcraftDragonChampion.validateSaved(source));
     if(k==='Wojownik|Rycerz')Object.assign(saved,WarcraftKnight.validate(source));
     if(['Wojownik|Pogromca','Wojownik|Karczemny Awanturnik'].includes(k)&&source.furtherItem===true)saved.furtherItem=true;
     if(k==='Wojownik|Kowal Wojenny'&&source.smithTools===true)saved.smithTools=true;
       if(k==='Wojownik|Kowal Wojenny'&&Number.isInteger(source.smithSpent)&&source.smithSpent>=0&&source.smithSpent<=1000000)saved.smithSpent=source.smithSpent;
       if(k==='Wojownik|Żołnierz Upadłych')Object.assign(saved,WarcraftFallenSoldier.validate(source));
      // Mądrość Tyra (str. 72): zapis wyboru z nagrody zadania „Poszukiwanie Srebrnej Dłoni”, tylko przy wybranym perku pytaniowym i poziomie 22+.
      if(k==='Paladyn|Rycerz Śmierci'&&typeof WarcraftDeathKnight!=='undefined')Object.assign(saved,WarcraftDeathKnight.validate(source));
      if(k==='Paladyn|Tarczownik'&&typeof WarcraftTarczownik!=='undefined')Object.assign(saved,WarcraftTarczownik.validate(source));
      if(k==='Łowca|Wybraniec Dzikich Ostępów'&&typeof WarcraftWybraniec!=='undefined')Object.assign(saved,WarcraftWybraniec.validate(source));
      if(k==='Paladyn|Rycerz Srebrnej Dłoni'){const ch=source.choices?.['l22-5'],quest=Array.isArray(ch)?ch.includes('p71-l22-5-1'):ch==='p71-l22-5-1';if(quest&&['odwaga','poswiecenie','niezachwianie','swiatlo'].includes(source.tyraWisdom))saved.tyraWisdom=source.tyraWisdom;}
     // Pasterz Duchów (str. 75): wybrana darmowa zdolność Kręgu II Ksiąg Żywiołów Szamana.
     if(k==='Paladyn|Słońcowierca'){const gift=typeof source.duchGift==='string'?source.duchGift:'',a=ABILITY_DATA.abilities.find(a=>a.id===gift);saved.duchGift=a&&a.circle===2&&['shaman-air','shaman-fire','shaman-earth','shaman-water'].includes(a.bookId)?gift:'';}
   for(const m of p.milestones)if(m.choose){const raw=source.choices?.[m.id];if(!raw)continue;const values=Array.isArray(raw)?raw:[raw],seen=new Set();
    // Obrońca (str. 76): podmiana rasowa poziomu 1 zapisuje perk z kamienia poziomu 7.
    const pool=k==='Paladyn|Obrońca'&&m.id==='l1-0'?[...m.perks,...(p.milestones.find(x=>x.id==='l7-2')?.perks||[])]:k==='Paladyn|Obrońca'&&m.id==='l7-2'?m.perks.filter(a=>!(source.choices?.['l1-0']||[]).includes(a.id)):m.perks;
    saved.choices[m.id]=Array.from({length:m.choose},(_,i)=>{const id=values[i];if(typeof id!=='string'||seen.has(id)||!pool.some(a=>a.id===id)||m.fixed?.includes(id))return '';seen.add(id);return id;});}
   for(const m of p.milestones)for(const perk of m.perks){const choices=numeric(perk.text).attributeChoices,values=source.attributes?.[perk.id],seen=new Set();if(choices.length)saved.attributes[perk.id]=choices.map((options,i)=>{const value=values?.[i];if(!options.some(o=>o.key===value)||seen.has(value))return '';seen.add(value);return value;});}
   return saved;
 }
 function validate(raw){
  const out={};for(const [k,p]of Object.entries(PATH_DATA)){
   if(k===feast||!raw?.[k]||typeof raw[k]!=='object')continue;
   out[k]=validatePath(k,p,raw[k]);
  }return out;
 }
 function saved(h){
  const k=key(h),source=h.pathBonuses?.[k];
  return k!==feast&&Object.hasOwn(PATH_DATA,k)&&source&&typeof source==='object'
   ?validatePath(k,PATH_DATA[k],source):{choices:{},attributes:{}};
 }
 function conditional(h,m,p,values,path){
  const condition=p.name.match(/\[([^\]]+)\]/)?.[1];if(!condition)return false;
  const n=s=>norm(s).replace(/specjalizacja(?: w)?(?: magii)?\s*:?\s*/g,'').replace(/mistrzostwo zywiolu\s*:?\s*/g,'');
  const wanted=n(condition),talent=WarcraftTalents.selected(h,10);
  const selected=[talent?.name||'',...Object.values(values.choices).flat().map(id=>path.milestones.flatMap(m=>m.perks).find(p=>p.id===id)?.name||'')];
  if(m.intro.includes('Mistrzostwa Żywiołów'))for(const id of h.abilityState?.purchases||[]){const a=ABILITY_DATA.abilities.find(a=>a.id===id);if(a)selected.push(a.name);}
  return selected.some(s=>n(s)===wanted);
 }
  function selected(h,m,values){
   if(m.level===22&&key(h)==='Mag|Dziedzic Tytanów'&&h.level>=13&&h.titanPantheon?.gift==='sargeras')return [];
  const path=entry(h);
  if(!path)return [];
  if(WarcraftDragonChampion.bothLevelOne(h,m))return m.perks;
  const locked=h.level<m.level||m.branch&&(values||saved(h)).branch!==m.branch;
  // Obrońca (str. 76): Draenei z rodzimą zdolnością „Dar/Gniew Naaru” nie wybiera bonusu poziomu 1 —
  // zamiast tego na poziomie 1 wybiera jedną z opcji poziomu 7 (dodatkowy wybór przy kamieniu poziomu 7).
  const swap=key(h)==='Paladyn|Obrońca'&&WarcraftObronca?.raceReplacesLevelOne?.(h);
  if(swap&&m.id==='l1-0')return [];
  let out=locked?[]:null;
  if(!locked){
   if(m.conditional){const current=values||saved(h);out=m.perks.filter(p=>conditional(h,m,p,current,path));}
   else if(m.choose){const ids=(values||saved(h)).choices[m.id]||[];out=m.perks.filter(p=>ids.includes(p.id)||m.fixed?.includes(p.id));}
   else out=m.perks;
  }
  if(swap&&m.id==='l7-2'&&h.level>=1){
   const ids=(values||saved(h)).choices['l1-0']||[];
   for(const p of m.perks)if(ids.includes(p.id)&&!out.some(x=>x.id===p.id))out=[...out,p];
  }
  return out;
 }
 function perks(h){
  const path=entry(h);if(key(h)===feast||!path)return [];
  const values=saved(h);
  return path.milestones.flatMap(m=>selected(h,m,values).map(p=>({...p,level:m.level,page:path.page})));
 }
 function totals(h){
  const out={attributes:{},stats:{},skills:{},sources:[]},values=saved(h);
  for(const p of perks(h)){
   const d=definition(h,p);for(const group of ['attributes','stats'])for(const [k,v]of Object.entries(d[group]))out[group][k]=(out[group][k]||0)+v;
   const seen=new Set();d.attributeChoices.forEach((options,i)=>{const option=options.find(o=>o.key===values.attributes[p.id]?.[i]);if(option&&!seen.has(option.key)){out.attributes[option.key]=(out.attributes[option.key]||0)+option.amount;seen.add(option.key);}});
   for(const [id,rank]of Object.entries(d.skills))if(WarcraftSkills.byId[id])out.skills[id]=Math.max(out.skills[id]||0,rank);
   out.sources.push(p);
  }return out;
 }
 // Bliskie sprawdzenie wybranego perku ścieżki (poziom i wybór uwzględnione w perks).
 function has(h,name){return perks(h).some(p=>p.name===name);}
 // Ciężar Sprawiedliwości (str. 71): broń dwuręczna z tarczą/wolną drugą dłonią; po deklaracji ataku lub szarży z tarczą +7 Bloku do początku następnej tury.
 const turn=h=>h.castingTurns?.turn||1,uses=h=>h.castingTurns?.uses||{},blockKey='silverhand:block';
 // Moc Krwi (str. 78): deklaracja ataku podstawowego przywraca 2 Życia — raz na turę, właśnie przy deklaracji.
 const bloodKey='rycerz:krew';
 // Światło Tyra (str. 72): trzy wyprowadzone ataki podstawowe bez krytyka (i bez zniweczenia blokiem/reakcją) → następny atak +1+1/10 SPT obrażeń i +2 Energii; nie częściej niż raz na 3 tury.
 const streakKey='silverhand:swiatlo-streak',nextKey='silverhand:swiatlo-next',readyKey='silverhand:swiatlo-ready',activeKey='silverhand:swiatlo-active';
 function swiatloQuest(h){return key(h)==='Paladyn|Rycerz Srebrnej Dłoni'&&saved(h).tyraWisdom==='swiatlo'&&perks(h).some(p=>p.id==='p71-l22-5-1');}
 function swiatloBoost(h,c){const amount=1+Math.floor(c.a.SPT/10),a=c.attacks.basic;
  if(a.damageParts){a.baseDamageParts||={...a.damageParts};a.damageParts={...a.damageParts,flat:a.damageParts.flat+amount,modifier:a.damageParts.modifier+amount};a.damage=(a.damageParts.die?'1d'+a.damageParts.die:'0')+(a.damageParts.modifier<0?' − '+Math.abs(a.damageParts.modifier):' + '+a.damageParts.modifier);}
  else a.damage+=' + '+amount;
  a.damageFormula+=' + '+amount+' (Światło Tyra, str. 72)';a.damageSources=[...(a.damageSources||[]),'Światło Tyra: +'+amount+' (str. 72)'];}
 function shieldHeld(h){try{return WarcraftWeapons.active(h.hands,h).some(([,it])=>WarcraftWeapons.catalog[it.catalogId]?.kind==='shield');}catch{return false;}}
 // Kat Magów (str. 73): trafiony atak podstawowy zmusza cel do rzutu na Koncentrację — przypomnienie przy deklaracji.
 const katMagow=h=>has(h,'Kat Magów'),katAlert=()=>alert('Kat Magów (str. 73): jeśli atak podstawowy zadał obrażenia, powoduje rzut na Koncentrację i przy porażce — Wyciszenie.');
 function declareStrike(h,c,kind='melee'){
  let note='';if(katMagow(h))katAlert();
  if(key(h)==='Paladyn|Rycerz Śmierci'&&has(h,'Moc Krwi')&&uses(h)[bloodKey]?.turn!==turn(h)){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[bloodKey]={turn:turn(h),count:1};const max=c.stats.hp||0,before=Number(h.current.hp)||0;h.current.hp=Math.min(max,before+2);note='Moc Krwi (str. 78): deklaracja ataku podstawowego przywraca 2 Życia (raz na turę).';}
  if(has(h,'Ciężar Sprawiedliwości')&&shieldHeld(h)){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[blockKey]={turn:turn(h),count:7};}
  if(swiatloQuest(h)){
   h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
   const s=h.castingTurns.uses,t=turn(h);
   if(s[activeKey]&&s[activeKey].turn!==t)delete s[activeKey];
   const consumed=!!s[nextKey];
   if(consumed){delete s[nextKey];s[activeKey]={turn:t,count:1};s[readyKey]={turn:t,count:1};
    const before=h.current.energy||0;h.current.energy=Math.max(before,Math.min(c.stats.energy||0,before+2));
    note='Światło Tyra (str. 72): +'+(1+Math.floor(c.a.SPT/10))+' obrażeń tego ataku (podbite na karcie), +'+(h.current.energy-before)+' Energii.';}
   else if(s[activeKey])delete s[activeKey];
   const clever=confirm('Światło Tyra (str. 72): czy ten atak podstawowy został wyprowadzony i NIE zadał obrażeń krytycznych oraz nie został zniweczony akcją reakcji lub blokiem przeciwnika?\nOK — cios zalicza się do cyklu trzech.\nAnuluj — cios nie liczy się do cyklu (krytyk / bez skutku).');
   if(clever){
    const count=((s[streakKey]?.count)||0)+1;s[streakKey]={turn:t,count};
    if(count>=3){const ready=s[readyKey];
     if(!ready||t-ready.turn>=3){s[nextKey]={turn:t,count:1};delete s[streakKey];note+=' Światło Tyra: trzeci zaliczony cios — następny atak podstawowy zada +'+(1+Math.floor(c.a.SPT/10))+' obrażeń i odnowi 2 Energii (str. 72).';}
     else{delete s[streakKey];note+=' Światło Tyra: cykl ukończony, ale efekt może wystąpić nie częściej niż raz na 3 tury — przez '+Math.max(0,3-(t-ready.turn))+' tur(y) od ostatniego efektu zajmuje się tylko zliczaniem następnego cyklu.';}
    }
   }else delete s[streakKey];
   h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
  }
  // Rycerz Śmierci (str. 78): zużycie bonusu Runa Upadłego Krzyżowca przy deklaracji ataku.
  const deathNote=WarcraftDeathKnight?.basic?.(h,c)||'';
  // Wybraniec Dzikich Ostępów (str. 80): ładunki Konstelacji i darmowe rzucenia Księżycowego Ognia.
  const wybraniecNote=typeof WarcraftWybraniec!=='undefined'?WarcraftWybraniec.basic?.(h,c,kind)||'':'';
  // Łowca Grubego Zwierza (str. 81): „Pewne Oko” odnawia użycie Pewnej Ręki po krytyku.
  const lowcaNote=typeof WarcraftLowcaGrubegoZwierza!=='undefined'?WarcraftLowcaGrubegoZwierza.basic?.(h,c,kind)||'':'';
  return [note,deathNote,wybraniecNote,lowcaNote].filter(Boolean).join(' ').trim();
 }
 function declareCharge(h){
  if(katMagow(h))katAlert();
  if(!has(h,'Ciężar Sprawiedliwości')||!shieldHeld(h))return '';h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[blockKey]={turn:turn(h),count:7};return '';}
 // Zakłócający Cios (str. 73): rzucalna akcja darmowa raz na 4 tury (sukces lub porażka — odliczanie od rzutu);
 // sam efekt rozliczany ręcznie na stole (wzmocniony Cios Krzyżowca → test „Koncentracji” +10, porażka → Wyciszenie).
 function onCast(a,h,c,p,outcome){
  if(key(h)==='Paladyn|Rycerz Śmierci')WarcraftDeathKnight?.onCast?.(a,h,c,p,outcome);
  if(typeof WarcraftWybraniec!=='undefined')WarcraftWybraniec.onCast?.(a,h,c,p,outcome);
  if(key(h)!=='Paladyn|Łamacz Zaklęć'){WarcraftObronca?.onCast?.(a,h,c,p,outcome);return;}
  // Pop-up przy Ciosie Krzyżowca: ręczna deklaracja wzmocnienia (bez wpływu na cooldown zdolności).
  if(a.id==='pal-retribution:1:cios-krzyzowca'&&has(h,'Zakłócający Cios')&&outcome==='success'){
   if(!confirm('Czy Cios Krzyżowca jest wzmocniony Zakłócającym Ciosem?'))return;
   p.note=[p.note,'Zakłócający Cios (str. 73): ten cios jest wzmocniony — test „Koncentracji” u celu z bonusem +10; porażka → Wyciszenie na 1 turę.'].filter(Boolean).join(' ');
   return;
  }
  if(a.name!=='Zakłócający Cios')return;
  h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
  if(outcome==='failure')h.castingTurns.uses['cooldown:'+a.id]={turn:turn(h),count:4};
  h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
  p.note=[p.note,outcome==='failure'
   ?'Zakłócający Cios (str. 73): próba nieudana — odnowienie po 4 turach (od tury '+turn(h)+'); wzmocnienia Ciosu Krzyżowca nie było.'
   :'Zakłócający Cios (str. 73): kolejny Cios Krzyżowca jest wzmocniony — zgłoś wzmocnienie przy rzuceniu tego ciosu; test „Koncentracji” u celu z bonusem +10, porażka → Wyciszenie na 1 turę. Odnowienie po 4 turach (od tury '+turn(h)+').'].filter(Boolean).join(' ');
 }
 function rights(h){
  const rules={
   'Wojownik|Kowal Wojenny':{'Zaklęty arsenał':[['enchanting',[1,2]]],'Oleje na bronie':[['alchemy',[1,2]]]},
   'Paladyn|Rycerz Śmierci':{'Moc Mrozu':[['mage-frost',[1,2]]],'Moc Nieczysta':[['warlock-destruction',[1]],['warlock-affliction',[1]]]},
   'Czarnoksiężnik|Nekrolita':{'Nekromanta Legionu':[['necromancy',[1,2]],['warlock-destruction',[]]],'Rycerz Zagłady':[['death',[1,2]],['warlock-destruction',[]]]},
   'Paladyn|Rycerz Srebrnej Dłoni':{'Wiara nad nauką':[['priest-light',[1]],['priest-discipline',[1]]]},
   'Paladyn|Łamacz Zaklęć':{'Znajomość wroga':[['mage-fire',[1]],['mage-arcane',[1]]]}
   };const selected=perks(h),out=selected.flatMap(p=>rules[key(h)]?.[p.name]||[]);
   if(key(h)==='Wojownik|Kowal Wojenny'&&selected.some(p=>p.name==='Oleje na bronie')&&selected.some(p=>p.name.startsWith('Mistrzowskie hartowanie')))out.push(['alchemy',[3]]);
   if(typeof WarcraftWybraniec!=='undefined')out.push(...WarcraftWybraniec.rights(h));
   return out;
 }
 function explicitChoice(h,level){const m=entry(h)?.milestones.find(m=>m.level===level&&m.choose);return !!m&&Array.isArray(h.pathBonuses?.[key(h)]?.choices?.[m.id]);}
 function chosen(h,level,name,legacy=false){return h.level>=level&&(explicitChoice(h,level)?perks(h).some(p=>p.level===level&&p.name===name):legacy);}
 // Jednorazowe PU z wybranych perków ścieżki (np. str. 71: „Błogosławieni Pokorni” — +3 PU od poziomu 8).
 const puRules={'Błogosławieni Pokorni':h=>h.level>=8?3:0,'+1 PU, +10 Odwagi':h=>h.level>=6?1:0};
 function generalPU(h){if(!Object.keys(puRules).length&&typeof WarcraftWybraniec==='undefined')return 0;const special=typeof WarcraftWybraniec!=='undefined'?WarcraftWybraniec.generalPU(h):0;return special+perks(h).reduce((sum,p)=>sum+(puRules[p.name]?.(h)||0),0);}
 // Wzór Cnót (str. 71): bez punktów Szaleństwa — szansa sukcesu akcji +5, trafienie krytyczne +2%.
 function virtues(h){return key(h)==='Paladyn|Rycerz Srebrnej Dłoni'&&perks(h).some(p=>p.name==='Wzór Cnót')&&(h.insanity||0)===0;}
  // Goła Doskonałość (str. 118, Mnich|Droga Ostrza): pusty tułów daje +1 Pancerza i po 2+1/5 poziomu do wszystkich Cech.
  const mnkBare=h=>key(h)==='Mnich|Droga Ostrza'&&has(h,'Goła Doskonałość')&&!WarcraftEquipment.active('torso',h.armorPieces.torso);
  function bareAttributes(h){if(!mnkBare(h))return {};const bonus=2+Math.floor(h.level/5);return Object.fromEntries(['WS','BS','STR','AGY','STA','PER','INT','SPT','CHA'].map(k=>[k,bonus]));}
  // Ciało i duch (str. 79): dynamiczny bonus do STA liczony z końcowego SPT.
  function attributeBonuses(h,a){const out={...(typeof WarcraftTarczownik!=='undefined'?WarcraftTarczownik.attributes(h,a):{})};if(typeof WarcraftWybraniec!=='undefined')for(const [k,v]of Object.entries(WarcraftWybraniec.attributes(h,a)||{}))out[k]=(out[k]||0)+v;return out;}
  // Wigor Tarczownika (str. 472): stałe bonusy do Obciążenia i maks. Życia przed pochodnymi.
  function abilityStats(h,a){const out={...(typeof WarcraftTarczownik!=='undefined'?WarcraftTarczownik.stats(h,a):{})};if(typeof WarcraftWybraniec!=='undefined')for(const [k,v]of Object.entries(WarcraftWybraniec.stats(h,a)||{}))out[k]=(out[k]||0)+v;return out;}
  function apply(h,c){
   if(mnkBare(h)){c.armorExact+=1;c.armor=Math.floor(c.armorExact);c.pathArmorSource='Goła Doskonałość (str. 118): +1 Pancerza przy pustym tułowiu';}
  // Ścieżka Słońcowiercy (str. 75): Pancerz na wierzchowcu, stan „Słońce świeci” i stacki Słonecznego Ruchu — sloncowierca.js.
  WarcraftSloncowierca?.apply?.(h,c);
  // Ścieżka Obrońcy (str. 76): Rycerz Naaru (+1 Pancerza/obrażeń/leczenia) i Prowadzące Światło (+10, od 14 poziomu +2% kryt) do początku najbliższej tury — obronca.js.
  WarcraftObronca?.apply?.(h,c);
  // Rycerz Śmierci (str. 78): runy poziomu 16 i Obieg Mocy z poziomu 22 — rycerz-smierci.js.
  WarcraftDeathKnight?.apply?.(h,c);
  // Tarczownik (str. 79, 469–473): Wigor i bliźniacze tarcze — tarczownik.js.
  WarcraftTarczownik?.apply?.(h,c);
  // Wybraniec Dzikich Ostępów (str. 80): pełny pancerz tkaninowy wzmacnia ataki i strzały — wybraniec.js.
  WarcraftWybraniec?.apply?.(h,c);
  // Łowca Grubego Zwierza (str. 81): „Zabójcza Precyzja” zwiększa obrażenia ataków podstawowych — lowca-grubego-zwierza.js.
  if(typeof WarcraftLowcaGrubegoZwierza!=='undefined')WarcraftLowcaGrubegoZwierza.apply?.(h,c);
  // Władca Bestii (str. 82): „Szybcy i krytyczni” zwiększa krytyk w pierwszych 3 turach walki — wladca-bestii.js.
  if(typeof WarcraftWladcaBestii!=='undefined')WarcraftWladcaBestii.apply?.(h,c);
  // Jazda Partyzancka (str. 83): adnotacja o warunkowym bonusie „Adepta Broni Dwuręcznych” — jazda-partyzancka.js.
  if(typeof WarcraftJazdaPartyzancka!=='undefined')WarcraftJazdaPartyzancka.apply?.(h,c);
  // Szalony Naukowiec (str. 84): „Innowacyjne Wzmocnienia” dodają +5 do ataków i strzałów podstawowych — szalony-naukowiec.js.
  if(typeof WarcraftSzalonyNaukowiec!=='undefined')WarcraftSzalonyNaukowiec.apply?.(h,c);
  if(swiatloQuest(h)&&uses(h)[activeKey]&&uses(h)[activeKey].turn===turn(h))swiatloBoost(h,c);
  // Boska Zemsta (str. 72): ataki podstawowe +1 obrażeń; +7 i podwójne rzuty (11…88) przeciw Nieumarłym/Demonom/Istotom Pustki — warunkowe na typach wrogów, rozliczane na stole.
  if(has(h,'Boska Zemsta')){const basic=c.attacks.basic;
   if(basic.damageParts){basic.baseDamageParts||={...basic.damageParts};basic.damageParts={...basic.damageParts,flat:basic.damageParts.flat+1,modifier:basic.damageParts.modifier+1};basic.damage=(basic.damageParts.die?'1d'+basic.damageParts.die:'0')+(basic.damageParts.modifier<0?' − '+Math.abs(basic.damageParts.modifier):' + '+basic.damageParts.modifier);}
   else basic.damage+=' + 1';
   basic.damageFormula+=' + 1 (Boska Zemsta, str. 72)';basic.damageSources=[...(basic.damageSources||[]),'Boska Zemsta: +1 (str. 72)'];}
  // Tarcza Światła (str. 73): z tarczą szansa na blok rośnie o 1+1/15 INT.
  if(has(h,'Tarcza Światła')&&c.handTotals.block>0&&shieldHeld(h)){const bonus=1+Math.floor(c.a.INT/15);c.handTotals.block+=bonus;c.paladinBlockSource=[c.paladinBlockSource,'Tarcza Światła: +'+bonus+' Bloku (str. 73)'].filter(Boolean).join('; ');}
  if(!virtues(h)){
   if(has(h,'Ciężar Sprawiedliwości')&&uses(h)[blockKey]&&uses(h)[blockKey].turn===turn(h)&&shieldHeld(h)&&c.handTotals.block>0){c.handTotals.block+=7;c.paladinBlockSource=[c.paladinBlockSource,'Ciężar Sprawiedliwości: +7 Bloku do początku następnej tury (str. 71)'].filter(Boolean).join('; ');}
   return;}
  for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))if(Number.isFinite(a.chance)){a.chance+=5;a.chanceSources=[...(a.chanceSources||[]),'Wzór Cnót (str. 71): +5'];}
  for(const [id,v]of Object.entries(c.skillChances))if(!['parry','dodge'].includes(id)&&Number.isFinite(v.chance)){v.chance+=5;v.passiveSource='Wzór Cnót (str. 71): +5';}
  c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;
 }
 function effective(a,h,c,value){
  // Ścieżka Słońcowiercy (str. 75): Straw Dnia (obrażenia zdolności) i Słoneczny Wojownik (+6) — sloncowierca.js.
  value=WarcraftSloncowierca?.effective?.(a,h,c,value)??value;
  // Ścieżka Obrońcy (str. 76): Rycerz Naaru (+1 leczenia) i Prowadzące Światło (+10/+4 do szans) — obronca.js.
  value=WarcraftObronca?.effective?.(a,h,c,value)??value;
  // Rycerz Śmierci (str. 78): opisy run i Ostateczna Moc — rycerz-smierci.js.
  value=WarcraftDeathKnight?.effective?.(a,h,c,value)??value;
  // Tarczownik (str. 79): Dotyk światła — tarczownik.js.
  value=WarcraftTarczownik?.effective?.(a,h,c,value)??value;
  // Wybraniec Dzikich Ostępów (str. 80): opisy Spadających Gwiazd, Daru Dzikich Ostępów i Ducha-Zwiadowcy — wybraniec.js.
  value=WarcraftWybraniec?.effective?.(a,h,c,value)??value;
  // Rozproszenie Magii (str. 73): „Oczyszczenie” można użyć na wrogu.
  if(has(h,'Rozproszenie Magii')&&a.id==='pal-light:1:oczyszczenie')value+='\nRozproszenie Magii (str. 73): możesz użyć tej zdolności na wrogu — obrażenia prawdziwe o wartości uzdrowienia; usunięcie z celu 1 pozytywnego efektu magicznego ocenia MG.';
  if(!virtues(h)||a.types?.some(t=>norm(t)==='reakcja'))return value;const chance=value.match(/^Szansa:\s*([^\n]+)/m)?.[1];if(!chance||/pewn/i.test(chance))return value;return value.replace(/^Szansa:\s*([^\n]+)/m,'Szansa: $1 + 5 (Wzór Cnót, str. 71)');
 }
 return {key,entry,saved,validate,selected,perks,definition,totals,attrs,grants,resolveGift,rights,explicitChoice,chosen,generalPU,virtues,bareAttributes,attributeBonuses,abilityStats,apply,effective,has,basic:declareStrike,charge:declareCharge,declareStrike,declareCharge,onCast};
})();
