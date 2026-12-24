'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,P=WarcraftPaths,E=WarcraftAbilityEffects,Tal=WarcraftTalents,checks=[];
  const check=(name,value)=>checks.push([name,!!value]);
  const giftA='shieldbearer:1:niegodziwe-narzedzia-wielka-tarcza-opieki',giftB='shieldbearer:1:niegodziwe-narzedzia-dwie-tarcze-sprawiedliwosci';
  const fresh=(level=1)=>{const h=T.fresh();h.className='Paladyn';h.path='Tarczownik';h.level=level;h.abilityState=A.fresh();h.pathBonuses={'Paladyn|Tarczownik':{choices:{},attributes:{}}};return T.validate(h);};
  const set=(h,fn)=>{fn(h);return T.validate(h);};
  const choose=(h,m,ids)=>set(h,x=>{x.pathBonuses['Paladyn|Tarczownik'].choices[m]=ids;});
  const withGift=id=>set(fresh(1),h=>{h.pathBonuses['Paladyn|Tarczownik'].shieldGift=id;});
  // A: dostęp do księgi, brak Pomsty, darmowe „Podstawy obrony”.
  const h1=fresh(1),c1=T.calculate(h1),s1=A.state(h1,c1);
  check('Księga Tarczownika I–II',JSON.stringify(s1.allowed.shieldbearer)===JSON.stringify([1,2]));
  check('Brak III kręgu na poziomie 1',!s1.allowed.shieldbearer.includes(3));
  check('Księga Pomsty usunięta',!s1.allowed['pal-retribution']);
  check('Księga Światła I–II',s1.allowed['pal-light']?.includes(1)&&s1.allowed['pal-light']?.includes(2));
  check('Podstawy obrony automatycznie',s1.owned.has('pal-protection:1:podstawy-obrony'));
  check('Droga wyrozumiałości aktywna',P.has(h1,'Droga wyrozumiałości'));
  // B: przed wyborem nie ma żadnego z dwóch „Niegodziwych narzędzi”.
  check('Brak darmowego daru przed wyborem',WarcraftTarczownik.grants(h1).length===0&&!s1.owned.has(giftA)&&!s1.owned.has(giftB));
  // C: wybór daru i trwały zapis.
  const hA=withGift(giftA),sA=A.state(hA,T.calculate(hA));
  check('Dar zapisany',P.saved(hA).shieldGift===giftA);
  check('Dar przyznany',sA.owned.has(giftA));
  check('Drugi dar nieprzyznany',!sA.owned.has(giftB));
  const hB=withGift(giftB),sB=A.state(hB,T.calculate(hB));
  check('Drugi dar przyznany',sB.owned.has(giftB)&&!sB.owned.has(giftA));
  const bad=withGift('shieldbearer:1:niegodziwe-narzedzia-nieistnieje');
  check('Nieprawidłowy dar odrzucony',!P.saved(bad).shieldGift);
  // D: „Dotyk światła” — zasięg „dotyk” i koszt Energii −1.
  const light=E.effective(A.byId['pal-light:1:swiete-swiatlo'],h1,T.calculate(h1));
  check('Dotyk światła: zasięg',/^Zasięg: dotyk$/m.test(light));
  check('Dotyk światła: koszt',/^Koszt: 2 Energii$/m.test(light));
  check('Dotyk światła: adnotacja',light.includes('Dotyk światła (str. 79)'));
  // E: „+1 PU, +10 Odwagi” z poziomu 6.
  const h6=choose(fresh(6),'l6-1',['p79-l6-1-1']);
  check('Poziom 6: +1 PU',P.generalPU(h6)===1);
  const h6b=choose(fresh(6),'l6-1',['p79-l6-1-0']);
  check('Poziom 6: inny wybór bez PU',P.generalPU(h6b)===0);
  // F: „Ciało i duch” — STA += 1/5 końcowego SPT.
  const h11=choose(fresh(11),'l11-2',['p79-l11-2-0']),c11=T.calculate(h11),c11b=T.calculate(fresh(11));
  check('Ciało i duch: STA +SPT/5',c11.a.STA-c11b.a.STA===Math.floor(c11.a.SPT/5));
  check('Ciało i duch: SPT bez zmian',c11.a.SPT===c11b.a.SPT);
  // G: talenty Tarczownika ukryte bez „Ścieżki Tarczy”.
  const h5=fresh(5);
  check('Talenty Tarczownika ukryte',!Tal.options(h5,5).some(t=>t.path==='Tarczownik'));
  const h5p=set(h5,h=>{h.abilityState.purchases=['shieldbearer:2:sciezka-tarczy'];});
  const t5=Tal.options(h5p,5).filter(t=>t.path==='Tarczownik');
  check('Talenty Tarczownika widoczne',t5.length===2);
  check('Talent Tarczownika: ID i nazwa',t5.some(t=>t.id==='Paladyn:5:tarczownik-1'&&t.name==='Szarża tarczą'));
  // H: „Tarcza to życie” otwiera III krąg.
  const h10=set(fresh(10),h=>{h.abilityState.purchases=['shieldbearer:2:sciezka-tarczy'];});
  check('III krąg zamknięty bez talentu',!A.state(h10,T.calculate(h10)).allowed.shieldbearer.includes(3));
  const h10t=set(h10,h=>{h.talents={Paladyn:{10:'Paladyn:10:tarczownik-1'}};});
  check('III krąg otwarty przez Tarczę to życie',A.state(h10t,T.calculate(h10t)).allowed.shieldbearer.includes(3));
  check('circleThree aktywne',WarcraftTarczownik.circleThree(h10t));
  // I: Wigor Tarczownika — progi 40/55 STA.
  const w=set(fresh(10),h=>{h.abilityState.purchases=['shieldbearer:2:sciezka-tarczy','shieldbearer:3:wigor-tarczownika'];h.talents={Paladyn:{10:'Paladyn:10:tarczownik-1'}};h.attrs.STA.base=60;h.weight=200;});
  const wBase=set(JSON.parse(JSON.stringify(w)),h=>{h.abilityState.purchases=['shieldbearer:2:sciezka-tarczy'];});
  const cw=T.calculate(w),cwBase=T.calculate(wBase);
  check('Wigor: zdolność wykupiona',A.state(w,cw).owned.has('shieldbearer:3:wigor-tarczownika'));
  check('Wigor: +3 Obciążenia (40 STA)',cw.stats.load-cwBase.stats.load===3);
  check('Wigor: +2 maks. Życia (55 STA)',cw.stats.hp-cwBase.stats.hp===2);
  check('Wigor: nadmiar wagi −3',cwBase.excess-cw.excess===3);
  check('Wigor: kara z Obciążenia +15',cw.overload-cwBase.overload===15);
  check('Wigor: próg śmierci z nowego Życia',cw.death===Math.floor(-(10+cw.stats.hp/2)));
  // J: dwie tarcze — Blok ze średniej +5% i ruch +1/+1/+2.
  const dual=set(fresh(11),h=>{h.pathBonuses['Paladyn|Tarczownik'].choices['l11-2']=['p79-l11-2-2'];h.pathBonuses['Paladyn|Tarczownik'].shieldGift=giftB;h.hands.main.catalogId='shield';h.hands.off.catalogId='shield';});
  const dualOne=set(JSON.parse(JSON.stringify(dual)),h=>{h.hands.off.catalogId='none';});
  const cd=T.calculate(dual),cdOne=T.calculate(dualOne);
  check('Dwie tarcze: dar przyznany',A.state(dual,cd).owned.has(giftB));
  check('Dwie tarcze: Blok średnia +5',cd.handTotals.block===cdOne.handTotals.block+5);
  check('Dwie tarcze: źródło Bloku',String(cd.paladinBlockSource||'').includes('Dwie tarcze sprawiedliwości'));
  check('Ciężar Tarcz: Ruch +1',cd.stats.move===cdOne.stats.move+1);
  check('Ciężar Tarcz: Szarża +1',cd.stats.charge===cdOne.stats.charge+1);
  check('Ciężar Tarcz: Bieg +2',cd.stats.run===cdOne.stats.run+2);
  // K: trwałość zapisu i ponowne przeliczenie.
  const saved=T.validate(JSON.parse(JSON.stringify(hA)));
  check('Dar przeżywa zapis',P.saved(saved).shieldGift===giftA);
  check('Dar działa po zapisie',A.state(saved,T.calculate(saved)).owned.has(giftA));
  const stable=JSON.stringify(saved);T.calculate(saved);T.calculate(saved);
  check('Calculate czyste',stable===JSON.stringify(saved));
  const key='warcraft-rpg-10.1-local-v1',stored=JSON.parse(localStorage.getItem(key)),ui=fresh(1);stored.heroes=[ui];stored.selected=ui.id;localStorage.setItem(key,JSON.stringify(stored));
  return checks;
 });
 for(const [name,ok]of checks)assert.equal(ok,true,name);
 assert.deepEqual(errors,[]);
 // Wybór daru w panelu ścieżki i zapis przez obsługę change.
 await page.reload();
 const giftSelect=page.locator('[data-tarczownik-gift]');
 assert.equal(await giftSelect.count(),1,'panel Tarczownika pokazuje wybór daru');
 assert.equal(await giftSelect.locator('option').count(),3,'dwie zdolności i opcja pusta');
 await giftSelect.selectOption('shieldbearer:1:niegodziwe-narzedzia-wielka-tarcza-opieki');
 const savedGift=await page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0].pathBonuses['Paladyn|Tarczownik'].shieldGift);
 assert.equal(savedGift,'shieldbearer:1:niegodziwe-narzedzia-wielka-tarcza-opieki','wybór daru zapisany z panelu');
 assert.deepEqual(errors,[]);
 console.log('PASS: Tarczownik (str. 79, 469–473) — '+checks.length+' assertions: księga I–II bez Pomsty, darmowe Podstawy obrony, wybór Niegodziwych narzędzi, Dotyk światła, +1 PU, Ciało i duch, talenty za Ścieżkę Tarczy, Tarcza to życie → III krąg, Wigor, dwie tarcze, trwałość zapisu i wybór w panelu');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
