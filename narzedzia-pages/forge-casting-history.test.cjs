'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright'),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');const result=await page.evaluate(()=>{
 const h=WarcraftTest.fresh(),A=WarcraftAbilities,P=WarcraftPaths;h.className='Paladyn';h.path='Kleryk Kuźni';h.level=10;h.current.energy=100;h.abilityState=A.fresh();
 h.talents={Paladyn:{10:WarcraftTalents.options(h,10).find(t=>t.name==='Cel Życia: Pomsta').id}};
 const m=P.entry(h).milestones.find(m=>m.perks.some(p=>A.norm(p.name)==='ogien kuzni'));h.pathBonuses={[P.key(h)]:{choices:{[m.id]:[m.perks.find(p=>A.norm(p.name)==='ogien kuzni').id]}}};
 const ids=['pal-retribution:1:cios-krzyzowca','mage-fire:1:kula-ognia','mage-fire:1:podpalenie'];h.abilityState.starting.push(ids[0]);h.abilityState.purchases.push(...ids.slice(1));h.abilityHistory=Object.fromEntries(ids.map(id=>[id,25]));const c=WarcraftTest.calculate(h),state=A.state(h,c);
 return {selected:P.perks(h).map(p=>p.name),allowed:state.allowed,plans:ids.map(id=>({id,owned:state.owned.has(id),plan:WarcraftCasting.plan(A.byId[id],h,c)}))};
 });for(const p of result.plans)assert.equal(p.plan.ok,true,p.id+': '+p.plan.reason);assert.deepEqual(result.allowed['mage-fire'],[1,2]);assert.ok(result.allowed['pal-retribution'].includes(3));console.log('PASS: level 10 Forge Cleric, Forge Fire access, Retribution III and casting with later acquisition history');}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
