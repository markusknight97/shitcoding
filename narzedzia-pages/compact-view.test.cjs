'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright'),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await page.evaluate(()=>{const key='warcraft-rpg-10.1-local-v1',data=JSON.parse(localStorage.getItem(key)),h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Druid';h.path='Adept Astromancji';h.level=15;h.extraPU=1000;h.abilityState.purchases=['druid-balance:1:ksiezycowy-ogien','druid-balance:1:sloneczny-blask','druid-balance:1:gwiezdne-wplywy','druid-restoration:1:gwaltowny-wzrost','druid-restoration:1:orzezwienie','druid-feral:1:forma-kota'];data.heroes=[h];data.selected=h.id;localStorage.setItem(key,JSON.stringify(data));});
  await page.reload();await page.locator('[data-character-tab=abilities]').click();
  const screenshots=path.resolve(__dirname,'../.tmp/testy/compact-view');fs.mkdirSync(screenshots,{recursive:true});
  for(const width of [1440,390]){await page.setViewportSize({width,height:1000});if(await page.locator('#compactView').getAttribute('aria-pressed')==='true')await page.locator('#compactView').click();
   const measure=()=>page.locator('#owned-active').evaluate(e=>({height:e.getBoundingClientRect().height,rows:e.querySelectorAll('.ability-row').length,buttons:e.querySelectorAll('[data-cast-ability]').length,columns:getComputedStyle(e).gridTemplateColumns}));
   const normal=await measure();await page.locator('#compactView').click();const compact=await measure();
   assert.equal(compact.rows,normal.rows);assert.equal(compact.buttons,normal.buttons);assert.ok(compact.height<normal.height,'Compact must be shorter at '+width);
   if(width===1440){assert.ok(compact.height<normal.height*.7,'Desktop ability list should shrink by at least 30%');assert.equal(compact.columns.split(' ').length,2);}
   else {const minimum=await page.locator('#owned-active [data-cast-ability]').evaluateAll(buttons=>Math.min(...buttons.map(b=>b.getBoundingClientRect().height)));assert.ok(minimum>=40);}
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   console.log('Compact '+width+': '+Math.round(normal.height)+' → '+Math.round(compact.height)+' px ('+Math.round((1-compact.height/normal.height)*100)+'% mniej)');
   await page.screenshot({path:path.join(screenshots,width+'.png')});await page.locator('#compactView').click();assert.ok(Math.abs((await measure()).height-normal.height)<1,'Original height restored within subpixel rounding');
  }
  assert.deepEqual(errors,[]);console.log('PASS: substantial compact layout, two desktop columns, all abilities/actions retained, mobile touch targets, no overflow and full reversibility');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
