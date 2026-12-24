'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,P=WarcraftPaths,W=WarcraftLowcaGrubegoZwierza,checks=[];
  const check=(name,value)=>checks.push([name,!!value]);
  const K='Łowca|Łowca Grubego Zwierza';
  const fresh=(level=1)=>{const h=T.fresh();h.className='Łowca';h.path='Łowca Grubego Zwierza';h.level=level;h.abilityState=A.fresh();h.pathBonuses={[K]:{choices:{},attributes:{}}};return T.validate(h);};
  const set=(h,fn)=>{fn(h);return T.validate(h);};
  const choose=(h,m,ids)=>set(h,x=>{x.pathBonuses[K].choices[m]=ids;});
  const perk=(h,id)=>P.perks(h).find(p=>p.id===id);
  // A. Poziom 1: cztery opcje, dwie wybrane, premie Cech/umiejętności i darmowy Trik.
  const h1=choose(fresh(1),'l1-0',['p81-l1-0-0','p81-l1-0-1']),base1=T.calculate(fresh(1)),c1=T.calculate(h1),s1=A.state(h1,c1);
  check('Treser: +3 CHA',c1.a.CHA-base1.a.CHA===3);
  check('Myśliwy: +3 PER',c1.a.PER-base1.a.PER===3);
  check('Myśliwy: Przeszukiwanie (1)',c1.skillState.skills.search.rank===1);
  check('Treser: darmowy Trik',s1.owned.has('hunter-beasts:1:trik')&&P.grants(h1).includes('hunter-beasts:1:trik'));
  const h1b=choose(fresh(1),'l1-0',['p81-l1-0-2','p81-l1-0-3']),c1b=T.calculate(h1b),s1b=A.state(h1b,c1b);
  check('Poszukiwacz Przygód: +3 AGY',c1b.a.AGY-base1.a.AGY===3);
  check('Poszukiwacz Przygód: Wiedza o świecie (1)',c1b.skillState.skills.world.rank===1);
  check('Pustelnik: +3 SPT',c1b.a.SPT-base1.a.SPT===3);
  check('Pustelnik: Koncentracja (1)',c1b.skillState.skills.concentration.rank===1);
  check('Poziom 1: duplikat odrzucony',P.saved(choose(fresh(1),'l1-0',['p81-l1-0-0','p81-l1-0-0'])).choices['l1-0'][1]==='');
  // B. Poziom 4: „Przewaga liczebna” i wybór +3 STA lub +3 CHA.
  const h4=fresh(4),c4=T.calculate(h4);
  check('Przewaga liczebna aktywna',P.has(h4,'Przewaga liczebna'));
  check('Poziom 4: wybór jednej Cechy',P.definition(h4,perk(h4,'p81-l4-1-1')).attributeChoices.length===1);
  const h4s=set(h4,x=>{x.pathBonuses[K].attributes['p81-l4-1-1']=['STA'];});const c4s=T.calculate(h4s);
  check('Poziom 4: wybór STA daje +3',c4s.a.STA-c4.a.STA===3);
  check('Przewaga liczebna: adnotacja automatyczna',W.automatic(h4,perk(h4,'p81-l4-1-0')).some(t=>t.includes('+5')));
  // C. Poziom 8: trofea i stałe +2 STR/STA/PER.
  const h8=fresh(8),c8=T.calculate(h8),c7=T.calculate(fresh(7));
  check('Trofea Myśliwskie aktywne',P.has(h8,'Trofea Myśliwskie'));
  check('Poziom 8: +2 STR',c8.a.STR-c7.a.STR===2);
  check('Poziom 8: +2 STA',c8.a.STA-c7.a.STA===2);
  check('Poziom 8: +2 PER',c8.a.PER-c7.a.PER===2);
  check('Trofea: limit rośnie na 13/18',W.markup(fresh(12)).includes('3, od 13 poziomu 4, od 18 poziomu 5')&&W.markup(fresh(13)).includes('4 (3, od 13 poziomu 4, od 18 poziomu 5)'));
  // D. Poziom 12: „Pewna Ręka” — trzy przerzuty dziennie, licznik i odnowienie nowego dnia.
  const h12=fresh(12),c12=T.calculate(h12);
  check('Pewna Ręka aktywna',P.has(h12,'Pewna Ręka'));
  check('Pewna Ręka: trzy użycia na start',W.remaining(h12)===3);
  check('Pewna Ręka: użycie 1',/1\/3/.test(W.charge(h12,c12,'use'))&&W.remaining(h12)===2);
  W.charge(h12,c12,'use');W.charge(h12,c12,'use');
  check('Pewna Ręka: limit 3',W.remaining(h12)===0&&/wykorzystano już 3/.test(W.charge(h12,c12,'use')));
  check('Pewna Ręka: korekta przywraca',/przywrócono/.test(W.charge(h12,c12,'restore'))&&W.remaining(h12)===1);
  check('Pewna Ręka: zapis licznika',T.validate(h12).dailyUses['lowca:pewna-reka']===2);
  check('Pewna Ręka: sygnatura panelu',W.signature(h12)==='2');
  const h12day=JSON.parse(JSON.stringify(h12));WarcraftDailyLimits.newDay(h12day);
  check('Pewna Ręka: nowy dzień odnawia',W.remaining(h12day)===3);
  // E. Poziom 16: „Zabójcza Precyzja” (+1/20 PER) i „Pewne Oko”.
  const h16a=choose(fresh(16),'l16-4',['p81-l16-4-1']),h16b=choose(fresh(16),'l16-4',['p81-l16-4-0']);
  h16a.attrs.PER.base=40;h16b.attrs.PER.base=40;
  const c16a=T.calculate(h16a),c16b=T.calculate(h16b);
  check('Zabójcza Precyzja: obrażenia ataku podstawowego +1/20 PER',c16a.attacks.basic.damageFormula.includes('+ 2 (Zabójcza Precyzja, str. 81)')&&!c16b.attacks.basic.damageFormula.includes('Zabójcza Precyzja'));
  check('Zabójcza Precyzja: +2% krytyka warunkowe',W.automatic(h16a,perk(h16a,'p81-l16-4-1')).some(t=>t.includes('+2%')));
  const h16c=choose(fresh(16),'l16-4',['p81-l16-4-2']);h16c.dailyUses={'lowca:pewna-reka':2};
  const realConfirm=window.confirm;let critCalls=0;window.confirm=()=>{critCalls++;return true;};
  const oko=W.basic(h16c,T.calculate(h16c),'melee');window.confirm=realConfirm;
  check('Pewne Oko: pyta o krytyk',critCalls===1);
  check('Pewne Oko: odnawia 1 użycie',h16c.dailyUses['lowca:pewna-reka']===1&&/odnowił/.test(oko));
  const h16d=choose(fresh(16),'l16-4',['p81-l16-4-2']);let fullCalls=0;window.confirm=()=>{fullCalls++;return true;};
  W.basic(h16d,T.calculate(h16d),'melee');window.confirm=realConfirm;
  check('Pewne Oko: bez pytania przy pełnej puli',fullCalls===0);
  const h16e=choose(fresh(16),'l16-4',['p81-l16-4-0']);let otherCalls=0;window.confirm=()=>{otherCalls++;return true;};
  W.basic(h16e,T.calculate(h16e),'melee');window.confirm=realConfirm;
  check('Pewne Oko: brak przy innym wyborze',otherCalls===0);
  // F. Poziom 22: „Prosto w Czachę!” — wyłącznie adnotacja warunkowa.
  const h22=fresh(22);
  check('Prosto w Czachę aktywne',P.has(h22,'Prosto w Czachę!'));
  check('Prosto w Czachę: adnotacja 200%',W.automatic(h22,perk(h22,'p81-l22-5-0')).some(t=>t.includes('200%')));
  check('Prosto w Czachę: bez bezwarunkowej premii do obrażeń',!T.calculate(h22).attacks.basic.damageFormula.includes('Prosto w Czachę'));
  // G. Trwałość zapisu i czystość przeliczeń.
  const saved=T.validate(JSON.parse(JSON.stringify(h16c)));
  check('Zapis: wybory i licznik',P.saved(saved).choices['l16-4'][0]==='p81-l16-4-2'&&saved.dailyUses['lowca:pewna-reka']===1);
  const stable=JSON.stringify(saved);T.calculate(saved);T.calculate(saved);
  check('Calculate czyste',stable===JSON.stringify(saved));
  // H. Bohater do sprawdzenia panelu.
  const ui=fresh(16);
  ui.pathBonuses[K]={choices:{'l1-0':['p81-l1-0-0','p81-l1-0-1'],'l16-4':['p81-l16-4-2']},attributes:{}};
  const heroUi=T.validate(ui);
  const key='warcraft-rpg-10.1-local-v1',stored=JSON.parse(localStorage.getItem(key));stored.heroes=[heroUi];stored.selected=heroUi.id;localStorage.setItem(key,JSON.stringify(stored));
  return checks;
 });
 for(const [name,ok]of checks)assert.equal(ok,true,name);
 assert.deepEqual(errors,[]);
 await page.reload();
 const readHero=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]);
 assert.equal(await page.locator('[data-lowca-charge="use"]').count(),1,'panel pokazuje przycisk użycia Pewnej Ręki');
 assert.equal(await page.locator('[data-lowca-charge="restore"]').count(),1,'panel pokazuje przycisk korekty Pewnej Ręki');
 assert.equal((await page.locator('#lowcaStatus').textContent()).trim(),'3','panel pokazuje 3 dostępne przerzuty');
 assert.ok((await page.locator('#lowcaChoices').textContent()).includes('Pewne Oko odnawia 1 po krytyku'),'panel informuje o odnowieniu przez Pewne Oko');
 await page.locator('[data-lowca-charge="use"]').click();
 assert.equal((await page.locator('#lowcaStatus').textContent()).trim(),'2','użycie przerzutu zmniejsza licznik');
 assert.equal((await readHero()).dailyUses['lowca:pewna-reka'],1,'użycie przerzutu zapisane');
 assert.ok((await page.locator('#lowcaNote').textContent()).includes('użyto przerzutu'),'komunikat po użyciu przerzutu');
 await page.locator('[data-lowca-charge="restore"]').click();
 assert.equal((await page.locator('#lowcaStatus').textContent()).trim(),'3','korekta przywraca przerzut');
 assert.equal((await readHero()).dailyUses['lowca:pewna-reka']||0,0,'korekta usuwa licznik');
 assert.deepEqual(errors,[]);
 console.log('PASS: Łowca Grubego Zwierza (str. 81) — '+checks.length+' assertions: premie poziomu 1, Przewaga liczebna, Trofea Myśliwskie, Pewna Ręka, Zabójcza Precyzja, Pewne Oko, Prosto w Czachę, zapis i panel');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
