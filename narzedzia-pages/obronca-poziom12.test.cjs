'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const hero=(level,choices)=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Paladyn';h.path='Obrońca';h.level=level;
   h.restrictedPU=WarcraftBookPools.validate({});
   h.pathBonuses={'Paladyn|Obrońca':{choices,attributes:{}}};return WarcraftTest.validate(h);};
  const out={};
  // Księga Modlitw — pula PU na poziomie 12
  {
   const h=hero(12,{'l12-3':['p76-l12-3-2']}),c=WarcraftTest.calculate(h);
   const pool=WarcraftBookPools.pools(h,c).find(p=>p.id==='path-76-12-priest-light-priest-discipline');
   out.pool={present:!!pool,total:pool&&pool.total,circles:pool&&pool.circles,books:pool&&pool.books,
    sptExpected:1+Math.floor(c.a.SPT/15),
    candidates:pool&&WarcraftAbilities.data.abilities.filter(a=>WarcraftBookPools.accepts(h,pool,a)&&WarcraftAbilities.requirements(a,h,c,new Set()).ok).slice(0,3).map(a=>a.id),
    hasBlessed:WarcraftPaths.has(h,'Błogosławiony Oręż'),hasPrayer:WarcraftPaths.has(h,'Księga Modlitw')};
   // zakup: zaznacz pulę jako potwierdzoną i kup pierwszą zdolność Kręgu I
   if(pool){
    h.restrictedPU.confirmed.push(pool.id);
    const a=WarcraftAbilities.byId[out.pool.candidates[0]];
    const cost=a.cost;
    h.restrictedPU.purchases.push({pool:pool.id,ability:a.id});
    const s=WarcraftAbilities.state(h,c);
    out.purchase={active:s.restricted.active.has(a.id),remaining:s.restricted.remaining.get(pool.id),cost};
   }
   // poziom 18: +2 PU i Krąg II
   const h18=hero(18,{'l12-3':['p76-l12-3-2']}),c18=WarcraftTest.calculate(h18);
   const pool18=WarcraftBookPools.pools(h18,c18).find(p=>p.id==='path-76-12-priest-light-priest-discipline');
   out.pool18={total:pool18&&pool18.total,circles:pool18&&pool18.circles,
    expected:1+Math.floor(c18.a.SPT/15)+2};
   // poziom 11: pula jeszcze nie istnieje
   const h11=hero(11,{}),c11=WarcraftTest.calculate(h11);
   out.before=!WarcraftBookPools.pools(h11,c11).some(p=>p.id.startsWith('path-76-12'));
  }
  // Draenei: poziom 7 nie pozwala wybrać perku już wybranego na poziomie 1
  {
   const h=hero(7,{'l1-0':['p76-l7-2-2'],'l7-2':['p76-l7-2-2']});
   const res=WarcraftPaths.saved(h);
   const l7=res?.choices?.['l7-2'];
   out.l7Reject={value:l7};
   // poprawny wybór: pozostały z 2 niewybranych bonusów
   const h2=hero(7,{'l1-0':['p76-l7-2-2'],'l7-2':['p76-l7-2-0']});
   const res2=WarcraftPaths.saved(h2);
   out.l7Accept=res2?.choices?.['l7-2'];
  }
  return out;
 });
 assert.equal(r.pool.present,true,'pula Księgi Modlitw aktywna na poziomie 12');
 assert.equal(r.pool.total,r.pool.sptExpected,'total = 1 + 1/15 SPT');
 assert.deepEqual(r.pool.circles,[1],'Krąg I na poziomie 12');
 assert.deepEqual(r.pool.books,['priest-light','priest-discipline'],'Księgi Światła i Dyscypliny');
 assert.ok(r.pool.candidates.length,'dostępne zdolności Kręgu I');
 assert.equal(r.purchase.active,true,'kupiona zdolność aktywna');
 assert.equal(r.purchase.remaining,r.pool.total-r.purchase.cost,'PU pobrane z puli');
 assert.equal(r.pool18.total,r.pool18.expected,'poziom 18: +2 PU');
 assert.deepEqual(r.pool18.circles,[1,2],'poziom 18: Krąg II');
 assert.equal(r.before,true,'brak puli poniżej poziomu 12');
 assert.deepEqual(r.l7Reject.value,[''],'poziom 7 odrzuca perk wybrany na poziomie 1');
 assert.deepEqual(r.l7Accept,['p76-l7-2-0'],'poziom 7 akceptuje pozostały bonus');
 assert.deepEqual(errors,[]);
 console.log('PASS: Obrońca — poziom 12: pula Księgi Modlitw (1+1/15 SPT PU, Krąg I, Księgi Światła i Dyscypliny; od 18: +2 PU i Krąg II); poziom 7 Draenei wyklucza perk wybrany na poziomie 1');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
