'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage();page.on('pageerror',e=>console.error(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');const r=await page.evaluate(()=>{
  const out={},h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Kapłan';h.level=7;h.path='Kapłan Uczty';const calc=()=>WarcraftTest.calculate(h);
  const base=calc();
  h.talents['Kapłan']={5:'Kapłan:5:3'};const crown=calc();
  out.crown=['hp','energy','stamina','speed','load'].every(k=>crown.stats[k]===base.stats[k]+1);
  out.crownNotes=['hp','energy','stamina','speed','load'].every(k=>String(crown.talentNotes?.[k]||'').includes('Ukoronowanie wiary'));
  h.talents['Kapłan']={5:''};h.armorPieces.torso.type='plate';h.armorPieces.torso.rarity='magic';const armored=calc();h.talents['Kapłan']={5:'Kapłan:5:1'};const wiara=calc();
  out.armorDown=wiara.armorExact===armored.armorExact-0.5&&armored.armorExact>0;out.armorNote=wiara.wiaraArmor&&wiara.wiaraArmor.includes('−0,5');
  out.resistUp=wiara.resist===armored.resist+2;out.resistNote=wiara.wiaraResist&&wiara.wiaraResist.includes('+2');
  h.armorPieces.torso.type='none';h.armorPieces.torso.rarity='ordinary';
  h.talents['Kapłan']={5:'Kapłan:5:4'};h.abilityState.extraBooks=['priest-discipline@3'];h.abilityState.purchases=['priest-discipline:1:krzyz-plomieni'];const voidHero=h;voidHero.current.energy=0;const ability=WarcraftAbilities.byId['priest-discipline:1:krzyz-plomieni'];
  out.planOkWithoutEnergy=WarcraftCasting.plan(ability,voidHero,voidHero.energy!==undefined?calc():calc()).ok;const planNote=WarcraftCasting.plan(ability,h,calc());
  out.planNote=planNote.ok&&planNote.note.includes('Energia z pustki')&&planNote.note.includes('Szaleństwem');
  const beforeInsanity=h.insanity;let cast;try{cast=WarcraftCasting.cast(ability,h,calc(),'success',{voidPayment:'insanity'});out.castResult=cast;}catch(err){out.castError=err.message;}
  out.insanityPayment=cast.ok&&h.current.energy===0&&h.insanity===beforeInsanity+3&&cast.note.includes('Energia z pustki')&&h.castingTurns.uses['priest-discipline:1:krzyz-plomieni']?.count===1;
  const saved=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));out.reloadInsanity=saved.insanity===h.insanity;
  h.castingTurns=WarcraftCasting.validateTurns({turn:5,uses:{}});const pay=WarcraftCasting.cast(ability,h,calc(),'success',{voidPayment:'energy'});
  out.energyPayment=pay.ok&&h.current.energy===-3;
  h.current.energy=Math.max(0,h.current.energy);h.insanity=beforeInsanity;
  // Święty pośpiech — nota na zielono i pogrubiona.
  h.talents['Kapłan']={5:'Kapłan:5:2'};const heirName=WarcraftTalents.options(h,5).find(t=>t.id==='Kapłan:5:2').name;
  const source=WarcraftSourceAbilities.owned(h).find(a=>a.sourceTag==='Talent'&&a.name===heirName);out.hastePassive=source&&source.kind==='pasywna';
  const target=WarcraftAbilities.byId['priest-discipline:1:slowo-mocy-tarcza']?WarcraftAbilities.byId['priest-discipline:1:slowo-mocy-tarcza']:WarcraftAbilities.data.abilities.find(a=>a.name==='Słowo Mocy: Tarcza');
  const html=WarcraftAbilityEffects.render(target,h,calc());out.noteFlag=html.includes('ability-passive-highlight')&&html.includes('Święty pośpiech — cel otrzymuje bonus do ruchów +1/+2/+3.');
  return out;
 });for(const key of ['crown','crownNotes','armorDown','armorNote','resistUp','resistNote','planOkWithoutEnergy','planNote','insanityPayment','reloadInsanity','energyPayment','hastePassive','noteFlag'])assert.equal(r[key],true,key);
 // Interfejs: okienko Energii z pustki z krzyżykiem anulowania.
 await page.evaluate(()=>{const key='warcraft-rpg-10.1-local-v1',data=JSON.parse(localStorage.getItem(key)),h=data.heroes.find(h=>h.id===data.selected);h.className='Kapłan';h.level=7;h.path='Kapłan Uczty';h.talents['Kapłan']={5:'Kapłan:5:4'};h.abilityState.extraBooks=['priest-discipline@3'];h.abilityState.purchases=['priest-discipline:1:krzyz-plomieni'];h.current.energy=0;localStorage.setItem(key,JSON.stringify(data));});
 await page.reload();await page.locator('[data-character-tab=abilities]').click();const castButton=page.locator('#owned-active [data-cast-ability="priest-discipline:1:krzyz-plomieni"][data-cast-outcome="success"]');await castButton.click();const dialog=page.locator('dialog:has(.void-payment-close)');await dialog.waitFor({state:'visible'});await dialog.locator('.void-payment-close').click();await new Promise(r=>setTimeout(r,200));assert.equal(await dialog.count(),0);assert.match(await page.locator('#abilityCastStatus').textContent(),/Anulowano rzut/);assert.equal(await castButton.isEnabled(),true);
 console.log('PASS: level-5 priest talent bonuses applied, Void of Energy plan/insanity/energy payments, highlighted Holy Haste note and cancel button in payment dialog');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
