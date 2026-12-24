'use strict';
// Warcraft RPG 10.1.0, str. 59; decyzje użytkownika: Bliźniacze Ostrza i penetracja ręczne.
const WarcraftGladiator=(()=>{
 const tools=WarcraftWarriorPathTools;
 const {active,has,perks}=tools.path('Gladiator'),crowd=tools.counters('gladiator');
 const ready=h=>has(h,'Ulubieniec Tłumu')&&!!crowd.entry(h,'crowd');
 const weapons=h=>tools.weapons(WarcraftWeapons.active(h.hands,h));
 const oneWeapon=(h,w=weapons(h))=>w.length===1&&['melee','thrown'].includes(WarcraftWeapons.catalog[w[0][1].catalogId].kind);
 const greatBlade=h=>{const w=weapons(h);return w.length===1&&WarcraftWeapons.catalog[w[0][1].catalogId].kind==='melee'&&WarcraftWeapons.effectiveHands(w[0][1],h)===2;};
 const swordsOnly=(h,held=WarcraftWeapons.active(h.hands,h))=>held.length>0&&held.every(([,it])=>['sword1','sword2'].includes(it.catalogId));
 const radius=c=>Math.max(2.5,8-c.a.CHA/10);
 const displayRadius=c=>String(Number(radius(c).toFixed(2))).replace('.',',');
 const crowdBonus=c=>Math.floor(c.a.CHA/10);
 const addRage=(h,c,amount)=>tools.restore(h.current,c.stats.energy,amount,'energy');
 function sync(h){if(!has(h,'Ulubieniec Tłumu'))crowd.drop(h,'crowd');}
 function configure(a,h){if(active(h)&&a.sourceTag==='Ścieżka'){a.kind='pasywna';a.types=['pasywna'];a.casting='nie dotyczy';}}
 function onCast(a,h,c,p,outcome){if(outcome!=='success'||!has(h,'Ulubieniec Tłumu')||!tools.shout(a))return;
  crowd.put(h,'crowd');
  p.note+=' Ulubieniec Tłumu: +'+crowdBonus(c)+' obrażeń następnego trafionego ataku podstawowego lub Szarży (bez kumulacji).';
 }
 function confirmCrowd(h,c,kind){if(!ready(h))return '';const bonus=crowdBonus(c),hit=confirm('Ulubieniec Tłumu: czy '+(kind==='charge'?'Szarża trafiła':'atak podstawowy trafił')+' cel (trafienie niezniweczone reakcją)?\nPremia: +'+bonus+' obrażeń. Brak trafienia zachowuje premię.');
  if(!hit)return 'Ulubieniec Tłumu: brak trafienia — zachowano premię +'+bonus+' obrażeń.';
  crowd.drop(h,'crowd');return 'Ulubieniec Tłumu: +'+bonus+' obrażeń tego trafienia; zużyto premię. Rozlicz obrażenia na celu.';
 }
 function basic(h,c,kind='melee'){if(!active(h)||kind!=='melee')return '';const notes=[];if(has(h,'Ostrze Gniewu')&&oneWeapon(h))notes.push('Ostrze Gniewu: +'+addRage(h,c,1)+' Gniewu za deklarację ataku podstawowego; szansa Parady przeciw temu atakowi −10 (ręcznie na celu).');const crowd=confirmCrowd(h,c,'basic');if(crowd)notes.push(crowd);return notes.join(' ');}
 function charge(h,c){return confirmCrowd(h,c,'charge');}
 function endTurn(h,c,messages){if(!has(h,'Mistrz Areny'))return;
  if(confirm('Mistrz Areny — koniec tury: czy w promieniu '+displayRadius(c)+' j. jest tylko jeden wróg?\nTak: +1 Gniewu, do maksimum. Premię +6 do akcji przeciw niemu rozlicz ręcznie.'))messages.push('Mistrz Areny: +'+addRage(h,c,1)+' Gniewu na koniec tury.');
 }
 function endCombat(h,c,messages){if(has(h,'Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu')){h.current.energy=Math.min(1,Math.max(0,c.stats.energy));messages.push('Gladiator — bonus poziomu 11: ustawiono Gniew na '+h.current.energy+' na następną walkę.');}}
 function effective(a,h,c,text){if(!active(h))return text;
  if(a.id==='war-arms:1:heroiczny-cios'&&has(h,'Specjalizacja: Wielkie Ostrze')&&greatBlade(h))text=text.replace(/^Obrażenia:[^\n]*/m,'Obrażenia: 1d10+1/10 STR');
  if(a.sourceTag==='Ścieżka'&&a.name==='Mistrz Areny')text+='\nAktualny promień: '+displayRadius(c)+' j. (max(2,5; 8 − CHA/10)).\nObsługa: +6 szansy akcji przeciw jedynemu wrogowi w promieniu rozlicz ręcznie. Koniec tury pyta o warunek dla +1 Gniewu.';
  if(a.sourceTag==='Ścieżka'&&['Specjalizacja: Bliźniacze Ostrza','Rozdzierające Uderzenia'].includes(a.name))text+='\nObsługa: wyłącznie bierne przypomnienie. Trafienia, dodatkowy atak i penetrację rozlicz ręcznie; karta nie prowadzi liczników.';
  return text;
 }
 function apply(h,c){
  if(!active(h))return c;
  const selected=perks(h),held=WarcraftWeapons.active(h.hands,h),w=tools.weapons(held);
  const rageBlade=selected.has('Ostrze Gniewu')&&oneWeapon(h,w);
  const crowdReady=selected.has('Ulubieniec Tłumu')&&!!crowd.entry(h,'crowd'),bonus=crowdBonus(c);
  if(selected.has('Specjalizacja: Miecze')&&swordsOnly(h,held)){const bonus=4+Math.floor(c.a.WS/20);for(const id of ['parry','dodge'])if(Number.isFinite(c.skillChances[id]?.chance)){c.skillChances[id].chance+=bonus;c.skillChances[id].passiveSource=[c.skillChances[id].passiveSource,'Specjalizacja: Miecze — +'+bonus+' (Gladiator, str. 59)'].filter(Boolean).join('; ');}}
  if(selected.has('Specjalizacja: Tarcze')&&tools.shield(held)){c.armorExact++;c.armor=Math.floor(c.armorExact);c.warriorArmorSource=[c.warriorArmorSource,'Specjalizacja: Tarcze — +1 Pancerza (Gladiator, str. 59)'].filter(Boolean).join('; ');if(c.handTotals.block>0){c.handTotals.block+=5;c.paladinBlockSource=[c.paladinBlockSource,'Specjalizacja: Tarcze — +5 Bloku (Gladiator, str. 59)'].filter(Boolean).join('; ');}}
  for(const a of tools.attacks(c)){const item=h.hands[a.slot],id=item?.catalogId;
   const reminders=[];
   if(selected.has('Specjalizacja: Młoty')&&['mace1','mace2'].includes(id))reminders.push('Specjalizacja: Młoty — dodatkowa penetracja 1 Pancerza (ręcznie na celu)');
   if(selected.has('Specjalizacja: Topory')&&['axe1','axe2','throwAxe'].includes(id))reminders.push('Specjalizacja: Topory — trafiony atak z wynikiem 01–08 zadaje 200% obrażeń (ręcznie)');
   if(selected.has('Specjalizacja: Broń Drzewcowa')&&['pole1','pole2'].includes(id))reminders.push('Specjalizacja: Broń Drzewcowa — zasięg ataku 2,5 j., bez przeszkód i istot pomiędzy (ręcznie)');
   if(rageBlade)reminders.push('Ostrze Gniewu — +1 Gniewu przy deklaracji; Parada przeciwnika −10 (ręcznie)');
   if(crowdReady)tools.damage(a,bonus,' + '+bonus+' (Ulubieniec Tłumu — do trafienia)','Ulubieniec Tłumu: +'+bonus+' obrażeń następnego trafionego ataku');
   if(reminders.length)a.damageFormula+=' · '+reminders.join(' · ');
  }
  return c;
 }
 function activeEntries(h,c){return ready(h)?[{label:'Ulubieniec Tłumu',note:'+'+crowdBonus(c)+' obrażeń następnego trafionego ataku podstawowego lub Szarży; chybienie zachowuje premię.',source:'Gladiator — str. 59'}]:[];}
 function decorate(h,c){if(!has(h,'Mistrz Areny'))return;for(const name of document.querySelectorAll('#owned-passive [data-rule-key]')){const a=WarcraftAbilityEffects.known(name.dataset.ruleKey);if(a?.sourceTag!=='Ścieżka'||a.name!=='Mistrz Areny')continue;const row=name.closest('.ability-row');if(!row)continue;let note=row.querySelector('[data-gladiator-radius]');if(!note){note=document.createElement('small');note.dataset.gladiatorRadius='';note.className='skill-source ability-effect-change';row.firstElementChild.append(note);}note.textContent='Aktualny promień: '+displayRadius(c)+' j. · +6 do akcji przeciw jedynemu wrogowi w promieniu — ręcznie. Koniec tury pyta o warunek dla +1 Gniewu.';}}
 return {active,has,ready,sync,configure,onCast,basic,charge,endTurn,endCombat,effective,apply,activeEntries,decorate,radius,displayRadius,greatBlade,swordsOnly};
})();
