'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright'),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.evaluate(()=>{
  const check=(ok,message)=>{if(!ok)throw Error(message);},h=WarcraftTest.fresh();h.className='Mag';h.level=25;h.talents={Mag:{5:'Mag:5:2'}};h.hands.main.catalogId='wand';
  const boosted=WarcraftTest.calculate(h);h.talents.Mag[5]='';const base=WarcraftTest.calculate(h);
  check(boosted.stats.ranged===base.stats.ranged+7,'wand chance');check(boosted.attacks.ranged[0].damageParts.flat===base.attacks.ranged[0].damageParts.flat+2,'wand damage');
  h.talents.Mag[5]='Mag:5:2';h.hands.main.catalogId='bow';const bow=WarcraftTest.calculate(h);h.talents.Mag[5]='';check(WarcraftTest.calculate(h).stats.ranged===bow.stats.ranged,'bow unaffected');
  const pu=WarcraftTest.puBudget(h).free;h.talents.Mag[5]='Mag:5:3';check(WarcraftTest.calculate(h).stats.energy===bow.stats.energy+3,'intellect energy');check(WarcraftTest.puBudget(h).free===pu+1,'intellect PU');check(WarcraftTest.puBudget(h).free===pu+1,'no repeated PU');
  for(const [i,book]of [[1,'mage-fire'],[2,'mage-frost'],[3,'mage-arcane']]){h.talents.Mag[10]='Mag:10:'+i;const c=WarcraftTest.calculate(h),s=WarcraftAbilities.state(h,c),a=WarcraftAbilities.data.abilities.find(a=>a.bookId===book&&a.circle===3);check(s.available(a),'circle III '+book);const spell=WarcraftAbilities.data.abilities.find(a=>a.bookId===book&&/^Szansa:/m.test(a.text));check(/Szansa:.*\+ 5/.test(WarcraftAbilityEffects.effective(spell,h,c)),'chance '+book);h.level=9;check(!WarcraftAbilities.state(h,WarcraftTest.calculate(h)).available(a),'level gate');h.level=25;}
  h.talents.Mag[5]='Mag:5:4';const a=WarcraftAbilities.byId['mage-fire:1:kula-ognia'];for(const level of [5,10,15,20,25]){h.level=level;const html=WarcraftAbilityEffects.render(a,h,WarcraftTest.calculate(h));check(html.includes('Ognisty Pocisk'),'alternative');check(html.includes(level===5?'1d10':'1d10+'+(level/5-1)+'d4'),'damage scaling '+level);}
  check(WarcraftTest.validate(h).talents.Mag[5]===h.talents.Mag[5],'save');
  h.abilityState=WarcraftAbilities.fresh();h.abilityState.purchases.push(a.id);h.current.energy=0;h.talents.Mag[10]='Mag:10:1';h.castingTurns={turn:1,uses:{}};
  const crit=WarcraftTest.calculate(h).stats.crit;check(WarcraftCasting.castAlternative(a,h,WarcraftTest.calculate(h)).ok,'alternative at zero energy');check(h.current.energy===0,'zero cost');check(WarcraftTest.calculate(h).stats.crit===crit,'no immediate crit');check(!WarcraftCasting.castAlternative(a,h,WarcraftTest.calculate(h)).ok,'turn shared limit');
  WarcraftCasting.nextTurn(h);check(WarcraftTest.calculate(h).stats.crit===crit+7,'next turn crit');const saved=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));check(WarcraftTest.calculate(saved).stats.crit===crit+7,'crit persisted');WarcraftCasting.nextTurn(h);check(WarcraftTest.calculate(h).stats.crit===crit,'crit expired');
   h.talents.Mag[10]='Mag:10:3';h.current.energy=0;check(WarcraftCasting.castAlternative(a,h,WarcraftTest.calculate(h)).ok,'arcane cast');check(h.current.energy===1,'arcane regeneration');WarcraftCasting.nextTurn(h);h.current.energy=WarcraftTest.calculate(h).stats.energy;check(WarcraftCasting.castAlternative(a,h,WarcraftTest.calculate(h)).ok,'arcane full cast');check(h.current.energy===WarcraftTest.calculate(h).stats.energy,'energy capped');
 });
 for(const [className,path,glyphs,forge]of [['Wojownik','Rycerz',false,false],['Mag','Magiczne Ostrze',true,false],['Paladyn','Kleryk Kuźni',false,true],['Majster','Krasnoludzka Inżynieria',false,true],['Majster','Gnomia Inżynieria',false,false]]){
  await page.evaluate(({className,path})=>{const key='warcraft-rpg-10.1-local-v1',all=JSON.parse(localStorage.getItem(key)),h=all.heroes.find(h=>h.id===all.selected);h.className=className;h.path=path;localStorage.setItem(key,JSON.stringify(all));},{className,path});await page.reload();
   await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await page.locator('[data-character-tab=abilities]').click();await page.waitForFunction(()=>document.querySelector('#owned-active'));
   assert.equal(await page.locator('#owned-tab-glyphs').evaluate(e=>!e.hidden),glyphs,path+' glyphs');assert.equal(await page.locator('#owned-tab-forge').evaluate(e=>!e.hidden),forge,path+' forge');
 }
 assert.deepEqual(errors,[]);console.log('PASS: mage talents, alternative casting, next-turn crit, energy regeneration, persistence and conditional tabs');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
