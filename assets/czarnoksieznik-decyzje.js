'use strict';
// Decyzje użytkownika dotyczące zdolności Czarnoksiężnika (odpowiedzi na pytania 1–9
// audytu CZARNOKSIEZNIK-KSIEGI-2026-10-21.md). Formularze pytają o wyniki rzutów —
// moduł niczego nie losuje za gracza:
// 1 losowe efekty Inkantacji / Niestabilnej teleportacji / Gwiazdy Chaosu (Osłona 2d4/+1d4),
// 2 zasoby własne Pocisku Chaosu / Zaczerpnięcia / Wyssania Życia,
// 3 Kamienie Życia (SPT ofiary, limit z wyjątkiem MG, użycie, listing w zdolności),
// 4 Ponury Pakt i Wybuchowa Imp-reza (przypomnienie o akcji istoty, usunięcie po sukcesie),
// 5 dopłata Impów, wyniki Imp-lozji, czas Infernala, Kamień Większego Demona, zniżka Kawalerzysty,
// 6 wariant Przywołania Pomniejszego Demona, płatne odwołania, przejścia Mrocznego Portalu,
// 7 Oczy Inkwizytora (lewe/prawe oko; drugie darmowe z −15; oba jako Inne),
// 8 Chaotyczny Śmiech — licznik kumulacji do 3 (wyjątek MG ponad),
// 9 Upiorna Osobliwość — pytanie na koniec tury o ≥10 obrażeń.
const WarcraftWarlockDecisions=(()=>{
 const A=WarcraftAbilities,R=WarcraftWarlock,C=WarcraftCompanions;
 let api,panelMessage='';
 const ids={...R.ids,
  bolt:'warlock-demons:1:pocisk-chaosu',
  zaczerp:'warlock-destruction:1:zaczerpniecie-zycia',drain:'warlock-affliction:1:wyssanie-zycia',
  stone:'warlock-affliction:1:kamien-zycia',souls:'warlock-affliction:3:dusze-zamkniete-w-kamieniu',
  pact:'warlock-demons:1:ponury-pakt',impReza:'warlock-demons:3:wybuchowa-imp-reza',
  imps:'warlock-demons:1:przywolanie-impow',impLozja:'warlock-demons:2:imp-lozja',
  cavalry:'warlock-demons:3:przywolanie-impa-kawalerzysty',infernal:'warlock-demons:3:przyzwanie-poteznego-infernala',
  greater:'warlock-demons:3:przywolanie-wiekszego-demona',eyes:'warlock-affliction:3:oczy-inkwizytora',
  laugh:'warlock-destruction:3:chaotyczny-smiech-demonow',spectre:'warlock-affliction:3:upiorna-osobliwosc'};
 const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const int=(v,max=1000000,min=0)=>Number.isFinite(v)?Math.max(min,Math.min(max,Math.floor(v))):0;
 const turn=h=>h.castingTurns?.turn||1,uses=h=>h.castingTurns?.uses||{};
 const put=(h,key,count=1)=>{h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[key]={turn:turn(h),count};};
 const get=(h,key)=>uses(h)[key],del=(h,key)=>{delete h.castingTurns?.uses?.[key];};
 const timeActive=(h,key)=>{const v=get(h,'time:'+key);return !!v&&turn(h)<v.turn+v.count;};
 function validate(raw){return {
  version:1,
  impHits:int(raw?.impHits,1000),
  laugh:int(raw?.laugh,6),
  laughTurn:Number.isInteger(raw?.laughTurn)?Math.max(0,Math.min(1000000000,raw.laughTurn)):null,
  laughOverride:raw?.laughOverride===true,
  spectreTurn:Number.isInteger(raw?.spectreTurn)?Math.max(0,Math.min(1000000000,raw.spectreTurn)):null
 };} 
 const saved=h=>validate(h.warlockDecisions),edit=h=>h.warlockDecisions=validate(h.warlockDecisions);
 function stones(h){return (h.inventory||[]).filter(i=>i.lifeStone&&i.quantity>0);}
 function stoneCount(h){return stones(h).reduce((s,i)=>s+i.quantity,0);}
 function stoneCap(h){return 1+Math.floor(h.level/10);}
 function lifeLabel(item){return ' (SPT ofiary '+int(item.lifeStone?.spt,100000)+')';}
 function validateStone(raw){return {spt:int(raw?.spt,100000)};}
 function restore(h,c,key,value){if(!Number.isFinite(value)||value<=0)return;if(key==='hp'&&typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.constellar(h)){WarcraftTitanPantheon.heal(h,c,value);return;}const before=Number(h.current[key])||0;h.current[key]=Math.max(before,Math.min(c.stats[key],before+Math.floor(value)));}
 function trueDamage(h,amount){if(!Number.isFinite(amount)||amount<=0)return;if(typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.constellar(h)){WarcraftTitanPantheon.hurt(h,amount);return;}h.current.hp=Math.max(0,(Number(h.current.hp)||0)-Math.floor(amount));}
 function impsRemaining(h){return 2+(WarcraftTalents.selected(h,20)?.id==='Czarnoksiężnik:20:1'?1:0);}
 function addImps(h,c,count,source){if(!Number.isInteger(count)||count<1)return null;const result=C.createRecords(h,c,'creature-zalosny-imp',{quantity:count,source,remaining:impsRemaining(h)});if(!result.ok||!result.records?.length)return null;return result.records;}
 // ----------------------------------------------------------------- Osłona (słowa kluczowe).
 function shieldAdd(h,gain,duration){if(!Number.isFinite(gain)||gain<=0)return;const v=get(h,'warlock:shield'),tracked=!!v&&timeActive(h,'warlock:shield');h.shield=Math.max(0,(Number(h.shield)||0)+Math.floor(gain));put(h,'warlock:shield',tracked?Math.max(1,int(v.count)+Math.floor(gain)):Math.floor(gain));if(duration)put(h,'time:warlock:shield',tracked?Math.max(int(get(h,'time:warlock:shield').count),duration):duration);}
 function shieldReplace(h,value,duration){if(!Number.isFinite(value)||value<=0)return;const v=get(h,'warlock:shield');const tracked=!!v&&timeActive(h,'warlock:shield');if(tracked)h.shield=Math.max(0,(Number(h.shield)||0)-Math.floor(v.count||0));h.shield=Math.max(0,(Number(h.shield)||0)+Math.floor(value));put(h,'warlock:shield',Math.floor(value));if(duration)put(h,'time:warlock:shield',duration);}
 // ----------------------------------------------------------------- Dialogi.
 function dialog(title,html){return new Promise(resolve=>{const d=document.createElement('dialog');d.className='mage-dialog';d.innerHTML='<form><h2>'+esc(title)+'</h2>'+html+'<div class="dialog-actions"><button type="button" data-cancel>Anuluj</button><button type="submit" class="primary">Zatwierdź</button></div></form>';document.body.append(d);let value=null;d.addEventListener('close',()=>{d.remove();resolve(value);},{once:true});d.querySelector('[data-cancel]').onclick=()=>d.close();d.querySelector('form').onsubmit=e=>{e.preventDefault();if(!e.target.reportValidity())return;value=new FormData(e.target);d.close();};d.showModal();});}
 async function askNumber(title,label,max=1000000000,min=0){const data=await dialog(title,'<label>'+esc(label)+'<input name="n" type="number" min="'+min+'" max="'+max+'" step="1" required></label>');return data?Number(data.get('n')):null;}
 const demonCandidates=h=>(R.demons?R.demons(h):(h.companions||[]).filter(r=>r.source==='warlock-demons:2:przywolanie-pomniejszego-demona'));
 const impCandidates=h=>(h.companions||[]).filter(r=>/imp/i.test(C.byId[r.template]?.name||r.template));
 const soulsOwned=(h,c)=>A.state(h,c).owned.has(ids.souls);
 // ----------------------------------------------------------------- prepare (przed rzutem).
 async function prepare(a,h,c,outcome){
  let variant={...a},options={};const id=a.id;
  if(id===ids.stone){
   const data=await dialog('Kamień Życia','<p>Wybierz wariant użycia zdolności.</p><label><select name="mode" required><option value="create">Wytworzenie — rytuał na bezbronnej istocie z duszą (czas 60 − INT/5 minut)</option><option value="use">Użycie — leczenie z posiadanego Kamienia (0,5 tury)</option></select></label>');
   if(!data)return null;options.kamienMode=data.get('mode');
   if(options.kamienMode==='use'){variant.warlockKamienUse=true;
    if(!stoneCount(h)){alert('Nie masz Kamieni Życia w plecaku — najpierw rytuał Wytworzenia.');return null;}}
   else{if(stoneCount(h)+1>stoneCap(h)&&!confirm('Limit Kamieni Życia ('+stoneCap(h)+' przy poziomie '+h.level+') zostanie przekroczony (obecnie '+stoneCount(h)+'). Czy MG zezwala na wyjście poza limit?'))return null;}
  }
  if(id===ids.pact){
   const list=demonCandidates(h);
   if(!list.length){alert('Ponury Pakt: brak przywołanych, kontrolowanych Demonów w Towarzyszach.');return null;}
   const data=await dialog('Ponury Pakt','<p>Wskaż Demona odsyłanego do Otchłani. „Osłona Paktu” ma bieżące Życie Demona (bez kumulacji) i trwa 5 tur — od kolejnej tury do końca ostatniej. Demon zostanie usunięty z Towarzyszy dopiero po sukcesie rzutu.</p><label>Demon<select name="demon" required>'+list.map(r=>'<option value="'+esc(r.id)+'">'+esc(r.name||C.byId[r.template]?.name||r.template)+' — bieżące Życie: '+int(r.current?.hp,1000000000,-1000000000)+'</option>').join('')+'</select></label><label>Przypomnienie (nie blokuje rzutu)<select name="acted" required><option value="no">Nie wykonał akcji w tej turze — poprawnie wg opisu</option><option value="yes">Wykonał akcję, rzut mimo sprzeczności — potwierdza MG</option></select></label><p class="muted">Możesz anulować i wybrać innego Demona albo zrezygnować z rzutu.</p>');
   if(!data)return null;options.pactDemonId=String(data.get('demon'));options.pactReminder=data.get('acted');
  }
  if(id===ids.impReza){
   const list=impCandidates(h);
   if(!list.length){alert('Wybuchowa Imp-reza: brak przywołanych Impów w Towarzyszach.');return null;}
   const data=await dialog('Wybuchowa Imp-reza','<p>Wskaż wysyłanego Impa. Imp zostanie usunięty z Towarzyszy dopiero po sukcesie rzutu.</p><label>Imp<select name="imp" required>'+list.map(r=>'<option value="'+esc(r.id)+'">'+esc(r.name||C.byId[r.template]?.name||r.template)+' — bieżące Życie: '+int(r.current?.hp,1000000000,-1000000000)+'</option>').join('')+'</select></label><label>Przypomnienie (nie blokuje rzutu)<select name="acted" required><option value="no">Nie wykonał akcji w tej turze — poprawnie wg opisu</option><option value="yes">Wykonał akcję, rzut mimo sprzeczności — potwierdza MG</option></select></label>');
   if(!data)return null;options.impRezaImpId=String(data.get('imp'));options.impRezaReminder=data.get('acted');
  }
  if(id===ids.eyes){
   const left=get(h,'warlock:eye-l'),right=get(h,'warlock:eye-r'),T=turn(h);
   const data=await dialog('Spojrzenie Inkwizytora','<p>Z którego Oka wystrzeliwujesz promień? Użycie z jednego Oka w tej turze: 0,5 tury (akcja „Inne”) i 1 Energii. Drugie Oko: akcja darmowa, wciąż 1 Energii i szansa −15. Z pojedynczego Oka nie więcej niż raz na turę. Informacja o użyciu jest zapamiętywana niezależnie od wyniku rzutu.</p><label>Oko<select name="eye" required><option value="l">Lewe Oko</option><option value="r">Prawe Oko</option></select></label>');
   if(!data)return null;const eye=data.get('eye');
   if((eye==='l'&&left?.turn===T)||(eye==='r'&&right?.turn===T)){alert('To Oko wycelowano już w tej turze.');return null;}
   options.warlockEyeSide=eye;variant.warlockEyeSide=eye;
   variant.types=[...new Set([...(a.types||[]),'inne'])];
   const other=eye==='l'?'r':'l';
   if((other==='l'?left:right)?.turn===T)variant.warlockEyeSecond=true;
  }
  if(id===ids.greater){
   const list=stones(h);
   if(!list.length){alert('Przywołanie Większego Demona: potrzebny Kamień Życia w plecaku. Najpierw rytuał Wytworzenia.');return null;}
   const data=await dialog('Przywołanie Większego Demona','<p>Rytuał zużywa 1 Kamień Życia. Wskaż kamień zużyty przy tym przywołaniu.</p><label>Kamień Życia<select name="stone" required>'+list.map(i=>'<option value="'+esc(i.id)+'">'+esc(i.name)+lifeLabel(i)+' ×'+i.quantity+'</option>').join('')+'</select></label>');
   if(!data)return null;options.greaterStoneId=String(data.get('stone'));
  }
  if(id===ids.lesser){
   const data=await dialog('Przywołanie Pomniejszego Demona','<p>Wybierz wariant rzucania. W obu wskaż Demona w okienku Towarzyszy (rzut 1d6; zakres 01–15 albo rytuał minutowy pozwalają wybrać). Koszt jest ten sam.</p><label>Wariant<select name="mode" required><option value="quick">Szybki — rzucanie przez 1 turę</option><option value="minute">Minutowy — rzucanie przez 1 minutę; po sukcesie karta przesunie czas o 1 turę</option></select></label>');
   if(!data)return null;options.lesserMinute=data.get('mode')==='minute';
  }
  return {a:variant,options};
 }
 // ----------------------------------------------------------------- Rytuał czasowy (jak Mag).
 function ritualTime(h,c,minutes){
  if(!Number.isFinite(minutes)||minutes<=0)return [];
  h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);
  const key='state:no-energy-regeneration',prior=h.castingTurns.uses[key];
  h.castingTurns.uses[key]={turn:turn(h),count:1};
  const messages=WarcraftTime.passTime(h,{minutes}).messages||[];
  if(prior)h.castingTurns.uses[key]=prior;else delete h.castingTurns.uses[key];
  return messages;
 }
 // ----------------------------------------------------------------- Użycie Kamienia Życia.
 async function useStone(h,c){
  const list=stones(h);if(!list.length){alert('Brak Kamieni Życia w plecaku.');return null;}
  if(WarcraftTurnBudget.state(h).remaining<1&&!confirm('Brak dostępnej 0,5 tury. Czy MG zatwierdził użycie Kamienia Życia?'))return null;
  const data=await dialog('Użycie Kamienia Życia','<label>Kamień<select name="stone" required>'+list.map(i=>'<option value="'+esc(i.id)+'">'+esc(i.name)+lifeLabel(i)+' ×'+i.quantity+'</option>').join('')+'</select></label>');
  if(!data)return null;
  const it=(h.inventory||[]).find(i=>i.id===data.get('stone')&&i.lifeStone&&i.quantity>0);if(!it)return null;
  const dice=soulDice(h,c);let fields='';for(let i=0;i<dice;i++)fields+='<label>Kość d'+(i+1)+': wynik (1–4)<input name="d'+i+'" type="number" min="1" max="4" step="1" required></label>';
  const rolls=await dialog('Kamień Życia — leczenie ('+dice+'d4 + SPT/10)',fields);
  if(!rolls)return null;
  let sum=0;for(let i=0;i<dice;i++)sum+=int(Number(rolls.get('d'+i)),4,1);
  const spt=int(it.lifeStone.spt,100000),heal=sum+Math.floor(spt/10);
  WarcraftTurnBudget.recordAction(h,'other',1);
  restore(h,c,'hp',heal);
  let energyNote='';
  if(soulsOwned(h,c)){const amount=WarcraftAbilityEffects.status(h,ids.souls,5)?.active?3:2;restore(h,c,'energy',amount);energyNote=' oraz '+amount+' Energii (Dusze zamknięte w kamieniu).';}
  it.quantity=Math.max(0,it.quantity-1);
  return 'Użyto Kamienia Życia (SPT '+spt+'): leczenie '+heal+' Życia'+energyNote+' Zużyto 0,5 tury.';
 }
 function soulDice(h,c){const souls=soulsOwned(h,c);return 1+(souls?1:0)+((souls&&WarcraftAbilityEffects.status(h,ids.souls,5)?.active)?1:0);}
 // ----------------------------------------------------------------- Wytworzenie kamienia po sukcesie.
 async function afterCastStoneCreate(a,h,c,result){
  const spt=await askNumber('Kamień Życia','Punkty SPT poświęconej istoty:',100000,1);
  if(spt===null)return;
  const minutes=Math.max(0,60-int(Math.floor(Number(c.a?.INT||0)/5),60));
  const messages=ritualTime(h,c,minutes);
  h.inventory||=[];
  h.inventory.push({id:'bag-warlock-stone-'+Date.now().toString(36),type:'consumable',name:'Kamień Życia',effects:'SPT ofiary: '+spt+'. Użycie: leczenie '+soulDice(h,c)+'d4+'+Math.floor(spt/10)+', 0,5 tury.',weight:0.05,quantity:1,slot:'other',lifeStone:{spt:int(spt,100000)}});
  result.note=[result.note,'Kamień Życia (SPT '+spt+') utworzony w plecaku. Rytuał: przesunięto '+minutes+' minut'+(messages.length?'; '+messages.join(' '):'')+'.'].filter(Boolean).join(' ');
 }
 // ----------------------------------------------------------------- Losowe efekty (pytanie o wynik rzutu).
 async function randomResults(a,h,c,result){
  if(a.id===R.ids.incantation){
   const pick=await askNumber('Inkantacja do Chaosu — wynik 1d6','Wynik rzutu 1d6:',6,1);
   if(pick===null)return;
   const n=int(pick,6,1);
   if(n===1){trueDamage(h,1);result.note+=' Inkantacja (1): także Ty i wszystkie istoty w zasięgu 10 j. — po 1 obrażeń prawdziwych; pozostałe istoty rozlicz ręcznie.';}
   if(n===2){put(h,'warlock:chant-damage');result.note+=' Inkantacja (2): twój następny atak/strzał w kolejnej turze +3 obrażeń (sojuszników rozlicz ręcznie, maks. '+1+' istoty).';}
   if(n===3){restore(h,c,'energy',3);result.note+=' Inkantacja (3): odnowiono 3 Energii.';}
   if(n===4){addImps(h,c,2,a.id);result.note+=' Inkantacja (4): przywołano 2 Impy.';}
   if(n===5){put(h,'time:warlock:chant-curse',5);result.note+=' Inkantacja (5): klątwa — −1 Życia na początku każdej z 4 kolejnych tur; najbliższej innej istocie przywróć 3 Życia ręcznie.';}
   if(n===6){const d4=await askNumber('Inkantacja (6)','Wynik 1d4 obrażeń prawdziwych:',4,1);if(d4!==null){trueDamage(h,int(d4,4,1));const res=await askNumber('Inkantacja (6)','Wynik Osłony — 2d4 (bez Osłony) albo 1d4 (z czynną Osłoną):',8,1);if(res!==null){if((Number(h.shield)||0)>0)shieldAdd(h,int(res,8,1),null);else shieldReplace(h,int(res,8,1),2);}result.note+=' Inkantacja (6): przyjęto '+int(d4,4,1)+' obrażeń prawdziwych'+(res===null?'; Osłony nie ustalono — rozlicz ręcznie.':((Number(h.shield)||0)>0?' i zwiększono Osłonę o '+int(res,8,1)+'.':' i ustalono Osłonę '+int(res,8,1)+' na 2 tury.'));}}
   return;
  }
  if(a.id==='warlock-destruction:2:niestabilna-teleportacja'){
   let pick=await askNumber('Niestabilna teleportacja — wynik 1d6','Wynik rzutu 1d6:',6,1);
   if(pick===null)return;let n=int(pick,6,1);
   if(n===6){const alt=await askNumber('Wybierz jeden z pozostałych efektów (1–5)','Numer efektu:',5,1);if(alt!==null)n=int(alt,5,1);}
   if(n===1){put(h,'warlock:tel-shield');result.note+=' Teleportacja (1): przez kolejną turę szansa trafienia ciebie −10 (uniki/parowanie na karcie).';}
   if(n===2)result.note+=' Teleportacja (2): Wyrwa — 1d4+1/10 INT obrażeń istotom wokół celu; rozlicz ręcznie.';
   if(n===3){h.current.energy=Math.max(0,(Number(h.current.energy)||0)-2);result.note+=' Teleportacja (3): dodatkowo −2 Energii.';}
   if(n===4){restore(h,c,'hp',2);result.note+=' Teleportacja (4): odnowiono 2 Życia.';}
   if(n===5){put(h,'warlock:tel-dizzy');result.note+=' Teleportacja (5): Zawroty Głowy — następna akcja ofensywna z szansą −15 (rozlicz przy rzucie).';}
   return;
  }
  if(a.id==='warlock-destruction:3:osmioramienna-gwiazda-chaosu'){
   let pick=await askNumber('Ośmioramienna Gwiazda Chaosu — wynik 1d8','Wynik rzutu 1d8:',8,1);
   if(pick===null)return;let n=int(pick,8,1);
   if(n===1){const alt=await askNumber('Wybierz jeden z pozostałych efektów (2–8)','Numer efektu:',8,2);if(alt!==null)n=int(alt,8,2);}
   if(n===5){const d10=await askNumber('Zdradziecki Chaos','Obrażenia ciebie (1d10+1/10 INT):',100000,1);if(d10!==null){trueDamage(h,int(d10,100000,1));result.note+=' Gwiazda (5): przyjęto '+int(d10,100000,1)+' obrażeń [Fel]; cele rozbłysku rozliczne ręcznie.';}}
   else{let note=' Gwiazda Chaosu (efekt '+n+'): obrażenia i skutki obszaru rozlicz ręcznie.';
    if(n===4)note+=' Bicz Dusz: jeśli zabije cel, stały wzrost maksimum Energii o 1 (kumulacja do 5).';
    if(n===3||n===7)note+=' Ściany utrzymują się 10 tur.';
    if(n===6)note+=' Pole skażone na wieki: 1 obrażeń prawdziwych na początku tury na polu skażenia.';
    if(n===8)note+=' Pomniejsze Demony (1d4+1 na turę przez 1d4+1/20 INT tur) są niekontrolowane — statblocki dodaj ręcznie albo podaj liczbę przy stole i rozlicz z MG.';
    result.note+=note;
   }
   return;
  }
 }
 // ----------------------------------------------------------------- afterCast.
 async function afterCast(a,h,c,result,outcome,options={}){
  if((a.warlockEyeSide==='l'||a.warlockEyeSide==='r')&&result.ok){put(h,'warlock:eye-'+a.warlockEyeSide);result.note=[result.note,'Użycie z '+(a.warlockEyeSide==='l'?'lewego':'prawego')+' Oka zapamiętane w tej turze'+(a.warlockEyeSecond?' (drugie Oko: darmowe, 1 Energii, szansa −15).':'.')].filter(Boolean).join(' ');}
  if(outcome==='success')await randomResults(a,h,c,result);  // Inkantacja / Teleportacja / Gwiazda
  if(outcome!=='success')return;
  if(a.id===ids.stone){
   if(options.kamienMode==='create')await afterCastStoneCreate(a,h,c,result);
   else{const note=await useStone(h,c);if(note)result.note=[result.note,note].filter(Boolean).join(' ');}
   return;
  }
  if(a.id===ids.pact){
   const r=(h.companions||[]).find(x=>x.id===options.pactDemonId);
   if(!r){result.note+=' Ponury Pakt: nie odnaleziono wybranego Demona — usunięcie rozlicz ręcznie.';return;}
   const name=r.name||C.byId[r.template]?.name||r.template,life=int(r.current?.hp,1000000000,-1000000000);
   C.dismiss(h,r.id,{reason:'pact'});
   if(life>0){shieldReplace(h,life,6);result.note+=' Ponury Pakt: Demon „'+name+'” odesłany; Osłona Paktu +'+life+' na 5 tur od kolejnej tury.';}
   else result.note+=' Ponury Pakt: Demon „'+name+'” odesłany; jego bieżące Życie wynosi '+life+' — Osłonę rozlicz z MG.';
   if(options.pactReminder==='yes')result.note+=' Rzut przeprowadzony mimo sprzeczności z opisem (przypomnienie o akcji; decyzja MG).';
  }
  else if(a.id===ids.impReza){
   const r=(h.companions||[]).find(x=>x.id===options.impRezaImpId);
   if(!r){result.note+=' Wybuchowa Imp-reza: nie odnaleziono wybranego Impa — usunięcie rozlicz ręcznie.';return;}
   const name=r.name||C.byId[r.template]?.name||r.template;C.dismiss(h,r.id,{reason:'imp-reza'});
   result.note+=' Wybuchowa Imp-reza: „'+name+'” zużyty (usunięty po sukcesie).'+(options.impRezaReminder==='yes'?' Rzut mimo sprzeczności z opisem (przypomnienie o akcji; decyzja MG).':'');
  }
  else if(a.id===ids.impLozja){
   const data=await dialog('Imp-lozja','<p>Podaj wynik rzutu przy stole.</p><label>Czy pocisk trafił cel?<select name="hit" required><option value="no">Nie — cel uniknął; nastąpił rzut na przywołanie Impów w maksymalnym zasięgu</option><option value="yes">Tak — Impy w liczbie równej zadanym obrażeniom (max 4)</option></select></label>');
   if(!data)return;let count=0;
   if(data.get('hit')==='yes'){const dmg=await askNumber('Imp-lozja','Zadane obrażenia (tyle Impów jest przywołanych, max 4):',4,0);if(dmg!==null)count=int(dmg,4);}
   else{const rolled=await askNumber('Imp-lozja','Wynik rzutu przywołania Impów (1–4):',4,0);if(rolled!==null)count=int(rolled,4);}
   if(count>0){addImps(h,c,count,a.id);result.note+=' Imp-lozja: przywołano '+count+' Impów na '+impsRemaining(h)+' tur.';}
   else result.note+=' Imp-lozja: bez przywołanych Impów.';
  }
  else if(a.id===ids.imps){
   if(!confirm('Dopłacić 2 Energii i 0,5 tury, by przywołać o 2 Impów więcej? (decyzja: opcja po rzucie)'))return;
   if((Number(h.current.energy)||0)<2&&!confirm('Brak 2 Energii. Czy MG zezwala na dopłatę bez pobrania Energii?'))return;
   h.current.energy=Math.max(0,(Number(h.current.energy)||0)-2);
   WarcraftTurnBudget.recordAction(h,'other',1);
   addImps(h,c,2,a.id);
   result.note=[result.note,'Dopłata Impów: +2 przywołanych Impów; pobrano 2 Energii i 0,5 tury.'].filter(Boolean).join(' ');
  }
  else if(a.id===ids.infernal){
   const d4=await askNumber('Potężny Infernal','Wynik rzutu d4 (długość przywołania):',4,1);
   if(d4===null)return;
   const duration=int(d4,4,1)+Math.floor(Number(c.a?.INT||0)/20);
   const creatures=(h.companions||[]).filter(r=>r.source===a.id&&r.remaining===null);
   creatures.forEach(r=>r.remaining=duration);
   result.note+=' Potężny Infernal: przywołanie na '+duration+' tur (1d4+'+Math.floor(Number(c.a?.INT||0)/20)+'); po tym czasie odwołuje się automatycznie'+(creatures.length?'.':' (rekordu nie odnaleziono — czas ustaw ręcznie).');
  }
  else if(a.id===ids.kamien){/* obsłużony powyżej */}
  else if(a.id===ids.lesser&&options.lesserMinute){
   const step=WarcraftTime.nextTurn(h,{combat:true});
   result.note=[result.note,'Wariant minutowy: przesunięto o 1 turę (ustalenie audytu, pyt. 6b).'+(step.messages?.length?' '+step.messages.join(' '):'')].filter(Boolean).join(' ');
   delete options.lesserMinute;
  }
  else if(a.id===ids.greater){
   const it=(h.inventory||[]).find(i=>i.id===options.greaterStoneId&&i.lifeStone&&i.quantity>0);
   if(!it){result.note+=' Przywołanie Większego Demona: nie odnaleziono wybranego Kamienia Życia — zużycie składnika rozlicz ręcznie.';return;}
   it.quantity=Math.max(0,it.quantity-1);
   result.note+=' Zużyto 1 Kamień Życia (SPT '+int(it.lifeStone.spt,100000)+') jako składnik rytuału.';
  }
  else if(a.id===ids.bolt){
   const d4=await askNumber('Pocisk Chaosu','Obrażenia własne 1d4+1 — wynik d4:',4,1);
   const own=1+int(d4??1,4,1);
   trueDamage(h,own);
   result.note+=' Pocisk Chaosu: przyjęto '+own+' obrażeń własnych (przy porażce nic się nie dzieje).';
  }
  else if(a.id===ids.zaczerp){
   const d4=await askNumber('Zaczerpnięcie Życia','Odzyskana Energia 1d4+1 — wynik d4:',4,1);
   const before=Number(h.current.energy)||0;restore(h,c,'energy',1+int(d4??1,4,1));
   result.note+=' Zaczerpnięcie Życia: odnowiono '+((Number(h.current.energy)||0)-before)+' Energii.';
  }
  else if(a.id===ids.drain){
   const stolen=await askNumber('Wyssanie Życia','Ile punktów Życia skradłeś? (leczenie: połowa):',100000,0);
   if(stolen===null)return;
   restore(h,c,'hp',Math.floor(int(stolen,100000)/2));
   result.note+=' Wyssanie Życia: odnowiono '+Math.floor(int(stolen,100000)/2)+' Życia.';
  }
  else if(a.id===ids.cavalry){const s=saved(h);s.impHits=0;h.warlockDecisions=s;result.note=[result.note,'Zniżka za trafienia Impów zużyta na to przywołanie.','Zgłoś trafienia Impów z Szarży przyciskiem na panelu — obniżą koszt następnego użycia.'].filter(Boolean).join(' ');}
 }
 // ----------------------------------------------------------------- onCast.
 function onCast(a,h,c,result,outcome){
  if(a.id===ids.spectre&&outcome==='success')put(h,'time:warlock:spectre',5);
  if(a.kind.includes('aktywna')&&outcome==='success'){
   const s=saved(h),first=get(h,'warlock:laugh-turn');
   if(s.laugh>0&&s.laughTurn!==null&&turn(h)>s.laughTurn&&(!first||first.turn!==turn(h))){
    const bonus=Math.min(s.laugh,3);
    s.laugh=0;s.laughTurn=null;s.laughOverride=false;h.warlockDecisions=s;
    put(h,'warlock:laugh-turn',1);
    result.note=[result.note,'Chaotyczny Śmiech: to była twoja pierwsza zdolność w tej turze — dodaj +'+bonus+' do zadanych obrażeń.'].filter(Boolean).join(' ');
   }
   const dizzy=get(h,'warlock:tel-dizzy');
   if(dizzy&&/^(?:Obraż|Wartość obraże)/m.test(a.text||'')){del(h,'warlock:tel-dizzy');result.note=[result.note,'Zawroty Głowy: szansa tej akcji ofensywnej −15 (rozlicz przy rzucie).'].filter(Boolean).join(' ');}
  }
 }
 // ----------------------------------------------------------------- Liczniki zgłoszeń.
 function laughReport(h){
  const s=saved(h);
  if(s.laugh>=3&&!s.laughOverride&&!confirm('Osiągnięto limit kumulacji Chaotycznego Śmiechu (+3 obrażeń). Czy ustalenia z MG pozwalają iść dalej?'))return 'Kumulacja utrzymana na +'+s.laugh+'.';
  s.laugh=Math.min(6,s.laugh+1);
  if(s.laugh>3)s.laughOverride=true;
  s.laughTurn=turn(h);h.warlockDecisions=s;
  return 'Chaotyczny Śmiech: kumulacja +'+Math.min(s.laugh,3)+' — bonus do pierwszej zdolności w kolejnej turze.';
 }
 function laughClear(h){const s=saved(h);s.laugh=0;s.laughTurn=null;s.laughOverride=false;h.warlockDecisions=s;return 'Licznik Chaotycznego Śmiechu zerowany.';}
 function impHitReport(h){const s=saved(h);s.impHits=Math.min(30,s.impHits+1);h.warlockDecisions=s;return 'Zgłoszono trafienie Impa — zniżka następnego „Przywołania Impa Kawalerzysty”: −'+Math.min(s.impHits,5)+' Energii.';}
 // ----------------------------------------------------------------- Mroczny Portal — przejścia.
 async function passPortal(h,c,count){
  if(!uses(h)['warlock:portal'])return 'Mroczny Portal nie jest otwarty.';
  const n=int(Number(count||1),100,1),cost=2*n;
  if((Number(h.current.energy)||0)<cost&&!confirm('Brak '+cost+' Energii. Czy MG zezwala na przejście bez pobrania kosztu?'))return 'Przejście odwołane — brak Energii.';
  h.current.energy=Math.max(0,(Number(h.current.energy)||0)-cost);
  const s=saved(h);s.portalPasses+=n;h.warlockDecisions=s;
  return 'Przejście przez Mroczny Portal: '+n+' istota/istot; pobrano '+cost+' Energii (2 za istotę).';
 }
 // ----------------------------------------------------------------- Upiorna Osobliwość — pytanie na koniec tury.
 async function nextTurnUI(h){
  const v=get(h,'time:warlock:spectre');
  if(!v||turn(h)>=v.turn+v.count)return;
  const s=saved(h);if(s.spectreTurn===turn(h))return;
  return new Promise(resolve=>{
   const d=document.createElement('dialog');d.className='mage-dialog';
   d.innerHTML='<form><h2>Upiorna Osobliwość</h2><p>Czy zadałeś oznaczonemu celowi co najmniej 10 obrażeń w tej turze?</p><label><input type="checkbox" name="dead"> Cel zginął — zregeneruj 4 Energii (możesz już oznaczyć nowy cel zdolnością)</label><div class="dialog-actions"><button type="button" data-no>Nie</button><button type="submit" class="primary">Tak</button></div></form>';
   document.body.append(d);
   const c=api.calculate(h),sta=Number(c.a?.STA||0),heal=1+Math.floor(sta/20);
   d.querySelector('[data-no]').onclick=()=>{edit(h).spectreTurn=turn(h);d.remove();resolve();};
   d.querySelector('form').onsubmit=e=>{e.preventDefault();
    const dead=e.target.elements.dead.checked;
    edit(h).spectreTurn=turn(h);
    let note='Upiorna Osobliwość: regeneracja +'+heal+' Życia.';
    if(Number(h.current.hp||0)>0)h.current.hp=(Number(h.current.hp)||0)+heal;
    if(dead){restore(h,c,'energy',4);del(h,'time:warlock:spectre');note+=' Cel zginął: +4 Energii; możesz oznaczyć nowy cel.';}
    panelMessage=note||panelMessage;
    d.remove();resolve();
   };
   d.showModal();
  });
 }
 // ----------------------------------------------------------------- startTurn.
 function startTurn(h,messages){
  const curse=get(h,'time:warlock:chant-curse');
  if(curse&&Number.isInteger(curse.turn)&&Number.isInteger(curse.count)){
   if(turn(h)>curse.turn&&turn(h)<curse.turn+curse.count){trueDamage(h,1);messages.push('Klątwa Inkantacji: −1 Życia (obrażenia prawdziwe).');}
   if(turn(h)>=curse.turn+curse.count)del(h,'time:warlock:chant-curse');
  }
  const time=get(h,'time:warlock:shield');
  if(time&&turn(h)>=time.turn+time.count){
   const track=get(h,'warlock:shield');
   if(track)h.shield=Math.max(0,(Number(h.shield)||0)-(track.count||0));
   del(h,'warlock:shield');del(h,'time:warlock:shield');
   messages.push('Osłona Czarnoksiężnika wygasła.');
  }
  const spectre=get(h,'time:warlock:spectre');
  if(spectre&&turn(h)>=spectre.turn+spectre.count)del(h,'time:warlock:spectre');
  for(const key of ['warlock:chant-damage','warlock:tel-shield','warlock:tel-dizzy','warlock:laugh-turn','warlock:eye-l','warlock:eye-r']){const v=uses(h)[key];if(v&&turn(h)>v.turn+1)del(h,key);}
 }
 // ----------------------------------------------------------------- apply (przy calculate).
 function apply(h,c){
  if(uses(h)['warlock:tel-shield']?.turn===turn(h)-1)for(const key of ['dodge','parry']){const s=c.skillChances?.[key];if(Number.isFinite(s?.chance)){s.chance+=10;s.passiveSource=[s.passiveSource,'Niestabilna teleportacja (efekt 1): +10'].filter(Boolean).join('; ');}}
 }
 // ----------------------------------------------------------------- effective (opisy zdolności).
 function effective(a,h,c,text){
  if(a.id===R.ids.eye)text=text.replace(' Czas przywołania wymaga ustalenia: opis podaje 10 minut i 60 tur.',' Czas przywołania: 10 minut = 100 tur.');
  if(a.id===ids.stone){
   text+='\nKamienie Życia w plecaku: '+stoneCount(h)+' — limit '+(1+Math.floor(h.level/10))+' (1+poziom/10; przekroczenie tylko za zgodą MG).'+(stones(h).length?' Posiadane: '+stones(h).map(i=>esc(i.name)+lifeLabel(i)+' ×'+i.quantity).join('; ')+'.':'');
   if(a.warlockKamienUse){text=text.replace(/^Czas rzucania:[^\n]*/m,'Czas rzucania: 0,5 tury');text=text.replace(/^Koszt:[^\n]*/m,'Koszt: 1 Kamień Życia (wybór kamienia przy rzucie)');}
  }
  if(a.warlockEyeSide){
   const side=a.warlockEyeSide,other=side==='l'?'r':'l';
   const second=get(h,'warlock:eye-'+other)?.turn===turn(h);
   if(second)text=text.replace(/^Czas rzucania:[^\n]*/m,'Czas rzucania: darmowe').replace(/^(Szansa:[^\n]*)/m,'$1 − 15 (drugie Oko)');
   text+='\nTa próba: akcja „Inne” i 1 Energii z '+(second?'drugiego Oka — bez części tury, szansa −15':'pierwszego Oka — 0,5 tury')+'. Informacja o użyciu zapamiętywana niezależnie od wyniku rzutu.';
  }
  if(a.id===ids.cavalry){
   const off=Math.min(saved(h).impHits,5);
   if(off>0)text=text.replace(/^Koszt:[^\n]*/m,'Koszt: '+(5-off)+' Energii')+'\nZniżka za trafienia Impów: −'+off+' Energii (zgłoszenia przyciskiem na panelu Czarnoksiężnika).';
  }
  if(a.id===ids.imps)text+='\nPo rzucie dopłata: 2 Energii i 0,5 tury za +2 Impy (pytanie po rzucie przywołania).';
  if(a.id===ids.greater)text+='\nSkładnik rytuału: wskaż 1 Kamień Życia z plecaka przy rzucie; zużycie po sukcesie.';
  if(a.id===ids.laugh)text+='\nLicznik kumulacji: '+Math.min(saved(h).laugh,3)+'/3'+(saved(h).laughOverride?' (wyjątek MG; kumulacja '+saved(h).laugh+')':'')+'. Zgłoszenia przyciskiem w panelu Czarnoksiężnika lub przy „Zgłoś”.';
  if(a.kind.includes('aktywna')){
   const s=saved(h),first=get(h,'warlock:laugh-turn');
   if(s.laugh>0&&s.laughTurn!==null&&turn(h)>s.laughTurn&&(!first||first.turn!==turn(h)))text+='\nChaotyczny Śmiech: jeżeli to twoja pierwsza zdolność w tej turze, zadaje +'+Math.min(s.laugh,3)+' obrażeń; użycie zdolności zwolni licznik.';
  }
  if(a.id===ids.spectre)text+='\nNa koniec każdej z 5 tur pytanie o ≥10 obrażeń (regeneracja 1+STA/20 Życia); pole wyboru „cel zginął” przywraca 4 Energii.';
  if(a.id===ids.portal)text=text.replace(' Trzy testy, czas rzucania i 2 Energii za przejście rozlicz ręcznie.',' Trzy testy: osobne kliknięcia „Rzuć” (sukces lub porażka), koszt Energii dopiero przy ostatniej próbie; 2 Energii za przejście zgłaszasz na panelu Czarnoksiężnika.');
  return text;
 }
 // ----------------------------------------------------------------- restriction (blokady na poziomie planu).
 function restriction(a,h,c,options={}){
  if(a.id===ids.pact&&!demonCandidates(h).length)return 'Ponury Pakt: wymagany przywołany, kontrolowany Demon w Towarzyszach.';
  if(a.id===ids.impReza&&!impCandidates(h).length)return 'Wybuchowa Imp-reza: wymagany przywołany Imp w Towarzyszach.';
  if(a.id===ids.greater&&!stoneCount(h))return 'Przywołanie Większego Demona: wymagany Kamień Życia w plecaku (zużywany jako składnik).';
  if(a.id===ids.stone&&!a.warlockKamienUse&&stoneCount(h)+1>stoneCap(h)&&options.allowUseLimit!==true)return 'Limit Kamieni Życia ('+stoneCap(h)+' przy poziomie '+h.level+') zostałby przekroczony (obecnie '+stoneCount(h)+'). Wyjątkowe przekroczenie wymaga zgody MG przy rzucie.';
  if(a.warlockKamienUse&&!stoneCount(h))return 'Użycie Kamienia Życia: brak kamieni w plecaku.';
  if((a.warlockEyeSide==='l'&&get(h,'warlock:eye-l')?.turn===turn(h))||(a.warlockEyeSide==='r'&&get(h,'warlock:eye-r')?.turn===turn(h)))return 'To Oko Inkwizytora wycelowano już w tej turze (jedna próba z Oka na turę).';
  return '';
 }
 // ----------------------------------------------------------------- Panel dostępnych zgłoszeń.
 let panelWired=false;
 function ensurePanel(){
  const anchor=document.getElementById('timePassage');
  if(!anchor)return null;
  let panel=document.getElementById('warlockDecisionPanel');
  if(!panel){
   panel=document.createElement('section');panel.id='warlockDecisionPanel';panel.className='active-transformation';
   anchor.after(panel);
  }
  if(!panelWired){
   panel.addEventListener('click',async e=>{
    const b=e.target.closest('[data-wd]');if(!b)return;
    const h=api.hero(),c=api.calculate(h);
    let message='';
    try{
    if(b.dataset.wd==='use-stone')message=await useStone(h,c)||message;
    else if(b.dataset.wd==='laugh')message=laughReport(h);
    else if(b.dataset.wd==='laugh-clear')message=laughClear(h);
    else if(b.dataset.wd==='imp-hit')message=impHitReport(h);
    else if(b.dataset.wd==='portal-single')message=await passPortal(h,c,1);
    else if(b.dataset.wd==='portal-group'){const field=document.getElementById('portalPassCount');message=await passPortal(h,c,Number(field?.value||1));}
    else if(b.dataset.wd==='cancel-staging'){delete h.castingTurns?.uses?.[b.dataset.staging];message='Rzucanie wieloturowe przerwane (bez pobrania kosztu).';}
    }catch(err){message='Błąd: '+err.message;}
    panelMessage=message||panelMessage;
    api.update();api.save();
   });
   panelWired=true;
  }
  return panel;
 }
 function refresh(h,c){
  const panel=ensurePanel();
  if(!panel)return;
  const rows=[];
  const s=saved(h);
  rows.push('<h3>Czarnoksiężnik — automatyzacje i zgłoszenia</h3>');
   const owned=A.state(h,c).owned;
   if(owned.has(ids.laugh))rows.push('<p>Chaotyczny Śmiech: kumulacja <strong>'+Math.min(s.laugh,3)+'/3</strong>'+(s.laughOverride?' (wyjątek MG; kumulacja '+s.laugh+')':'')+'. <button type="button" data-wd="laugh">Zgłoś zadane obrażenia (+1)</button> <button type="button" data-wd="laugh-clear">Zeruj licznik</button></p>');
   if(owned.has(ids.cavalry))rows.push('<p>Imp Kawalerzysta: zniżka za trafienia Impów −<strong>'+Math.min(s.impHits,5)+'</strong> Energii. <button type="button" data-wd="imp-hit">Zgłoś trafienie Impa (+1)</button></p>');
  const list=stones(h);
  if(list.length)rows.push('<p>Kamienie Życia ('+stoneCount(h)+'/'+stoneCap(h)+'): '+list.map(i=>esc(i.name)+lifeLabel(i)+' ×'+i.quantity).join('; ')+'. <button type="button" data-wd="use-stone">Użyj Kamienia Życia (0,5 tury)</button></p>');
  if(uses(h)['warlock:portal'])rows.push('<p>Mroczny Portal otwarty: przejścia −2 Energii za istotę. <button type="button" data-wd="portal-single">Zgłoś przejście 1 istoty</button> <input id="portalPassCount" type="number" min="1" max="100" step="1" value="1" style="width:5ch" aria-label="Liczba istot"> <button type="button" data-wd="portal-group">Zgłoś przejście grupy</button></p>');
  for(const [key,v]of Object.entries(uses(h)))if(key.startsWith('staging:')&&v?.turn){
   const ability=WarcraftAbilityEffects.known(key.slice(8));
   rows.push('<p>Rzucanie wieloturowe w toku: „'+esc(ability?ability.name:key.slice(8))+'” — etap '+v.count+'. <button type="button" data-wd="cancel-staging" data-staging="'+esc(key)+'">Przerwij (bez kosztu)</button></p>');
  }
  if(timeActive(h,'warlock:spectre'))rows.push('<p>Upiorna Osobliwość: oznaczony cel aktywny (pytanie na koniec każdej tury).</p>');
  if(timeActive(h,'warlock:shield'))rows.push('<p>Osłona Czarnoksiężnika: zapamiętana część Osłony '+get(h,'warlock:shield')?.count+' — wygasa automatycznie.</p>');
  const l=get(h,'warlock:eye-l')?.turn===turn(h),r2=get(h,'warlock:eye-r')?.turn===turn(h);
  if(l||r2)rows.push('<p>Spojrzenie Inkwizytora w tej turze z oka: '+[l?'lewego':'',r2?'prawego':''].filter(Boolean).join(' i ')+(l&&r2?' (oba):':'')+' — policz drugą próbę z drugiego Oka jako darmową (−15 szansy).</p>');
  panel.hidden=rows.length<2;
  if(!panel.hidden){panel.innerHTML=rows.join('')+'<p class="muted" id="warlockDecisionStatus" role="status"></p>';const st=panel.querySelector('#warlockDecisionStatus');if(st){st.textContent=panelMessage;panelMessage='';}}
  void c;
 }
 // ----------------------------------------------------------------- Dekoracja menu zgłoszeń (licznik Śmiechu).
 function decorate(h,c){
   const menu=document.getElementById('combatEventMenu');if(!menu)return;
   const existing=menu.querySelector('[data-wd-laugh]');
   if(!A.state(h,c).owned.has(ids.laugh)){existing?.remove();return;}
   if(existing)return;
  const b=document.createElement('button');b.type='button';b.dataset.wdLaugh='';b.textContent='Chaotyczny Śmiech (+1)';
  b.title='Zgłoszenie zadanych obrażeń — kumulacja do +3 (ponad limit wyłącznie za zgodą MG). Premia działa przy pierwszej zdolności w kolejnej turze.';
  b.onclick=()=>{const h2=api?.hero();if(!h2)return;castStatus().textContent=laughReport(h2);api.update();api.save();};
  const status=menu.querySelector('small');status?status.before(b):menu.append(b);
 }
 function castStatus(){return document.getElementById('castingStatus')||document.getElementById('warlockDecisionStatus')||{textContent:''};}
 // ----------------------------------------------------------------- Płatne odwołania (przyciski „Odwołaj / usuń istotę”).
 function init(options){
  api=options;
  document.addEventListener('click',e=>{
   const button=e.target.closest?.('[data-dismiss-companion]');
   if(!button)return;
   const h=options.hero(),r=(h.companions||[]).find(x=>x.id===button.dataset.dismissCompanion);
   if(!r)return;
   const paid=r.source===R.ids.eye?{half:1,label:'0,5 tury',name:'Oko Kilrogga'}:
    (r.source==='warlock-demons:2:przywolanie-pomniejszego-demona'||r.source==='warlock-demons:2:ponury-rumak')?{half:2,label:'1 tury',name:'Pomniejszy Demon / Ponury Rumak'}:null;
   if(!paid)return;
   e.stopPropagation();
   const d=document.createElement('dialog');d.className='mage-dialog';
   d.innerHTML='<form><h2>Odwołanie: '+esc(paid.name)+'</h2><p>Według opisu odwołanie przed czasem to akcja „Inne” za '+paid.label+'. Darmowe odwołanie wymaga potwierdzenia z MG.</p><div class="dialog-actions"><button type="button" data-free>Darmowe odwołanie (za zgodą MG)</button><button type="submit" class="primary">Zapłać '+paid.label+' (zalecane)</button></div></form>';
   document.body.append(d);
   d.querySelector('form').onsubmit=ev=>{ev.preventDefault();d.remove();WarcraftTurnBudget.recordAction(h,'other',paid.half);C.dismiss(h,r.id,{reason:'paid-dismiss'});options.update();options.save();};
   d.querySelector('[data-free]').onclick=()=>{
    if(!confirm('Czy MG potwierdził darmowe odwołanie? Według opisu odwołanie przed czasem kosztuje '+paid.label+'.'))return;
    d.remove();C.dismiss(h,r.id,{reason:'free-dismiss'});options.update();options.save();
   };
   d.showModal();
  },true);
 }
 return {ids,validate,validateStone,prepare,afterCast,onCast,effective,apply,restriction,refresh,startTurn,nextTurnUI,useStone,passPortal,laughReport,impHitReport,laughClear,impsRemaining,stones,stoneCount,stoneCap,lifeLabel,shieldAdd,shieldReplace,decorate,init};
})();
