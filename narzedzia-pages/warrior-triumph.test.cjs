'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const out=[],check=(label,value)=>out.push([label,!!value]),calc=h=>WarcraftTest.calculate(h),h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Wojownik';h.extraResources=[];
  check('added',WarcraftWarrior.syncResources(h));const r=h.extraResources[0];WarcraftResourceFormulas.apply(h,calc(h));check('source formula',r.maximum===Math.max(0,Math.floor(calc(h).a.CHA/5-2+h.level/10)));check('empty current',r.current===0);check('no duplicate',!WarcraftWarrior.syncResources(h)&&h.extraResources.length===1);
  h.level=25;h.attrs.CHA.other+=10;WarcraftResourceFormulas.apply(h,calc(h));check('live attributes and level',r.maximum===Math.max(0,Math.floor(calc(h).a.CHA/5-2+2.5))&&r.current===0);
  h.talents={Wojownik:{5:'Wojownik:5:3'}};WarcraftResourceFormulas.apply(h,calc(h));check('shouter bonus once',r.maximum===Math.max(0,Math.floor(calc(h).a.CHA/5-2+2.5)+1));const loaded=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));check('reload no duplicate',!WarcraftWarrior.syncResources(loaded)&&loaded.extraResources.length===1);
  h.extraResources=[{id:'custom',name:'Triumf',maximum:7,current:4}];check('existing resource preserved',!WarcraftWarrior.syncResources(h)&&h.extraResources[0].id==='custom'&&!h.extraResources[0].formula&&h.extraResources[0].current===4);
  h.className='Mag';h.extraResources=[];check('other class not granted',!WarcraftWarrior.syncResources(h)&&h.extraResources.length===0);h.className='Wojownik';check('class switch grant',WarcraftWarrior.syncResources(h));return out;
 });for(const [label,value]of checks)assert.equal(value,true,label);
 assert.equal(await page.locator('.extra-resource').count(),1);assert.match(await page.locator('.extra-resource').textContent(),/Triumf/);assert.match(await page.locator('[id^=extra-formula-]').textContent(),/CHA.*5.*2.*Poziom.*10/);
 await page.reload();assert.equal(await page.locator('.extra-resource').count(),1);assert.deepEqual(errors,[]);
 console.log('PASS: automatic warrior Triumf, handbook formula, live scaling, Krzykacz, existing resources, no duplication/refill and UI reload');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
