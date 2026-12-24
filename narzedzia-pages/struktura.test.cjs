'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
const root=path.resolve(__dirname,'..');
(async()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(html,/<base href="assets\/">/);
 for(const match of html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))"/g))assert.ok(fs.existsSync(path.join(root,'assets',match[1])),match[1]);
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch();
  const http='http://127.0.0.1:'+server.address().port+'/';
  for(const url of [pathToFileURL(path.join(root,'index.html')).href,http]){
   const context=await browser.newContext(),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));
   page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   await page.goto(url);await page.waitForLoadState('networkidle');
   const result=await page.evaluate(()=>({scripts:[...document.scripts].filter(s=>s.src).every(s=>new URL(s.src).pathname.includes('/assets/')),images:[...document.images].map(i=>({src:i.src,loaded:i.complete&&i.naturalWidth>0})),pdf:document.querySelector('#pdfPage').href,background:getComputedStyle(document.querySelector('.brand-art'),'::before').backgroundImage,abilities:WarcraftAbilities.data.abilities.length}));
   assert.equal(result.scripts,true);assert.ok(result.abilities>400);
   for(const image of result.images)assert.equal(image.loaded,true,image.src);
   assert.match(result.background,/assets\/Logo(?:%20| )Warcraft\.jpg/);
   const pdf=new URL(result.pdf);assert.ok(!pdf.pathname.includes('/assets/'));
   if(pdf.protocol==='file:')assert.ok(fs.existsSync(require('node:url').fileURLToPath(pdf)));
   else assert.equal((await fetch(pdf,{method:'HEAD'})).status,200);
   assert.deepEqual(errors,[]);await context.close();
  }
  console.log('PASS: source structure, unchanged entry point, offline and HTTP, scripts, styles, images, CSS background and original PDF');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
