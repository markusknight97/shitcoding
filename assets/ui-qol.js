'use strict';
// Warstwa prezentacji. Nie płaci kosztów, nie rzuca i nie modyfikuje modelu postaci.
const WarcraftUI=(()=>{
 const $=id=>document.getElementById(id),filterIds=['abilityKind','abilityType','abilityCasting','abilityBook','abilityCircle'];
 const esc=text=>String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').toLowerCase();
 let context,currentId=null,prefs={},restore=false,expanded,previousValues=new Map();
 const storageKey=id=>'warcraft-ui-qol-v1:'+id;
 function load(id){try{const data=JSON.parse(localStorage.getItem(storageKey(id))||'{}');return data&&typeof data==='object'&&!Array.isArray(data)?data:{};}catch{return {};}}
 function save(){if(!currentId)return;try{localStorage.setItem(storageKey(currentId),JSON.stringify(prefs));}catch{/* Preferencje są opcjonalne; zapis postaci ma własną obsługę błędów. */}}
 function button(label,action){const el=document.createElement('button');el.type='button';el.textContent=label;el.addEventListener('click',action);return el;}
 function jump(tab,id){$ ('character-tab-'+tab).click();const target=$(id);if(!target)return;for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;target.scrollIntoView({block:'center',behavior:'auto'});target.focus({preventScroll:true});}
 function rememberFilters(){if(!document.getElementById('abilityCatalog')?.open)return;prefs.filters=Object.fromEntries(filterIds.map(id=>[id,[...$(id).selectedOptions].map(o=>o.value)]));prefs.search=$('abilitySearch').value;prefs.view=$('abilityView').value;save();}
 function prepare(h,set){
  expanded=set;if(currentId===h.id)return;
  currentId=h.id;prefs=load(h.id);restore=true;previousValues.clear();
  set.clear();for(const key of (Array.isArray(prefs.expanded)?prefs.expanded:[]).slice(0,2000))if(typeof key==='string')set.add(key);
  $('ownedSearch').value=typeof prefs.ownedSearch==='string'?prefs.ownedSearch.slice(0,500):'';
  $('ownedFavoritesOnly').checked=prefs.favoritesOnly===true;
  $('abilitySearch').value=typeof prefs.search==='string'?prefs.search.slice(0,500):'';
  $('inventorySearch').value=typeof prefs.inventorySearch==='string'?prefs.inventorySearch.slice(0,500):'';
  $('inventoryTypeFilter').value=['weapon','equipment','consumable'].includes(prefs.inventoryType)?prefs.inventoryType:'';
  document.body.classList.toggle('ui-compact',prefs.compact===true);$('compactView').setAttribute('aria-pressed',String(prefs.compact===true));
  $('identityDetails').open=prefs.identityOpen!==false;
 }
 function restoreFilters(refresh){if(!restore)return;restore=false;if(!document.getElementById('abilityCatalog')?.open)return;
  for(const id of filterIds){const values=Array.isArray(prefs.filters?.[id])?prefs.filters[id]:[];for(const option of $(id).options)option.selected=values.includes(option.value);refresh($(id));}
  $('abilitySearch').value=typeof prefs.search==='string'?prefs.search.slice(0,500):'';
  $('abilityView').value=['available','owned','purchased'].includes(prefs.view)?prefs.view:'available';
 }
 function favorites(){return new Set((Array.isArray(prefs.favorites)?prefs.favorites:[]).filter(x=>typeof x==='string').slice(0,2000));}
 function filterOwned(){
   const search=norm($('ownedSearch').value),only=$('ownedFavoritesOnly').checked,favs=favorites();
  for(const panel of $('ownedAbilityList').querySelectorAll('[role="tabpanel"]'))for(const row of panel.querySelectorAll('.ability-row')){
   const key=row.querySelector('[data-rule-key]')?.dataset.ruleKey,match=(!search||norm(row.textContent).includes(search))&&(!only||favs.has(key));row.hidden=!match;
  }
 }
 function filterInventory(h){
  const search=norm($('inventorySearch').value),type=$('inventoryTypeFilter').value;let count=0;
  [...$('inventoryList').children].forEach((row,i)=>{const item=h.inventory[i];if(!item)return;row.hidden=!!(type&&item.type!==type||search&&!norm(item.name+' '+item.effects).includes(search));if(!row.hidden)count++;});
  $('inventorySearchCount').textContent='Widoczne przedmioty: '+count+' / '+h.inventory.length;
 }
 function updateCharacterSelection(){const count=$('characterActionChoices').querySelectorAll('input:checked').length;$('characterActionCount').textContent='Zaznaczono: '+count;for(const id of ['duplicateBtn','deleteBtn'])$(id).disabled=count===0;}
 function characterChoices(reset=false){
  const heroes=context.characters(),current=context.hero(),active=current.id,list=$('characterActionChoices'),signature=JSON.stringify(heroes.map(h=>[h.id,h.name,h.level,h.race,h.subrace,h.className,h.path]).concat([[active]]));
  const describe=h=>'Poziom '+h.level+' · '+h.race+(h.subrace?' — '+h.subrace:'')+' · '+h.className+(h.path?' · '+h.path:'');
  $('characterPickerName').textContent=(current.name||'Bez imienia')+' ('+describe(current)+')';$('characterPickerSummary').title=$('characterPickerName').textContent;
  if(!reset&&list.dataset.signature===signature)return;list.dataset.signature=signature;
  list.replaceChildren(...heroes.map(h=>{const row=document.createElement('div');row.className='character-action-choice';row.classList.toggle('character-current',h.id===active);const check=document.createElement('input');check.type='checkbox';check.dataset.characterActionId=h.id;check.checked=h.id===active;check.setAttribute('aria-label','Zaznacz postać: '+(h.name||'Bez imienia'));const open=button('',()=>{const select=$('heroSelect');select.value=h.id;select.dispatchEvent(new Event('change',{bubbles:true}));$('characterActionsMenu').open=false;$('characterPickerSummary').focus();});open.className='character-switch';open.dataset.switchCharacter=h.id;open.setAttribute('aria-pressed',String(h.id===active));const text=document.createElement('span');const name=document.createElement('b');name.textContent=h.name||'Bez imienia';const detail=document.createElement('small');detail.textContent=describe(h)+(h.id===active?' · bieżąca postać':'');text.append(name,detail);open.append(text);row.append(check,open);return row;}));updateCharacterSelection();
 }
 function abilities(h,c,effects){
  const favs=favorites();
  for(const row of $('ownedAbilityList').querySelectorAll('.ability-row')){
   const anchor=row.querySelector('[data-rule-key]'),a=WarcraftAbilityEffects.known(anchor?.dataset.ruleKey);if(!a)continue;
    const star=button(favs.has(a.id)?'★':'☆',()=>{});star.className='favorite-ability';star.dataset.favoriteAbility=a.id;star.setAttribute('aria-pressed',String(favs.has(a.id)));star.setAttribute('aria-label','Ulubiona zdolność: '+a.name);star.title='Dodaj lub usuń z ulubionych';anchor.after(star);
   if(WarcraftCasting.active(a)&&!a.forgeGift&&!a.sourceDetail?.includes('· Glify ·')){
    const text=WarcraftAbilityEffects.effective(a,h,c,effects),summary=document.createElement('div');summary.className='ability-quick-info';
    for(const [field,label]of [['Koszt','Koszt'],['Czas rzucania','Akcja'],['Zasięg','Zasięg'],['Obrażenia','Obrażenia'],['Leczenie','Leczenie'],['Wartość','Wartość']]){const value=text.match(new RegExp('^'+field+':[ \\t]*(.+)$','m'))?.[1];if(value){const chip=document.createElement('span');chip.innerHTML=WarcraftAbilityFormulas.render(label+': '+value,h,c);summary.append(chip);}}
    const cooldown=WarcraftCasting.cooldownInfo(a,h,c,effects);if(cooldown.remaining){const badge=document.createElement('span');badge.className='cooldown-badge';badge.textContent='Odnowienie: pozostało '+cooldown.remaining+' tur';summary.append(badge);}
    row.firstElementChild.querySelector('.skill-source')?.after(summary);
   }
  }
  filterOwned();rememberFilters();
 }
 function activeEffects(h,c){
  const timed=WarcraftTime.activeEffects(h).concat(typeof WarcraftTitanHeir!=='undefined'?WarcraftTitanHeir.effects(h):[],WarcraftKnight.effects(h));
  const entries=timed.filter(e=>e.key!=='druid:blink-protection'||c.protectionBonus>0).filter(e=>e.key!=='druid:iron'||c.druidArmorSource).map(e=>{const ability=e.key.startsWith('time:')&&WarcraftAbilityEffects.known(e.key.slice(5)),diadem=e.key==='time:class:shield'&&h.castingTurns?.uses?.['class:shield-source']?.count===543;return {label:diadem?'Osłona — Błyszczący Diadem':e.label,note:'Pozostało: '+e.remaining+' tur',source:e.source||(diadem?'Błyszczący Diadem — Czarodzieło Nagi, str. 543':ability?ability.name+' · podręcznik, str. '+ability.page:e.key.startsWith('time:warrior-book:')?'Księgi Wojownika, str. 252–259':e.key.startsWith('time:warrior:')?'Talenty Wojownika, str. 260':e.key==='druid:blink-protection'?'Migoczący na horyzoncie, str. 134':e.key==='druid:iron'?'Żelaznokora skóra, str. 323':'Podręcznik — efekt czasowy')};});
   const pending=[['correlation','Naturalna korelacja','Następny atak podstawowy; zużycie zgłoś ręcznie','Orzeźwienie — talent 5'],['next-moon','Równowaga świata','Następny Księżycowy Ogień','Równowaga świata'],['next-sun','Równowaga świata','Następny Słoneczny Blask','Równowaga świata'],['influence','Gwiezdne Wpływy','Następna właściwa zdolność z zasięgiem w jednostkach','Gwiezdne Wpływy'],['compost','Kompost','Następne udane leczenie: +3 lub +1 obszarowe','Talent 15'],['shadow-attack','Wejście w cienie','Następny atak podstawowy','Wejście w cienie'],['basic-focus','Skupienie','Następna umiejętność podstawowa','Perfekcjonizm'],['symbiosis-roll','Symbioza','Oczekuje na ręczne podanie wyniku 1d4','Orzeźwienie — talent 5']];
   entries.push(...WarcraftGladiator.activeEntries(h,c));
    entries.push(...WarcraftBerserker.entries(h,c));
     entries.push(...WarcraftWarriorFurther.entries(h));
     entries.push(...WarcraftWildBarbarian.entries(h));
     entries.push(...WarcraftPosthumous.entries(h));
     entries.push(...WarcraftScrolls.entries(h));
     entries.push(...WarcraftMech.entries(h));
   if(h.race==='Ludzie'&&h.subrace==='Królestwo Stormwind'&&WarcraftHumanNaga.saved(h).allianceChance)entries.push({label:'Za Przymierze!',note:'+10 do szansy następnej akcji z testem (nie reakcji).',source:'Ludzie — Stormwind, str. 21'});
   if(h.race==='Ludzie'&&h.subrace==='Upadłe Królestwa'&&WarcraftHumanNaga.saved(h).spirit)entries.push({label:'Silni Duchem',note:'+1 Odporności na Magię do końca walki'+(WarcraftHumanNaga.saved(h).spiritPending?' · oczekuje rozliczenie 1d6+2 Energii/Gniewu.':'.'),source:'Ludzie — Upadłe Królestwa, str. 21'});
  for(const [key,label,note,source]of pending)if(WarcraftDruid.pending(h,key))entries.push({label,note:note+' · zapisany stan premii',source});
  const uses=h.castingTurns?.uses||{},healing=uses['stardust:healing'];
   if(WarcraftBattleBard.has(h,'Mocny Akord')&&uses['combat:bard-chord'])entries.push({label:'Mocny Akord',note:'Następne wzmocnienie ataku: −3 Gniewu (min. 0), +1 obrażeń ataku.',source:'Pieśniarz Bitewny, str. 68'});
   if(WarcraftBattleBard.attackReady(h))entries.push({label:'Mocny Akord — wzmocniony atak',note:'+1 obrażeń następnego ataku podstawowego. Zużycie zgłoś przyciskiem ataku podstawowego; wygasa z końcem kolejnej tury.',source:'Pieśniarz Bitewny, str. 68'});
    for(const entry of entries)if(entry.label.startsWith('origin-')){const a=WarcraftAbilityEffects.known(entry.label);if(a){entry.label=a.name;entry.note+=' · '+(a.name==='Forma z kamienia'?'+5 Pancerza; usunięcie negatywnego efektu ręczne':'');}}
    for(const entry of entries){const label=WarcraftRaceChapter.effectLabel('time:'+entry.label);if(label)entry.label=label;}
    entries.push(...WarcraftRaceChapter.effects(h));
    if(h.castingTurns?.uses?.['class:shield-source']?.count===29)for(const entry of entries)if(entry.label==='Własna Osłona — wygaśnie automatycznie'){entry.label='Osłona — Duch Eche’ro';entry.source='Taureni Wysokogórscy, str. 29';}
   for(const key of Object.keys(uses).filter(k=>k.startsWith('active-state:'))){const a=WarcraftAbilityEffects.known(key.slice(13));if(a)entries.push({label:a.name,note:a.text.split(/\nTyp:/i)[0].split('\n').slice(1).join(' ').trim()+' · Ponowne udane użycie kończy stan; inny stan go zastępuje. Dodatkowe efekty rozlicz według opisu.',source:'Podręcznik, str. '+a.page});}
  if(healing)entries.push({label:'Materia międzygwiezdna',note:'Następne leczenie: +'+healing.count+'d4+'+healing.count+' Życia (wpis ręczny)',source:'Adept Astromancji, str. 134'});
  if(uses['stardust:true-damage'])entries.push({label:'Materia międzygwiezdna',note:'Następny właściwy promień lub atak: obrażenia prawdziwe',source:'Adept Astromancji, str. 134'});
  if(uses['state:wild-renewal'])entries.push({label:'Dzikie Odnowienie',note:'Do wyjścia z formy / utraty przytomności; leczenie ręczne',source:'Talent 25'});
  if(WarcraftCasting.fireboltCrit(h))entries.push({label:'Ognisty Pocisk',note:'+7% trafienia krytycznego w tej turze',source:'Specjalizacja w Magii Ognia, str. 383'});
  if(c.transformation){const form=c.transformation;entries.push({label:form.name,note:form.upkeep?'Podtrzymanie: '+Object.entries(form.upkeep).map(([k,v])=>v+' '+({energy:'Energii',stamina:'Kondycji'}[k]||k)).join(', ')+' · '+((form.upkeepPhase||'start')==='start'?'początek':'koniec')+' tury':'Forma aktywna; powrót przez przycisk sukcesu zdolności',source:form.source});}
  for(const key of Object.keys(uses).filter(k=>k.startsWith('pending-hit:'))){const id=key.slice(12);entries.push({label:'Oczekujące rozstrzygnięcie',note:id==='basic'?'Atak podstawowy':WarcraftAbilityEffects.known(id)?.name||id,source:'Potwierdzenie zniweczenia reakcją'});}
  return entries;
 }
 function refresh(h,c){
  visibility();
  characterChoices();
  const values=[['hp','Życie',h.current.hp,c.stats.hp,'current-hp'],['energy',h.className==='Wojownik'?'Gniew':'Energia',h.current.energy,c.stats.energy,'current-energy'],['stamina','Kondycja',h.current.stamina,c.stats.stamina,'current-stamina'],['preparation','Przygotowanie',h.current.preparation,c.stats.preparation,'current-preparation'],['fate','Przeznaczenie',h.current.fate,c.stats.fate,'current-fate']];
   if(WarcraftStardust.active(h))values.push(['stardust','GP',h.stardust.current,WarcraftStardust.maximum(h),'stardustCurrent']);
   if(WarcraftAbilities.state(h,c).owned.has(WarcraftClassBooks.ids.barrel))values.push(['booze','Gorzałka (l)',WarcraftClassBooks.saved(h).booze/1000,'l','classBooze']);
  for(const resource of h.extraResources||[])values.push(['extra:'+resource.id,resource.name,Number.isFinite(resource.current)?resource.current:0,resource.maximum,'extra-current-'+resource.id,!(resource.maximum>0)]);
  const row=$('combatResources');
  const existing=new Map([...row.children].map(el=>[el.dataset.quickResource,el]));
    for(const [key,label,value,max,target,unbounded]of values){let el=existing.get(key);if(!el){el=button('',()=>editQuickResource(target,label));el.dataset.quickResource=key;row.append(el);}const text=key==='booze'?'Gorzałka '+Number(value).toLocaleString('pl-PL',{maximumFractionDigits:3})+' l':unbounded?label+' '+value:label+' '+value+'/'+max;if(el.textContent!==text){el.textContent=text;el.title='Edytuj: '+label;if(previousValues.has(key)&&previousValues.get(key)!==value&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{backgroundColor:'#45624c'},{backgroundColor:'transparent'}],{duration:450});}previousValues.set(key,value);}
  for(const el of [...row.children])if(!values.some(v=>v[0]===el.dataset.quickResource))el.remove();
  $('combatTurn').textContent='Tura '+(h.castingTurns?.turn||1);
  const entries=activeEffects(h,c),html=entries.length?'<ul>'+entries.map(e=>'<li><b>'+esc(e.label)+'</b><span>'+esc(e.note)+'</span><small>'+esc(e.source)+'</small></li>').join('')+'</ul>':'<p class="muted">Brak śledzonych aktywnych efektów.</p>';
  if($('combatEffectsList').innerHTML!==html)$('combatEffectsList').innerHTML=html;
  const effects=$('combatEffects'),hasEffects=entries.length>0;
  if(effects.dataset.hasEffects!==String(hasEffects)){effects.open=hasEffects;effects.dataset.hasEffects=String(hasEffects);}
  $('combatEffectsTitle').textContent='Aktywne efekty ('+entries.length+')';filterInventory(h);
 }
 function editQuickResource(target,label){const source=$(target);
  // Widoczne pole edytujemy bezpośrednio; niewidoczne (inna zakładka) — najpierw tam przechodzimy.
  if(source&&source.offsetParent){source.scrollIntoView({block:'center',behavior:'auto'});source.focus({preventScroll:true});if(source.select)source.select();return;}
  if(source){const panel=source.closest('.character-page');const id=panel?panel.id.replace(/^character-/,''):'';const tab=id?document.querySelector('[data-character-tab="'+id+'"]'):null;if(tab)tab.click();source.scrollIntoView({block:'center',behavior:'auto'});source.focus({preventScroll:true});if(source.select)source.select();return;}
  const dialog=document.createElement('dialog'),form=document.createElement('form'),heading=document.createElement('h3'),input=document.createElement('input'),save=document.createElement('button'),cancel=document.createElement('button');dialog.id='quickResourceDialog';heading.textContent='Edytuj: '+label;input.type='number';input.step=source&&source.step||'1';input.value=source&&source.value||'';input.required=true;input.setAttribute('aria-label',label);if(source.hasAttribute('min'))input.min=source.min;if(source.hasAttribute('max'))input.max=source.max;save.type='submit';save.textContent='Zapisz';cancel.type='button';cancel.textContent='Anuluj';cancel.onclick=()=>dialog.close();form.append(heading,input,save,cancel);form.onsubmit=e=>{e.preventDefault();if(!input.reportValidity())return;if(source){source.value=input.value;source.dispatchEvent(new Event('input',{bubbles:true}));source.dispatchEvent(new Event('change',{bubbles:true}));}dialog.close();};dialog.append(form);dialog.onclose=()=>dialog.remove();document.body.append(dialog);dialog.showModal();input.focus();input.select();}
 function visibility(){const bar=$('combatBar');if(bar)bar.hidden=!$('character-overview').hidden||!$('book').hidden;}
 function init(api){context=api;
  const characterMenu=document.createElement('details');characterMenu.id='characterActionsMenu';characterMenu.className='character-actions-menu';characterMenu.innerHTML='<summary id="characterPickerSummary" aria-labelledby="characterPickerLabel characterPickerName"><span id="characterPickerName"></span></summary><div class="character-actions-popup"><h3>Twoje postacie</h3><p class="muted">Kliknij nazwę, aby otworzyć kartę. Zaznacz checkboxy, aby powielić lub usunąć postacie.</p><div id="characterActionChoices"></div><small id="characterActionCount" role="status"></small><div class="character-batch-actions"></div><div class="character-create-action"></div></div>';const roster=document.querySelector('.top-roster'),picker=document.createElement('div');picker.className='character-picker';const pickerLabel=document.createElement('span');pickerLabel.id='characterPickerLabel';pickerLabel.textContent='Twoje postacie';picker.append(pickerLabel,characterMenu);$('heroSelect').closest('label').hidden=true;roster.append(picker);characterMenu.querySelector('.character-batch-actions').append($('duplicateBtn'),$('deleteBtn'));characterMenu.querySelector('.character-create-action').append($('newBtn'));$('newBtn').textContent='+ Stwórz nową postać';$('duplicateBtn').textContent='Powiel zaznaczone';$('deleteBtn').textContent='Usuń zaznaczone';
  $('characterActionChoices').addEventListener('change',updateCharacterSelection);characterMenu.addEventListener('toggle',()=>{if(characterMenu.open)characterChoices(true);});
  document.addEventListener('click',e=>{if(!characterMenu.contains(e.target))characterMenu.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&characterMenu.open){characterMenu.open=false;characterMenu.querySelector('summary').focus();}});
  const hero=$('hero'),bar=document.createElement('section');bar.id='combatBar';bar.setAttribute('aria-label','Podręczny pasek walki');bar.innerHTML='<div id="combatResources"></div><div class="combat-actions"><b id="combatTurn"></b></div>';
  const actions=bar.querySelector('.combat-actions');const damage=button('Przyjmij obrażenia',()=>$('damageBtn').click()),next=button('Następna tura',()=>$('nextCastingTurn').click());damage.className='damage-button';next.className='primary';damage.id='quickDamage';next.id='quickNextTurn';actions.append(damage,next);hero.querySelector('.character-tabs').after(bar);
  const compact=button('Widok kompaktowy',()=>{prefs.compact=!document.body.classList.contains('ui-compact');document.body.classList.toggle('ui-compact',prefs.compact);compact.setAttribute('aria-pressed',String(prefs.compact));save();});compact.id='compactView';compact.setAttribute('aria-pressed','false');document.querySelector('.character-tabs').after(compact);
  const navigation=document.createElement('div');navigation.className='character-navigation';const tabs=document.querySelector('.character-tabs');tabs.before(navigation);navigation.append(tabs,compact);
  const card=$('abilityBudget').closest('.card');$('character-abilities').prepend(card);card.classList.add('owned-primary-card');card.querySelector('h2').textContent='Rozwój i uprawnienia';
  const panel=document.querySelector('.owned-abilities');card.prepend(panel);panel.querySelector('h3').textContent='Posiadane zdolności';
  const tools=document.createElement('div');tools.className='owned-search-tools';tools.innerHTML='<label>Szukaj w posiadanych<input id="ownedSearch" type="search" maxlength="500" placeholder="Nazwa lub opis zdolności"></label><label class="favorite-filter"><input id="ownedFavoritesOnly" type="checkbox"> Tylko ulubione ★</label>';$('ownedAbilityList').before(tools);
  const effects=document.createElement('details');effects.id='combatEffects';effects.className='combat-effects';effects.open=true;effects.innerHTML='<summary id="combatEffectsTitle">Aktywne efekty</summary><div id="combatEffectsList"></div><small>Panel pokazuje zapisane stany. Aktualne wymagania sprawdzaj przy zdolności; nie śledzi cudzych celów.</small>';$('ownedAbilityList').before(effects);
   effects.before($('abilityCastStatus'));
   effects.after(document.querySelector('.owned-ability-tabs'));
   effects.after(tools);
  // Długie instrukcje i uprawnienia pozostają dostępne poniżej używanych zdolności.
  const help=$('timePassage').querySelector('p.muted'),helpDetails=document.createElement('details');helpDetails.className='casting-help';helpDetails.innerHTML='<summary>Zasady rzucania i upływu czasu</summary>';help.before(helpDetails);helpDetails.append(help);
  $('endCombat').classList.remove('primary');$('endCombat').classList.add('end-combat-secondary');
  $('passTime').classList.remove('primary');$('passTime').classList.add('end-combat-secondary');
  const timeActions=document.createElement('div');timeActions.className='time-action-row';$('timePassage').querySelector('.time-heading').after(timeActions);timeActions.append($('nextCastingTurn'),$('endCombat'),$('passTime'));$('energyRegenerationBlocked').closest('label').classList.add('regeneration-control');
  const equipment=$('character-equipment'),bag=$('inventoryList').closest('.card');equipment.append(bag);const inventoryTools=document.createElement('div');inventoryTools.className='inventory-search-tools';inventoryTools.innerHTML='<label>Szukaj w plecaku<input id="inventorySearch" type="search" maxlength="500" placeholder="Nazwa lub efekt przedmiotu"></label><label>Rodzaj<select id="inventoryTypeFilter"><option value="">Wszystkie</option><option value="weapon">Broń</option><option value="equipment">Wyposażenie</option><option value="consumable">Przedmiot Używalny</option></select></label><small id="inventorySearchCount" role="status"></small>';$('inventoryList').before(inventoryTools);
  $('identityDetails').querySelector('summary').textContent='Dane bohatera — rasa, klasa i ścieżka';
  $('ownedSearch').addEventListener('input',()=>{prefs.ownedSearch=$('ownedSearch').value;save();filterOwned();});$('ownedFavoritesOnly').addEventListener('change',()=>{prefs.favoritesOnly=$('ownedFavoritesOnly').checked;save();filterOwned();});
  for(const id of ['inventorySearch','inventoryTypeFilter'])$(id).addEventListener(id==='inventorySearch'?'input':'change',()=>{prefs.inventorySearch=$('inventorySearch').value;prefs.inventoryType=$('inventoryTypeFilter').value;save();filterInventory(context.hero());});
  document.addEventListener('click',e=>{const star=e.target.closest('[data-favorite-ability]');if(star){const set=favorites(),id=star.dataset.favoriteAbility;set.has(id)?set.delete(id):set.add(id);prefs.favorites=[...set];save();for(const el of $('ownedAbilityList').querySelectorAll('[data-favorite-ability]'))if(el.dataset.favoriteAbility===id){el.textContent=set.has(id)?'★':'☆';el.setAttribute('aria-pressed',String(set.has(id)));}filterOwned();}if(e.target.closest('[data-owned-tab]'))filterOwned();
   const summary=e.target.closest('summary'),details=summary?.parentElement;
   // Zapis przed domyślnym toggle: zamknięcie + natychmiastowe przeładowanie
   // nie może przywrócić starego stanu z opóźnionego zdarzenia toggle.
   if(!e.defaultPrevented&&details?.matches('details[data-ability-details]')&&!e.target.closest('.ability-details-toggle')){const key=details.dataset.abilityDetails;details.open?expanded.delete(key):expanded.add(key);prefs.expanded=[...expanded];save();}
  });
  document.addEventListener('toggle',e=>{if(!currentId||!e.target.isConnected)return;if(e.target.matches('details[data-ability-details]')){prefs.expanded=[...expanded];save();}if(e.target.id==='identityDetails'){prefs.identityOpen=e.target.open;save();}},true);
 }
 return {init,prepare,restoreFilters,abilities,refresh,visibility};
})();
