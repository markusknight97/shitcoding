'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright'),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.evaluate(()=>{const key='warcraft-rpg-10.1-local-v1',all=JSON.parse(localStorage.getItem(key)),h=all.heroes.find(h=>h.id===all.selected);h.className='Paladyn';h.path='Kleryk Kuźni';h.level=10;h.forge={weapon:'',learned:[WarcraftForge.gifts.find(a=>a.name==='Buty Szybkości').id],exchangedAt:10};localStorage.setItem(key,JSON.stringify(all));});await page.reload();await page.locator('[data-character-tab=abilities]').click();await page.locator('#owned-tab-forge').click();const button=page.locator('[data-forget-forge]');assert.equal(await button.isEnabled(),true);assert.match(await page.locator('.forge-exchange-reason').textContent(),/Na tym poziomie wymieniono już/);
 page.once('dialog',async dialog=>{assert.match(dialog.message(),/przekraczasz limit.*MG/s);await dialog.dismiss();});await button.click();assert.equal(await button.count(),1);
 page.once('dialog',async dialog=>{await dialog.accept();});await button.click();assert.equal(await button.count(),0);await page.reload();assert.equal(await button.count(),0);
 assert.equal(await page.locator('.forge-exchange-reason').count(),0);console.log('PASS: extra exchange enabled with warning, GM confirmation, cancellation, acceptance and persistence');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
