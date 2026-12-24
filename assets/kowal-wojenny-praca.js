'use strict';
// Wzmocnienia Kowala Wojennego, 10.1.0 str. 64–65. Osobne od Darów Kleryka.
const WarcraftSmithWork=(()=>{
 const S=WarcraftWarSmith,T=WarcraftWarriorPathTools,timed=T.counters('time:smith-work');
 const clock=h=>h.combatEvents?.clock||0;
 const number=(v,max=10000000)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;
 const poisons=['Przeciwkrzepliwa','Dezorientacji','Martwicza','Niestabilnej Magii'];
 const poisonEffects={'Przeciwkrzepliwa':'Leczenie zranionego celu −3 do początku kolejnej tury użytkownika, bez kumulacji.','Dezorientacji':'Zraniony cel: −5 szans akcji i reakcji do początku kolejnej tury użytkownika, bez kumulacji.','Martwicza':'Na początku tury celu 1 prawdziwych obrażeń Natury; bez kumulacji, efekt kończy się po zadaniu celowi obrażeń.','Niestabilnej Magii':'+1 obrażeń, atak liczy się jako magiczny.'};
 function validate(raw){if(!raw||typeof raw!=='object')return {};const out={};for(const k of ['until','crit','block','weaponReady','shieldReady'])if(number(raw[k]))out[k]=number(raw[k]);if([.25,.5].includes(raw.armor))out.armor=raw.armor;for(const k of ['sta','str','agy'])if(raw[k]===1)out[k]=1;for(const k of ['rune','armed','masterWeapon','masterShield','weaponArmed','antiMagic','profiled'])if(raw[k]===true)out[k]=true;if(!out.rune)delete out.armed;if(!out.masterWeapon)delete out.weaponArmed;if(poisons.includes(raw.poison)&&number(raw.poisonUntil)&&number(raw.poisonHits,6)){out.poison=raw.poison;out.poisonUntil=number(raw.poisonUntil);out.poisonHits=number(raw.poisonHits,6);}return out;}
 const work=it=>it?.smithWork||{};
 const live=(h,it)=>number(work(it).until)>clock(h);
 const poisonLive=(h,it)=>poisons.includes(work(it).poison)&&work(it).poisonUntil>clock(h)&&work(it).poisonHits>0;
 const has=(h,name)=>S.active(h)&&WarcraftPaths.perks(h).some(p=>p.name.startsWith(name));
 const kind=t=>WarcraftWeapons.catalog[t.it.catalogId]?.kind;
 const shield=t=>t.weapon&&(kind(t)==='shield'||t.it.catalogId==='soul-bastion');
 const melee=t=>t.weapon&&['melee','thrown'].includes(kind(t))&&!shield(t)&&!t.it.berserkerFist;
 const armor=t=>!t.weapon&&['cloth','leather','light','plate'].includes(t.it.type);
 const targets=h=>WarcraftForge.targets(h);
 function actions(h,t){
   const out=[],smith=S.active(h),hand=t.key.startsWith('hand:');
   if(melee(t))out.push(['ally-sharpen','Przyjmij Ostrzenie od Kowala Wojennego (+5 trafienia, +1 obrażeń, 24 h)']);
  if(smith&&melee(t))out.push(['sharpen','Ostrzenie i przygotowanie broni']);
  if(armor(t)&&has(h,'Kucie na miarę'))out.push(['armor','Kucie na miarę']);
  if(melee(t)&&has(h,'Kunsztowna Broń'))out.push(['weapon','Kunsztowna Broń']);
  if(shield(t)&&has(h,'Kunsztowna Tarcza')&&!work(t.it).masterShield)out.push(['shield','Kunsztowna Tarcza']);
  if(smith&&hand&&melee(t)&&work(t.it).masterWeapon&&!work(t.it).weaponArmed)out.push(['activate-weapon','Aktywuj Kunsztowną Broń (0,5 tury)']);
  if(hand&&work(t.it).rune&&!work(t.it).armed)out.push(['activate-rune','Aktywuj runę (darmowe)']);
  if(t.key.startsWith('armor:')&&work(t.it).antiMagic&&antiCount(h)>=3)out.push(['activate-anti','Aktywuj runy antymagiczne (darmowe)']);
   // Obrona Kunsztownej Tarczy jest rozliczana wyłącznie w formularzu obrażeń.
  return out;
 }
 function payment(h,cost){const special=has(h,'Siła Przygotowania')?Math.max(0,Number(S.resource(h)?.current)||0):0,regular=Math.max(0,Number(h.current.preparation)||0),own=Math.min(cost,special);return {ok:special+regular>=cost,special:own,regular:cost-own};}
 const duration=(h,minutes)=>has(h,'Mistrz metalurgii')?minutes*2/3:minutes;
 function plan(h,key,action,{forge=false,poison='',additional=[]}={}){
  const target=targets(h).find(t=>t.key===key);
   if(!target||!actions(h,target).some(([id])=>id===action)||action.startsWith('activate')||action==='ally-sharpen'||action==='use-shield')return {ok:false,reason:'Niedostępna praca dla tego przedmiotu.'};
  if(['sharpen','armor'].includes(action)&&!h.inventory.some(it=>it.name==='Narzędzia Kowala')&&!Object.values(h.armorPieces).some(it=>it.name==='Narzędzia Kowala'))return {ok:false,reason:'Wymagane Narzędzia Kowala.'};
  const bundle=[target];
  if(action==='sharpen'&&kind(target)==='thrown'){
   const ids=[...new Set(additional)],maximum=has(h,'Mistrzowskie profilowanie')?10:5;
   for(const otherKey of ids){if(otherKey===key)continue;const t=targets(h).find(t=>t.key===otherKey);if(!t||!melee(t)||kind(t)!=='thrown'||bundle.length>=maximum)return {ok:false,reason:'Wybierz najwyżej '+maximum+' różnych sztuk broni miotanej.'};bundle.push(t);}
  }else if(additional.length)return {ok:false,reason:'Dodatkowe sztuki dotyczą tylko Ostrzenia broni miotanej.'};
  if(poison&&(action!=='sharpen'||!poisons.includes(poison)||!has(h,'Mistrzowskie hartowanie')||!has(h,'Oleje na bronie')))return {ok:false,reason:'Trucizna wymaga Mistrzowskiego hartowania oraz Olejów na bronie.'};
  const baseCost=action==='sharpen'?1:action==='armor'?4:6,cost=baseCost+(poison?bundle.length:0),pay=payment(h,cost);
  if(!pay.ok)return {ok:false,reason:'Brak Przygotowania: potrzeba '+cost+' punktów łącznie z puli Kowala i zwykłej.'};
  return {ok:true,target,bundle,action,baseCost,cost,pay,poison,minutes:duration(h,action==='sharpen'?15:action==='armor'?(forge?60:120):240),test:action!=='sharpen'};
 }
 function craft(h,c,key,action,options={}){
  const p=plan(h,key,action,options);if(!p.ok)return p;
  if(p.test&&typeof options.success!=='boolean')return {ok:false,reason:'Wymagany rzeczywisty wynik testu Kowalstwa.'};
  const bundle=p.bundle;
  // Walidacja wszystkich warunków przed jakąkolwiek płatnością/zmianą przedmiotu.
  if(p.pay.special)S.resource(h).current-=p.pay.special;h.current.preparation-=p.pay.regular;
  h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);
  if(action==='sharpen'||action==='armor')S.addSpent(h,p.baseCost);
  if(p.test&&!options.success)return {ok:true,success:false,...p,note:'Nieudany test Kowalstwa: koszt opłacony, bez ulepszenia. Czas pracy rozliczony ręcznie.'};
  for(const t of bundle){const w=validate(t.it.smithWork);
   if(action==='sharpen'){w.until=Math.min(10000000,clock(h)+14400);w.rune=has(h,'Runiczne wzmocnienia')&&options.rune===true;delete w.armed;w.profiled=has(h,'Mistrzowskie profilowanie');}
   if(p.poison){w.poison=p.poison;w.poisonUntil=Math.min(10000000,clock(h)+14400);w.poisonHits=6;}
   if(action==='armor'){w.armor=h.level>=23?.5:.25;w.sta=h.level>=15?1:0;w.str=has(h,'Mistrz metalurgii')&&t.it.type==='plate'?1:0;w.agy=has(h,'Mistrz metalurgii')&&t.it.type==='light'?1:0;if(has(h,'Runy antymagiczne')&&has(h,'Runiczne wzmocnienia')&&options.antiMagic)w.antiMagic=true;}
   if(action==='weapon'){w.crit=Math.min(1000000,(w.crit||0)+(WarcraftWeapons.hands(t.it)===2?3:2));w.masterWeapon=true;}
   if(action==='shield'){w.block=3;w.masterShield=true;}
   t.it.smithWork=validate(w);
  }
  return {ok:true,success:true,...p,note:'Wzmocniono: '+bundle.map(t=>t.label).join(', ')+'. Koszt: '+p.pay.special+' Przygotowania Kowala + '+p.pay.regular+' zwykłego. Czas '+p.minutes+' min rozliczony ręcznie; zegar nie został przesunięty.'};
 }
  function applyAlly(h,key){
   const t=targets(h).find(t=>t.key===key);if(!t||!melee(t))return {ok:false,reason:'Ostrzenie wymaga broni wręcz lub miotanej.'};
   const w=validate(t.it.smithWork);w.until=Math.min(10000000,clock(h)+14400);delete w.rune;delete w.armed;delete w.profiled;t.it.smithWork=validate(w);
   return {ok:true,note:'Przyjęto Ostrzenie od Kowala Wojennego: +5 trafienia i +1 obrażeń przez 24 h, bez kosztu dla odbiorcy.'};
  }
  function activate(h,c,key,action){
  const t=targets(h).find(t=>t.key===key);if(!t||!actions(h,t).some(([id])=>id===action))return {ok:false,reason:'Niedostępna aktywacja.'};
  const w=validate(t.it.smithWork);
  if(!(Number(h.current.hp)>0)&&!WarcraftWarriorBooks.conscious(h))return {ok:false,reason:'Wymagana przytomność.'};
  if(WarcraftMageDecisions.frozen(h))return {ok:false,reason:'Nie można aktywować przedmiotu w Lodowym Bloku.'};
  const form=WarcraftTransformations.profile(h);if(form&&!form.equipment)return {ok:false,reason:'Obecna forma nie korzysta z wyposażenia.'};
  if(action==='activate-anti'){timed.put(h,'anti-magic',2);return {ok:true,note:'Runy antymagiczne: +2 Odporności na Magię do końca następnej tury. Usuń jeden wybrany negatywny efekt ręcznie. Runy nie są zużywane — podręcznik nie podaje ich zużycia ani odnowienia.'};}
  if(!WarcraftWeapons.active(h.hands,h).some(([,it])=>it===t.it))return {ok:false,reason:'Przedmiot nie jest w aktywnej dłoni.'};
  if(action==='activate-weapon'){
   if((w.weaponReady||0)>clock(h))return {ok:false,reason:'Kunsztowna Broń: odnowienie '+(w.weaponReady-clock(h))+' tur.'};
   const reason=WarcraftTurnBudget.actionReason(h,'ability',c);if(reason||WarcraftTurnBudget.state(h).remaining<1)return {ok:false,reason:reason||'Brak 0,5 tury.'};
   WarcraftTurnBudget.recordAction(h,'ability',1);w.weaponReady=clock(h)+100;w.weaponArmed=true;
  }else if(action==='activate-rune'){
   if(!live(h,t.it))return {ok:false,reason:'Ostrzenie i runa wygasły.'};w.armed=true;
  }else return {ok:false,reason:'Nieznana aktywacja.'};
  h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);t.it.smithWork=validate(w);return {ok:true,note:'Wzmocnienie aktywne do następnego ataku tą bronią; cudzy skutek rozlicz przy stole.'};
 }
 function shieldTargets(h,c,ready=true){if(!S.active(h)||!(c.handTotals.block>0)||(!(h.current.hp>0)&&!WarcraftWarriorBooks.conscious(h))||WarcraftMageDecisions.frozen(h))return [];const form=WarcraftTransformations.profile(h);if(form&&!form.equipment)return [];return WarcraftWeapons.active(h.hands,h).filter(([,it])=>shield({weapon:true,it})&&work(it).masterShield&&(!ready||(work(it).shieldReady||0)<=clock(h))).map(([slot,it])=>({key:'hand:'+slot,it}));}
 function mitigateDamage(h,c,result,enabled){if(!enabled)return result;const t=shieldTargets(h,c)[0];if(!t)return {...result,smithShieldDenied:true};const parts=result.parts.map(p=>({...p,loss:Math.floor(p.loss/2),smithMitigated:p.loss-Math.floor(p.loss/2)})),total=parts.reduce((s,p)=>s+p.loss,0);return {...result,parts,total,hp:result.hp+result.total-total,smithShieldKey:t.key};}
 function consumeShield(h,c,key){const t=shieldTargets(h,c).find(t=>t.key===key);if(!t)return false;t.it.smithWork={...validate(t.it.smithWork),shieldReady:Math.min(10000000,clock(h)+100)};h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);return true;}
 function equipment(h,total){for(const [slot,it]of Object.entries(h.armorPieces))if(WarcraftEquipment.active(slot,it)&&armor({weapon:false,it})){const w=work(it);total.armor+=w.armor||0;total.bonuses.STA+=w.sta||0;if(it.type==='plate')total.bonuses.STR+=w.str||0;if(it.type==='light')total.bonuses.AGY+=w.agy||0;}}
 function profileText(it){
  const id=it.catalogId,d=WarcraftWeapons.catalog[id],base=d.effect;
  if(/^sword[12]$/.test(id))return 'Mistrzowskie profilowanie — miecz: sukces Parady w zakresie 5+WS/2 wzmacnia kolejny atak o '+(WarcraftWeapons.hands(it)===2?4:2)+' obrażeń (do 2 razy).';
  if(/^axe[12]$/.test(id))return base.replace('2 prawdziwe','4 prawdziwe')+' (Mistrzowskie profilowanie).';
  if(/^mace[12]$/.test(id))return base+' Mistrzowskie profilowanie: pierwsze trafienie danego przeciwnika w walce w zakresie 5+WS/2 wywołuje Ogłuszenie (0).';
  if(/^pole[12]$/.test(id))return base+' Mistrzowskie profilowanie: atak w 2,5 j. jak w zwarciu, bez innej istoty pomiędzy.';
  if(id==='dagger')return base+' Mistrzowskie profilowanie: Ataki okazji +1d4+1 obrażeń; bez kary za rzut bronią nieprzystosowaną.';
  if(id==='staff')return base+' Mistrzowskie profilowanie: Ruch +1.';
  if(d.kind==='thrown')return base.replace(/(\d+)% szansy na złamanie/,(_,n)=>Number(n)/2+'% szansy na złamanie')+' Mistrzowskie profilowanie: zasięg rzutu +2.';
  return base+' Mistrzowskie profilowanie: efekt dodatkowy właściwego typu broni według str. 65.';
 }
 function apply(h,c){
  const held=WarcraftWeapons.active(h.hands,h),maces=held.filter(([,it])=>['mace1','mace2','soul-hammer'].includes(it.catalogId));
  if(has(h,'Młot Kowala')&&maces.length)c.skillChances.parry.chance+=3;
  const base=Math.max(0,...held.map(([,it])=>WarcraftWeapons.catalog[it.catalogId].block||0)),improved=Math.max(0,...held.map(([,it])=>(WarcraftWeapons.catalog[it.catalogId].block||0)+(shield({weapon:true,it})?work(it).block||0:0)));if(c.handTotals.block>0)c.handTotals.block+=Math.max(0,improved-base);
  const crit=held.reduce((sum,[,it])=>sum+(melee({weapon:true,it})?work(it).crit||0:0),0);c.stats.crit+=crit;if(crit)c.talentNotes.crit=(c.talentNotes.crit||'')+' Kunsztowna Broń: +'+crit+'%.';
  if(held.some(([,it])=>it.catalogId==='staff'&&live(h,it)&&work(it).profiled))c.stats.move++;
  if(timed.live(h,'anti-magic'))c.resist+=2;
  for(const a of T.attacks(c,true)){const it=h.hands[a.slot];if(!it||!melee({weapon:true,it})||!held.some(([,heldItem])=>heldItem===it))continue;const w=work(it),normal=a.mode==='melee';
   if(normal&&has(h,'Młot Kowala')&&['mace1','mace2','soul-hammer'].includes(it.catalogId)){a.chance+=5;a.formula+=' + 5 (Młot Kowala)';}
   if(live(h,it)){a.chance+=5;a.formula+=' + 5 (Ostrzenie)';T.damage(a,1,' + 1 (Ostrzenie)','Ostrzenie i przygotowanie broni: +1');
    if(w.profiled){const d=WarcraftWeapons.catalog[it.catalogId],text=profileText(it)+' Warunki celu i efekty trafień rozlicz przy stole.';a.effect=a.effect.includes(d.effect)?a.effect.replace(d.effect,text):a.effect+'\n'+text;if(d.kind==='thrown'&&a.mode==='ranged'){a.range=(a.range??c.stats.throwRange)+2;a.rangeSources=[...(a.rangeSources||[]),'Mistrzowskie profilowanie +2'];}}
    if(w.armed){a.damage+=' + 1d10';a.damageFormula+=' + 1d10 [Ogień — runa]';a.warriorDamage=true;}
   }
   if(S.active(h)&&w.weaponArmed)a.effect+='\nKunsztowna Broń: następny atak obniża Pancerz celu o 2 do końca kolejnej tury Kowala.';
   if(poisonLive(h,it)){a.effect+='\nTrucizna '+w.poison+': pozostało '+w.poisonHits+' rzutów na obrażenia, maksymalnie 24 h. '+poisonEffects[w.poison]+' Cudzy efekt tylko jeśli cel stracił Życie — rozlicz przy stole.';if(w.poison==='Niestabilnej Magii')T.damage(a,1,' + 1 (Trucizna Niestabilnej Magii)','Trucizna Niestabilnej Magii: +1');}
   if(has(h,'Ząbkowane Ostrze')&&/^(sword|axe|pole)[12]$/.test(it.catalogId))a.effect+='\nZąbkowane Ostrze: krytyk +1 obrażeń i Spowolnienie (2,2), rozlicz na celu.';
  }
  return c;
 }
 function basic(h,c,kind,slot){const form=WarcraftTransformations.profile(h);if(form&&!form.equipment)return '';const profiles=kind==='ranged'?c.attacks.ranged:c.attacks.melee,attack=profiles.find(a=>a.slot===(slot||profiles[0]?.slot)),it=attack&&h.hands[attack.slot];if(!it||!melee({weapon:true,it})||!WarcraftWeapons.active(h.hands,h).some(([,heldItem])=>heldItem===it))return '';const w=work(it),notes=[];if(live(h,it)&&w.armed){delete w.armed;delete w.rune;notes.push('Runa eksploduje przy tym ataku: +1d10 Ognia; zużyta przy deklaracji.');}if(S.active(h)&&w.weaponArmed){delete w.weaponArmed;notes.push('Kunsztowna Broń: ten atak obniża Pancerz celu o 2 do końca kolejnej tury Kowala — rozlicz na celu.');}if(poisonLive(h,it)&&confirm('Trucizna '+w.poison+': czy wykonano rzut na obrażenia tym atakiem (trafienie niezniweczone reakcją, niezależnie od przebicia Pancerza)?')){w.poisonHits--;notes.push('Zużyto jedno trafienie trucizny; pozostało '+w.poisonHits+'. Efekt celu tylko po utracie Życia.');if(!w.poisonHits){delete w.poison;delete w.poisonUntil;delete w.poisonHits;}}return notes.join(' ');}
 const antiCount=h=>Object.entries(h.armorPieces).filter(([slot,it])=>WarcraftEquipment.active(slot,it)&&armor({weapon:false,it})&&work(it).antiMagic).length;
 function configure(a,h){if(!S.active(h)||a.sourceTag!=='Ścieżka')return;if(a.name==='Kolczasta Tarcza'){a.kind='aktywna';a.types=['aktywna','reakcja'];a.casting='reakcja';a.castCost='brak';}else if(a.name.startsWith('Runy antymagiczne')){a.kind='aktywna';a.types=['aktywna','Inne'];a.casting='darmowe';a.castCost='brak';}else{a.kind='pasywna';a.types=['pasywna'];a.casting='nie dotyczy';}}
 function prepare(a,h){return S.active(h)&&a.name==='Kolczasta Tarcza'&&confirm('Kolczasta Tarcza: czy ten atak został z sukcesem zablokowany? Tak — darmowa reakcja; Nie — zużycie jednej reakcji.')?{...a,casting:'darmowe'}:a;}
 function restriction(a,h){if(!S.active(h)||a.sourceTag!=='Ścieżka')return '';if(a.name==='Kolczasta Tarcza'&&!WarcraftWeapons.active(h.hands,h).some(([,it])=>shield({weapon:true,it})))return 'Kolczasta Tarcza wymaga aktywnej tarczy.';if(a.name.startsWith('Runy antymagiczne')&&(!has(h,'Runiczne wzmocnienia')||antiCount(h)<3))return 'Wymagane co najmniej trzy noszone elementy z runami antymagicznymi.';return '';}
 function effective(a,h,c,text){if(!S.active(h)||a.sourceTag!=='Ścieżka')return text;if(a.name==='Kolczasta Tarcza')text+='\nTyp: reakcja\nCzas rzucania: '+a.casting+'\nKoszt: brak\nSzansa: pewne\nObrażenia: 1d4 + 1 ['+(h.level>=13?'prawdziwe':'fizyczne')+']';if(a.name.startsWith('Runy antymagiczne'))text+='\nTyp: Inne\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne\nObsługa: usuń wybrany negatywny efekt ręcznie; +2 OM do końca następnej tury. Podręcznik nie podaje zużycia run ani odnowienia, nie dodajemy ich.';if(['Ostrzenie i przygotowanie broni','Kucie na miarę','Kunsztowna Broń','Kunsztowna Tarcza'].includes(a.name))text+='\nObsługa: wykonaj pracę przez Wzmocnienia przy konkretnym przedmiocie w Ekwipunku. Koszt pobierany najpierw z puli Kowala, następnie ze zwykłego Przygotowania. Czas pracy potwierdź jako już rozliczony.';return text;}
 function onCast(a,h,outcome){if(outcome==='success'&&S.active(h)&&a.sourceTag==='Ścieżka'&&a.name.startsWith('Runy antymagiczne'))timed.put(h,'anti-magic',2);}
 const repeatReaction=(a,h)=>S.active(h)&&a.sourceTag==='Ścieżka'&&a.name==='Kolczasta Tarcza';
 function description(h,it){const w=work(it),out=[];if(live(h,it))out.push('Ostrzenie: +5 trafienia, +1 obrażeń, pozostało '+(w.until-clock(h))+' tur (24 h = 14400 tur)'+(w.rune?'; runa '+(w.armed?'aktywna':'gotowa'):'')+'.');if(w.armor)out.push('Kucie na miarę: +'+w.armor+' Pancerza, +'+(w.sta||0)+' STA, +'+(w.str||0)+' STR, +'+(w.agy||0)+' AGY.');if(w.crit)out.push('Kunsztowna Broń: +'+w.crit+'% krytyka.');if(w.block)out.push('Kunsztowna Tarcza: +'+w.block+' Bloku; obronę zgłoś checkboxem w formularzu obrażeń.');if(w.antiMagic)out.push('Runa antymagiczna.');if(poisonLive(h,it))out.push('Trucizna '+w.poison+': '+w.poisonHits+' trafień, pozostało '+(w.poisonUntil-clock(h))+' tur.');return out.join(' ');}
 let api;
 function smithChance(h,c){const s=c.skillChances.tinkering,rest=15+s.modifier+(c.race.stats.tinkering||0)+h.skills.tinkering.bonus+c.overload;return s.chance-Math.floor(rest+c.a[s.attribute]/2)+Math.floor(rest+c.a.STR/2);}
 function commit(h,key,note){api.render();api.save();api.status(note);const button=document.querySelector('[data-smith-work="'+CSS.escape(key)+'"]');if(!button)return;for(let p=button.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;const status=document.createElement('p');status.setAttribute('role','status');status.className='muted';status.textContent=note;button.parentElement.append(status);}
  function uiCraft(h,key,action){
   const c=api.calculate(h);
   if(action==='ally-sharpen'){if(!confirm('Czy ta broń otrzymała Ostrzenie od sojusznika — Kowala Wojennego? Efekt trwa 24 h; zasoby odbiorcy nie zostaną zużyte.'))return;const r=applyAlly(h,key);if(!r.ok){alert(r.reason);return;}commit(h,key,r.note);return;}
  if(action.startsWith('activate')){const r=activate(h,c,key,action);if(!r.ok){alert(r.reason);return;}commit(h,key,r.note);return;}
  const options={forge:action==='armor'&&confirm('Czy pracę wykonano w kuźni? Tak — bazowo 1 godzina, Nie — bazowo 2 godziny.')},initial=plan(h,key,action,options);
  if(!initial.ok){alert(initial.reason);return;}
  if(action==='sharpen'&&has(h,'Runiczne wzmocnienia'))options.rune=confirm('Nałożyć jednorazową runę Ognia razem z Ostrzeniem?');
  if(action==='armor'&&has(h,'Runy antymagiczne')&&has(h,'Runiczne wzmocnienia'))options.antiMagic=confirm('Dodać runę antymagiczną?');
  if(action==='sharpen'&&kind(initial.target)==='thrown'){const others=targets(h).filter(t=>t.key!==key&&melee(t)&&kind(t)==='thrown'),limit=has(h,'Mistrzowskie profilowanie')?9:4;if(others.length){const raw=prompt('Opcjonalnie dodatkowe sztuki broni miotanej (maks. '+limit+'), numery oddzielone przecinkami; puste — tylko wybrany przedmiot:\n'+others.map((t,i)=>(i+1)+' — '+t.label).join('\n'),'');if(raw===null)return;if(raw.trim()){const indexes=raw.split(',').map(s=>Number(s.trim())-1);if(indexes.some(i=>!Number.isInteger(i)||!others[i])){alert('Nieprawidłowe numery przedmiotów.');return;}options.additional=indexes.map(i=>others[i].key);}}}
  if(action==='sharpen'&&has(h,'Mistrzowskie hartowanie')&&has(h,'Oleje na bronie')){const raw=prompt('Opcjonalna trucizna na 24 h lub 6 trafień. Dodatkowy koszt 1 Przygotowania na każdą wybraną broń, bez dodatkowego czasu.\n0 — brak\n'+poisons.map((name,i)=>(i+1)+' — '+name+': '+poisonEffects[name]).join('\n'),'0');if(raw===null)return;const i=Number(raw);if(!raw.trim()||!Number.isInteger(i)||i<0||i>4){alert('Wybierz 0–4.');return;}if(i)options.poison=poisons[i-1];}
  const p=plan(h,key,action,options);if(!p.ok){alert(p.reason);return;}
  if(!confirm('Praca: '+p.target.label+'.\nPotwierdź, że rozliczono już '+p.minutes+' min pracy. Zegar nie będzie przesunięty automatycznie.\nKoszt próby: '+p.pay.special+' Przygotowania Kowala + '+p.pay.regular+' zwykłego.'))return;
  if(p.test){const raw=prompt('Rzeczywisty wynik testu Kowalstwa (Majsterkowanie z STR zamiast INT), szansa '+smithChance(h,c)+': 1 — sukces, 2 — porażka. Anuluj — bez zgłoszenia i płatności.');if(raw===null)return;if(!['1','2'].includes(raw.trim())){alert('Wybierz 1 lub 2.');return;}options.success=raw.trim()==='1';}
  const result=craft(h,c,key,action,options);if(!result.ok){alert(result.reason);return;}commit(h,key,result.note);
 }
 function decorate(h){
  if(!api)return;document.querySelectorAll('.smith-item-controls').forEach(el=>el.remove());
   for(const summary of document.querySelectorAll('.forge-mini > summary'))summary.textContent='Wzmocnienia Kleryka Kuźni / Kowala Wojennego';
  for(const t of targets(h)){const choices=actions(h,t),info=description(h,t.it);if(!choices.length&&!info)continue;let parent;if(t.key.startsWith('hand:'))parent=document.getElementById('hand-forge-'+t.key.slice(5));else if(t.key.startsWith('armor:'))parent=document.getElementById('piece-forge-'+t.key.slice(6));else parent=document.querySelector('[data-edit-inventory="'+CSS.escape(t.key.slice(4))+'"]')?.closest('.inventory-item');if(!parent)continue;parent.hidden=false;const box=document.createElement('div');box.className='smith-item-controls fields';if(info){const note=document.createElement('p');note.textContent=info;note.className='ability-effect-change';box.append(note);}if(choices.length){const label=document.createElement('label');label.textContent='Praca / efekt Kowala Wojennego';const select=document.createElement('select');select.dataset.smithTarget=t.key;for(const [id,name]of choices){const o=document.createElement('option');o.value=id;o.textContent=name;select.append(o);}label.append(select);const button=document.createElement('button');button.type='button';button.textContent='Wykonaj / aktywuj';button.dataset.smithWork=t.key;button.onclick=()=>uiCraft(api.hero(),t.key,select.value);box.append(label,button);}parent.append(box);}
 }
  return {validate,work,live,poisonLive,actions,payment,duration,plan,craft,applyAlly,activate,shieldTargets,mitigateDamage,consumeShield,equipment,apply,basic,configure,prepare,restriction,effective,onCast,repeatReaction,description,smithChance,decorate,init:context=>api=context};
})();
