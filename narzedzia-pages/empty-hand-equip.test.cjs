'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const load=async(mode)=>{await page.evaluate(mode=>{
  const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Wojownik';h.path='Pogromca';h.level=10;h.startingEquipmentClass='Wojownik';h.hands=WarcraftWeapons.fresh();h.armorPieces=WarcraftEquipment.fresh();
  WarcraftWarriorFurther.sync(h,WarcraftTest.calculate(h));h.inventory[0].id='test-harpoon';h.hands.main.catalogId=mode==='blocked'?'sword2':mode==='empty'?'none':'sword1';
  if(mode==='giant'){h.hands.main.catalogId='sword2';h.abilityState.extraBooks=['war-fury@3'];h.abilityState.purchases=['war-fury:3:uscisk-giganta'];}
  if(mode==='no-items')h.inventory=[];
  const two=WarcraftInventory.fresh();Object.assign(two,{id:'test-two',type:'weapon',name:'Testowa broń dwuręczna'});two.weapon.catalogId='axe2';if(mode!=='no-items')h.inventory.push(two);
  localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));
 },mode);await page.reload();await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=equipment]').click();};
 const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0]);
 await load('off');assert.equal(await page.locator('[data-equip-empty-hand=main]').isVisible(),false);assert.equal(await page.locator('[data-equip-empty-hand=off]').isVisible(),true);
 await page.locator('[data-equip-empty-hand=off]').click();assert.equal(await page.locator('[data-equip-empty-hand=off]').getAttribute('aria-expanded'),'true');
 assert.equal(await page.locator('[data-hand-inventory=off] option[value="test-two"]').count(),0);
 await page.locator('[data-hand-inventory=off]').selectOption('test-harpoon');let h=await saved();assert.equal(h.hands.off.catalogId,'slayerHarpoon');assert.equal(h.hands.main.catalogId,'sword1');assert.equal(h.inventory.some(i=>i.id==='test-harpoon'),false);assert.equal(await page.locator('[data-equip-empty-hand=off]').isVisible(),false);
 assert.equal(await page.evaluate(()=>{const h=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0],c=WarcraftTest.calculate(h),plain=JSON.parse(JSON.stringify(h));plain.hands.off=WarcraftWeapons.freshItem();return c.a.STR-WarcraftTest.calculate(plain).a.STR;}),3);
 await page.reload();await page.locator('[data-character-tab=equipment]').click();assert.equal((await saved()).hands.off.catalogId,'slayerHarpoon');
 await load('blocked');assert.equal(await page.locator('[data-equip-empty-hand=off]').isVisible(),false);
 await load('empty');assert.equal(await page.locator('[data-equip-empty-hand=main]').isVisible(),true);await page.locator('[data-equip-empty-hand=main]').click();await page.locator('[data-hand-inventory=main]').selectOption('test-harpoon');assert.equal((await saved()).hands.main.catalogId,'slayerHarpoon');
 await load('giant');assert.equal(await page.locator('[data-equip-empty-hand=off]').isVisible(),true);await page.locator('[data-equip-empty-hand=off]').click();assert.equal(await page.locator('[data-hand-inventory=off] option[value="test-two"]').count(),1);await page.locator('[data-hand-inventory=off]').selectOption('test-two');assert.equal((await saved()).hands.off.catalogId,'axe2');
 await load('no-items');await page.locator('[data-equip-empty-hand=off]').click();assert.equal(await page.locator('[data-hand-inventory=off]').isDisabled(),true);assert.match(await page.locator('[data-hand-inventory=off]').textContent(),/Brak pasujących/);
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);console.log('PASS: empty-hand equip UI, harpoon off-hand and attributes, main hand, two-handed lock/Giant exception, no copies, reload, empty list and mobile');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
