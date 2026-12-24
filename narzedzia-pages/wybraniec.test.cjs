'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,P=WarcraftPaths,E=WarcraftAbilityEffects,C=WarcraftCasting,W=WarcraftWybraniec,S=WarcraftSourceAbilities,checks=[];
  const check=(name,value)=>checks.push([name,!!value]);
  const K='Łowca|Wybraniec Dzikich Ostępów';
  const fresh=(level=1)=>{const h=T.fresh();h.className='Łowca';h.path='Wybraniec Dzikich Ostępów';h.level=level;h.abilityState=A.fresh();h.pathBonuses={[K]:{choices:{},attributes:{}}};return T.validate(h);};
  const set=(h,fn)=>{fn(h);return T.validate(h);};
  const choose=(h,m,ids)=>set(h,x=>{x.pathBonuses[K].choices[m]=ids;});
  const pickBook=(h,id)=>set(h,x=>{x.pathBonuses[K].book=id;});
  const pickGift=(h,i,id)=>set(h,x=>{x.pathBonuses[K].gifts=[...(x.pathBonuses[K].gifts||['',''])];x.pathBonuses[K].gifts[i]=id;});
  // A. Poziom 1: „Dar Niebios” — I krąg obu ksiąg, II krąg dopiero po wyborze księgi.
  const h1=fresh(1),c1=T.calculate(h1),s1=A.state(h1,c1);
  check('Dar Niebios aktywny',P.has(h1,'Dar Niebios'));
  check('I krąg Ksiąg Równowagi i Odnowienia',s1.allowed['druid-balance']?.includes(1)&&s1.allowed['druid-restoration']?.includes(1));
  check('II krąg zamknięty bez wyboru księgi',!s1.allowed['druid-balance'].includes(2)&&!s1.allowed['druid-restoration'].includes(2));
  // B. Wybór księgi otwiera wyłącznie jej II krąg i trwa w zapisie.
  const hb=pickBook(h1,'druid-restoration'),sb=A.state(hb,T.calculate(hb));
  check('Wybrana księga: II krąg',sb.allowed['druid-restoration'].includes(2));
  check('Druga księga bez II kręgu',!sb.allowed['druid-balance'].includes(2));
  check('Księga przeżywa zapis',P.saved(T.validate(JSON.parse(JSON.stringify(hb)))).book==='druid-restoration');
  check('Nieprawidłowa księga odrzucona',!P.saved(pickBook(fresh(1),'hunter-marks')).book);
  // C. Dwie darmowe zdolności I kręgu (bez kosztu PU, wymagania nadal obowiązują).
  const pool=W.giftPool();
  check('Pula darów: obie księgi, I krąg, koszt > 0',pool.length>0&&pool.every(id=>{const a=A.byId[id];return a&&['druid-balance','druid-restoration'].includes(a.bookId)&&a.circle===1&&a.cost>0;}));
  const hg=pickGift(pickGift(fresh(1),0,pool[0]),1,pool[1]),sg=A.state(hg,T.calculate(hg));
  check('Dary zapisane',JSON.stringify(P.saved(hg).gifts)===JSON.stringify([pool[0],pool[1]]));
  check('Dary przyznane automatycznie',sg.owned.has(pool[0])&&sg.owned.has(pool[1]));
  check('Dar w grantach ścieżki',P.grants(hg).includes(pool[0]));
  check('Duplikat daru odrzucony',P.saved(pickGift(hg,1,pool[0])).gifts[1]==='');
  check('Dar spoza puli odrzucony',P.saved(pickGift(fresh(1),0,'druid-balance:2:filar-sloneczny')).gifts[0]==='');
  // D. „Gwiazda Przewodnia”: +1 SPT za próg, PD 6+1/10 SPT i PU za progi.
  const h21=choose(fresh(21),'l21-5',['p80-l21-5-0']),c21=T.calculate(h21);
  check('Gwiazda: +1 SPT za każdy próg',W.attributes(fresh(21)).SPT===4&&W.attributes(fresh(16)).SPT===3&&W.attributes(fresh(6)).SPT===1&&!W.attributes(fresh(5)).SPT);
  check('Gwiazda: bonus SPT wchodzi do przeliczeń',(P.attributeBonuses(h21,{SPT:0})||{}).SPT===4);
  const hNoPath=JSON.parse(JSON.stringify(h21));hNoPath.path='';hNoPath.pathBonuses={};
  check('Gwiazda: PD +6+1/10 SPT',T.calculate(h21).stats.xpRate-T.calculate(hNoPath).stats.xpRate===6+Math.floor(c21.a.SPT/10));
  check('Gwiazda: +1 PU za każdy próg',P.generalPU(h21)===4);
  // E. „Hołd Natury”: +4 PU i III krąg wyłącznie wybranej księgi.
  const h21h=choose(fresh(21),'l21-5',['p80-l21-5-1']);
  check('Hołd Natury: +4 PU',P.generalPU(h21h)===8);
  const sh=A.state(pickBook(h21h,'druid-balance'),T.calculate(pickBook(h21h,'druid-balance')));
  check('Hołd Natury: III krąg wybranej księgi',sh.allowed['druid-balance'].includes(3));
  check('Hołd Natury: brak III kręgu drugiej księgi',!sh.allowed['druid-restoration'].includes(3));
  // F. „Znaki na Niebie”: +4 maks. Energii i +10 do szansy zdolności.
  const hz=choose(fresh(6),'l6-2',['p80-l6-2-0']),hzB=choose(fresh(6),'l6-2',['p80-l6-2-1']);
  check('Znaki na Niebie: +4 Energii',T.calculate(hz).stats.energy-T.calculate(hzB).stats.energy===4);
  const moon=A.byId[W.ids.moon],moonText=E.effective(moon,hz,T.calculate(hz));
  check('Znaki na Niebie: +10 do szansy',/^Szansa: UM \+ 15 \+ 10 \(Znaki na Niebie/m.test(moonText));
  check('Bez Znaków brak premii do szansy',!/Znaki na Niebie/.test(E.effective(moon,hzB,T.calculate(hzB))));
  // G. „Błogosławieństwo Bogini”: tkanina daje STA/SPT, pełny zestaw — obrażenia i regenerację.
  const hbl=choose(fresh(6),'l6-2',['p80-l6-2-1']),plain=T.calculate(hbl);
  hbl.armorPieces.torso.type='cloth';hbl.armorPieces.legs.type='cloth';
  const two=T.calculate(hbl);
  check('Błogosławieństwo: +1 STA i +1 SPT za tkaninę',two.a.STA===plain.a.STA+2&&two.a.SPT===plain.a.SPT+2);
  for(const slot of ['head','torso','arms','legs'])hbl.armorPieces[slot].type='cloth';
  hbl.attrs.SPT.base=40;
  const all=T.calculate(hbl),attacks=[all.attacks.basic,...all.attacks.ranged];
  check('Pełna tkanina: obrażenia ataków i strzałów',attacks.length>0&&attacks.every(a=>a.damageFormula.includes('Błogosławieństwo Bogini')));
  check('Pełna tkanina: +1 Energii na turę',W.regeneration(hbl)===1);
  const mixed=JSON.parse(JSON.stringify(hbl));mixed.armorPieces.head.type='plate';
  check('Mieszany pancerz: bez regeneracji',W.regeneration(mixed)===0);
  // H. „Obrońca Natury”: wzmocnienie Zwierzęcego Towarzysza.
  const hd=choose(fresh(6),'l6-2',['p80-l6-2-2']),cd=T.calculate(hd),pet={stats:{hp:10,resist:0},notes:[]};
  W.applyPet(hd,cd,pet);
  check('Obrońca Natury: +4+1/15 SPT Życia',pet.stats.hp===10+4+Math.floor(cd.a.SPT/15));
  check('Obrońca Natury: +1 Odporności do poziomu 15',pet.stats.resist===1&&pet.notes.length===1);
  const hd16=choose(fresh(16),'l6-2',['p80-l6-2-2']),pet16={stats:{hp:0,resist:0},notes:[]};
  W.applyPet(hd16,T.calculate(hd16),pet16);
  check('Obrońca Natury: +2 Odporności od poziomu 16',pet16.stats.resist===2);
  // I. „Walący się Nieboskłon”: efekt powtórny (2), +1/20 PER i adnotacja o towarzyszu.
  const hw=choose(fresh(16),'l16-4',['p80-l16-4-1']),hwBase=choose(fresh(16),'l16-4',['p80-l16-4-0']);
  hw.attrs.PER.base=40;hwBase.attrs.PER.base=40;
  const stars=A.byId[W.ids.stars],vw=E.effective(stars,hw,T.calculate(hw)),vb=E.effective(stars,hwBase,T.calculate(hwBase));
  check('Walący: Spadające Gwiazdy przyznane',A.state(hw,T.calculate(hw)).owned.has(W.ids.stars));
  check('Walący: efekt powtórny (2)',/efekt powtórny \(2\)/i.test(vw)&&!/efekt powtórny \(1\)/i.test(vw));
  const damageLine=text=>text.match(/^Obrażenia:[^\n]*$/m)?.[0]||'';
  check('Walący: +1/20 PER obrażeń',damageLine(vw).includes('+ 2 [Magia Tajemna]')&&!damageLine(vb).includes('+ 2'));
  check('Walący: premia dla towarzysza',vw.includes('Walący się Nieboskłon (str. 80)'));
  // J. „Skąpane w świetle gwiazd ostępy”: 3 tury i adnotacja.
  const hs=choose(fresh(16),'l16-4',['p80-l16-4-2']),wild=A.byId[W.ids.wildGift],vs=E.effective(wild,hs,T.calculate(hs));
  check('Skąpane: Dar Dzikich Ostępów przyznany',A.state(hs,T.calculate(hs)).owned.has(W.ids.wildGift));
  check('Skąpane: działanie 3 tur',/na okres 3 tur/.test(vs)&&!/na okres 2 tur/.test(vs));
  check('Skąpane: adnotacja o strzałach i towarzyszu',vs.includes('Skąpane w świetle gwiazd ostępy (str. 80)'));
  // K. „Duch-Zwiadowca”: akcja przywołania 1 minuty, raz na godzinę, jeden duch.
  const hdu=choose(fresh(16),'l16-4',['p80-l16-4-0']),cdu=T.calculate(hdu);
  const ghost=S.owned(hdu).find(a=>a.name==='Duch-Zwiadowca');
  check('Duch-Zwiadowca: zdolność ścieżki',!!ghost&&ghost.sourceTag==='Ścieżka');
  check('Duch-Zwiadowca: typ, czas rzucania i brak kosztu',ghost.kind==='aktywna'&&ghost.types.includes('przywołanie')&&ghost.casting==='1 minuta'&&ghost.castCost==='brak');
  check('Duch-Zwiadowca: czas działania 10+1/2 SPT',/^Czas działania: 10\+1\/2 SPT minut$/m.test(E.effective(ghost,hdu,cdu)));
  check('Duch-Zwiadowca: raz na godzinę',C.turnLimit(ghost,hdu,cdu).some(limit=>limit.interval===600));
  const spec=WarcraftCompanions.summonSpec(ghost,hdu,cdu);
  check('Duch-Zwiadowca: jeden Duchowy Zwiadowca',!!spec&&spec.limit===1&&spec.candidates.length===1&&spec.candidates[0].name.toLowerCase()==='duchowy zwiadowca');
  check('Duch-Zwiadowca: czas trwania w turach',!!spec&&spec.remaining===10*(10+Math.floor(cdu.a.SPT/2)));
  // L. „Potęga Konstelacji”: +3% krytyka i ładunki z udanych ataków.
  const hp=choose(fresh(21),'l21-5',['p80-l21-5-0']),h21b=choose(fresh(21),'l21-5',['p80-l21-5-1']);
  check('Potęga: +3% szansy na krytyk',T.calculate(hp).stats.crit-T.calculate(h21b).stats.crit===3);
  const realConfirm=window.confirm;window.confirm=()=>true;
  W.basic(hp,T.calculate(hp),'melee');
  check('Potęga: ładunek po skutecznym ataku',W.signature(hp).split('/')[0]==='1');
  hp.attrs.SPT.base=60;
  for(let i=0;i<6;i++)W.basic(hp,T.calculate(hp),'melee');
  check('Potęga: maksimum 1+1/20 SPT',W.signature(hp).split('/')[0]===String(1+Math.floor(T.calculate(hp).a.SPT/20)));
  const hc2=choose(fresh(21),'l21-5',['p80-l21-5-0']),c2=T.calculate(hc2);
  check('Potęga: ręczne dodanie ładunku',/ładunek 1 z/.test(W.charge(hc2,c2,'constellations-add')));
  check('Potęga: zużycie na krytyk zdolności',/zużyto 1 ładunek/.test(W.charge(hc2,c2,'constellations-use'))&&W.signature(hc2).startsWith('0/'));
  check('Potęga: brak ładunków do usunięcia',/brak ładunków do usunięcia/.test(W.charge(hc2,c2,'constellations-remove')));
  W.charge(hc2,c2,'constellations-add');
  check('Potęga: ręczne usunięcie nadmiaru',/usunięto 1 ładunek/.test(W.charge(hc2,c2,'constellations-remove'))&&W.signature(hc2).startsWith('0/'));
  // M. „Księżycowe Ostrze”: cykl trzech skutecznych ataków daje darmowe rzucenie.
  const hm=choose(fresh(11),'l11-3',['p80-l11-3-0']),cm=T.calculate(hm);
  W.basic(hm,cm,'melee');W.basic(hm,cm,'melee');
  check('Ostrze: postęp cyklu 2/3',W.signature(hm)==='0/0/2');
  W.basic(hm,cm,'melee');
  check('Ostrze: darmowe rzucenie po trzecim ataku',W.moonCount(hm)===1&&W.signature(hm)==='0/1/0');
  W.basic(hm,cm,'melee');
  check('Ostrze: cykl liczy się od nowa',W.signature(hm)==='0/1/1');
  // N. „Księżycowe Strzały”: krytyk strzału podstawowego daje darmowe rzucenie.
  const ha=choose(fresh(11),'l11-3',['p80-l11-3-1']);
  let critCalls=0;window.confirm=()=>{critCalls++;return true;};
  W.basic(ha,T.calculate(ha),'ranged');
  window.confirm=realConfirm;
  check('Strzały: krytyk daje darmowe rzucenie',W.moonCount(ha)===1&&critCalls===2);
  const ha2=choose(fresh(11),'l11-3',['p80-l11-3-1']);
  let noCrit=0;window.confirm=()=>{noCrit++;return noCrit===1;};
  W.basic(ha2,T.calculate(ha2),'ranged');
  window.confirm=realConfirm;
  check('Strzały: brak krytyka bez ładunku',W.moonCount(ha2)===0);
  // O. Darmowe rzucenie Księżycowego Ognia: bez kosztu, zużywa ładunek.
  const hf=choose(fresh(11),'l11-3',['p80-l11-3-0']);
  hf.abilityState.purchases=[W.ids.moon];
  hf.castingTurns={turn:3,uses:{'wybraniec:ksiezyc':{turn:3,count:2}}};
  const cf=T.calculate(hf),free=W.freeMoon(A.byId[W.ids.moon]),cost=C.costs(free,hf,cf);
  check('Darmowe rzucenie: opis bez kosztu',/^Koszt: brak$/m.test(free.text)&&/^Czas rzucania: darmowe$/m.test(free.text)&&free.castCost==='brak');
  check('Darmowe rzucenie: zachowany identyfikator',free.id===W.ids.moon&&free.types.includes('darmowe'));
  check('Darmowe rzucenie: koszt pusty',cost.ok&&cost.items.length===0);
  const moonCast=C.cast(free,hf,cf,'success');
  check('Darmowe rzucenie: rzut rozliczony',moonCast.ok);
  check('Darmowe rzucenie: zużyty ładunek',W.moonCount(hf)===1);
  // P. Trwałość zapisu i czystość przeliczeń.
  const hsave=pickGift(pickBook(fresh(6),'druid-balance'),0,pool[0]);
  const saved=T.validate(JSON.parse(JSON.stringify(hsave)));
  check('Zapis: księga i dar',P.saved(saved).book==='druid-balance'&&P.saved(saved).gifts[0]===pool[0]);
  const stable=JSON.stringify(saved);T.calculate(saved);T.calculate(saved);
  check('Calculate czyste',stable===JSON.stringify(saved));
  // Zapisz postać do sprawdzenia panelu i przycisku na karcie zdolności.
  const ui=fresh(21);
  ui.pathBonuses[K]={choices:{'l6-2':['p80-l6-2-0'],'l11-3':['p80-l11-3-0'],'l16-4':['p80-l16-4-0'],'l21-5':['p80-l21-5-0']},attributes:{},book:'druid-balance',gifts:['','']};
  ui.abilityState.purchases=[W.ids.moon];
  const heroUi=T.validate(ui);
  const key='warcraft-rpg-10.1-local-v1',stored=JSON.parse(localStorage.getItem(key));stored.heroes=[heroUi];stored.selected=heroUi.id;localStorage.setItem(key,JSON.stringify(stored));
  return checks;
 });
 for(const [name,ok]of checks)assert.equal(ok,true,name);
 assert.deepEqual(errors,[]);
 await page.reload();
 const readHero=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]);
 assert.equal(await page.locator('[data-wybraniec-book]').count(),1,'panel Wybrańca pokazuje wybór księgi');
 assert.equal(await page.locator('[data-wybraniec-book] option').count(),3,'dwie księgi i opcja pusta');
 assert.equal(await page.locator('[data-wybraniec-gift]').count(),2,'dwa wybory darmowych zdolności');
 assert.equal(await page.locator('[data-wybraniec-charge="constellations-add"]').count(),1,'przycisk ładunku Konstelacji');
 assert.equal(await page.locator('[data-wybraniec-charge="moon-remove"]').count(),1,'przycisk korekty darmowego rzucenia');
 await page.locator('[data-wybraniec-book]').selectOption('druid-restoration');
 assert.equal((await readHero()).pathBonuses['Łowca|Wybraniec Dzikich Ostępów'].book,'druid-restoration','wybór księgi zapisany z panelu');
 const giftId=await page.evaluate(()=>WarcraftWybraniec.giftPool()[0]);
 await page.locator('[data-wybraniec-gift="0"]').selectOption(giftId);
 assert.equal((await readHero()).pathBonuses['Łowca|Wybraniec Dzikich Ostępów'].gifts[0],giftId,'wybór darmowej zdolności zapisany z panelu');
 await page.locator('[data-wybraniec-charge="constellations-add"]').click();
 assert.equal((await page.locator('#wybraniecStatus').textContent()).trim(),'1','licznik Konstelacji po dodaniu ładunku');
 assert.equal((await readHero()).castingTurns.uses['wybraniec:konstelacje'].count,1,'ładunek Konstelacji zapisany');
 assert.ok((await page.locator('#wybraniecNote').textContent()).includes('ładunek'),'komunikat po dodaniu ładunku');
 await page.evaluate(()=>{const key='warcraft-rpg-10.1-local-v1',data=JSON.parse(localStorage.getItem(key));data.heroes[0].castingTurns={turn:1,uses:{'wybraniec:ksiezyc':{turn:1,count:1}}};localStorage.setItem(key,JSON.stringify(data));});
 await page.reload();
 await page.locator('[data-character-tab="abilities"]').click();
 const moonButton=page.locator('[data-wybraniec-moon]');
 assert.equal(await moonButton.count(),1,'karta Księżycowego Ognia ma przycisk darmowego rzucenia');
 assert.ok((await moonButton.textContent()).includes('darmowe rzucenie (1)'),'przycisk pokazuje liczbę ładunków');
 const moonBadge=page.locator('[data-wybraniec-badge]');
 assert.equal(await moonBadge.count(),1,'karta pokazuje plakietkę darmowego rzucenia');
 assert.ok((await moonBadge.textContent()).includes('Księżycowe Ostrze'),'plakietka wskazuje źródło ładunku');
 page.once('dialog',dialog=>dialog.accept());
 await moonButton.click();
 const afterCast=await page.evaluate(()=>({hero:JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0],status:document.getElementById('abilityCastStatus').textContent}));
 assert.equal(afterCast.hero.castingTurns?.uses?.['wybraniec:ksiezyc']?.count||0,0,'darmowe rzucenie zużywa ładunek');
 assert.ok(afterCast.status.includes('Darmowe rzucenie'),'status potwierdza darmowe rzucenie: '+afterCast.status);
 assert.equal(await page.locator('[data-wybraniec-badge]').count(),0,'plakietka znika po zużyciu ładunku');
 assert.equal(await page.locator('[data-wybraniec-moon]').isDisabled(),true,'brak ładunków blokuje przycisk');
 assert.deepEqual(errors,[]);
 console.log('PASS: Wybraniec Dzikich Ostępów (str. 80) — '+checks.length+' assertions: Dar Niebios, księga i darmowe zdolności, Gwiazda Przewodnia, Hołd Natury, Znaki na Niebie, Błogosławieństwo Bogini, Obrońca Natury, Walący się Nieboskłon, Skąpane w świetle gwiazd ostępy, Duch-Zwiadowca, Potęga Konstelacji, Księżycowe Ostrze/Strzały, darmowe rzucenie Księżycowego Ognia, zapis i panel');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
