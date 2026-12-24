'use strict';
 // Dziki Barbarzyńca, 10.1.0 str. 66. Bez rejestru cudzych celów.
const WarcraftWildBarbarian=(()=>{
 const {active,has}=WarcraftWarriorPathTools.path('Dziki Barbarzyńca');
 // Liczy się noszony tułów, nie jego techniczne wyłączenie przez transformację.
 const bare=h=>has(h,'Goła Doskonałość')&&!WarcraftEquipment.active('torso',h.armorPieces.torso);
 const T=WarcraftWarriorPathTools,state=T.counters('wild'),timed=T.counters('time:wild');
 const animal=h=>WarcraftTransformations.profile(h)?.animal===true;
 const pets=h=>(h.companions||[]).filter(r=>WarcraftCompanions.byId[r.template]?.pet);
 const petType=h=>{const types=new Set(pets(h).map(r=>WarcraftCompanions.byId[r.template].pet.type));return types.size===1?[...types][0]:'';};
 const soul=(h,type)=>has(h,'Bratnia Dusza')&&petType(h)===type;
 const flanking=h=>has(h,'Flankowanie')&&!animal(h)&&pets(h).length>0&&state.get(h,'flank')>0;
 function attributes(h){const out={};if(bare(h))for(const k of ['WS','BS','STR','AGY','STA','PER','INT','SPT','CHA'])out[k]=2+Math.floor(h.level/5);if(soul(h,'defensive'))out.STA=(out.STA||0)+4;return out;}
 function apply(h,c){
  const armor=(bare(h)?1:0)+(soul(h,'defensive')?1:0);if(armor){c.armorExact+=armor;c.armor=Math.floor(c.armorExact);}
  if(soul(h,'offensive')){for(const k of ['move','charge','run'])c.stats[k]++;c.stats.crit+=3;}
  if(soul(h,'defensive')){c.skillChances.dodge.chance+=5;c.skillChances.parry.chance+=5;c.stats.courage+=5;if(c.handTotals.block>0)c.handTotals.block+=5;}
  if(soul(h,'cunning')){c.stats.throwRange+=2;c.stats.preparation+=2;}
  if(active(h)&&!animal(h)&&has(h,'Bestialska Siła')&&timed.live(h,'strength'))for(const a of T.attacks(c,true))T.damage(a,Math.floor(c.a.STA/20),' + '+Math.floor(c.a.STA/20)+' (Bestialska Siła)','Bestialska Siła');
  if(flanking(h))for(const a of T.attacks(c,true))T.damage(a,1,' + 1 (Flankowanie)','Flankowanie: wspólny sąsiadujący cel');
  return c;
 }
 function companion(h,record,result){if(flanking(h)&&WarcraftCompanions.byId[record.template]?.pet){if(!record.damageOverride)result.damage+=' + 1';if(result.rangedDamage&&!record.rangedDamageOverride)result.rangedDamage+=' + 1';result.notes.push('Flankowanie: +1 obrażeń wyłącznie przeciw wspólnemu sąsiadującemu wrogowi. Wyłącz zaznaczenie w Zgłoś przy innym celu. Ręczne nadpisanie obrażeń pozostaje wartością końcową.');}return result;}
 const canAdapt=(a,h,c)=>has(h,'Zwierzęca Adaptacja')&&WarcraftTransformations.is(a)&&WarcraftTransformations.profiles[a.name]?.animal&&WarcraftTransformations.current(h)?.id!==a.id&&Number(h.current.hp)<c.stats.hp/2;
 function prepare(a,h,c){return canAdapt(a,h,c)&&confirm('Zwierzęca Adaptacja: wejść w tę formę darmowo za 1 Kondycji, zyskując po sukcesie 2 Gniewu? Nie — zwykły koszt i czas.')?{...a,wildAdaptation:true,castCost:'1 Kondycji'}:a;}
 const cost=(a,h,raw)=>a.wildAdaptation&&active(h)?'1 Kondycji':raw;
 function beginCombat(h){if(has(h,'Bestialska Siła')&&!state.get(h,'strength-roll')&&!state.get(h,'strength-pending'))state.put(h,'strength-pending');}
 function resolveStrength(h,degrees){const entry=state.entry(h,'strength-pending');if(!has(h,'Bestialska Siła')||!entry||!Number.isInteger(degrees)||degrees<0||degrees>1000000)return false;const start=entry.turn;state.put(h,'strength-roll');state.drop(h,'strength-pending');if(degrees){h.castingTurns.uses['time:wild:strength']={turn:start,count:degrees};}return true;}
 function reportCompanionDamage(h,c){if(!has(h,'Instynkt Stadny')||!animal(h)||!pets(h).length)return false;WarcraftBerserker.gain(h,c,1);return true;}
 const pendingKey='wild:roar-pending',readyKey='wild:roar-ready',source='wild-beast-roar';
 const isRoar=a=>a?.sourceTag==='Ścieżka'&&a.page===66&&a.name==='Zwierzęcy Ryk';
 const pending=h=>h.castingTurns?.uses?.[pendingKey];
 const ready=h=>has(h,'Zwierzęcy Ryk')&&pending(h)&&h.castingTurns?.uses?.[readyKey];
 const occupied=h=>(h.companions||[]).some(r=>r.source===source);
 const candidates=h=>ready(h)&&[1,2].includes(pending(h).count)?WarcraftBestiary.beasts(pending(h).count):[];
 function configure(a,h){if(!active(h)||a.sourceTag!=='Ścieżka'||a.page!==66)return;if(isRoar(a)){a.kind='aktywna';a.types=['aktywna','okrzyk'];a.casting='0,5 tury';a.castCost='3 Triumfu';}else{a.kind='pasywna';a.types=['pasywna'];a.casting='nie dotyczy';}}
 function effective(a,h,c,text){
  if(!active(h))return text;
  if(isRoar(a))text+='\nTyp: Okrzyk\nCzas rzucania: 0,5 tury\nKoszt: 3 Triumfu\nSzansa: CHA+25\nObsługa: bestia przybywa na obrzeża pola walki na początku następnej tury. Wtedy wybierzesz jej statblock z Kręgu '+(h.level>=22?'Awanturniczego':'Pospolitego')+'. Warunek występowania zwierzęcia w promieniu 0,5 km potwierdź z MG.';
  if(a.wildAdaptation)text=text.replace(/^(Czas rzucania:)[^\n]*/gm,'$1 darmowe').replace(/^(Koszt:)[^\n]*/gm,'$1 1 Kondycji')+'\nZwierzęca Adaptacja: po udanym wejściu +2 Gniewu.';
  if(has(h,'Mordercze Wycie')&&T.shout(a))text=text.replace(/^(Zasięg:[^\n]*)/gm,'$1 + 1')+'\nMordercze Wycie: po sukcesie potwierdź co najmniej 5 istot w zasięgu Okrzyku, aby zyskać 1 Gniewu.';
  if(soul(h,'defensive')&&a.types?.some(t=>WarcraftAbilities.norm(t)==='reakcja'))text=text.replace(/^(Szansa:(?![^\n]*pewne)[^\n]*)/gm,'$1 + 5 (Bratnia Dusza)');
  if(soul(h,'cunning')&&a.id==='war-arms:1:heroiczny-rzut')text=text.replace(/^(Obrażenia:[^\n]*)/gm,'$1 + 2 (Bratnia Dusza)')+'\nBratnia Dusza: wspólny cel Heroicznego Rzutu i strzału Towarzysza w twojej turze zostaje spętany, albo otrzymuje 1d6+2 prawdziwych przy odporności. Rozlicz na celu.';
  if(flanking(h))text=text.replace(/^(Obrażenia:[^\n]*)/gm,'$1 + 1 (Flankowanie — wspólny sąsiadujący cel)');
  return text;
 }
 function restriction(a,h,c){if(a.wildAdaptation&&!canAdapt(a,h,c))return 'Zwierzęca Adaptacja wymaga Życia poniżej połowy i wejścia w formę zwierzęcą.';if(!isRoar(a))return '';if(!has(h,'Zwierzęcy Ryk'))return 'Brak wybranego Zwierzęcego Ryku.';if(pending(h)||occupied(h))return 'Zwierzęcy Ryk: jedna bestia może być wezwana naraz. Rozlicz oczekującą bestię lub odwołaj poprzednią w Towarzyszach.';return '';}
 function onCast(a,h,c,result,outcome){if(!active(h)||outcome!=='success')return;if(a.wildAdaptation)WarcraftBerserker.gain(h,c,2);if(!isRoar(a)||restriction(a,h,c))return;h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[pendingKey]={turn:h.castingTurns.turn,count:h.level>=22?2:1};result.note=[result.note,'Zwierzęcy Ryk: bestia przybędzie na początku następnej tury; wybór statblocku nastąpi wtedy.'].filter(Boolean).join(' ');}
 function afterCast(a,h,c,result,outcome){if(outcome==='success'&&has(h,'Mordercze Wycie')&&T.shout(a)&&confirm('Mordercze Wycie: czy w zasięgu tego Okrzyku znajduje się co najmniej 5 istot?'))WarcraftBerserker.gain(h,c,1);}
 function entries(h){if(!active(h))return [];const out=[];if(state.get(h,'strength-pending'))out.push({label:'Bestialska Siła — oczekujący test',note:'Na początku walki wykonaj Sztukę Przetrwania i wpisz stopnie sukcesu przy zdolności biernej.',source:'str. 66'});if(timed.live(h,'strength')&&has(h,'Bestialska Siła'))out.push({label:'Bestialska Siła',note:'Pozostało '+(timed.entry(h,'strength').turn+timed.get(h,'strength')-T.turn(h))+' tur; bonus ataków podstawowych tylko poza formą zwierzęcą.',source:'str. 66'});if(flanking(h))out.push({label:'Flankowanie — wskazany cel',note:'+1 obrażeń dla ciebie i Towarzysza przeciw wspólnemu sąsiadującemu wrogowi. Wyłącz w Zgłoś przy zmianie celu.',source:'str. 66'});if(has(h,'Bratnia Dusza')&&!petType(h))out.push({label:'Bratnia Dusza — brak jednoznacznego Towarzysza',note:'Premia wymaga posiadanego Zwierzęcego Towarzysza jednego typu. Bestia z Ryku nie zastępuje Towarzysza.',source:'str. 66'});if(['head','torso','arms','legs'].some(slot=>['plate','light'].includes(h.armorPieces[slot].type)))out.push({label:'Prymitywne Uzbrojenie — niedostępny pancerz',note:'Zmień pancerz lekki/płytowy lub uzgodnij wyjątek z MG. Karta nie usuwa przedmiotów.',source:'str. 66'});return out;}
 function arrive(h,c,template){if(!ready(h)||occupied(h)||!candidates(h).some(t=>t.id===template))return {ok:false,note:'Brak oczekującej bestii albo niewłaściwy Krąg Wyzwania.'};const result=WarcraftCompanions.createRecords(h,c,template,{source});if(!result.ok)return result;result.records[0].notes='Zwierzęcy Ryk: bestia przybyła na obrzeża pola walki. Jej akcje i szczególne zdolności rozlicz według statblocku.';delete h.castingTurns.uses[pendingKey];delete h.castingTurns.uses[readyKey];return result;}
 function startTurn(h,c,combat,messages){if(combat&&pending(h)&&has(h,'Zwierzęcy Ryk')&&h.castingTurns.turn>pending(h).turn&&!ready(h)){h.castingTurns.uses[readyKey]={turn:h.castingTurns.turn,count:1};messages.push('Zwierzęcy Ryk: bestia przybywa — wybierz statblock.');}if(combat&&has(h,'Bohater Ostępów')&&WarcraftTransformations.profile(h)?.animal){const before=Number(h.current.energy)||0;WarcraftBerserker.gain(h,c,1);messages.push('Bohater Ostępów: +'+(h.current.energy-before)+' Gniewu.');}}
 function finishCombat(h){h.companions=(h.companions||[]).filter(r=>r.source!==source);delete h.castingTurns?.uses?.[pendingKey];delete h.castingTurns?.uses?.[readyKey];for(const key of ['strength-pending','strength-roll','flank'])state.drop(h,key);timed.drop(h,'strength');promptedStrength.delete(h);return {};}
 let api,queued=false,dialog=null;const prompted=new WeakMap(),owners=new WeakMap();
 let strengthQueued=false;const promptedStrength=new WeakSet();
 function strengthUI(h){if(!api||api.hero()!==h||!state.get(h,'strength-pending')||!has(h,'Bestialska Siła')||document.querySelector('dialog[open]'))return;promptedStrength.add(h);const raw=window.prompt('Bestialska Siła: na początku walki wykonaj test Sztuki Przetrwania (szansa '+api.calculate(h).skillChances.survival.chance+'). Podaj rzeczywistą liczbę stopni sukcesu (0 = porażka). Anuluj — odłóż rozliczenie.','');if(raw===null)return;const degrees=Number(raw);if(!raw.trim()||!resolveStrength(h,degrees)){alert('Podaj całkowitą liczbę stopni sukcesu od 0 do 1000000.');return;}api.update();api.save();}
 function decorateControls(h){
  document.querySelectorAll('[data-wild-controls]').forEach(el=>el.remove());if(!active(h))return;
  const host=name=>{const a=WarcraftSourceAbilities.owned(h).find(a=>a.sourceTag==='Ścieżka'&&a.name===name);return a&&document.querySelector('[data-source-ability="'+a.id+'"] .ability-description');};
  const button=(name,label,handler,disabled=false)=>{const target=host(name);if(!target)return;const b=document.createElement('button');b.type='button';b.dataset.wildControls='';b.textContent=label;b.disabled=disabled;b.onclick=handler;target.append(b);};
  if(has(h,'Bestialska Siła')&&state.get(h,'strength-pending'))button('Bestialska Siła','Rozlicz początkowy test Sztuki Przetrwania',()=>strengthUI(h));
  if(has(h,'Instynkt Stadny'))button('Instynkt Stadny','Towarzysz zadał obrażenia (nie w czasie): +1 Gniewu',()=>{if(confirm('Instynkt Stadny: czy twój Zwierzęcy Towarzysz rzeczywiście zadał obrażenia inne niż w czasie?')&&reportCompanionDamage(h,api.calculate(h))){api.update();api.save();}},!animal(h)||!pets(h).length);
  if(has(h,'Bratnia Dusza')){const target=host('Bratnia Dusza');if(target){const note=document.createElement('p');note.dataset.wildControls='';note.className='muted';note.textContent='Typ posiadanego Towarzysza: '+({offensive:'Ofensywny',defensive:'Defensywny',cunning:'Przebiegły'}[petType(h)]||'brak jednoznacznego typu')+'. Premie przeliczane automatycznie.';target.append(note);}}
  if(has(h,'Flankowanie')){const label=document.createElement('label'),input=document.createElement('input');label.dataset.wildControls='';input.type='checkbox';input.checked=state.get(h,'flank')>0;input.disabled=animal(h)||!pets(h).length;input.onchange=()=>{state.put(h,'flank',input.checked?1:0);api.update();api.save();};label.append(input,document.createTextNode(' Flankowanie: ty i Towarzysz sąsiadujecie z aktualnym celem'));document.getElementById('combatEventMenu')?.append(label);}
  if(has(h,'Bestialska Siła')&&state.get(h,'strength-pending')&&!promptedStrength.has(h)&&!strengthQueued){strengthQueued=true;queueMicrotask(()=>{strengthQueued=false;strengthUI(h);});}
 }
 function prompt(h){
  if(!api||api.hero()!==h||!ready(h)||dialog||document.querySelector('dialog[open]'))return;
  prompted.set(h,pending(h).turn+':'+pending(h).count);
  const d=document.createElement('dialog');dialog=d;owners.set(d,h);d.id='wildRoarArrival';
  d.innerHTML='<form><h2>Zwierzęcy Ryk — przybycie bestii</h2><p>Bestia przybywa na obrzeża pola walki. Wybierz gatunek odpowiedni do otoczenia, uzgodniony z MG.</p><label>Bestia<select name="template" required><option value="">— Wybierz bestię —</option></select></label><p data-roar-error role="status"></p><div class="dialog-actions"><button type="button" data-cancel>Odłóż wybór</button><button type="submit" class="primary">Dodaj bestię</button></div></form>';
  const select=d.querySelector('select');
  for(const t of candidates(h))select.append(new Option(WarcraftBestiary.label(t)+' · str. '+t.page,t.id));
  d.addEventListener('close',()=>{d.remove();if(dialog===d)dialog=null;},{once:true});
  d.querySelector('[data-cancel]').onclick=()=>d.close();
  d.querySelector('form').onsubmit=e=>{
   e.preventDefault();if(!e.target.reportValidity()||api.hero()!==h)return;
   const r=arrive(h,api.calculate(h),select.value);
   if(!r.ok){d.querySelector('[data-roar-error]').textContent=r.note;return;}
   d.close();api.update();api.save();api.status(r.note);
  };
  document.body.append(d);d.showModal();
 }
 function decorate(h){if(!api)return;decorateControls(h);if(dialog&&owners.get(dialog)!==h)dialog.close();document.getElementById('wildRoarResume')?.remove();if(!ready(h))return;const b=document.createElement('button');b.id='wildRoarResume';b.type='button';b.textContent='Zwierzęcy Ryk — wybierz przybyłą bestię';b.onclick=()=>prompt(api.hero());document.getElementById('companionStatus')?.after(b);const token=pending(h).turn+':'+pending(h).count;if(prompted.get(h)!==token&&!queued){queued=true;queueMicrotask(()=>{queued=false;prompt(h);});}}
 function init(context){api=context;document.addEventListener('close',()=>decorate(api.hero()),true);}
 return {active,has,bare,attributes,apply,animal,petType,soul,flanking,companion,canAdapt,prepare,cost,beginCombat,resolveStrength,reportCompanionDamage,afterCast,entries,startTurn,isRoar,pending,ready,candidates,configure,effective,restriction,onCast,arrive,finishCombat,decorate,init};
})();
