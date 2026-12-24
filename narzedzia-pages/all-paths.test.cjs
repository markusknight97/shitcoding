'use strict';
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const audit=await page.evaluate(()=>{
  const failures=[],unresolved=[],stats={paths:0,levels:0,options:0};
  for(const [key,p]of Object.entries(PATH_DATA)){
   stats.paths++;if(!p.milestones.length)failures.push(key+': brak progów');
   const h=WarcraftTest.fresh();h.className=p.className;h.path=p.name;
   for(const level of new Set([1,25,...p.milestones.flatMap(m=>[m.level-1,m.level])].filter(l=>l>=1&&l<=25))){h.level=level;const a=WarcraftTest.calculate(h),b=WarcraftTest.calculate(h);stats.levels++;if(JSON.stringify(a.a)!==JSON.stringify(b.a)||Object.values(a.a).some(v=>!Number.isFinite(v)))failures.push(key+': niestabilne cechy');for(const perk of WarcraftPaths.perks(h))if(perk.level>level)failures.push(key+': przedwczesny perk');WarcraftAbilities.state(h,a);WarcraftSourceAbilities.owned(h);}
   for(const m of p.milestones.filter(m=>m.choose))for(const perk of m.perks.filter(p=>!m.fixed?.includes(p.id))){h.level=m.level;h.pathBonuses={[key]:{choices:{[m.id]:[perk.id]}}};if(key!=='Kapłan|Kapłan Uczty'&&!WarcraftPaths.perks(h).some(a=>a.id===perk.id))failures.push(key+': brak wyboru '+perk.name);const validated=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));if(key!=='Kapłan|Kapłan Uczty'&&validated.pathBonuses[key]?.choices[m.id]?.[0]!==perk.id)failures.push(key+': utrata wyboru');stats.options++;}
  }
  for(const [key,perks]of Object.entries(PATH_GRANTS))for(const [name,gifts]of Object.entries(perks)){
   if(!PATH_DATA[key].milestones.some(m=>m.perks.some(p=>p.name===name)))failures.push(key+': nieznany perk '+name);
   for(const gift of gifts)if(!WarcraftPaths.resolveGift(gift))unresolved.push(key+' / '+name+' / '+JSON.stringify(gift));
  }
  return {failures,unresolved,stats};
 });
 assert.deepEqual(audit.failures,[]);assert.deepEqual(audit.unresolved,[]);console.log(audit.stats);console.log('Unresolved grants:',audit.unresolved);
 const verified=await page.evaluate(()=>{
  const h=WarcraftTest.fresh();h.className='Wojownik';h.path='Gladiator';const key=WarcraftPaths.key(h),p=PATH_DATA[key],m=p.milestones[0],before=WarcraftTest.calculate(h),perk=m.perks.find(p=>p.name==='Zawodowiec');h.pathBonuses={[key]:{choices:{[m.id]:[perk.id]}}};const after=WarcraftTest.calculate(h);h.path='';const removed=WarcraftTest.calculate(h);h.path='Gladiator';const restored=WarcraftTest.calculate(h);
  h.className='Druid';h.path='Nauki Cenariusa';const d=WarcraftPaths.entry(h).milestones[0];h.pathBonuses[WarcraftPaths.key(h)]={choices:{[d.id]:[d.perks[0].id]}};const free=WarcraftPaths.grants(h),s=WarcraftAbilities.state(h,WarcraftTest.calculate(h));
  return {delta:after.a.STR-before.a.STR,parry:after.skillState.skills.parry.free,removed:removed.a.STR===before.a.STR,restored:restored.a.STR===after.a.STR,free,owned:[...s.granted]};
 });assert.equal(verified.delta,4);assert.equal(verified.parry,2);assert.ok(verified.removed&&verified.restored);assert.ok(verified.free.length&&verified.free.every(id=>verified.owned.includes(id)));
 const boundaries=await page.evaluate(()=>{
  const h=WarcraftTest.fresh();h.className='Wojownik';h.path='Gladiator';h.level=11;
  const k=WarcraftPaths.key(h),m=WarcraftPaths.entry(h).milestones.find(m=>m.level===11),base=WarcraftTest.calculate(h);
  const choice=m.perks.find(p=>p.name==='+2 do wybranej Cechy'),cha=m.perks.find(p=>p.name==='+4 CHA');
  h.pathBonuses={[k]:{choices:{[m.id]:[choice.id,cha.id]},attributes:{[choice.id]:['STR']}}};
  const a=WarcraftTest.calculate(h);h.level=10;const low=WarcraftPaths.totals(h);h.level=11;const high=WarcraftTest.calculate(h);
  h.className='Czarnoksiężnik';h.path='Służebnik Legionu';h.level=21;const bk=WarcraftPaths.key(h);
  const none=WarcraftPaths.totals(h);h.pathBonuses[bk]={branch:'Potęga Archimonda'};const arch=WarcraftPaths.totals(h);h.pathBonuses[bk]={branch:'Przewrotność Kil’jaedena'};const kil=WarcraftPaths.totals(h);
  h.path='Nekrolita';h.level=1;const nk=WarcraftPaths.key(h),n=WarcraftPaths.entry(h).milestones[0];h.pathBonuses[nk]={choices:{[n.id]:[n.perks[0].id]}};const necro=WarcraftAbilities.access(h);h.pathBonuses[nk]={choices:{[n.id]:[n.perks[1].id]}};const knight=WarcraftAbilities.access(h);
  return {str:a.a.STR-base.a.STR,cha:a.a.CHA-base.a.CHA,low:low.attributes,stable:a.a.STR===high.a.STR,none:none.attributes,arch:arch.attributes,kil:kil.attributes,necro:necro.allowed,knight:knight.allowed};
 });assert.equal(boundaries.str,2);assert.equal(boundaries.cha,4);assert.deepEqual(boundaries.low,{});assert.ok(boundaries.stable);assert.deepEqual(boundaries.none,{INT:4});assert.deepEqual(boundaries.arch,{INT:7,STA:3});assert.deepEqual(boundaries.kil,{INT:6,CHA:4});assert.deepEqual(boundaries.necro.necromancy,[1,2]);assert.ok(!boundaries.necro['warlock-destruction']);assert.deepEqual(boundaries.knight.death,[1,2]);assert.ok(!boundaries.knight.necromancy);
 await page.locator('#pathSelect').selectOption('Gladiator');await page.locator('[data-path-choice="l1-0"]').selectOption({label:'Niewolnik'});await page.reload();assert.equal(await page.locator('[data-path-choice="l1-0"] option:checked').textContent(),'Niewolnik');
 const soldier=await page.evaluate(()=>{const h=WarcraftTest.fresh();h.className='Wojownik';h.path='Żołnierz Upadłych';h.level=22;h.insanity=140;h.insanityAvatarBonus=8;const p=WarcraftPaths.entry(h),m=p.milestones.find(m=>m.level===19),a=p.milestones.find(m=>m.level===22);h.pathBonuses={[WarcraftPaths.key(h)]:{choices:{[m.id]:m.perks.filter(p=>['Odrzucenie śmiertelności','Granica Poczytalności'].includes(p.name)).map(p=>p.id),[a.id]:[a.perks.find(p=>p.name==='Awatar Potępienia').id]}}};const state=WarcraftTest.calculate(h).insanityState;h.level=18;const low=WarcraftTest.calculate(h).insanityState;return {threshold:state.threshold,penalty:state.penalty,low:low.threshold,lowPenalty:low.penalty};});assert.equal(soldier.threshold,133);assert.equal(soldier.penalty,0);assert.equal(soldier.low,100);assert.equal(soldier.lowPenalty,45);
 await page.locator('[data-field=level]').fill('11');await page.locator('[data-path-choice="l11-3"][data-path-slot="1"]').selectOption({label:'+4 CHA'});assert.equal(await page.locator('[data-path-choice="l11-3"][data-path-slot="1"] option:checked').textContent(),'+4 CHA');
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 // Przejście przez rzeczywisty renderer każdej ścieżki, nie tylko API obliczeń.
 for(const [className,paths]of Object.entries(await page.evaluate(()=>CLASS_PATHS))){await page.locator('[data-field=className]').selectOption(className);for(const p of paths){await page.locator('#pathSelect').selectOption(p.name);assert.ok(await page.locator('#pathBonuses').isVisible(),className+' / '+p.name);}}
 await page.emulateMedia({media:'print'});assert.ok(await page.locator('#pathBonuses').count());await page.emulateMedia({media:'screen'});assert.deepEqual(errors,[]);
 await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);await page.locator('#pathSelect').selectOption('Rycerz');assert.ok(await page.locator('#pathBonuses').isVisible());assert.deepEqual(errors,[]);
 console.log('PASS: all paths, levels, choices, import, grants, reversibility, UI persistence, mobile and offline');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
