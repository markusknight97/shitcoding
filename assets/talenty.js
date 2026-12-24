'use strict';
// Wybory talentów korzystają z tekstu wbudowanego podręcznika, bez zakupów PU.
const WarcraftTalents=(()=>{
 const levels=[5,10,15,20,25];
  const pages={'Wojownik':[260],'Paladyn':[271],'Łowca':[281],'Łotr':[291],'Kapłan':[304],'Mnich':[316],'Druid':[329],'Szaman':[352,353],'Czarnoksiężnik':[366,367,368],'Mag':[383],'Majster':[398]};
  pages['Rycerz Śmierci']=[405];
  const catalogs={};
 for(const [className,numbers]of Object.entries(pages)){
  const groups={};let level=0;
  for(const number of numbers){const page=BOOK.pages.find(p=>p.number===number);if(!page)continue;
   const text=page.text,headings=[...text.matchAll(/^POZIOM (5|10|15|20|25)\s*$/gm)];
    if(!headings.length&&groups[level]?.length){const entries=[...text.matchAll(/^(\d+)\.\s+(.+)/gm)];groups[level].at(-1).text+='\n'+text.slice(0,entries[0]?.index??text.length);for(let j=0;j<entries.length;j++){const entry=entries[j],description=text.slice(entry.index+entry[0].indexOf(entry[2]),entries[j+1]?.index??text.length).trim(),name=description.split('\n')[0].split(/\s*\(/)[0].split(' – ')[0].replace(/^[„”"]+|[„”"]+$/g,'').trim();groups[level].push({id:className+':'+level+':'+entry[1],name,text:description,page:number});}}
   for(let i=0;i<headings.length;i++){level=Number(headings[i][1]);const body=text.slice(headings[i].index+headings[i][0].length,headings[i+1]?.index??text.length),entries=[...body.matchAll(/^(\d+)\.\s+(.+)/gm)];
    groups[level]=entries.map((entry,j)=>{const description=body.slice(entry.index+entry[0].indexOf(entry[2]),entries[j+1]?.index??body.length).trim(),name=description.split('\n')[0].split(/\s*\(/)[0].split(' – ')[0].replace(/^[„”"]+|[„”"]+$/g,'').trim();return {id:className+':'+level+':'+entry[1],name,text:description,page:number};});
   }
  }
  catalogs[className]=groups;
 }
 // Talenty Tarczownika (str. 473) — wybierane zamiast talentu Paladyna na tym samym poziomie.
 // Dostępne wyłącznie po wykupieniu zdolności „Ścieżka Tarczy” z Księgi Tarczownika.
 const tarczownikGroups=(()=>{
  const page=BOOK.pages.find(p=>p.number===473),groups={};
  if(!page)return groups;
  const text=page.text,headings=[...text.matchAll(/^POZIOM (5|10|15|20|25)\s*$/gm)];
  for(let i=0;i<headings.length;i++){
   const level=Number(headings[i][1]),body=text.slice(headings[i].index+headings[i][0].length,headings[i+1]?.index??text.length),entries=[...body.matchAll(/^(\d+)\.\s+(.+)/gm)];
   groups[level]=entries.map((entry,j)=>{
    const description=body.slice(entry.index+entry[0].indexOf(entry[2]),entries[j+1]?.index??body.length).trim();
    const name=description.split('\n')[0].split(/\s*\(/)[0].split(' – ')[0].replace(/^[„”"]+|[„”"]+$/g,'').trim();
    return {id:'Paladyn:'+level+':tarczownik-'+entry[1],name,text:description,page:473,path:'Tarczownik',requiresShieldPath:true};
   });
  }
  return groups;
 })();
 for(const level of levels)for(const talent of tarczownikGroups[level]||[])(catalogs.Paladyn[level]||=[]).push(talent);
 const shieldPathOwned=h=>(h.abilityState?.purchases||[]).includes('shieldbearer:2:sciezka-tarczy');
 const pathAllowed=(h,t)=>!t.requiresShieldPath||(h.path==='Tarczownik'&&shieldPathOwned(h));
 function validate(raw){const out={};for(const [className,groups]of Object.entries(catalogs)){const saved={};for(const level of levels)if(groups[level]?.some(t=>t.id===raw?.[className]?.[level]))saved[level]=raw[className][level];if(Object.keys(saved).length)out[className]=saved;}return out;}
 const swordsman={...catalogs['Łotr'][10].find(t=>t.name==='Największy Szermierz na całym Azeroth'),id:'Mag:10:magiczne-ostrze-szermierz',path:'Magiczne Ostrze'};
  catalogs['Mag'][10].push(swordsman);
   catalogs['Wojownik'][10].push({...catalogs['Mnich'][10][2],id:'Wojownik:10:brawler-brew',path:'Karczemny Awanturnik'});
   for(const [cls,name,id,book]of [['Druid','Druid Pazura','wild-feral','druid-feral'],['Łowca','Władca Bestii','wild-beasts','hunter-beasts']]){const talent=catalogs[cls][10].find(t=>t.name===name);if(talent)catalogs.Wojownik[10].push({...talent,id:'Wojownik:10:'+id,path:'Dziki Barbarzyńca',specializationBook:book});}
   for(const level of levels)for(const talent of catalogs['Rycerz Śmierci'][level]||[])catalogs.Wojownik[level].push({...talent,id:'Wojownik:'+level+':fallen-'+talent.id.split(':').at(-1),path:'Żołnierz Upadłych',deathTalent:talent.id,requiresDeathSecrets:true,...(level===10?{specializationBook:'death'}:{})});
   const deathSecrets=h=>(h.abilityState?.purchases||[]).includes('death:1:sekrety-zza-grobu');
   function options(h,level){return (catalogs[h.className]?.[level]||[]).filter(t=>(!t.path||h.path===t.path)&&pathAllowed(h,t)&&(!t.requiresDeathSecrets||deathSecrets(h))&&!(h.className==='Wojownik'&&h.path==='Karczemny Awanturnik'&&t.id==='Wojownik:10:3'));}
  function selected(h,level){
   if(!(h.level>=level))return null;
    return (catalogs[h.className]?.[level]||[]).find(t=>(!t.path||h.path===t.path)&&pathAllowed(h,t)&&(!t.requiresDeathSecrets||deathSecrets(h))&&t.id===h.talents?.[h.className]?.[level]);
  }
  function all(h){return [...new Map([...levels.map(l=>selected(h,l)).filter(Boolean),...(typeof WarcraftTitanPantheon!=='undefined'?WarcraftTitanPantheon.extras(h):[])].map(t=>[t.id,t])).values()];}
  const has=(h,id)=>all(h).some(t=>t.id===id||t.name===id);
  const forClass=(h,cls,level)=>all(h).find(t=>t.id.startsWith(cls+':'+level+':'))||null;
 function migrate(h){h.talents=validate(h.talents);const legacy=h.pathBonuses?.['Kapłan|Kapłan Uczty']?.specialization;if(legacy&&!h.talents['Kapłan']?.[10]){const talent=catalogs['Kapłan'][10].find(t=>t.name.toLocaleLowerCase('pl')===legacy.toLocaleLowerCase('pl'));if(talent)h.talents['Kapłan']={...h.talents['Kapłan'],10:talent.id};}if(legacy)delete h.pathBonuses['Kapłan|Kapłan Uczty'].specialization;return h.talents;}
 function feastRows(){const text=BOOK.pages.find(p=>p.number===556).text,headers=[...text.matchAll(/^(.+?) Data: (.+)$/gm)];return headers.map((m,i)=>({name:m[1],date:m[2],text:text.slice(m.index+m[0].length,headers[i+1]?.index??text.length).trim()}));}
  function mageBook(h){return h.className==='Mag'?{'Specjalizacja w Magii Ognia':'mage-fire','Specjalizacja w Magii Mrozu':'mage-frost','Specjalizacja w Magii Tajemnej':'mage-arcane'}[selected(h,10)?.name]:null;}
  function intellect(h){return h.className==='Mag'&&selected(h,5)?.name==='Tajemny Intelekt';}
   // Kolejność opcji zweryfikowana na stronach talentów wszystkich 11 klas.
   const specializationBooks={
    'Wojownik':['war-fury','war-arms','war-protection'],
    'Paladyn':['pal-light','pal-protection','pal-retribution'],
    'Łowca':['hunter-marks','hunter-survival','hunter-beasts'],
    'Łotr':['rogue-assassination','rogue-shadows','rogue-combat'],
    'Kapłan':['priest-light','priest-discipline','priest-shadow'],
    'Mnich':['monk-wind','monk-mist','monk-brew'],
    'Druid':['druid-balance','druid-feral','druid-restoration'],
    'Szaman':['shaman-air','shaman-fire','shaman-earth','shaman-water'],
    'Czarnoksiężnik':['warlock-destruction','warlock-demons','warlock-affliction'],
    'Mag':['mage-fire','mage-frost','mage-arcane'],
    'Majster':['tinker-demolition','tinker-support','tinker-fortification']
   };
    function specializationBook(h){const talent=selected(h,10);if(!talent)return null;if(talent.specializationBook)return talent.specializationBook;if(talent.id==='Wojownik:10:brawler-brew')return 'monk-brew';if(talent.id==='Mag:10:magiczne-ostrze-szermierz')return 'rogue-combat';const books=specializationBooks[h.className]||[];return books.find((book,index)=>talent.id===h.className+':10:'+(index+1))||null;}
   function validateShamanMasteries(raw){const out={};for(const level of [15,20,25])if(catalogs.Szaman[10].some(t=>t.id===raw?.[level]))out[level]=raw[level];return out;}
   function shamanMasteries(h){if(h.className!=='Szaman')return [];const out=[],seen=new Set(),base=selected(h,10);if(base){out.push({level:10,talent:base,book:specializationBook(h),pu:0});seen.add(base.id);}for(const level of [15,20,25]){if(selected(h,level)?.name!=='Mistrzostwo Żywiołów: Rozwój')continue;const talent=catalogs.Szaman[10].find(t=>t.id===h.shamanMasteries?.[level]);if(!talent||seen.has(talent.id))continue;seen.add(talent.id);const book=specializationBooks.Szaman[Number(talent.id.split(':').at(-1))-1];out.push({level,talent,book,pu:level===25?2:1});}return out;}
     function specializations(h){return all(h).filter(t=>t.id.split(':')[1]==='10').map(t=>{const [cls,,index]=t.id.split(':'),book=t.specializationBook||(t.id==='Wojownik:10:brawler-brew'?'monk-brew':t.id==='Mag:10:magiczne-ostrze-szermierz'?'rogue-combat':specializationBooks[cls]?.[Number(index)-1]);return {talent:t,book,books:cls==='Szaman'?specializationBooks.Szaman:[book].filter(Boolean)};});}
   function unlockedBooks(h){return [...new Set([...(h.className==='Szaman'?shamanMasteries(h).map(m=>m.book):[specializationBook(h)].filter(Boolean)),...specializations(h).map(s=>s.book).filter(Boolean)])];}
   function mageBooks(h){return specializations(h).filter(s=>s.talent.id.startsWith('Mag:')).map(s=>s.book);}
    // Czyste obliczenia: wybór/usunięcie talentu nie zmienia zapisanych korekt ani bieżących zasobów.
    function bonuses(h){
     const stats={},attributes={},skills={},notes={};let armor=0,resist=0;
     const add=(t,values)=>{for(const [key,value]of Object.entries(values)){stats[key]=(stats[key]||0)+value;notes[key]=(notes[key]||'')+' + '+value+' ('+t.name+', str. '+t.page+')';}};
     const chosen=new Map(levels.map(level=>[level,selected(h,level)]));
     for(const t of chosen.values()){if(!t)continue;const id=t.id;
      if(id==='Wojownik:5:4'){for(const key of ['STR','STA','AGY','PER','INT','SPT','CHA','WS','BS'])attributes[key]=2+Math.floor(h.level/5);if(!h.armorPieces?.head||h.armorPieces.head.type==='none')armor+=0.5;}
       if(id==='Paladyn:15:3')add(t,{hp:2});
       if(t.deathTalent&&t.name==='Hebanowy Pancerz')add(t,{hp:5,energy:2,crit:3});
      if(id==='Paladyn:25:4')add(t,{crit:2});
      if(id==='Łowca:5:2')add(t,{courage:15});
      if(id==='Łotr:5:1')add(t,{hp:2,stamina:1});
      if(id==='Łotr:15:2')add(t,{preparation:1});
      if(id==='Łotr:20:2')add(t,{charge:1});
      if(id==='Kapłan:5:3')add(t,{hp:1,energy:1,load:1,stamina:1,speed:1});
      if(id==='Kapłan:15:2')add(t,{speed:3});
      if(id==='Mnich:5:1')add(t,{energy:2,stamina:1});
      if(id==='Mnich:5:3')add(t,{courage:15,move:1,charge:1,run:2});
      if(id==='Mnich:5:4')add(t,{hp:4});
      if(id==='Czarnoksiężnik:25:2'){add(t,{hp:10,courage:30});skills.concentration=10;skills.endurance=10;}
      if(id==='Czarnoksiężnik:25:3')add(t,{energy:4});
      if(id==='Majster:5:3'){attributes.STR=4;add(t,{load:2});}
      if(id==='Szaman:25:2'&&shamanMasteries(h).length===1){const book=specializationBook(h);if(book==='shaman-air'){add(t,{move:1,charge:1,run:3});resist+=2;}if(book==='shaman-fire')add(t,{crit:4});if(book==='shaman-water')resist+=3;}
     }
     if(chosen.get(5)?.id==='Łotr:5:3')skills.perception=5;
     if(chosen.get(15)?.id==='Łowca:15:3')skills.dodge=5;
     if(chosen.get(20)?.id==='Łowca:20:4'){skills.dodge=3;skills.parry=3;}
     const sources=[...chosen.values()].filter(Boolean).map(t=>t.name+' (str. '+t.page+')').join(' · ');
     return {stats,attributes,skills,notes,armor,resist,sources};
    }
     return {levels,catalogs,options,validate,selected,all,has,forClass,migrate,feastRows,mageBook,mageBooks,intellect,specializationBook,specializationBooks,specializations,validateShamanMasteries,shamanMasteries,unlockedBooks,bonuses};
})();
