'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools';
const {chromium}=require(require.resolve('playwright',{paths:[deps]})),{createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
  const page=await browser.newPage(),errors=[],dialogs=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>{dialogs.push({type:d.type(),message:d.message()});return d.accept();});await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const state=()=>page.evaluate(()=>{const all=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),h=all.heroes.find(h=>h.id===all.selected),c=WarcraftTest.calculate(h),s=WarcraftAbilities.state(h,c);return {h,rate:c.stats.xpRate,budget:WarcraftTest.puBudget(h,c),owned:[...s.owned],remaining:Object.fromEntries(s.restricted.remaining)};});
  const mainTabs={overview:'Podsumowanie',attributes:'Cechy',skills:'Umiejętności',equipment:'Ekwipunek',abilities:'Zdolności',companions:'Towarzysze/Istoty przywołane'};
  assert.deepEqual(await page.locator('[data-character-tab]:not([data-character-tab=book])').evaluateAll(es=>es.map(e=>[e.dataset.characterTab,e.textContent])),Object.entries(mainTabs));
  assert.equal(await page.locator('#character-attributes #attributes').count(),1);assert.equal(await page.locator('#character-skills #attributes').count(),0);
 await page.locator('#identityDetails>summary').click();for(const field of ['name','level','xp'])assert.equal(await page.locator('[data-field='+field+']').isVisible(),true);for(const field of ['race','subrace','size','path','className'])assert.equal(await page.locator('[data-field='+field+']').isVisible(),false);assert.equal(await page.locator('#xpNext').isVisible(),true);await page.reload();assert.equal(await page.locator('#identityDetails').getAttribute('open'),null);
 const before=await state();await page.locator('#xpChangeBtn').click();await page.locator('#xpAmount').fill('100');await page.locator('#xpForm button[type=submit]').click();assert.equal((await state()).h.xp,Math.floor(before.rate));const earned=(await state()).h.xp;await page.locator('#xpChangeBtn').click();await page.locator('#xpAmount').fill('-5');await page.locator('#xpForm button[type=submit]').click();assert.equal((await state()).h.xp,earned-5);await page.locator('#xpChangeBtn').click();await page.locator('#xpAmount').fill('-100000');await page.locator('#xpForm button[type=submit]').click();assert.equal(await page.locator('#xpDialog').isVisible(),true);assert.equal((await state()).h.xp,earned-5);await page.locator('#xpCancel').click();
 await page.locator('#identityDetails>summary').click();await page.locator('[data-field=race]').selectOption('Gnomy');await page.locator('[data-character-tab=abilities]').click();await page.locator('#bookPool').selectOption('racial-technology');const ordinary=(await state()).budget;assert.equal((await state()).remaining['racial-technology'],3);const choices=await page.locator('#bookPoolAbility option').evaluateAll(es=>es.filter(e=>e.value).map(e=>e.value));assert.ok(choices.length>0);assert.ok(choices.every(id=>id.startsWith('technology:')));assert.ok(!choices.includes('technology:1:znawca-metali'));
  await page.locator('#bookPoolAbility').selectOption('technology:1:projekt-flara');await page.locator('#bookPoolBuy').click();let s=await state();assert.equal(s.remaining['racial-technology'],2.5);assert.deepEqual(s.budget,ordinary);assert.ok(s.owned.includes('technology:1:projekt-flara'));assert.ok(s.owned.includes('technology:1:majster'));await page.locator('#owned-tab-technology').click();const flara=page.locator('#owned-technology .ability-row').filter({has:page.locator('[data-rule-key="technology:1:projekt-flara"]')});await flara.locator('.ability-details-toggle').click();assert.match(await flara.locator('[data-refund-ability]').textContent(),/Cofnij do puli/);await flara.locator('[data-refund-ability]').click();assert.equal((await state()).remaining['racial-technology'],3);assert.deepEqual((await state()).budget,ordinary);
 await page.locator('#bookPoolAbility').selectOption('technology:1:projekt-flara');await page.locator('#bookPoolBuy').click();await page.reload();assert.equal((await state()).remaining['racial-technology'],2.5);assert.equal((await state()).h.restrictedPU.purchases.length,1);
  await page.locator('[data-character-tab=overview]').click();await page.locator('#identityDetails').evaluate(el=>{el.open=true;});await page.locator('[data-field=race]').selectOption('Furbolgi');await page.locator('[data-character-tab=abilities]').click();assert.ok(!(await state()).owned.includes('technology:1:projekt-flara'));await page.locator('#bookPool').selectOption('racial-ursol');assert.equal(await page.locator('#bookPoolAbility').isDisabled(),true);await page.locator('#bookPoolBook').selectOption('druid-restoration');const furOptions=await page.locator('#bookPoolAbility option').evaluateAll(es=>es.filter(e=>e.value).map(e=>e.value));assert.ok(furOptions.every(id=>id.startsWith('druid-restoration:1:')));const chosen=await page.locator('#bookPoolAbility option').evaluateAll(es=>es.find(e=>e.value&&!e.disabled)?.value);assert.ok(chosen);await page.locator('#bookPoolAbility').selectOption(chosen);await page.locator('#bookPoolBuy').click();assert.equal(await page.locator('#bookPoolBook').isDisabled(),true);
 const audit=await page.evaluate(()=>{const T=WarcraftTest,B=WarcraftBookPools,h=T.fresh();h.race='Gnomy';h.restrictedPU=B.validate({purchases:['technology:1:projekt-granat','technology:1:projekt-bomba-miedziowa','technology:1:projekt-mina-pelzajaca','technology:2:projekt-plecak-rakietowy'].map(ability=>({pool:'racial-technology',ability}))});const alloc=B.allocate(h);const legacy=T.validate(JSON.parse(JSON.stringify(h)));const shaman=T.fresh();shaman.className='Szaman';shaman.level=5;return {nonnegative:[...alloc.remaining.values()].every(x=>x>=0),imported:legacy.restrictedPU.purchases.length,spirit:B.pools(shaman).find(p=>p.id==='spirit-power')?.total};});assert.equal(audit.nonnegative,true);assert.equal(audit.imported,4);assert.equal(audit.spirit,8);
  await page.locator('[data-character-tab=overview]').click();await page.locator('[data-field=className]').selectOption('Kapłan');
  if(await page.locator('#startingEquipmentDialog').isVisible())await page.locator('#startingEquipmentDialog').getByRole('button',{name:'Później',exact:true}).click();
  assert.equal((await state()).h.className,'Kapłan');assert.ok(dialogs.some(d=>d.type==='confirm'&&d.message.includes('Zatwierdzić zmianę')));
  await page.locator('#pathSelect').selectOption('Dziedzic Starożytnych');await page.locator('[data-character-tab=abilities]').click();await page.locator('#bookPoolConditional>summary').click();const confirmation=page.locator('[data-confirm-book-pool]').first();await confirmation.check();assert.match(await page.locator('#bookPool').textContent(),/Opiekun Kolebki/);await confirmation.uncheck();assert.doesNotMatch(await page.locator('#bookPool').textContent(),/Opiekun Kolebki/);
  // Główne zakładki: zakres jawnie wyklucza Podręcznik, nie tylko odejmuje go od liczby.
  const visitedMain=new Set(),visitedOwned=new Set();
  async function mainTab(kind){
   assert.ok(Object.hasOwn(mainTabs,kind),'Nie wolno testować Podręcznika w tym zestawie');
   const tab=page.locator('[data-character-tab="'+kind+'"]');await tab.click();
   await page.locator('#character-'+kind).waitFor({state:'visible'});
   assert.equal(await tab.getAttribute('role'),'tab',kind);
   assert.equal(await tab.getAttribute('aria-controls'),'character-'+kind,kind);
   assert.equal(await tab.getAttribute('aria-selected'),'true',kind);
   assert.equal(await tab.getAttribute('tabindex'),'0',kind);
   assert.equal(await page.locator('#character-'+kind).getAttribute('aria-labelledby'),'character-tab-'+kind,kind);
   for(const other of Object.keys(mainTabs))if(other!==kind){assert.equal(await page.locator('#character-'+other).isVisible(),false,kind+' hides '+other);assert.equal(await page.locator('[data-character-tab="'+other+'"]').getAttribute('aria-selected'),'false');}
   assert.equal(await page.locator('[data-character-tab][aria-selected=true]').count(),1);
   visitedMain.add(kind);
  }
  for(const kind of Object.keys(mainTabs))await mainTab(kind);
  await mainTab('overview');
  for(const kind of Object.keys(mainTabs).slice(1)){await page.locator('[data-character-tab][aria-selected=true]').focus();await page.keyboard.press('ArrowRight');await page.locator('#character-'+kind).waitFor({state:'visible'});assert.equal(await page.locator('[data-character-tab="'+kind+'"]').evaluate(el=>document.activeElement===el),true,'keyboard '+kind);}
  // Nie używamy End ani zawijania z Towarzyszy w prawo — prowadziłoby to do wykluczonego Podręcznika.
  for(const kind of Object.keys(mainTabs).slice(0,-1).reverse()){await page.keyboard.press('ArrowLeft');await page.locator('#character-'+kind).waitFor({state:'visible'});assert.equal(await page.locator('[data-character-tab="'+kind+'"]').getAttribute('aria-selected'),'true');}

  // Cechy: rzeczywisty zakup, zwrot i zachowanie edycji przy przełączaniu.
  await mainTab('attributes');let saved=await state();const advances=saved.h.attrs.STR.advances,freePU=saved.budget.free;
  await page.locator('#advance-plus-STR').click();assert.equal((await state()).h.attrs.STR.advances,advances+1);assert.equal((await state()).budget.free,freePU-(advances+1));
  await mainTab('overview');await mainTab('attributes');assert.equal(await page.locator('#advance-value-STR').textContent(),'+'+((advances+1)*5));
  await page.locator('#advance-minus-STR').click();assert.equal((await state()).budget.free,freePU);
  const oldOther=(await state()).h.attrs.STR.other;await page.locator('[data-attr=STR][data-part=other]').fill(String(oldOther+2));await page.reload();await mainTab('attributes');assert.equal(await page.locator('[data-attr=STR][data-part=other]').inputValue(),String(oldOther+2));

  // Umiejętności: zakup i zwrot do prawidłowej puli, bez mieszania z Cechami.
  await mainTab('skills');saved=await state();const skillPurchases=saved.h.skills.athletics.purchases.length;
  await page.locator('#skill-buy-athletics-general').click();assert.equal((await state()).h.skills.athletics.purchases.length,skillPurchases+1);assert.equal((await state()).budget.free,saved.budget.free-1);
  await mainTab('attributes');await mainTab('skills');await page.locator('#skill-refund-athletics').click();assert.equal((await state()).h.skills.athletics.purchases.length,skillPurchases);assert.equal((await state()).budget.free,saved.budget.free);

  // Ekwipunek: formularz, liczba sztuk, masa i trwałość zapisu.
  await mainTab('equipment');await page.locator('#addInventoryBtn').click();await page.locator('#bagType').selectOption('consumable');await page.locator('#bagName').fill('Przedmiot regresji zakładek');await page.locator('#bagWeight').fill('0.25');await page.locator('#bagQuantity').fill('2');await page.locator('#bagEffects').fill('Kontrola zachowania przedmiotu po zmianie zakładki.');await page.locator('#inventoryForm button[type=submit]').click();
  let item=(await state()).h.inventory.find(i=>i.name==='Przedmiot regresji zakładek');assert.ok(item);assert.equal(item.quantity,2);assert.equal(item.weight,.25);await mainTab('overview');await mainTab('equipment');assert.match(await page.locator('#inventoryList').textContent(),/Przedmiot regresji zakładek/);await page.reload();assert.equal((await state()).h.inventory.find(i=>i.id===item.id).quantity,2);

  // Izolowane postacie przygotowują legalne warunki dla podzakładek zależnych od klasy/ścieżki/talentu.
  async function scenario(kind){
   await page.evaluate(kind=>{
    const T=WarcraftTest,h=T.validate(T.fresh());h.level=25;h.extraPU=100;h.startingEquipmentClass='Mag';h.current.energy=100;h.talents={};
    if(kind==='books'){
     h.className='Mag';h.path='Magiczne Ostrze';h.abilityState.extraBooks=['cooking','alchemy','inscription','pacts','technology','enchanting'];
     h.abilityState.purchases=['mage-fire:1:kula-ognia',...h.abilityState.extraBooks.map(id=>WarcraftAbilities.data.abilities.find(a=>a.bookId===id&&!a.free).id)];h.abilityState.storyExceptions=[...h.abilityState.purchases];
    }else if(kind==='forge'){
     h.className='Paladyn';h.path='Kleryk Kuźni';h.startingEquipmentClass=h.className;h.forge={weapon:'',learned:[WarcraftForge.gifts.find(a=>a.name==='Buty Szybkości').id],exchangedAt:0};
    }else if(kind==='grimoire'){
     h.className='Czarnoksiężnik';h.startingEquipmentClass=h.className;h.talents={'Czarnoksiężnik':{5:'Czarnoksiężnik:5:2'}};h.talentTasks={'Czarnoksiężnik:5:2':{done:true,count:0}};h.hands.main.catalogId='grimoire';const r=WarcraftGrimoire.commit(h,T.calculate(h),['warlock-affliction:1:agonia']);if(!r.ok)throw Error(r.note);
    }else if(kind==='breakthrough'){
     h.className='Łowca';h.path='Szalony Naukowiec';h.startingEquipmentClass=h.className;
    }else if(kind==='companion'){
     h.className='Łowca';h.startingEquipmentClass=h.className;WarcraftCompanions.onCast(WarcraftAbilities.byId['hunter-beasts:1:zwierzecy-towarzysz'],h,T.calculate(h),{note:''},'success',{template:'pet-offensive',quantity:1});
    }else if(kind==='plain'){h.className='Mag';h.path='';}
    else throw Error('Nieznany scenariusz');
    localStorage.setItem('warcraft-rpg-10.1-local-v1',JSON.stringify({version:1,heroes:[h],selected:h.id}));
   },kind);await page.reload();
  }
  const ownedLabels={passive:'Bierne',active:'Aktywne',cooking:'Księga Kucharska',alchemy:'Alchemia',inscription:'Inskrypcje',pacts:'Pakty',technology:'Inżynieria',enchanting:'Zaklinanie',glyphs:'Glify',upgrades:'Przełomowe',forge:'Wzmocnienia',grimoire:'Grymuar'};
  async function ownedTab(kind){
   const tab=page.locator('#owned-tab-'+kind);await tab.waitFor({state:'visible'});await tab.click();const panel=page.locator('#owned-'+kind);assert.equal(await panel.isVisible(),true,kind);
   assert.equal(await tab.getAttribute('aria-selected'),'true');assert.equal(await tab.getAttribute('aria-controls'),'owned-'+kind);assert.equal(await panel.getAttribute('aria-labelledby'),'owned-tab-'+kind);
   assert.match(await tab.textContent(),new RegExp('^'+ownedLabels[kind]+' \\(\\d+\\)$'));
   assert.equal(await page.locator('#ownedAbilityList>[role=tabpanel]:visible').count(),1,kind+' only selected panel visible');
   visitedOwned.add(kind);
  }
  await scenario('books');await mainTab('abilities');await page.waitForFunction(()=>document.getElementById('owned-tab-active').hasAttribute('aria-selected'));
  assert.deepEqual(await page.locator('[data-owned-tab]').evaluateAll(es=>es.map(e=>e.dataset.ownedTab)),Object.keys(ownedLabels));
  for(const kind of ['passive','active','cooking','alchemy','inscription','pacts','technology','enchanting','glyphs']){await ownedTab(kind);assert.ok(await page.locator('#owned-'+kind+' .ability-row').count()>0,kind+' populated');}
  for(const kind of ['upgrades','forge','grimoire'])assert.equal(await page.locator('#owned-tab-'+kind).isHidden(),true);
  for(const kind of ['cooking','alchemy','inscription','pacts','technology','enchanting']){
   const ids=await page.locator('#owned-'+kind+' [data-rule-key]').evaluateAll(es=>es.map(e=>e.dataset.ruleKey));
   for(const id of ids){assert.equal(await page.locator('#ownedAbilityList [data-rule-key="'+id+'"]').count(),1,'no duplicate '+id);assert.equal(await page.locator('#owned-active [data-rule-key="'+id+'"],#owned-passive [data-rule-key="'+id+'"]').count(),0);}
  }
  await ownedTab('active');await page.locator('#ownedSearch').fill('nieistniejąca-zdolność-regresja');assert.equal(await page.locator('#owned-active .ability-row:visible').count(),0);await page.locator('#ownedSearch').fill('');assert.ok(await page.locator('#owned-active .ability-row:visible').count()>0);
  await page.locator('#owned-tab-active').focus();for(const kind of ['cooking','alchemy','inscription','pacts','technology','enchanting','glyphs']){await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#owned-tab-'+kind).getAttribute('aria-selected'),'true','keyboard '+kind);}
  await page.keyboard.press('Home');assert.equal(await page.locator('#owned-tab-passive').getAttribute('aria-selected'),'true');await page.keyboard.press('End');assert.equal(await page.locator('#owned-tab-glyphs').getAttribute('aria-selected'),'true');
  await page.reload();await mainTab('abilities');await ownedTab('enchanting');assert.ok(await page.locator('#owned-enchanting .ability-row').count()>0,'book content survives reload');

  await scenario('forge');await mainTab('abilities');await ownedTab('forge');assert.match(await page.locator('#owned-forge').textContent(),/Buty Szybkości/);assert.equal(await page.locator('#owned-tab-glyphs').isHidden(),true);await page.reload();await mainTab('abilities');await ownedTab('forge');assert.match(await page.locator('#owned-forge').textContent(),/Buty Szybkości/);
  await scenario('grimoire');await mainTab('abilities');await ownedTab('grimoire');assert.equal(await page.locator('#grimoireSpellList .grimoire-spell').count(),1);assert.match(await page.locator('#grimoireSpellList').textContent(),/Agonia/);await page.locator('#grimoireSpells').selectOption(['warlock-affliction:1:agonia']);await page.locator('#grimoireSelectionForm button[type=submit]').click();assert.deepEqual((await state()).h.grimoire.spells,['warlock-affliction:1:agonia']);await page.reload();await mainTab('abilities');await ownedTab('grimoire');assert.equal(await page.locator('#grimoireSpellList .grimoire-spell').count(),1);

  // Utrata warunków: żadna kontekstowa zakładka nie zostaje widoczna po zmianie postaci.
  await scenario('plain');await mainTab('abilities');await page.waitForFunction(()=>document.getElementById('owned-tab-active').hasAttribute('aria-selected'));for(const kind of Object.keys(ownedLabels).filter(k=>!['passive','active'].includes(k)))assert.equal(await page.locator('#owned-tab-'+kind).isHidden(),true,kind+' access gate');assert.equal(await page.locator('#owned-tab-active').getAttribute('aria-selected'),'true');

  // Towarzysze: karta, edycja bieżących punktów/nazwy/notatek i zapis po przełączeniu/reloadzie.
  await scenario('companion');await mainTab('companions');assert.equal(await page.locator('#companionList .companion-card').count(),1);await page.locator('[data-companion-current=hp]').fill('3');await page.locator('[data-companion-current=hp]').dispatchEvent('change');await page.locator('.companion-editor>summary').click();await page.locator('[data-companion-name]').fill('Towarzysz regresji');await page.locator('[data-companion-name]').dispatchEvent('change');await page.locator('[data-companion-notes]').fill('Notatka zachowana po zmianie zakładki.');await page.locator('[data-companion-notes]').dispatchEvent('change');await mainTab('overview');await mainTab('companions');assert.match(await page.locator('#companionList h3').textContent(),/Towarzysz regresji/);await page.reload();await mainTab('companions');assert.equal(await page.locator('[data-companion-current=hp]').inputValue(),'3');assert.equal((await state()).h.companions[0].notes,'Notatka zachowana po zmianie zakładki.');

  await page.setViewportSize({width:390,height:844});for(const kind of Object.keys(mainTabs)){await mainTab(kind);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'mobile '+kind);}
  await scenario('books');await mainTab('abilities');for(const kind of ['passive','active','cooking','alchemy','inscription','pacts','technology','enchanting','glyphs']){await ownedTab(kind);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'mobile owned '+kind);}
  await scenario('breakthrough');await mainTab('abilities');await ownedTab('upgrades');assert.match(await page.locator('#owned-upgrades').textContent(),/Pula Przełomowych Ulepszeń/);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'mobile owned upgrades');
  for(const [scene,kind]of [['forge','forge'],['grimoire','grimoire']]){await scenario(scene);await mainTab('abilities');await ownedTab(kind);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'mobile owned '+kind);}
  assert.deepEqual([...visitedMain].sort(),Object.keys(mainTabs).sort());assert.deepEqual([...visitedOwned].sort(),Object.keys(ownedLabels).sort());assert.deepEqual(errors,[]);
  console.log('PASS: 6 main tabs (Book excluded), all 12 ability tabs, ARIA/keyboard/access gates, attributes/skills/equipment/companions, XP/pools/refunds, persistence, mobile');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
