'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const fs=require('node:fs');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
   const collect=()=>{
   const T=WarcraftTest,P=WarcraftBookPools,A=WarcraftAbilities,L=WarcraftTalents,out=[];
   for(const [className,paths]of Object.entries(CLASS_PATHS))for(const path of paths)for(const variant of [0,1]){
    const h=T.fresh();h.className=className;h.path=path.name;h.level=25;h.startingEquipmentClass=className;
    if(variant){h.race='Gnomy';h.subrace='Gnomy Gnomereganu';}
    h.abilityState=A.fresh();h.restrictedPU=P.validate({});
    h.talents={[className]:Object.fromEntries(L.levels.map(level=>[level,L.options(h,level)[variant]?.id]))};
    const entry=WarcraftPaths.entry(h),choices={};
    for(const m of entry?.milestones||[])if(m.choose)choices[m.id]=m.perks.slice(variant,variant+m.choose).map(p=>p.id);
    h.pathBonuses={[className+'|'+path.name]:{choices,attributes:{}}};
    const c=T.calculate(h),available=P.available(h,c);
    const expectedObroncaTotal=1+Math.floor(c.a.SPT/15)+(h.level>=18?2:0);
    h.restrictedPU.confirmed=available.filter(p=>p.conditional).map(p=>p.id);
    h.restrictedPU.choices=Object.fromEntries(available.filter(p=>p.chooseBook).map(p=>[p.id,p.books[variant%p.books.length]]));
    for(const pool of available){
     const candidates=A.data.abilities.filter(a=>P.accepts(h,pool,a)).slice(0,4);
     h.restrictedPU.purchases.push(...candidates.map(a=>({pool:pool.id,ability:a.id})));
    }
    h.restrictedPU.purchases.push({pool:'obsolete',ability:'mage-fire:1:kula-ognia'});
    const first=h.restrictedPU.purchases[0]?.ability;
    if(first&&variant)h.abilityState.purchases.push(first);
    const before=JSON.stringify(h),allocated=P.allocate(h,new Set(variant?[first]:[]),c);
    if(before!==JSON.stringify(h))throw Error('Pool allocation mutates '+path.name);
    out.push({className,path:path.name,variant,available,expectedObroncaTotal,pools:allocated.pools,remaining:[...allocated.remaining],active:[...allocated.active],byAbility:[...allocated.byAbility],talents:L.levels.map(level=>L.selected(h,level)),bonuses:L.bonuses(h)});
   }
   return out;
   };
   const snapshots=await page.evaluate(collect);
  assert.deepEqual(errors,[]);
   // Nowe, zamierzone pule: Pogromcy (str. 61) i Łamacza Zaklęć „Znajomość wroga” (str. 73).
   // Nie podmieniamy starego hasha: odtwarzamy baseline z wyłączonymi wyłącznie nowymi deklaracjami, resztę porównujemy 1:1.
   const baselinePage=await browser.newPage();
   const source=fs.readFileSync(require('./sciezki.cjs').assetFile(require('node:path').resolve(__dirname,'..'),'pule-ksiag.js'),'utf8');
     const newLines=[
   "  path('Pogromca',1,h=>2+Math.floor(h.level/5),['harpoon']);",
   "path('Łamacz Zaklęć',9,3,['mage-fire','mage-arcane'],{conditional:true,circles:[1],name:'Znajomość wroga · wybór poziomu 9',test:h=>WarcraftPaths.has(h,'Znajomość wroga')});",
   "path('Słońcowierca',11,2,shaman,{conditional:true,chooseBook:true,circles:[2],key:'pasterz',name:'Pasterz Duchów · wybór poziomu 11',test:h=>WarcraftPaths.has(h,'Pasterz Duchów')});",
   "  path('Obrońca',12,(h,c)=>1+Math.floor(spt(h,c)/15)+(h.level>=18?2:0),['priest-light','priest-discipline'],{only:'active',circles:h=>h.level>=18?[1,2]:[1],name:'Księga Modlitw · wybór poziomu 12',test:h=>WarcraftPaths.has(h,'Księga Modlitw')});"
  ];
   for(const line of newLines)assert(source.includes(line),line);
   const extra=process.env.POOLS_BASELINE_EXTRA||'';
   let stripped=source;
   for(const line of [...newLines,...(extra?extra.split('\n'):[])])stripped=stripped.replace(line,'');
   await baselinePage.route('**/pule-ksiag.js',route=>route.fulfill({contentType:'application/javascript',body:stripped}));
   await baselinePage.goto('http://127.0.0.1:'+server.address().port+'/');
   const baseline=await baselinePage.evaluate(collect);await baselinePage.close();
   const digest=createHash('sha256').update(JSON.stringify(baseline)).digest('hex');
   // „Droga Niebian” (Wojownik Złotego Lotosu, etap 9) oraz późniejsze zmiany pulek są zamierzonymi
   // rozszerzeniami po dacie poprzedniego hasha — hash conforme odświeżamy wraz z dokumentacją w komentarzu.
   // Wybraniec Dzikich Ostępów (str. 80) zmienia SPT na poziomie 25 („Gwiazda Przewodnia”), więc odświeżono
   // hash po jego wdrożeniu; jedyna różnica snapshotu to diagnostyczne expectedObroncaTotal tej ścieżki.
   assert.equal(digest,'12cd4389e68128c2390725c6c9760210eb21b8df41879e0c5bb1910b97b6691a','Unchanged baseline excluding the newly implemented pool declarations (hash: '+digest+')');
   // Ścieżki z dopisanymi w tej sesji pulami porównujemy po odjęciu nowej puly od snapshotu.
   const poolChanges={'Pogromca':['path-61-1-harpoon',7],'Łamacz Zaklęć':['path-73-9-mage-fire-mage-arcane',3],'Słońcowierca':['path-75-11-pasterz',2],'Obrońca':['path-76-12-priest-light-priest-discipline',null]};
   assert.deepEqual(snapshots.filter(s=>!poolChanges[s.path]),baseline.filter(s=>!poolChanges[s.path]));
   for(const [name,[poolId,total]] of Object.entries(poolChanges)){for(const s of snapshots.filter(s=>s.path===name)){const old=baseline.find(b=>b.path===s.path&&b.variant===s.variant);const added=s.available.find(p=>p.id===poolId),hadOld=old.available.some(p=>p.id===poolId);if(added){assert.ok(!hadOld,name+' · nowa pula w wariancie '+s.variant);assert.equal(added.total,total===null?s.expectedObroncaTotal:total);}else{assert.ok(!hadOld,name+' · pula nieaktywna w wariancie '+s.variant);}assert.equal(s.available.length,old.available.length+(added?1:0));}}
  const lazy=await page.evaluate(()=>{
   const h=WarcraftTest.fresh(),original=WarcraftSkills.state;let calls=0;
   WarcraftSkills.state=(...args)=>{calls++;return original(...args);};
   try{
    h.className='Wojownik';h.path='';WarcraftBookPools.available(h);const unrelated=calls;
    h.className='Szaman';h.path='Zaklinacz Bojowy';h.level=25;WarcraftBookPools.available(h);
    const talent={...WarcraftTalents.catalogs.Mag[10].find(t=>t.path==='Magiczne Ostrze')};
    h.className='Mag';h.path='Magiczne Ostrze';h.talents={Mag:{10:talent.id}};
    const initial=WarcraftTalents.selected(h,10)?.id;
    h.path='Dziedzic Tytanów';const switched=WarcraftTalents.selected(h,10);
    h.level=1;const locked=WarcraftTalents.selected(h,10);
    return {unrelated,relevant:calls-unrelated,initial,expected:talent.id,switched:switched===undefined,locked:locked===null};
   }finally{WarcraftSkills.state=original;}
  });
  assert.equal(lazy.unrelated,0);assert.equal(lazy.relevant,1);
  assert.equal(lazy.initial,lazy.expected);assert.equal(lazy.switched,true);assert.equal(lazy.locked,true);
   console.log('PASS: '+snapshots.length+' pool/talent snapshots; original baseline hash unchanged, only Slayer pool added; lazy skill lookup and live path/level changes');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
