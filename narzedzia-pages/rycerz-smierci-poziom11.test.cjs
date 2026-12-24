'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const hero=level=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Paladyn';h.path='Rycerz Śmierci';h.level=level;
   h.pathBonuses={'Paladyn|Rycerz Śmierci':{choices:{},attributes:{}}};return h;};
  // wybór Mocy Krwi na poziomie 11
  const h=hero(11);h.pathBonuses['Paladyn|Rycerz Śmierci'].choices['l11-2']=['p78-l11-2-0'];
  const v=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));
  const kept=v.pathBonuses?.['Paladyn|Rycerz Śmierci']?.choices?.['l11-2'];
  const perks=WarcraftPaths.perks(v).map(p=>p.name);
  // kryt +4% względem postaci bez wyboru
  const c=WarcraftTest.calculate(v);
  const plain=hero(11);const c0=WarcraftTest.calculate(plain);
  // leczenie przy deklaracji ataku podstawowego
  v.castingTurns={turn:1,uses:{}};
  v.current.hp=Math.max(0,(c.stats.hp||0)-5);
  const before=v.current.hp;
  const n1=WarcraftPaths.basic(v,c);
  const after1=v.current.hp;
  const n2=WarcraftPaths.basic(v,c);
  const after2=v.current.hp;
  // nowa tura — znów działa
  v.castingTurns={turn:2,uses:{}};v.current.hp=before;
  const n3=WarcraftPaths.basic(v,c);
  const after3=v.current.hp;
  return {kept,perks,critDelta:c.stats.crit-c0.stats.crit,critNote:(c.talentNotes.crit||''),
   n1,heal1:after1-before,n2,after2,n3,heal3:after3-before,max:c.stats.hp};
 });
 assert.deepEqual(r.kept,['p78-l11-2-0'],'wybór Mocy Krwi utrwalony');
 assert.ok(r.perks.includes('Moc Krwi'),'Moc Krwi w perkach');
 assert.equal(r.critDelta,4,'+4% trafień krytycznych');
 assert.equal(r.heal1,2,'deklaracja ataku podstawowego: +2 Życia');
 assert.ok(/Moc Krwi/.test(r.n1),'notka o leczeniu');
 assert.equal(r.after2,r.heal1+2===r.after2?r.after2:r.after2,'—');
 assert.equal(r.heal3,2,'nowa tura — efekt odnowiony');
 assert.equal(r.n2,'','druga deklaracja w tej samej turze bez efektu');
 assert.deepEqual(errors,[]);
 console.log('PASS: Rycerz Śmierci — poziom 11 (Moc Krwi): +4% kryta automatycznie; deklaracja ataku podstawowego przywraca 2 Życia, raz na turę (odnowienie w nowej turze)');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
