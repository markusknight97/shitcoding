'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,P=WarcraftPaths,C=WarcraftCompanions,W=WarcraftWladcaBestii,checks=[];
  const check=(name,value)=>checks.push([name,!!value]);
  const KEY='Łowca|Władca Bestii';
  const fresh=(level=1)=>{const h=T.fresh();h.className='Łowca';h.path='Władca Bestii';h.level=level;h.abilityState=A.fresh();h.pathBonuses={[KEY]:{choices:{},attributes:{}}};return T.validate(h);};
  const set=(h,fn)=>{fn(h);return T.validate(h);};
  const choose=(h,m,ids)=>set(h,x=>{x.pathBonuses[KEY].choices[m]=ids;});
  const perk=(h,id)=>P.perks(h).find(p=>p.id===id);
  const profile=(h,type)=>C.profile(h,T.calculate(h),{template:'pet-'+type,edits:{},skillEdits:{}});
  // A. Poziom 1: jedna z czterech opcji i jej stałe premie.
  const base1=T.calculate(fresh(1));
  const h1=choose(fresh(1),'l1-0',['p82-l1-0-0']),c1=T.calculate(h1),s1=A.state(h1,c1);
  check('Treser: +4 CHA',c1.a.CHA-base1.a.CHA===4);
  check('Treser: darmowy Trik',s1.owned.has('hunter-beasts:1:trik')&&P.grants(h1).includes('hunter-beasts:1:trik'));
  const h1m=choose(fresh(1),'l1-0',['p82-l1-0-1']),c1m=T.calculate(h1m);
  check('Myśliwy: +4 PER',c1m.a.PER-base1.a.PER===4);
  check('Myśliwy: Przeszukiwanie (1)',c1m.skillState.skills.search.rank===1);
  const h1b=choose(fresh(1),'l1-0',['p82-l1-0-2']),c1b=T.calculate(h1b);
  check('Poszukiwacz Przygód: +4 AGY',c1b.a.AGY-base1.a.AGY===4);
  check('Poszukiwacz Przygód: Wiedza o świecie (1)',c1b.skillState.skills.world.rank===1);
  const h1p=choose(fresh(1),'l1-0',['p82-l1-0-3']),c1p=T.calculate(h1p);
  check('Pustelnik: +4 SPT',c1p.a.SPT-base1.a.SPT===4);
  check('Pustelnik: Koncentracja (1)',c1p.skillState.skills.concentration.rank===1);
  check('Poziom 1: jeden wybór i duplikat odrzucony',P.saved(choose(fresh(1),'l1-0',['p82-l1-0-0','p82-l1-0-0'])).choices['l1-0'].length===1);
  // B. Poziom 3: Adept jeździectwa — rangi, księga i ruchy towarzyszy.
  const h3=choose(fresh(3),'l3-1',['p82-l3-1-1']),c3=T.calculate(h3),s3=A.state(h3,c3);
  check('Adept: Jeździectwo (2)',c3.skillState.skills.riding.rank===2);
  check('Adept: Księga Manewrów I–II',s3.allowed.riding?.includes(1)&&s3.allowed.riding?.includes(2)&&!s3.allowed.riding?.includes(3));
  const h3b=choose(fresh(3),'l3-1',['p82-l3-1-0']),p3=profile(h3,'offensive'),p3b=C.profile(h3b,T.calculate(h3b),{template:'pet-offensive'});
  check('Adept: ruchy +1',p3.stats.move-p3b.stats.move===1);
  check('Adept: szarża +1',p3.stats.charge-p3b.stats.charge===1);
  check('Adept: bieg +2',p3.stats.run-p3b.stats.run===2);
  check('Adept: adnotacja o braku kary',W.automatic(h3,perk(h3,'p82-l3-1-1')).some(t=>t.includes('-30')));
  // C. Poziom 7: Zwierzęce Zmysły i Dobrze wykarmiony.
  const h7=choose(fresh(7),'l7-2',['p82-l7-2-0']),h7b=choose(fresh(7),'l7-2',['p82-l7-2-1']);
  const pet7=profile(h7,'offensive'),pet7b=C.profile(h7b,T.calculate(h7b),{template:'pet-offensive'});
  check('Zwierzęce Zmysły: +1 reakcja',pet7.stats.reactions-pet7b.stats.reactions===1);
  check('Zwierzęce Zmysły: Unik +5',pet7.skillChances.dodge-pet7b.skillChances.dodge===5);
  check('Zwierzęce Zmysły: Parada +5',pet7.skillChances.parry-pet7b.skillChances.parry===5);
  check('Zwierzęce Zmysły: Wytrzymałość +5',pet7.skillChances.endurance-pet7b.skillChances.endurance===5);
  const petDef=profile(h7b,'defensive'),petDefBase=profile(h7,'defensive');
  check('Dobrze wykarmiony: defensywny +4 Życia',petDef.stats.hp-petDefBase.stats.hp===4);
  check('Dobrze wykarmiony: adnotacja o typach',W.automatic(h7b,perk(h7b,'p82-l7-2-1')).some(t=>t.includes('defensywny: +4 Życia')));
  // D. Poziom 12: Dotyk Przyjaciela i Taktyka Walki Zaczepnej.
  const h12=choose(fresh(12),'l12-3',['p82-l12-3-0']),s12=A.state(h12,T.calculate(h12));
  check('Dotyk Przyjaciela: Wylizanie Ran',s12.owned.has('hunter-beasts:1:wylizanie-ran')&&P.grants(h12).includes('hunter-beasts:1:wylizanie-ran'));
  check('Dotyk Przyjaciela: adnotacja leczenia',W.automatic(h12,perk(h12,'p82-l12-3-0')).some(t=>t.includes('1d6+1/20 CHA')));
  const h12t=choose(fresh(12),'l12-3',['p82-l12-3-1']);
  check('Taktyka: adnotacja +2',W.automatic(h12t,perk(h12t,'p82-l12-3-1')).some(t=>t.includes('+2')));
  // E. Poziom 16: Padnij! i Nie padaj! pozostają ręczne, ale opisane.
  const h16=choose(fresh(16),'l16-4',['p82-l16-4-0']),h16b=choose(fresh(16),'l16-4',['p82-l16-4-1']);
  check('Padnij!: adnotacja',W.automatic(h16,perk(h16,'p82-l16-4-0')).some(t=>t.includes('przekierowanie')));
  check('Nie padaj!: adnotacja',W.automatic(h16b,perk(h16b,'p82-l16-4-1')).some(t=>t.includes('raz na godzinę')));
  // F. Poziom 22: Szybcy i krytyczni — +5% tylko w turach 1–3.
  const h22=choose(fresh(22),'l22-5',['p82-l22-5-0']),h22b=choose(fresh(22),'l22-5',['p82-l22-5-1']);
  const c22=T.calculate(h22),c22b=T.calculate(h22b);
  check('Szybcy: poza walką bez premii',c22.stats.crit===c22b.stats.crit);
  WarcraftCooking.startCombat(h22,c22,[],{manual:true});WarcraftCooking.startCombat(h22b,c22b,[],{manual:true});
  const c22r1=T.calculate(h22),c22br1=T.calculate(h22b);
  check('Szybcy: +5% krytyka w turze 1',c22r1.stats.crit-c22br1.stats.crit===5);
  check('Szybcy: adnotacja w panelu',W.markup(h22).includes('aktywne w turze 1/3'));
  check('Szybcy: +5% krytyka towarzysza',profile(h22,'offensive').stats.crit-C.profile(h22b,c22br1,{template:'pet-offensive'}).stats.crit===5);
  WarcraftCooking.nextTurn(h22,c22r1,{},[]);WarcraftCooking.nextTurn(h22,c22r1,{},[]);WarcraftCooking.nextTurn(h22b,c22br1,{},[]);WarcraftCooking.nextTurn(h22b,c22br1,{},[]);
  check('Szybcy: nadal +5% w turze 3',T.calculate(h22).stats.crit-T.calculate(h22b).stats.crit===5);
  WarcraftCooking.nextTurn(h22,T.calculate(h22),{},[]);WarcraftCooking.nextTurn(h22b,T.calculate(h22b),{},[]);
  check('Szybcy: brak premii w turze 4',T.calculate(h22).stats.crit===T.calculate(h22b).stats.crit);
  // G. Wezwanie Władcy: dwa użycia dziennie, korekta i nowy dzień.
  const w=choose(fresh(22),'l22-5',['p82-l22-5-1']),wc=T.calculate(w);
  check('Wezwanie: dwa użycia',W.remaining(w)===2);
  check('Wezwanie: użycie 1',/1\/2/.test(W.charge(w,wc,'use'))&&W.remaining(w)===1);
  W.charge(w,wc,'use');
  check('Wezwanie: limit 2',W.remaining(w)===0&&/wykorzystano już 2/.test(W.charge(w,wc,'use')));
  check('Wezwanie: korekta',/przywrócono/.test(W.charge(w,wc,'restore'))&&W.remaining(w)===1);
  check('Wezwanie: zapis licznika',T.validate(w).dailyUses['wladca:wezwanie']===1);
  check('Wezwanie: sygnatura panelu',W.signature(w).startsWith('1/'));
  const wd=JSON.parse(JSON.stringify(w));WarcraftDailyLimits.newDay(wd);
  check('Wezwanie: nowy dzień odnawia',W.remaining(wd)===2);
  // H. Zapis i dwa przeliczenia bez mutacji.
  const saved=T.validate(JSON.parse(JSON.stringify(w))),stable=JSON.stringify(saved);T.calculate(saved);T.calculate(saved);
  check('Zapis: wybór i licznik',P.saved(saved).choices['l22-5'][0]==='p82-l22-5-1'&&saved.dailyUses['wladca:wezwanie']===1);
  check('Calculate czyste',stable===JSON.stringify(saved));
  // I. Bohater do sprawdzenia panelu.
  const ui=fresh(22);ui.pathBonuses[KEY]={choices:{'l1-0':['p82-l1-0-1'],'l3-1':['p82-l3-1-1'],'l7-2':['p82-l7-2-0'],'l12-3':['p82-l12-3-0'],'l16-4':['p82-l16-4-0'],'l22-5':['p82-l22-5-1']},attributes:{}};
  const heroUi=T.validate(ui),key='warcraft-rpg-10.1-local-v1',stored=JSON.parse(localStorage.getItem(key));stored.heroes=[heroUi];stored.selected=heroUi.id;localStorage.setItem(key,JSON.stringify(stored));
  return checks;
 });
 for(const [name,ok]of checks)assert.equal(ok,true,name);
 assert.deepEqual(errors,[]);
 await page.reload();
 const readHero=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]);
 assert.equal(await page.locator('[data-wladca-charge="use"]').count(),1,'panel pokazuje przycisk użycia Wezwania');
 assert.equal(await page.locator('[data-wladca-charge="restore"]').count(),1,'panel pokazuje przycisk korekty Wezwania');
 assert.equal((await page.locator('#wladcaStatus').textContent()).trim(),'2','panel pokazuje 2 dostępne użycia');
 assert.ok((await page.locator('#wladcaChoices').textContent()).includes('Adept jeździectwa'),'panel pokazuje adnotacje ścieżki');
 await page.locator('[data-wladca-charge="use"]').click();
 assert.equal((await page.locator('#wladcaStatus').textContent()).trim(),'1','użycie Wezwania zmniejsza licznik');
 assert.equal((await readHero()).dailyUses['wladca:wezwanie'],1,'użycie Wezwania zapisane');
 assert.ok((await page.locator('#wladcaNote').textContent()).includes('użyto'),'komunikat po użyciu Wezwania');
 await page.locator('[data-wladca-charge="restore"]').click();
 assert.equal((await page.locator('#wladcaStatus').textContent()).trim(),'2','korekta przywraca użycie');
 assert.equal((await readHero()).dailyUses['wladca:wezwanie']||0,0,'korekta usuwa licznik');
 assert.deepEqual(errors,[]);
 console.log('PASS: Władca Bestii (str. 82) — '+checks.length+' assertions: premie poziomu 1, Adept jeździectwa, Zwierzęce Zmysły, Dobrze wykarmiony, Dotyk Przyjaciela, Taktyka, Padnij!, Nie padaj!, Szybcy i krytyczni, Wezwanie Władcy, zapis i panel');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
