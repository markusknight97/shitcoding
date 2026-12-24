'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const hero=level=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Paladyn';h.path='Obrońca';h.level=level;
   h.pathBonuses={'Paladyn|Obrońca':{choices:{'l1-0':['p76-l1-0-0']},attributes:{}}};return WarcraftTest.validate(h);};
  const out={};
  // Poziom 17: oba perki przyznane automatycznie
  const h=hero(17);
  out.has17={czempion:WarcraftPaths.has(h,'Czempion Naaru'),attrs:WarcraftPaths.has(h,'+2 CHA, +2 SPT')};
  // +2 CHA/+2 SPT: porównanie z poziomem 16
  const c17=WarcraftTest.calculate(h),c16=WarcraftTest.calculate(hero(16));
  out.delta={CHA:c17.a.CHA-c16.a.CHA,SPT:c17.a.SPT-c16.a.SPT};
  // Limit dzienny: 3 + 2 (Czempion Naaru)
  const dar=WarcraftSourceAbilities.owned(h).find(a=>a.sourceTag==='Ścieżka'&&a.name==='Dar Naaru');
  const c=WarcraftTest.calculate(h);
  out.limit=WarcraftDailyLimits.limit(dar,h,c);
  h.dailyUses=WarcraftDailyLimits.validate({});h.dailyUses[dar.id]=4;out.reason4=WarcraftDailyLimits.reason(dar,h,c)||'';
  h.dailyUses[dar.id]=5;out.reason5=WarcraftDailyLimits.reason(dar,h,c)||'';
  // Notka w opisie zdolności
  out.note=/Czempion Naaru \(str\. 76\): limit dzienny/.test(WarcraftAbilityEffects.effective(dar,h,c));
  // Poziom 22: notka Opieki Naaru w panelu
  const h22=hero(22);WarcraftObronca.init({hero:()=>h22,update:()=>{},save:()=>{}});WarcraftObronca.decorate(h22);
  out.opieka=(document.getElementById('obroncaControls')?.textContent||'').includes('Opieka Naaru');
  return out;
 });
 assert.equal(r.has17.czempion,true,'Czempion Naaru przyznany automatycznie na poziomie 17');
 assert.equal(r.has17.attrs,true,'+2 CHA/+2 SPT przyznane automatycznie');
 assert.deepEqual(r.delta,{CHA:2,SPT:2},'+2 CHA i +2 SPT względem poziomu 16');
 assert.equal(r.limit,5,'limit dzienny Daru/Gniewu Naaru = 3 + 2');
 assert.equal(r.reason4,'','4. użycie dozwolone');
 assert.ok(r.reason5.includes('5'),'5. użycie zablokowane z notą o limicie 5');
 assert.equal(r.note,true,'notka Czempiona w opisie zdolności');
 assert.equal(r.opieka,true,'notka Opieki Naaru w panelu Obrońcy');
 assert.deepEqual(errors,[]);
 console.log('PASS: Obrońca — poziom 17: Czempion Naaru (+2 użycia dziennie Daru/Gniewu Naaru, limit 5, blokada po wyczerpaniu) i +2 CHA/+2 SPT automatycznie; poziom 22: notka Opieki Naaru (ręcznie przy stole)');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
