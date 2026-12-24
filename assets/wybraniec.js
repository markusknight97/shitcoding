'use strict';
// Ścieżka Wybrańca Dzikich Ostępów (Łowca, str. 80).
// Automatyzacja obejmuje wyłącznie stałe reguły: dostęp do Ksiąg Równowagi i Odnowienia
// (II krąg wybranej księgi, III krąg przez „Hołd Natury”), dwie darmowe zdolności I kręgu,
// „Gwiazdę Przewodnią” (PD, SPT i PU), „Znaki na Niebie”, „Błogosławieństwo Bogini”,
// „Obrońcę Natury”, „Księżycowe Ostrze/Strzały”, „Ducha-Zwiadowcę”, „Walący się Nieboskłon”,
// „Skąpane w świetle gwiazd ostępy” i „Potęgę Konstelacji”.
// Krytyki, obszar, cele i efekty sojusznicze potwierdza gracz przyciskiem lub w panelu ścieżki.
const WarcraftWybraniec=(()=>{
 const pathKey='Łowca|Wybraniec Dzikich Ostępów';
 const books=['druid-balance','druid-restoration'];
 const moonId='druid-balance:1:ksiezycowy-ogien',starsId='druid-balance:2:spadajace-gwiazdy',wildGiftId='druid-restoration:2:dar-dzikich-ostepow';
 const constellationKey='wybraniec:konstelacje',moonKey='wybraniec:ksiezyc',streakKey='wybraniec:ostrze';
 const milestones=[6,11,16,21];
 const base=h=>!!h&&h.className==='Łowca'&&h.path==='Wybraniec Dzikich Ostępów';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const saved=h=>base(h)?WarcraftPaths.saved(h):{};
 const turn=h=>h.castingTurns?.turn||1;
 const count=(h,key)=>h.castingTurns?.uses?.[key]?.count||0;
 const spt=c=>Number(c?.a?.SPT)||0;
 const armorSlots=['head','torso','arms','legs'];
 const pieces=h=>armorSlots.map(slot=>{const item=h.armorPieces?.[slot];return item&&WarcraftEquipment.active(slot,item)?item:null;}).filter(Boolean);
 let poolCache=null;
 // Pula darmowych zdolności I kręgu: obie księgi Druida, bez zdolności o koszcie 0.
 function giftPool(){
  if(poolCache)return poolCache;
  poolCache=ABILITY_DATA.abilities.filter(a=>books.includes(a.bookId)&&a.circle===1&&a.cost>0).map(a=>a.id);
  return poolCache;
 }
 function validate(raw){
  const out={};
  if(books.includes(raw?.book))out.book=raw.book;
  const gifts=Array.isArray(raw?.gifts)?raw.gifts:[],seen=new Set();
  out.gifts=[0,1].map(i=>{const id=gifts[i];if(typeof id!=='string'||!id||seen.has(id)||!giftPool().includes(id))return '';seen.add(id);return id;});
  return out;
 }
 // „Dar Niebios”: dwie zdolności I kręgu są darmowe (wymagania nadal obowiązują).
 function gifts(h){
  if(!base(h)||!has(h,'Dar Niebios'))return [];
  return validate(saved(h)).gifts.filter(Boolean);
 }
 // „Dar Niebios” otwiera II krąg wybranej księgi; „Hołd Natury” — jej III krąg.
 function rights(h){
  if(!base(h))return [];
  const book=saved(h).book;
  if(!books.includes(book))return [];
  const out=[];
  if(has(h,'Dar Niebios'))out.push([book,[2]]);
  if(has(h,'Hołd Natury'))out.push([book,[3]]);
  return out;
 }
 // „Gwiazda Przewodnia”: +1 PU za każdy osiągnięty próg; „Hołd Natury”: +4 PU.
 function generalPU(h){
  if(!base(h))return 0;
  let pool=0;
  if(has(h,'Gwiazda Przewodnia'))pool+=milestones.filter(level=>h.level>=level).length;
  if(has(h,'Hołd Natury'))pool+=4;
  return pool;
 }
 function clothPieces(h){return pieces(h).filter(item=>item.type==='cloth').length;}
 function allCloth(h){const list=pieces(h);return list.length>0&&list.every(item=>item.type==='cloth');}
 // „Gwiazda Przewodnia”: +1 SPT za każdy próg. „Błogosławieństwo Bogini”: +1 STA i +1 SPT za element tkaniny.
 function attributes(h){
  if(!base(h))return {};
  const out={};
  if(has(h,'Gwiazda Przewodnia')){
   const bonus=milestones.filter(level=>h.level>=level).length;
   if(bonus)out.SPT=bonus;
  }
  if(has(h,'Błogosławieństwo Bogini')){
   const cloth=clothPieces(h);
   if(cloth){out.STA=(out.STA||0)+cloth;out.SPT=(out.SPT||0)+cloth;}
  }
  return out;
 }
 // Stałe premie liczone przed statystykami pochodnymi.
 function stats(h,a){
  if(!base(h))return {};
  const out={};
  if(has(h,'Gwiazda Przewodnia'))out.xpRate=6+Math.floor((Number(a?.SPT)||0)/10);
  if(has(h,'Znaki na Niebie'))out.energy=4;
  if(has(h,'Potęga Konstelacji'))out.crit=3;
  return out;
 }
 function addDamage(attack,amount,label){
  if(!attack||!amount)return;
  if(attack.damageParts){
   attack.baseDamageParts||={...attack.damageParts};
   attack.damageParts={...attack.damageParts,flat:attack.damageParts.flat+amount,modifier:attack.damageParts.modifier+amount};
   attack.damage=(attack.damageParts.die?'1d'+attack.damageParts.die:'0')+(attack.damageParts.modifier<0?' − '+Math.abs(attack.damageParts.modifier):' + '+attack.damageParts.modifier);
  }else attack.damage+=' + '+amount;
  attack.damageFormula+=' + '+amount+' ('+label+')';
  attack.damageSources=[...(attack.damageSources||[]),label+': +'+amount];
 }
 // „Błogosławieństwo Bogini”: pełny pancerz tkaninowy daje +1/15 SPT do ataków i strzałów podstawowych.
 function apply(h,c){
  if(!base(h)||!has(h,'Błogosławieństwo Bogini')||!allCloth(h))return c;
  const amount=Math.floor(spt(c)/15);
  if(!amount)return c;
  const label='Błogosławieństwo Bogini (str. 80)';
  for(const attack of new Set([c.attacks?.basic,...(c.attacks?.ranged||[])]))addDamage(attack,amount,label);
  return c;
 }
 function regeneration(h){
  return base(h)&&has(h,'Błogosławieństwo Bogini')&&allCloth(h)?1:0;
 }
 // „Obrońca Natury”: wzmocnienie Zwierzęcego Towarzysza.
 function applyPet(h,c,pet){
  if(!base(h)||!has(h,'Obrońca Natury')||!pet?.stats)return;
  const bonus=4+Math.floor(spt(c)/15),resist=h.level>=16?2:1;
  pet.stats.hp=(pet.stats.hp||0)+bonus;
  pet.stats.resist=(pet.stats.resist||0)+resist;
  pet.notes?.push('Obrońca Natury (str. 80): +'+bonus+' maksymalnego Życia, +'+resist+' Odporności na Magię.');
 }
 // „Duch-Zwiadowca” to akcja przywołania o czasie rzucania 1 minuty i szansie pewnej.
 function configure(a,h){
  if(!base(h)||a?.sourceTag!=='Ścieżka'||a.name!=='Duch-Zwiadowca')return;
  a.kind='aktywna';a.types=['aktywna','przywołanie'];a.casting='1 minuta';a.castCost='brak';
 }
 function effective(a,h,c,value){
  if(!base(h))return value;
  if(a?.id===starsId&&has(h,'Walący się Nieboskłon')){
   value=value.replace(/efekt powtórny \(1\)/gi,'efekt powtórny (2)');
   const bonus=Math.floor((c?.a?.PER||0)/20);
   if(bonus)value=value.replace(/^(Obrażenia:[^\n]*?)(\s*\[[^\n]+)?$/m,(_,base_,suffix)=>base_+' + '+bonus+(suffix||''));
   value+='\nWalący się Nieboskłon (str. 80): Zwierzęcy Towarzysz w obszarze zyskuje +1 do zadawanych obrażeń i regeneruje na koniec swojej tury 3+1/10 SPT punktów Życia.';
  }
  if(a?.id===wildGiftId&&has(h,'Skąpane w świetle gwiazd ostępy')){
   value=value.replace(/na okres 2 tur/gi,'na okres 3 tur');
   value+='\nSkąpane w świetle gwiazd ostępy (str. 80): efekt wzmacnia również obrażenia od strzałów podstawowych, a czas działania na celu rośnie do 3 tur. Użyty na Zwierzęcym Towarzyszu daje dodatkowo +1/20 SPT obrażeń i +1d6 osłony.';
  }
  if(a?.sourceTag==='Ścieżka'&&a.name==='Duch-Zwiadowca'&&!/^Czas działania:/m.test(value)){
   value+='\nCzas działania: 10+1/2 SPT minut\nOgraniczenie: raz na godzinę.';
  }
  if(has(h,'Znaki na Niebie')){
   const chance=value.match(/^Szansa:\s*([^\n]+)/m);
   if(chance&&!/pewn/i.test(chance[1]))value=value.replace(/^Szansa:\s*([^\n]+)/m,'Szansa: $1 + 10 (Znaki na Niebie, str. 80)');
  }
  return value;
 }
 // „Księżycowe Ostrze/Strzały” dają darmowe rzucenie Księżycowego Ognia: bez kosztu Energii i puli tur.
 function freeMoon(a){
  if(!a)return a;
  const text=String(a.text||'')
   .replace(/^Koszt:[^\n]*/m,'Koszt: brak')
   .replace(/^Czas rzucania:[^\n]*/m,'Czas rzucania: darmowe');
  return {...a,text,castCost:'brak',casting:'darmowe',types:[...new Set([...(a.types||[]),'darmowe'])],wybraniecFree:true};
 }
 const moonCount=h=>base(h)?count(h,moonKey):0;
 function onCast(a,h,c,p,outcome){
  if(!base(h)||!a?.wybraniecFree)return;
  const turns=WarcraftCasting.validateTurns(h.castingTurns),entry=turns.uses[moonKey];
  if(!entry?.count)return;
  if(entry.count>1)entry.count-=1;else delete turns.uses[moonKey];
  h.castingTurns=turns;
  p.note=[p.note,'Księżycowe Ostrze/Strzały (str. 80): zużyto darmowe rzucenie Księżycowego Ognia'+(entry.count>1?' (pozostało '+(entry.count-1)+')':'')+'.'].filter(Boolean).join(' ');
 }
 // „Potęga Konstelacji” i „Księżycowe Ostrze/Strzały” reagują wyłącznie na potwierdzony skuteczny atak/strzał.
 function basic(h,c,kind='melee'){
  if(!base(h))return '';
  const constellations=has(h,'Potęga Konstelacji'),blade=has(h,'Księżycowe Ostrze'),arrows=has(h,'Księżycowe Strzały');
  if(!constellations&&!blade&&!arrows)return '';
  const melee=kind!=='ranged';
  if(!confirm('Wybraniec Dzikich Ostępów (str. 80): czy ten '+(melee?'atak':'strzał')+' podstawowy zadał obrażenia (wykonano rzut na obrażenia)?\nOK — tak.\nAnuluj — nie (nietrafienie, blok lub zniweczenie).'))return '';
  const notes=[];
  let turns=WarcraftCasting.validateTurns(h.castingTurns);
  const t=turns.turn;
  if(constellations){
   const maximum=1+Math.floor(spt(c)/20),current=turns.uses[constellationKey]?.count||0;
   if(current<maximum){turns.uses[constellationKey]={turn:t,count:current+1};notes.push('Potęga Konstelacji (str. 80): +1 ładunek ('+(current+1)+'/'+maximum+').');}
   else notes.push('Potęga Konstelacji (str. 80): ładunki na maksimum ('+maximum+').');
  }
  if(melee&&blade){
   const streak=(turns.uses[streakKey]?.turn===t?turns.uses[streakKey].count:0)+1;
   if(streak>=3){
    turns.uses[moonKey]={turn:t,count:(turns.uses[moonKey]?.count||0)+1};
    delete turns.uses[streakKey];
    notes.push('Księżycowe Ostrze (str. 80): trzecia skuteczna akcja typu atak — masz darmowe rzucenie Księżycowego Ognia. Cykl liczy się od nowa.');
   }else turns.uses[streakKey]={turn:t,count:streak};
  }
  h.castingTurns=WarcraftCasting.validateTurns(turns);
  if(!melee&&arrows&&confirm('Księżycowe Strzały (str. 80): czy trafienie strzału podstawowego było krytyczne?\nOK — tak, darmowe rzucenie Księżycowego Ognia.')){
   turns=WarcraftCasting.validateTurns(h.castingTurns);
   turns.uses[moonKey]={turn:turns.turn,count:(turns.uses[moonKey]?.count||0)+1};
   h.castingTurns=WarcraftCasting.validateTurns(turns);
   notes.push('Księżycowe Strzały (str. 80): krytyk strzału — darmowe rzucenie Księżycowego Ognia.');
  }
  return notes.join(' ');
 }
 function charge(h,c,action){
  if(!base(h))return '';
  const turns=WarcraftCasting.validateTurns(h.castingTurns),t=turns.turn;
  const decrease=key=>{const current=turns.uses[key]?.count||0;if(!current)return 0;if(current>1)turns.uses[key]={turn:t,count:current-1};else delete turns.uses[key];return current-1;};
  if(action==='constellations-add'){
   if(!has(h,'Potęga Konstelacji'))return '';
   const current=turns.uses[constellationKey]?.count||0,maximum=1+Math.floor(spt(c)/20);
   if(current>=maximum){h.castingTurns=turns;return 'Potęga Konstelacji: maksimum '+maximum+' ładunków osiągnięte.';}
   turns.uses[constellationKey]={turn:t,count:current+1};h.castingTurns=turns;
   return 'Potęga Konstelacji: ładunek '+(current+1)+' z '+maximum+'.';
  }
  if(action==='constellations-use'){
   if(!has(h,'Potęga Konstelacji'))return '';
   if(!(turns.uses[constellationKey]?.count)){h.castingTurns=turns;return 'Potęga Konstelacji: brak ładunków — krytyk zdolności wymaga ładunku.';}
   const left=decrease(constellationKey);h.castingTurns=turns;
   return 'Potęga Konstelacji: zużyto 1 ładunek (pozostało '+left+'). Rozlicz krytyk zdolności; jeśli leczyła, przywróć zamiast tego +1d4 Życia.';
  }
  if(action==='constellations-remove'){
   if(!has(h,'Potęga Konstelacji'))return '';
   if(!(turns.uses[constellationKey]?.count)){h.castingTurns=turns;return 'Potęga Konstelacji: brak ładunków do usunięcia.';}
   const left=decrease(constellationKey);h.castingTurns=turns;
   return 'Potęga Konstelacji: usunięto 1 ładunek (pozostało '+left+').';
  }
  if(action==='moon-remove'){
   if(!(turns.uses[moonKey]?.count)){h.castingTurns=turns;return 'Księżycowe Ostrze/Strzały: brak darmowych rzuceń.';}
   const left=decrease(moonKey);h.castingTurns=turns;
   return 'Księżycowe Ostrze/Strzały: pozostało '+left+' darmowych rzuceń Księżycowego Ognia.';
  }
  return '';
 }
 const signature=h=>base(h)?[count(h,constellationKey),count(h,moonKey),count(h,streakKey)].join('/'):'';
 function markup(h){
  if(!base(h))return '';
  const s=validate(saved(h)),dar=has(h,'Dar Niebios'),honor=has(h,'Hołd Natury');
  const constellations=has(h,'Potęga Konstelacji'),blade=has(h,'Księżycowe Ostrze'),arrows=has(h,'Księżycowe Strzały');
  if(!dar&&!constellations&&!blade&&!arrows)return '';
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const option=(id,label,current)=>'<option value="'+esc(id)+'"'+(current===id?' selected':'')+'>'+esc(label)+'</option>';
  let out='<section class="path-milestone" id="wybraniecChoices"><h4>Wybraniec Dzikich Ostępów · wybory Druida</h4>';
  if(dar){
   out+='<label>Księga Druida — II krąg'+(honor?' i III krąg (Hołd Natury)':'')+'<select data-wybraniec-book><option value="">Wybierz…</option>'+books.map(id=>option(id,WarcraftAbilities.bookById[id].name,s.book)).join('')+'</select></label>';
   const pool=giftPool().map(id=>WarcraftAbilities.byId[id]).filter(Boolean);
   out+=[0,1].map(i=>{const current=s.gifts?.[i]||'';return '<label>Darmowa zdolność I kręgu '+(i+1)+'<select data-wybraniec-gift="'+i+'"><option value="">Wybierz…</option>'+pool.map(a=>option(a.id,(WarcraftAbilities.bookById[a.bookId]?.name||a.bookId)+' — '+a.name,current)).join('')+'</select></label>';}).join('');
   out+=s.book
    ?'<small class="formula">Dar Niebios: I krąg Ksiąg Równowagi i Odnowienia jest już dostępny, wybrana księga otwiera II krąg'+(honor?' i III krąg':'')+'. Dwie zdolności I kręgu są bez kosztu PU — wymagania nadal obowiązują.</small>'
    :'<small class="muted">Wybierz księgę, aby otworzyć jej II krąg'+(honor?' oraz III krąg z „Hołdu Natury”':'')+'.</small>';
  }
  if(constellations){
   out+='<div class="cooldown-event-controls"><label>Ładunki Konstelacji <b id="wybraniecStatus">'+count(h,constellationKey)+'</b> <small class="muted">maks. 1 + ⌊SPT/20⌋ · utrzymują się do końca walki</small></label><button type="button" data-wybraniec-charge="constellations-add">+1 ładunek — skuteczny atak lub strzał</button><button type="button" data-wybraniec-charge="constellations-use">Zużyj 1 na krytyk zdolności (+1d4 leczenia)</button><button type="button" data-wybraniec-charge="constellations-remove">−1 ładunek</button></div>';
  }
  if(blade||arrows){
   const progress=blade?' · postęp cyklu: '+count(h,streakKey)+'/3':'';
   out+='<div class="cooldown-event-controls"><label>Darmowe rzucenie Księżycowego Ognia <b id="wybraniecMoonStatus">'+count(h,moonKey)+'</b> <small class="muted">'+(blade?'Księżycowe Ostrze: co 3 skuteczne akcje typu atak':'Księżycowe Strzały: krytyk strzału podstawowego')+progress+'</small></label><button type="button" data-wybraniec-charge="moon-remove">−1 — rzucenie rozliczone ręcznie</button></div>';
  }
  out+='<small id="wybraniecNote" class="formula"></small></section>';
  return out;
 }
 function choice(h,field,value,index){
  if(!base(h)||!has(h,'Dar Niebios'))return;
  h.pathBonuses||={};
  h.pathBonuses[pathKey]||={choices:{},attributes:{}};
  const s=h.pathBonuses[pathKey];
  if(field==='book'){if(value!==''&&!books.includes(value))return;s.book=value;return;}
  const next=[...(s.gifts||['',''])];
  if(value&&next.some((id,i)=>i!==index&&id===value))return;
  next[index]=value;
  s.gifts=next;
 }
 // Znacznik i pojedynczy przycisk darmowego rzucenia na karcie Księżycowego Ognia.
 function decorateAbilities(h,c){
  if(!base(h))return;
  const blade=has(h,'Księżycowe Ostrze'),arrows=has(h,'Księżycowe Strzały');
  if(!blade&&!arrows)return;
  const row=[...document.querySelectorAll('#ownedAbilityList .ability-row')].find(article=>article.querySelector('[data-rule-key]')?.dataset.ruleKey===moonId);
  const actions=row?.children[1];
  if(!actions)return;
  const charges=moonCount(h);
  let badge=actions.querySelector('[data-wybraniec-badge]');
  if(charges>0){
   if(!badge){badge=document.createElement('small');badge.dataset.wybraniecBadge='true';badge.className='ability-effect-change';actions.prepend(badge);}
   badge.textContent='Darmowe rzucenie (Księżycowe '+(blade?'Ostrze':'Strzały')+', str. 80): '+charges;
  }else if(badge)badge.remove();
  let button=actions.querySelector('[data-wybraniec-moon]');
  if(!button){button=document.createElement('button');button.type='button';button.className='primary';button.dataset.wybraniecMoon='true';actions.append(button);}
  button.textContent='Księżycowy Ogień — darmowe rzucenie ('+charges+')';
  button.disabled=!charges;
  button.title=charges?'Rzuć Księżycowy Ogień bez kosztu Energii i puli tur. Potwierdź w oknie wynik rzutu na sukces.':'Brak darmowych rzuceń — zdobądź je Księżycowym Ostrzem lub Strzałami.';
 }
 return {key:pathKey,books,ids:{moon:moonId,stars:starsId,wildGift:wildGiftId},giftPool,validate,gifts,rights,generalPU,attributes,stats,apply,regeneration,applyPet,configure,effective,freeMoon,moonCount,onCast,basic,charge,signature,markup,choice,decorateAbilities};
})();
