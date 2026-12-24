'use strict';
// Warcraft RPG 10.1.0, str. 58. Wynik rzucenia nie jest potwierdzeniem obrażeń.
const WarcraftKnight=(()=>{
 const key='Wojownik|Rycerz',books=['pal-light','pal-protection','pal-retribution'];
 const tools=WarcraftWarriorPathTools;
 const {active,has,perks}=tools.path('Rycerz');
 const {get,put,live}=tools.counters('knight',1000000),{turn,uses}=tools;
 const firstCircle=ABILITY_DATA.abilities.filter(a=>books.includes(a.bookId)&&a.circle===1);
 const giftIds=new Set(firstCircle.map(a=>a.id));
 const stateRequirements={'discount-energy':'Heroiczny Cios Krzyżowca','discount-rage':'Heroiczny Cios Krzyżowca',fervor:'Ferwor',spent:'Ferwor','fervor-earned':'Ferwor',champion:'Czempion','shield-time':'Tarcza Pomsty','shield-damage':'Tarcza Pomsty'};
 const ids={hero:'war-arms:1:heroiczny-cios',crusader:'pal-retribution:1:cios-krzyzowca',bash:'war-protection:1:grzmotniecie-tarcza',shield:'pal-protection:1:tarcza-swiatlosci'};
 const saved=h=>h.pathBonuses?.[key]||{};
 const hcc=a=>a.sourceTag==='Ścieżka'&&a.name==='Heroiczny Cios Krzyżowca';
 const {shout}=tools;
 const energy=h=>h.extraResources?.find(r=>r.id==='knight-energy');
 const maximum=h=>Math.max(0,Math.min(1000000,5+Math.floor(h.level/5)+(has(h,'Czempion')?5:0)+(h.summaryEdits?.['extra:knight-energy']||0)));
 function validate(raw){const out={},seen=new Set();if(books.includes(raw.knightBook))out.knightBook=raw.knightBook;out.knightGifts=[0,1].map(i=>{const id=raw.knightGifts?.[i];if(!giftIds.has(id)||seen.has(id))return '';seen.add(id);return id;});return out;}
 const gifts=h=>active(h)?validate(saved(h)).knightGifts.filter(Boolean):[];
 const rights=h=>active(h)&&books.includes(saved(h).knightBook)?[[saved(h).knightBook,h.level>=22?[2,3]:[2]]]:[];
 const generalPU=h=>has(h,'Pełne Uświęcenie')?2:0;
 function sync(h){
  const selected=perks(h);
  for(const [k,name]of Object.entries(stateRequirements))if(uses(h)['knight:'+k]&&!selected.has(name))delete h.castingTurns.uses['knight:'+k];
  if(!active(h))return false;
  h.extraResources||=[];let r=energy(h),created=false;
  const max=maximum(h);
  if(!r){
   if(h.extraResources.length>=30)return false;
   r={id:'knight-energy',name:'Energia Rycerza',current:max,maximum:max};h.extraResources.push(r);created=true;
  }
  if(max>r.maximum&&r.current===r.maximum)r.current=max;
  r.maximum=max;r.current=Math.min(max,r.current);delete r.formula;
  return created;
 }
 function restore(h,amount){const r=energy(h);if(!active(h)||!r||WarcraftTime.regenerationBlocked(h))return 0;const before=r.current;r.current=Math.max(before,Math.min(r.maximum,before+amount));return r.current-before;}
 function configure(a,h){if(!active(h)||a.sourceTag!=='Ścieżka')return;if(hcc(a)){a.kind='aktywna';a.types=['aktywna','uderzenie'];a.casting='darmowe';a.castCost='6 Energii, 6 Gniewu';}else{a.kind='pasywna';a.types=['pasywna'];a.casting='nie dotyczy';}}
 function cost(a,h,raw){return active(h)&&hcc(a)?Math.max(0,6-get(h,'discount-energy'))+' Energii, '+Math.max(0,6-get(h,'discount-rage'))+' Gniewu':raw;}
 function effective(a,h,c,text){if(!active(h))return text;const selected=perks(h);
  if(hcc(a))text+='\nTyp: uderzenie\nObrażenia: 1d12+1/20 STR+1/20 CHA\nSzansa: WS+MBB+10\nCzas rzucania: darmowe\nKoszt: '+cost(a,h,'');
  const shieldTime=selected.has('Tarcza Pomsty')&&a.id===ids.shield&&live(h,'shield-time');
  const fervor=selected.has('Ferwor')&&get(h,'fervor')&&a.knightAlly===true;
  if(shieldTime||fervor)text=text.replace(/^(Czas rzucania:\s*)([^\n]+)/gm,(all,p,value)=>{const m=value.match(/^(\d+(?:[.,]\d+)?)\s+tur/);return m?p+Math.max(0,Number(m[1].replace(',','.'))-0.5).toString().replace('.',',')+' tury':all;});
  if(selected.has('Tarcza Pomsty')&&a.id===ids.bash&&live(h,'shield-damage'))text=text.replace(/^(Obrażenia:[^\n]*)/gm,'$1 + '+Math.floor(c.a.CHA/15)+' (Tarcza Pomsty)');
  if(selected.has('Czempion')&&shout(a))text=text.replace(/^(Zasięg:[^\n]*)/gm,'$1 + '+Math.floor(c.a.SPT/20)+' (Czempion)');
  if(a.sourceTag==='Ścieżka'&&a.name==='Samotna walka')text+='\nPrzypomnienie: bez sprzymierzeńca w 5 j. +5 szansy ataków podstawowych i +3% krytyka. Warunek i premie rozlicz ręcznie.';
  return text;
 }
 function prepare(a,h,c){if(!has(h,'Ferwor')||!get(h,'fervor')||!/^(?:Wartość leczenia|Leczenie):/m.test(WarcraftAbilityEffects.effective(a,h,c)))return a;return {...a,knightAlly:confirm('Czy leczysz sojusznika (nie siebie)?')};}
 function onCast(a,h,c,p,outcome){if(!active(h))return;const selected=perks(h),isShout=shout(a);
  if(hcc(a)){put(h,'discount-energy',0);put(h,'discount-rage',0);}
  if(selected.has('Ferwor')&&a.knightAlly&&get(h,'fervor'))put(h,'fervor',0);
  if(selected.has('Tarcza Pomsty')){if(a.id===ids.shield)put(h,'shield-time',0);if(a.id===ids.bash)put(h,'shield-damage',0);}
  if(selected.has('Ferwor')){
   const old=uses(h)['knight:spent'];let paid=0;
   for(const item of p.items)if(item.id==='energy')paid+=item.amount;
   const spent=(old?.turn===turn(h)?old.count:0)+paid;
   put(h,'spent',spent);
   if(spent>=6&&uses(h)['knight:fervor-earned']?.turn!==turn(h)){put(h,'fervor');put(h,'fervor-earned');}
  }
  if(outcome!=='success')return;
  if(selected.has('Tarcza Pomsty')){if(a.id===ids.bash)put(h,'shield-time',2);if(a.id===ids.shield)put(h,'shield-damage',2);}
  if(isShout&&selected.has('Dowodzenie')){const r=energy(h);if(r){const before=r.current;r.current=Math.max(before,Math.min(r.maximum,before+1));p.note+=' Dowodzenie: +'+(r.current-before)+' Energii Rycerza.';}}
  if(isShout&&selected.has('Duma Komandora'))p.note+=' Duma Komandora: sojusznicy (nie ty) w 12 j. otrzymują +5 do następnej akcji i +1 Energii — rozlicz na ich kartach.';
  if(selected.has('Czempion')&&books.includes(a.bookId))put(h,'champion');
 }
 function afterCast(a,h,c,result,outcome){if(outcome!=='success'||!has(h,'Heroiczny Cios Krzyżowca')||![ids.hero,ids.crusader].includes(a.id))return;
  if(confirm('Czy zadano obrażenia? (trafienie niezniweczone reakcją)?'+(a.id===ids.crusader?'\nDotyczy obrażeń ataku wzmocnionego Ciosem Krzyżowca, nie samego rzucenia wzmocnienia.':''))){const kind=a.id===ids.hero?'energy':'rage';put(h,'discount-'+kind,get(h,'discount-'+kind)+1);result.note+=' Heroiczny Cios Krzyżowca: koszt następnej próby −1 '+(kind==='energy'?'Energii.':'Gniewu.');}
 }
 function basic(h){if(has(h,'Czempion')&&get(h,'champion')){alert('Czempion: ten atak podstawowy ignoruje 2 punkty Pancerza celu. Premia zużyta przy deklaracji.');put(h,'champion',0);}}
 function charge(h,c){if(has(h,'Szpica')&&confirm('Czy cel Szarży nie sąsiaduje z żadnym z twoich sojuszników?'))return 'Szpica: +'+(1+Math.floor(c.a.CHA/20))+' obrażeń i +3% szansy trafienia krytycznego tej Szarży. Rozlicz ręcznie — bez zmiany profilu ataku.';return '';}
 function apply(h,c){
  if(!active(h))return c;
  const selected=perks(h);
  if(selected.has('Obrońca Królestwa')&&c.handTotals.block>0&&tools.shield(WarcraftWeapons.active(h.hands,h))){
   const bonus=1+Math.floor(c.a.SPT/10);c.handTotals.block+=bonus;c.paladinBlockSource=[c.paladinBlockSource,'Obrońca Królestwa: +'+bonus+' Bloku'].filter(Boolean).join('; ');
  }
  if(selected.has('Czempion')&&get(h,'champion'))for(const a of tools.attacks(c,true))a.damageFormula+=' · Czempion: ignoruje 2 Pancerza celu (zużycie przy deklaracji)';
  return c;
 }
 function finishCombat(h){const out={};if(active(h))for(const k of ['discount-energy','discount-rage','fervor','champion'])if(get(h,k))out['knight:'+k]={turn:1,count:get(h,k)};return out;}
 function decorate(h){const input=document.getElementById('extra-current-knight-energy'),hint=document.getElementById('extra-formula-knight-energy');if(!input||!hint)return;const enabled=active(h);input.disabled=!enabled;hint.textContent=enabled?'Święty Wojownik (str. 58): 5 + ⌊poziom/5⌋'+(has(h,'Czempion')?' + 5 (Czempion)':'')+'; korekta maksimum ołówkiem. Osobno od Gniewu; regeneracja +1 na turę.':'Energia Rycerza — nieaktywna poza ścieżką Rycerza. Zachowano punkty.';hint.classList.toggle('ability-effect-change',enabled);for(const button of input.closest('.resource').querySelectorAll('[data-edit-resource],[data-delete-resource]'))button.hidden=enabled;}
 function effects(h){if(!active(h))return [];const out=[];for(const [k,label]of [['fervor','Ferwor — następne leczenie sojusznika (nie siebie) krótsze o 0,5 tury'],['champion','Czempion — następny atak podstawowy ignoruje 2 Pancerza'],['shield-time','Tarcza Pomsty — Tarcza Światłości krótsza o 0,5 tury'],['shield-damage','Tarcza Pomsty — następne Grzmotnięcie Tarczą +CHA/15 obrażeń']])if(get(h,k)&&(!k.startsWith('shield-')||live(h,k)))out.push({key:'knight:'+k,label,remaining:k.startsWith('shield-')?uses(h)['knight:'+k].turn+2-turn(h):'do użycia'});return out;}
 function markup(h){
  if(!active(h))return '';
  const s=validate(saved(h));
  const esc=x=>String(x).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const option=(id,label,current)=>'<option value="'+id+'"'+(current===id?' selected':'')+'>'+esc(label)+'</option>';
  const bookOptions=books.map(id=>option(id,WarcraftAbilities.bookById[id].name,s.knightBook)).join('');
  const gifts=[0,1].map(i=>{
   const options=firstCircle.map(a=>option(a.id,WarcraftAbilities.bookById[a.bookId].name+' — '+a.name,s.knightGifts[i])).join('');
   return '<label>Darmowa zdolność I kręgu '+(i+1)+'<select data-knight-gift="'+i+'"><option value="">Wybierz…</option>'+options+'</select></label>';
  }).join('');
  return '<section class="path-milestone" id="knightChoices"><h4>Święty Wojownik · wybory Paladyna</h4>'
   +'<label>Księga II kręgu (od poziomu 22 także III)<select data-knight-book><option value="">Wybierz…</option>'+bookOptions+'</select></label>'
   +gifts+'<small class="formula">Osobna Energia Rycerza: 5 + ⌊poziom/5⌋, Czempion +5. Gniew pozostaje bez zmian. Dwie zdolności bez kosztu PU; ich wymagania nadal obowiązują.</small></section>';
 }
 function choice(h,field,value,index){if(!active(h))return;h.pathBonuses||={};h.pathBonuses[key]||={choices:{},attributes:{}};const s=h.pathBonuses[key];if(field==='book'){if(value!==''&&!books.includes(value))return;s.knightBook=value;}else{const next=[...(s.knightGifts||[])];if(value&&next.some((id,i)=>i!==index&&id===value))return;next[index]=value;s.knightGifts=next;}}
 return {active,has,validate,gifts,rights,generalPU,sync,energy,maximum,restore,configure,cost,effective,prepare,onCast,afterCast,basic,charge,apply,effects,finishCombat,decorate,markup,choice,ids};
})();
