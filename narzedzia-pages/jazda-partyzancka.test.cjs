'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,P=WarcraftPaths,C=WarcraftCompanions,W=WarcraftJazdaPartyzancka,checks=[];
  const check=(name,value)=>checks.push([name,!!value]);
  const KEY='Łowca|Jazda Partyzancka';
  const fresh=(level=1)=>{const h=T.fresh();h.className='Łowca';h.path='Jazda Partyzancka';h.level=level;h.abilityState=A.fresh();h.pathBonuses={[KEY]:{choices:{},attributes:{}}};return T.validate(h);};
  const control=(level=1)=>{const h=T.fresh();h.className='Łowca';h.path='';h.level=level;h.abilityState=A.fresh();h.pathBonuses={};h.attrs.STR.base+=2;h.attrs.CHA.base+=2;return T.validate(h);};
  const choose=(h,m,ids)=>{h.pathBonuses[KEY].choices[m]=ids;return T.validate(h);};
  const perk=(h,id)=>P.perks(h).find(p=>p.id===id);
  const profile=(h,type)=>C.profile(h,T.calculate(h),{template:'pet-'+type,edits:{},skillEdits:{}});
  // A. Poziom 1: wszystkie trzy perki i stałe premie.
  const h1=fresh(1),c1=T.calculate(h1),s1=A.state(h1,c1);
  const plain=T.validate((()=>{const h=T.fresh();h.className='Łowca';h.path='';h.level=1;h.abilityState=A.fresh();h.pathBonuses={};return h;})());
  const cp=T.calculate(plain);
  check('Poziom 1: wszystkie trzy perki',['p83-l1-0-0','p83-l1-0-1','p83-l1-0-2'].every(id=>P.perks(h1).some(p=>p.id===id)));
  check('Poziom 1: +2 STR i +2 CHA',c1.a.STR-cp.a.STR===2&&c1.a.CHA-cp.a.CHA===2);
  check('Poziom 1: Jeździectwo (2)',c1.skillState.skills.riding.rank===2);
  check('Poziom 1: Oręż I–II',s1.allowed['war-arms']?.includes(1)&&s1.allowed['war-arms']?.includes(2)&&!s1.allowed['war-arms']?.includes(3));
  check('Poziom 1: Manewry Jeździeckie I–II',s1.allowed.riding?.includes(1)&&s1.allowed.riding?.includes(2)&&!s1.allowed.riding?.includes(3));
  check('Poziom 1: Strzelectwo usunięte',!s1.allowed['hunter-marks']);
  check('Poziom 1: Triumf i Gniew',P.grants(h1).includes('war-arms:1:triumf')&&P.grants(h1).includes('war-fury:1:gniew'));
  check('Poziom 1: Triumf i Gniew w zdolnościach',s1.owned.has('war-arms:1:triumf')&&s1.owned.has('war-fury:1:gniew'));
  check('Poziom 1: Energia zachowana',c1.stats.energy>0);
  // B. Dosiadanie Przyjaciela: ruchy Towarzysza.
  const pet1=profile(h1,'offensive'),pet1c=profile(control(1),'offensive');
  check('Dosiadanie: Ruch +1',pet1.stats.move-pet1c.stats.move===1);
  check('Dosiadanie: Szarża +1',pet1.stats.charge-pet1c.stats.charge===1);
  check('Dosiadanie: Bieg +2',pet1.stats.run-pet1c.stats.run===2);
  check('Dosiadanie: adnotacja o trafieniu −15',pet1.notes.some(n=>n.includes('−15')));
  // C. Kulbaka: Kondycja i reakcje Towarzysza.
  const h3=fresh(3),pet3=profile(h3,'offensive'),pet3c=profile(control(3),'offensive');
  check('Kulbaka: Kondycja +2',pet3.stats.stamina-pet3c.stats.stamina===2);
  check('Kulbaka: Unik +5',pet3.skillChances.dodge-pet3c.skillChances.dodge===5);
  check('Kulbaka: Parada +5',pet3.skillChances.parry-pet3c.skillChances.parry===5);
  check('Kulbaka: Wytrzymałość +5',pet3.skillChances.endurance-pet3c.skillChances.endurance===5);
  check('Kulbaka: adnotacja o karze Uniku',W.automatic(h3,perk(h3,'p83-l3-1-0')).some(t=>t.includes('−20')));
  // D. Poziom 6: wybór jednego Adepta.
  const h6=choose(fresh(6),'l6-2',['p83-l6-2-1']);
  check('Adept: wybór zapisany',P.saved(h6).choices['l6-2'][0]==='p83-l6-2-1');
  check('Adept: tylko jeden perk poziomu 6',P.perks(h6).filter(p=>p.level===6).length===1);
  check('Adept Dwuręcznych: adnotacja +1,5',W.automatic(h6,perk(h6,'p83-l6-2-1')).some(t=>t.includes('+1,5')&&t.includes('1/20 STR')));
  const h6u=choose(fresh(6),'l6-2',['p83-l6-2-1']);
  h6u.hands.main.catalogId='mace2';h6u.hands.main.grip=2;h6u.hands.off.catalogId='none';
  const c6u=T.calculate(T.validate(h6u));
  check('Adept Dwuręcznych: bez wierzchowca bez adnotacji',!(c6u.combatEventNotes||'').includes('Adept Broni Dwuręcznych'));
  const rec=C.createRecords(h6u,c6u,'mount-bojowy-sredni',{quantity:1,source:'wierzchowce',persistent:true});
  check('Adept Dwuręcznych: wierzchowiec dodany',rec.ok);
  if(rec.ok){
   h6u.mount=rec.records[0].id;const mounted=T.validate(h6u),cm=T.calculate(mounted);
   check('Adept Dwuręcznych: warunki wierzchowca i broni',W.isMounted(mounted)&&W.twoHanded(mounted));
   check('Adept Dwuręcznych: adnotacja automatyczna',(cm.combatEventNotes||'').includes('Adept Broni Dwuręcznych'));
  }
  // E. Poziom 12: dwa wybory.
  const h12=choose(fresh(12),'l12-3',['p83-l12-3-0','p83-l12-3-3']);
  check('Poziom 12: dwa perki',P.perks(h12).filter(p=>p.level===12).length===2);
  check('Poziom 12: zapis dwóch wyborów',P.saved(h12).choices['l12-3'].filter(Boolean).length===2);
  check('Bolas: adnotacja +10',W.automatic(h12,perk(h12,'p83-l12-3-0')).some(t=>t.includes('+10')));
  check('Skok Gniewu: adnotacja 1d8',W.automatic(h12,perk(h12,'p83-l12-3-3')).some(t=>t.includes('1d8')));
  // F. Poziomy 17 i 23: po jednym wyborze.
  const h17=choose(fresh(17),'l17-4',['p83-l17-4-0']);
  check('Poziom 17: wybór',P.saved(h17).choices['l17-4'][0]==='p83-l17-4-0');
  check('Jeździeckie Trafienia: adnotacja',W.automatic(h17,perk(h17,'p83-l17-4-0')).some(t=>t.includes('wzdłuż trasy')));
  const h23=choose(fresh(23),'l23-5',['p83-l23-5-0']);
  check('Poziom 23: wybór',P.saved(h23).choices['l23-5'][0]==='p83-l23-5-0');
  check('Grupowe Łowy: adnotacja Okrzyku',W.automatic(h23,perk(h23,'p83-l23-5-0')).some(t=>t.includes('Okrzyk bitewny')));
  // G. Zapis i dwa przeliczenia bez mutacji.
  const saved=T.validate(JSON.parse(JSON.stringify(h23))),stable=JSON.stringify(saved);
  T.calculate(saved);T.calculate(saved);
  check('Zapis: wybory ścieżki',P.saved(saved).choices['l23-5'][0]==='p83-l23-5-0');
  check('Calculate czyste',stable===JSON.stringify(saved));
  // H. Bohater do sprawdzenia panelu.
  const ui=fresh(23);
  ui.pathBonuses[KEY]={choices:{'l6-2':['p83-l6-2-1'],'l12-3':['p83-l12-3-0','p83-l12-3-3'],'l17-4':['p83-l17-4-0'],'l23-5':['p83-l23-5-0']},attributes:{}};
  const heroUi=T.validate(ui),key='warcraft-rpg-10.1-local-v1',stored=JSON.parse(localStorage.getItem(key));stored.heroes=[heroUi];stored.selected=heroUi.id;localStorage.setItem(key,JSON.stringify(stored));
  return checks;
 });
 for(const [name,ok]of checks)assert.equal(ok,true,name);
 assert.deepEqual(errors,[]);
 await page.reload();
 const panel=await page.locator('#jazdaChoices').textContent();
 assert.ok(panel.includes('Dosiadanie Przyjaciela'),'panel pokazuje Dosiadanie Przyjaciela');
 assert.ok(panel.includes('Kulbaka'),'panel pokazuje Kulbakę');
 assert.ok(panel.includes('Adept Broni Dwuręcznych'),'panel pokazuje Adepta Broni Dwuręcznych');
 assert.ok(panel.includes('Bolas'),'panel pokazuje Bolas');
 assert.ok(panel.includes('Grupowe Łowy'),'panel pokazuje Grupowe Łowy');
 assert.deepEqual(errors,[]);
 console.log('PASS: Jazda Partyzancka (str. 83) — '+checks.length+' assertions: premie poziomu 1, Dosiadanie Przyjaciela, Kulbaka, Adept Broni Dwuręcznych, wybory 12/17/23, zapis i panel');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
