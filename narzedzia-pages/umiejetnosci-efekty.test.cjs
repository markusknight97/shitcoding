'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const checks=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,S=WarcraftSkills,B=WarcraftBookPools,E=WarcraftSkillEffects,C=WarcraftCasting;
  const base=()=>{const h=T.validate(T.fresh());h.race='Ludzie';h.subrace='';h.className='Wojownik';h.path='';h.level=20;h.startingEquipmentClass='Wojownik';return h;};
  const rank=(id,number)=>{const h=base();h.skills[id].purchases=Array(number).fill('general');return h;};
  const stats=(h)=>{const c=T.calculate(h);return {crit:c.stats.crit,energy:c.stats.energy,fate:c.stats.fate,stamina:c.stats.stamina};};
  const out={};
  // Zgodność starszych zapisów: nowe pola mają wartości domyślne i przechodzą walidację.
  const legacyRaw=JSON.parse(JSON.stringify(T.fresh()));delete legacyRaw.skills.search.choice;delete legacyRaw.skills.sailing.aboard;const legacy=T.validate(legacyRaw);
  out.legacy={search:legacy.skills.search.choice,sailing:legacy.skills.sailing.aboard};
  const saved=T.validate({...legacy,skills:{...legacy.skills,search:{...legacy.skills.search,choice:'energy'},sailing:{...legacy.skills.sailing,aboard:true}}});
  out.saved={search:saved.skills.search.choice,sailing:saved.skills.sailing.aboard};
  // Rangi 4/5: wybór Przeszukiwania i przełącznik Żeglugi działają od rangi 4.
  const search=rank('search',4),searchNone={...search,skills:{...search.skills,search:{...search.skills.search,choice:''}}};
  out.search={rank:S.state(search).skills.search.rank,base:stats(searchNone),crit:stats({...search,skills:{...search.skills,search:{...search.skills.search,choice:'crit'}}}),energy:stats({...search,skills:{...search.skills,search:{...search.skills.search,choice:'energy'}}})};
  const sailing=rank('sailing',4);
  out.sailing={rank:S.state(sailing).skills.sailing.rank,off:stats({...sailing,skills:{...sailing.skills,sailing:{...sailing.skills.sailing,aboard:false}}}),on:stats({...sailing,skills:{...sailing.skills,sailing:{...sailing.skills.sailing,aboard:true}}})};
  const low=rank('search',3);low.skills.search.choice='crit';const lowNone={...low,skills:{...low.skills,search:{...low.skills.search,choice:''}}};
  out.lowRank={rank:S.state(low).skills.search.rank,withChoice:stats(low),without:stats(lowNone)};
  // Karty pasywne i aktywne z tej samej rangi są rozdzielone.
  out.swimCards=E.owned(rank('swimming',5)).filter(a=>a.id.startsWith('skill:swimming:5:')).map(a=>[a.id,a.kind]);
  out.survivalCards=E.owned(rank('survival',5)).filter(a=>a.id.startsWith('skill:survival:4:')).map(a=>[a.id,a.kind]);
  // Ranga 4 bez wcześniejszego dostępu: darmowa zdolność, brak puli.
  const tink=rank('tinkering',4),tinkC=T.calculate(tink);
  out.tink4={prior:!!B.priorAccess(tink,tinkC)?.technology?.length,pools:B.available(tink,tinkC).filter(p=>p.id.startsWith('skill-')).map(p=>p.id),grants:B.freeGrants(tink,tinkC),owned:A.state(tink,tinkC).owned.has('technology:1:majster')};
  // Wcześniejszy dostęp (Gnomy): zamiast darmowej zdolności pojawia się pula 2 PU.
  const gnome=rank('tinkering',4);gnome.race='Gnomy';gnome.subrace='Gnomy Gnomereganu';const gnomeC=T.calculate(gnome);
  out.gnome={prior:!!B.priorAccess(gnome,gnomeC)?.technology?.length,pools:B.available(gnome,gnomeC).filter(p=>p.id.startsWith('skill-')).map(p=>[p.id,p.total])};
  // Ranga 5 Majsterkowania zawsze daje 3 PU.
  const tink5=rank('tinkering',5),tink5C=T.calculate(tink5);
  out.tink5=B.available(tink5,tink5C).filter(p=>p.id.startsWith('skill-')).map(p=>[p.id,p.total]);
  // Rękodzieło/Mistycyzm: darmowe Odczarowanie albo pula 2 PU przy wcześniejszym dostępie.
  const craft=rank('craft',4),craftC=T.calculate(craft);
  out.craft={prior:!!B.priorAccess(craft,craftC)?.inscription?.length,pools:B.available(craft,craftC).filter(p=>p.id.startsWith('skill-')).map(p=>p.id),grant:B.freeGrants(craft,craftC).includes('inscription:1:odczarowanie'),owned:A.state(craft,craftC).owned.has('inscription:1:odczarowanie')};
  const craftPrior=rank('craft',4);craftPrior.abilityState.extraBooks=['inscription@1'];const craftPriorC=T.calculate(craftPrior);
  out.craftPrior={prior:!!B.priorAccess(craftPrior,craftPriorC)?.inscription?.length,pools:B.available(craftPrior,craftPriorC).filter(p=>p.id.startsWith('skill-')).map(p=>[p.id,p.total]),grant:B.freeGrants(craftPrior,craftPriorC).includes('inscription:1:odczarowanie')};
  const myst=base();myst.className='Czarnoksiężnik';myst.skills.mysticism.purchases=Array(Math.max(0,4-S.state(myst).skills.mysticism.free)).fill('general');myst.abilityState.purchases.push('warlock-destruction:1:zaklinanie');const mystC=T.calculate(myst);
  out.myst={prior:!!B.priorAccess(myst,mystC)?.enchanting?.length,pools:B.available(myst,mystC).filter(p=>p.id.startsWith('skill-')).map(p=>[p.id,p.total]),owned:A.state(myst,mystC).owned.has('enchanting:1:odczarowanie'),refund:E.refundPU(myst,mystC)};
  // Jeździectwo: darmowa Swoboda w siodle albo pula 2 PU.
  const ride=rank('riding',4),rideC=T.calculate(ride);
  out.ride={prior:!!B.priorAccess(ride,rideC)?.riding?.length,pools:B.available(ride,rideC).filter(p=>p.id.startsWith('skill-')).map(p=>p.id),grant:B.freeGrants(ride,rideC).includes('riding:1:swoboda-w-siodle')};
  const ridePrior=rank('riding',4);ridePrior.abilityState.extraBooks=['riding@1'];const ridePriorC=T.calculate(ridePrior);
  out.ridePrior={prior:!!B.priorAccess(ridePrior,ridePriorC)?.riding?.length,pools:B.available(ridePrior,ridePriorC).filter(p=>p.id.startsWith('skill-')).map(p=>p.id)};
  // Duplikat Odczarowania: obie księgi bez wcześniejszego dostępu dają +1 zwykłe PU.
  const both=rank('craft',4);both.skills.mysticism.purchases=['general','general','general','general'];
  const bought=rank('craft',4);bought.abilityState.purchases=['inscription:1:odczarowanie'];
  out.refund={both:E.refundPU(both,T.calculate(both)),bought:E.refundPU(bought,T.calculate(bought)),none:E.refundPU(base(),T.calculate(base())),single:E.refundPU(rank('craft',4),T.calculate(rank('craft',4)))};
  // Efekty zasobów po rzuceniu.
  const swim=rank('swimming',5),swimC=T.calculate(swim),swimCard=E.owned(swim).find(a=>a.id==='skill:swimming:5:lepsza-termoregulacja');
  swim.current.hp=10;out.swimCast=C.cast(swimCard,swim,swimC,'success');
  out.swimApply=E.applyResult(swimCard.id,swim,swimC,5);
  const trade=rank('trade',5),tradeC=T.calculate(trade),tradeCard=E.owned(trade).find(a=>a.id==='skill:trade:5:awatar-banku-swiatowego');
  trade.current.energy=0;out.tradeCast=C.cast(tradeCard,trade,tradeC,'success');
  out.tradeApply=E.applyResult(tradeCard.id,trade,tradeC,99);
  out.tradeMaximum=1+Math.floor(tradeC.a.CHA/10);
  out.noEffect=E.applyResult('skill:swimming:5:plywanie-5-kondycja',swim,swimC,5).ok;
  // Ranki nie mogą wywoływać pełnego WarcraftSkills.state (pule ksiąg pozostają leniwe).
  const lazy=rank('craft',4),original=S.state;let calls=0;S.state=(...args)=>{calls++;return original(...args);};
  try{B.available(lazy);out.lazyAvailable=calls;B.freeGrants(lazy);out.lazyGrants=calls;}finally{S.state=original;}
  return out;
 });
 assert.deepEqual(checks.legacy,{search:'',sailing:false});
 assert.deepEqual(checks.saved,{search:'energy',sailing:true});
 assert.equal(checks.search.rank,4);
 assert.equal(checks.search.crit.crit,checks.search.base.crit+1);
 assert.equal(checks.search.crit.energy,checks.search.base.energy);
 assert.equal(checks.search.energy.energy,checks.search.base.energy+1);
 assert.equal(checks.search.energy.crit,checks.search.base.crit);
 assert.equal(checks.sailing.rank,4);
 assert.equal(checks.sailing.on.fate,checks.sailing.off.fate+1);
 assert.equal(checks.lowRank.rank,3);
 assert.deepEqual(checks.lowRank.withChoice,checks.lowRank.without);
 assert.deepEqual(checks.swimCards,[['skill:swimming:5:plywanie-5-kondycja','pasywna'],['skill:swimming:5:lepsza-termoregulacja','aktywna']]);
 assert.deepEqual(checks.survivalCards,[['skill:survival:4:lowy-ksiega-kucharska','pasywna'],['skill:survival:4:lowy','aktywna']]);
 assert.equal(checks.tink4.prior,false);
 assert.deepEqual(checks.tink4.pools,[]);
 assert.equal(checks.tink4.owned,true);
 assert.ok(checks.tink4.grants.includes('technology:1:majster'));
 assert.equal(checks.gnome.prior,true);
 assert.deepEqual(checks.gnome.pools,[['skill-tinkering-4',2]]);
 assert.deepEqual(checks.tink5,[['skill-tinkering-5',3]]);
 assert.deepEqual(checks.craft,{prior:false,pools:[],grant:true,owned:true});
 assert.equal(checks.craftPrior.prior,true);
 assert.deepEqual(checks.craftPrior.pools,[['skill-craft-4',2]]);
 assert.equal(checks.craftPrior.grant,false);
 assert.equal(checks.myst.prior,true);
 assert.deepEqual(checks.myst.pools,[['skill-mysticism-4',2]]);
 assert.equal(checks.myst.owned,true);
 assert.equal(checks.myst.refund,1);
 assert.deepEqual(checks.ride,{prior:false,pools:[],grant:true});
 assert.equal(checks.ridePrior.prior,true);
 assert.deepEqual(checks.ridePrior.pools,['skill-riding-4']);
 assert.deepEqual(checks.refund,{both:1,bought:1,none:0,single:0});
 assert.equal(checks.swimCast.ok,true);
 assert.equal(checks.swimApply.amount,5);
 assert.equal(checks.tradeCast.ok,true);
 assert.equal(checks.tradeApply.amount,checks.tradeMaximum);
 assert.equal(checks.noEffect,false);
 assert.equal(checks.lazyAvailable,0);
 assert.equal(checks.lazyGrants,0);
 // Okno wyniku: Esc i „Pomiń” nie zmieniają zasobu, „Dodaj wynik” dodaje.
 const afterStart=()=>page.evaluate(()=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.race='Ludzie';h.className='Wojownik';h.startingEquipmentClass='Wojownik';h.level=20;h.skills.swimming.purchases=['general','general','general','general','general'];const c=WarcraftTest.calculate(h),a=WarcraftSkillEffects.owned(h).find(x=>x.id==='skill:swimming:5:lepsza-termoregulacja');window.__skillHero=h;window.__skillPromise=WarcraftSkillEffects.afterCast(a,h,c,null,'success');return h.current.hp;});
 let startHp=await afterStart();await page.locator('dialog[open]').waitFor();await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>window.__skillPromise),'');assert.equal(await page.evaluate(()=>window.__skillHero.current.hp),startHp);
 startHp=await afterStart();await page.locator('dialog[open]').waitFor();await page.locator('[data-skill-result-cancel]').click();assert.equal(await page.evaluate(()=>window.__skillPromise),'');assert.equal(await page.evaluate(()=>window.__skillHero.current.hp),startHp);
 startHp=await afterStart();await page.locator('dialog[open]').waitFor();await page.locator('[name="skillResult"]').fill('5');await page.locator('button[value="add"]').click();assert.match(await page.evaluate(()=>window.__skillPromise),/Życia: \+5/);assert.equal(await page.evaluate(()=>window.__skillHero.current.hp),startHp+5);
 // Wiersz Przeszukiwania i przełącznik Żeglugi w karcie umiejętności.
 await page.evaluate(()=>{const h=WarcraftTest.fresh();h.race='Ludzie';h.className='Wojownik';h.startingEquipmentClass='Wojownik';h.level=20;h.skills.search.purchases=['general','general','general','general'];h.skills.sailing.purchases=['general','general','general','general'];h.current.energy=99;h.current.fate=4;localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));});
 await page.reload();await page.locator('[data-character-tab="skills"]').click();await page.waitForTimeout(400);
 const read=()=>page.evaluate(()=>{const h=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')).heroes[0],c=WarcraftTest.calculate(h);return {crit:c.stats.crit,energy:c.stats.energy,fate:c.stats.fate,currentEnergy:h.current.energy,currentFate:h.current.fate,choice:h.skills.search.choice,aboard:h.skills.sailing.aboard};});
 const uiBase=await read();
 assert.equal(await page.locator('#skill-options-search').isHidden(),false);
 assert.equal(await page.locator('#skill-options-sailing').isHidden(),false);
 await page.locator('[data-skill-choice="search"][value="crit"]').check();await page.waitForTimeout(300);
 let ui=await read();assert.equal(ui.crit,uiBase.crit+1);assert.equal(ui.choice,'crit');
 await page.locator('[data-skill-choice="search"][value="energy"]').check();await page.waitForTimeout(300);
 ui=await read();assert.equal(ui.energy,uiBase.energy+1);assert.equal(ui.choice,'energy');assert.equal(ui.currentEnergy,Math.min(99,ui.energy));
 await page.locator('[data-skill-aboard="sailing"]').check();await page.waitForTimeout(300);
 ui=await read();assert.equal(ui.fate,uiBase.fate+1);assert.equal(ui.aboard,true);
 await page.locator('[data-skill-aboard="sailing"]').uncheck();await page.waitForTimeout(300);
 ui=await read();assert.equal(ui.fate,uiBase.fate);assert.equal(ui.aboard,false);assert.equal(ui.currentFate,uiBase.fate);
 assert.deepEqual(errors,[]);
 console.log('PASS: rangi 4/5 umiejętności podstawowych — karty bierne/aktywne, wybór Przeszukiwania, Żegluga na pokładzie, darmowe zdobycze i warunkowe pule PU, wykrywanie wcześniejszego dostępu, +1 PU za duplikat Odczarowania, efekty zasobów i okno wyniku (Esc/Pomiń/Dodaj)');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
