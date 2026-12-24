'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright'),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{browser=await chromium.launch();const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
  assert.equal(await page.locator('.sidebar [data-tab=book]').count(),0);
  assert.equal(await page.locator('#menuSectionLabel').textContent(),'Pomoc');
  for(const expanded of [true,false]){await page.locator('#menuToggle').click();assert.equal(await page.locator('#menuToggle').getAttribute('aria-expanded'),String(expanded));assert.equal(await page.locator('.menu-help-icon').innerText(),'?');}
  const bookTab=page.locator('#character-tab-book');await bookTab.click();assert.equal(await page.locator('#book').isVisible(),true);assert.equal(await page.locator('#combatBar').isVisible(),false);assert.equal(await bookTab.getAttribute('aria-selected'),'true');
  await page.locator('#pageInput').fill('134');await page.locator('#pageInput').dispatchEvent('change');assert.match(await page.locator('#pageTitle').innerText(),/134/);
  await page.locator('#search').fill('Astromancji');await page.locator('#search').dispatchEvent('input');await page.waitForTimeout(400);assert.ok(await page.locator('#searchResults button').count());
  await page.locator('.book-return-character').click();assert.equal(await page.locator('#character-overview').isVisible(),true);assert.equal(await page.locator('#book').isVisible(),false);
  await page.locator('#pathRead').click();assert.equal(await page.locator('#book').isVisible(),true);assert.equal(await bookTab.getAttribute('aria-selected'),'true');
  await bookTab.focus();await page.keyboard.press('Home');assert.equal(await page.locator('#character-overview').isVisible(),true);await page.keyboard.press('End');assert.equal(await page.locator('#book').isVisible(),true);
  for(const compact of [false,true]){if((await page.locator('#compactView').getAttribute('aria-pressed')==='true')!==compact)await page.locator('#compactView').click();await page.setViewportSize({width:1440,height:900});const geometry=await page.evaluate(()=>{const tabs=document.querySelector('.character-tabs').getBoundingClientRect(),button=document.querySelector('#compactView').getBoundingClientRect();return {aligned:button.top>=tabs.top&&button.bottom<=tabs.bottom,right:button.right>tabs.right};});assert.equal(geometry.aligned,true);assert.equal(geometry.right,true);await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
  assert.deepEqual(errors,[]);console.log('PASS: book tab, no sidebar book item, inline right compact button, page/search/source navigation, return, keyboard and mobile');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
