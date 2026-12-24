'use strict';
// Szalony Naukowiec (Łowca, str. 84): pula i tabela Przełomowych Ulepszeń (str. 537–539).
// Automatyzacja obejmuje wybór/nauczenie Ulepszenia, limit miejsc, koszt PP,
// aplikację na Zwierzęcego Towarzysza, zdejmowanie Ulepszeń oznaczonych jako zdejmowalne
// oraz stałe zmiany statblocku. Rzut 1d20, czas, materiały i efekty aktywne rozlicza gracz.
const WarcraftBreakthrough=(()=>{
 const pathKey='Łowca|Szalony Naukowiec',stateVersion=1,researchPP=1,researchHours=1;
 const active=h=>!!h&&h.className==='Łowca'&&h.path==='Szalony Naukowiec';
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const has=(h,name)=>active(h)&&WarcraftPaths.has(h,name);
 const petFlag=record=>!!WarcraftCompanions.byId?.[record?.template]?.pet;
 const petType=record=>WarcraftCompanions.byId?.[record?.template]?.pet?.type||'';
 const targets=h=>(h?.companions||[]).filter(r=>petFlag(r));
 const catalog=[
  {id:'p84-u01',roll:1,name:'Mechaniczno Magiczne Ostrza Zagłady',page:537,pp:1,time:'5 min',remove:true,effect:'Ataki i strzały podstawowe Towarzysza liczą modyfikator z INT.'},
  {id:'p84-u02',roll:2,name:'Miotacz Trucizny Śmierci',page:537,pp:1,time:'2 min',remove:true,effect:'Aktywacja 0,5 tury: klątwa w stożku — 1d4+1/20 INT prawdziwych przez 2 tury; 1/godz.'},
  {id:'p84-u03',roll:3,name:'Dramatyczne Operacje na Układzie Nerwowym',page:537,pp:2,time:'3 godz.',remove:false,effect:'+10 do akcji ofensywnych, −5 do reakcji, całkowita odporność na strach.'},
  {id:'p84-u04',roll:4,name:'Generator Wyładowania Zniszczenia',page:537,pp:1,time:'2 min',remove:true,effect:'Aktywacja 0,5 tury: 2d4+4 prawdziwych wokół Towarzysza; Towarzysz 1d4+2; 1/godz.'},
  {id:'p84-u05',roll:5,name:'Antyorganiczna Bomba Unicestwienia i Latających Flaków',page:537,pp:1,time:'10 min',remove:true,effect:'Aktywacja: Towarzysz 4d6+6, cele w obszarze (5) 3d6+4; Ulepszenie znika; 1/godz.'},
  {id:'p84-u06',roll:6,name:'Mega Osłona chroniąca przed Zagładą',page:537,pp:1,time:'5 min',remove:true,effect:'Aktywacja: osłona 2d6+1/10 INT Życia na 3 tury; 1/godz.'},
  {id:'p84-u07',roll:7,name:'Turbo Silnik Ostatecznej Prędkości',page:537,pp:1,time:'5 min',remove:true,effect:'Aktywacja: darmowy Bieg lub Szarża w turze; Szarża +1d4 obrażeń; 1/godz.'},
  {id:'p84-u08',roll:8,name:'Pełne Opancerzenie Ciężkiego Metalu',page:537,pp:1,time:'5 min',remove:true,effect:'+1 Pancerza, −4 maksymalnej Kondycji Towarzysza.'},
  {id:'p84-u09',roll:9,name:'Dozownik niestabilnych i bardzo niebezpiecznych Stymulantów',page:537,pp:1,time:'2 min',remove:true,effect:'Aktywacja: powtarzanie akcji jednego typu i +10% krytyka; klątwa 1d4+1 przez 2 tury; 1/godz.'},
  {id:'p84-u10',roll:10,name:'Mutagen: Odrażające Macki',page:538,pp:2,time:'1 godz.',remove:false,mutagen:true,effect:'−4 maks. Życia; darmowy atak mackami 1d6+2, −10, 3 j.; Łowca +5+1/10 INT do Zastraszania.',max:1},
  {id:'p84-u11',roll:11,name:'Mutagen: Przerost taki, że aż skóra pęka',page:538,pp:2,time:'1 godz.',remove:false,mutagen:true,effect:'Rozmiar duży, +1+1/10 INT Życia, −1 Pancerza; drugi raz: bardzo duży, łącznie 2+1/5 INT Życia, zasięg +1,5/+2, ruch −1/−1/−1.',max:2},
  {id:'p84-u12',roll:12,name:'Operacja – Hybrydyzacja',page:538,pp:2,time:'3 godz.',remove:false,effect:'Wybierz inny typ: ofensywny +2 Życia/+1 Kondycji; defensywny +4 Życia; przebiegły ruch +1/+1/+3. Dodatkowe ataki/strzały — ręcznie.',max:2,choice:'type'},
  {id:'p84-u13',roll:13,name:'Mutagen: Zombestia',page:538,pp:2,time:'1 godz.',remove:false,mutagen:true,effect:'+3 Życia; Towarzysz liczy się jako Nieumarły; wskrzeszenie za 1 PP; leczenie otrzymywane −2.'},
  {id:'p84-u14',roll:14,name:'Mutagen: Podatność Tkanek',page:538,pp:2,time:'1 godz.',remove:false,mutagen:true,effect:'−2 maks. Życia; limit Przełomowych Ulepszeń Towarzysza +3.'},
  {id:'p84-u15',roll:15,name:'Celownik Ostatecznego Trafiania, Mocarnego Celowania',page:539,pp:1,time:'2 min',remove:true,effect:'Aktywacja: preferowany cel na 3 tury; darmowe Celowanie +10+1/10 INT; 1/godz.'},
  {id:'p84-u16',roll:16,name:'Ognista Boom-zuka',page:539,pp:1,time:'2 min',remove:true,effect:'Aktywacja: 3 pociski, szansa 60+poziom, 1d8+1/15 INT ognia; 1/godz.'},
  {id:'p84-u17',roll:17,name:'Mutagen: Obślizgłe cielsko',page:539,pp:2,time:'1 godz.',remove:false,mutagen:true,effect:'Spowolnienie (1,1) wokół Towarzysza; +1 Odporności na magię.'},
  {id:'p84-u18',roll:18,name:'Matryca Giga Wzmocnienia Sojuszników',page:539,pp:1,time:'2 min',remove:true,effect:'Aktywacja: sojusznicy w 10 j. +10 do akcji ofensywnych, krytyczne porażki bez dodatkowych efektów; do końca kolejnej tury.'},
  {id:'p84-u19',roll:19,name:'Operacja - Implantacja kolca jadowego',page:539,pp:2,time:'1 godz.',remove:false,effect:'0,5 tury: 1d4+1 prawdziwych i klątwa 1 przez 2 tury; po ataku/paradzie 01–15 następne użycie darmowe.'},
  {id:'p84-u20',roll:20,name:'Wzmocnienie - doczepiany ogon',page:539,pp:1,time:'2 min',remove:true,effect:'+1 reakcja, +5 Parady, −5 Uniku; można odrzucić ogon, by uniknąć ataków okazji.'}
 ];
 const byId=Object.fromEntries(catalog.map(e=>[e.id,e]));
 function fresh(){return {version:stateVersion,learned:[],applied:[],mutagenRefundClaimed:false};}
 function validate(raw){const s=fresh(),learned=new Set(),applied=new Set();s.mutagenRefundClaimed=raw?.mutagenRefundClaimed===true;for(const id of Array.isArray(raw?.learned)?raw.learned:[])if(byId[id])learned.add(id);s.learned=[...learned];
  for(const a of Array.isArray(raw?.applied)?raw.applied:[]){const spec=byId[a?.id],companionId=typeof a?.companionId==='string'?a.companionId.slice(0,100):'';if(!spec||!companionId)continue;const count=Math.max(1,Math.min(spec.max||1,Math.floor(Number(a.count)||1))),types=[...new Set((Array.isArray(a.types)?a.types:[]).filter(t=>['offensive','defensive','cunning'].includes(t)))].slice(0,2),key=companionId+'|'+spec.id;if(applied.has(key))continue;applied.add(key);s.applied.push({id:spec.id,companionId,count,...(types.length?{types}:{})});}
  return s;}
 function saved(h){return validate(h?.breakthrough);}
 function slots(spec,count){if(spec.id==='p84-u12')return count<=1?2:3;return count;}
 function costFor(h,companionId){const s=saved(h);let total=0;for(const a of s.applied)if(a.companionId===companionId){const spec=byId[a.id];total+=slots(spec,a.count||1);}return total;}
 function companionLimitBonus(h,companionId){const pets=new Set(targets(h).map(r=>r.id));return saved(h).applied.some(a=>a.id==='p84-u14'&&pets.has(a.companionId)&&(!companionId||a.companionId===companionId))?3:0;}
 function baseLimit(h,c){return typeof WarcraftSzalonyNaukowiec!=='undefined'?WarcraftSzalonyNaukowiec.baseUpgradeLimit(h,c):Math.floor((Number(c?.a?.INT)||0)/20)+Math.floor((Number(h?.level)||1)/2);}
 function limit(h,c){return baseLimit(h,c);}
 function companionLimit(h,c,companionId){if(typeof WarcraftSzalonyNaukowiec!=='undefined')return WarcraftSzalonyNaukowiec.baseCompanionLimit(h)+companionLimitBonus(h,companionId);return 2+Math.floor((Number(h?.level)||1)/5)+companionLimitBonus(h,companionId);}
 function mutagenIds(h){return has(h,'Eksperymenty biologiczne')?catalog.filter(e=>e.mutagen).map(e=>e.id):[];}
 function knows(h,id){return saved(h).learned.includes(id)||mutagenIds(h).includes(id);}
 function known(h){const ids=new Set([...saved(h).learned,...mutagenIds(h)]);return catalog.filter(e=>ids.has(e.id));}
 function applied(h,companionId){return saved(h).applied.filter(a=>a.companionId===companionId).map(a=>({...a,spec:byId[a.id]})).filter(a=>a.spec);}
 function prep(h){return Math.max(0,Math.floor(Number(h?.current?.preparation)||0));}
 function canResearch(h,c){return typeof WarcraftSzalonyNaukowiec!=='undefined'?WarcraftSzalonyNaukowiec.canResearch(h,c):(Number(c?.a?.INT)||0)>=30;}
 function learnBlock(h,c,id,random=false){
  if(!active(h)||!has(h,'Nieoczekiwane modyfikacje'))return 'Przełomowe Ulepszenia: brak perku „Nieoczekiwane modyfikacje”.';
  if(!canResearch(h,c))return 'Opracowanie Przełomowego Ulepszenia wymaga INT ≥ 30.';
  const s=saved(h),available=catalog.filter(e=>!knows(h,e.id));
  if(!available.length)return 'Wszystkie Przełomowe Ulepszenia są już znane.';
  if(s.learned.length>=limit(h,c))return 'Limit opracowanych Ulepszeń: '+s.learned.length+'/'+limit(h,c)+'. Zwiększ INT lub poziom.';
  if(!random){const spec=byId[id];if(!spec||knows(h,spec.id))return 'To Ulepszenie jest już opracowane.';}
  if(prep(h)<researchPP)return 'Brak '+researchPP+' PP na opracowanie (masz '+prep(h)+').';
  return '';
 }
 function learn(h,c,id,{random=false,confirmed=false}={}){
  if(!active(h)||!has(h,'Nieoczekiwane modyfikacje'))return {ok:false,note:'Przełomowe Ulepszenia: brak perku „Nieoczekiwane modyfikacje”.'};
  if(confirmed!==true)return {ok:false,note:'Opracowanie wymaga potwierdzenia.'};
  const blocked=learnBlock(h,c,id,random);if(blocked)return {ok:false,note:blocked};
  const s=saved(h),available=catalog.filter(e=>!knows(h,e.id));
  const spec=random?available[Math.floor(Math.random()*available.length)]:byId[id];
  h.current.preparation=prep(h)-researchPP;
  h.breakthrough=validate({...s,learned:[...s.learned,spec.id]});
  return {ok:true,id:spec.id,note:'Opracowano „'+spec.name+'”'+(random?' (wynik 1d20: '+spec.roll+')':'')+'. Pobrano '+researchPP+' PP; '+researchHours+' godz. i materiały rozlicz ręcznie.'};
 }
 function claimMutagenRefund(h){
  if(!active(h)||!has(h,'Eksperymenty biologiczne'))return {ok:false,note:'Brak perku „Eksperymenty biologiczne”.'};
  const s=saved(h);
  if(s.mutagenRefundClaimed)return {ok:false,note:'Zwrot PU za wcześniej znane Mutageny został już odebrany.'};
  const count=s.learned.filter(id=>byId[id]?.mutagen).length;
  if(!count)return {ok:false,note:'Brak wcześniej opracowanych Mutagenów do zwrotu.'};
  h.current.preparation=prep(h)+count;
  h.breakthrough=validate({...s,mutagenRefundClaimed:true});
  return {ok:true,count,note:'Eksperymenty biologiczne: zwrócono '+count+' PU za wcześniej znane Mutageny.'};
 }
 function applyBlock(h,c,companionId,id,choice={}){
  if(!active(h)||!has(h,'Nieoczekiwane modyfikacje'))return 'Brak dostępu do Przełomowych Ulepszeń.';
  const s=saved(h),spec=byId[id],record=(h.companions||[]).find(r=>r.id===companionId);
  if(!spec)return 'Nieznane Przełomowe Ulepszenie.';
  if(!knows(h,id))return 'Najpierw opracuj to Ulepszenie z puli.';
  if(!record||!petFlag(record))return 'Wybierz żywego Zwierzęcego Towarzysza.';
  const existing=applied(h,companionId).find(a=>a.id===id),count=(existing?.count||0)+1,max=spec.max||1;
  if(count>max)return 'To Ulepszenie można zastosować u Towarzysza najwyżej '+max+' raz(y).';
  const slotsNeeded=slots(spec,count)-(existing?slots(spec,existing.count||1):0),current=costFor(h,companionId),limitValue=companionLimit(h,c,companionId);
  if(current+slotsNeeded>limitValue)return 'Limit Ulepszeń Towarzysza: '+current+'/'+limitValue+'. To zajęcie wymaga '+slotsNeeded+' miejsc.';
  if(prep(h)<spec.pp)return 'Brak '+spec.pp+' PP na wytworzenie (masz '+prep(h)+').';
  if(spec.choice==='type'){
   const type=choice.type,own=petType(record),used=existing?.types||[];
   if(!['offensive','defensive','cunning'].includes(type))return 'Wybierz typ Hybrydyzacji.';
   if(type===own||used.includes(type))return 'Hybrydyzacja musi użyć innego, brakującego typu niż okaz Towarzysza i wcześniejszy wybór.';
  }
  return '';
 }
 function apply(h,c,companionId,id,choice={}){
  const blocked=applyBlock(h,c,companionId,id,choice);if(blocked)return {ok:false,note:blocked};
  const s=saved(h),spec=byId[id],record=(h.companions||[]).find(r=>r.id===companionId),existing=applied(h,companionId).find(a=>a.id===id);
  let types=[];
  if(spec.choice==='type')types=[...(existing?.types||[]),choice.type];
  h.current.preparation=prep(h)-spec.pp;
  const next=s.applied.filter(a=>!(a.companionId===companionId&&a.id===id));
  next.push({id,companionId,count:(existing?.count||0)+1,...(types.length?{types}:{})});
  h.breakthrough=validate({...s,applied:next});
  return {ok:true,note:'Zaaplikowano „'+spec.name+'” na Towarzysza. Pobrano '+spec.pp+' PP; '+spec.time+' i materiały rozlicz ręcznie.'+(spec.remove?' Ulepszenie można zdjąć.':' Ulepszenie jest stałe.')};
 }
 function remove(h,companionId,id){
  if(!active(h))return {ok:false,note:'Brak dostępu do Przełomowych Ulepszeń.'};
  const spec=byId[id],s=saved(h),entry=s.applied.find(a=>a.companionId===companionId&&a.id===id);
  if(!entry)return {ok:false,note:'To Ulepszenie nie jest zastosowane u wybranego Towarzysza.'};
  if(!spec?.remove)return {ok:false,note:'Tego Ulepszenia nie można zdjąć z Towarzysza.'};
  h.breakthrough=validate({...s,applied:s.applied.filter(a=>!(a.companionId===companionId&&a.id===id))});
  return {ok:true,note:'Zdjęto „'+spec.name+'” z Towarzysza. PP i materiały nie wracają.'};
 }
 function applyPetStats(h,c,record,out){
  if(!active(h)||!petFlag(record)||!out?.stats)return;
  const stats=out.stats,notes=out.notes||(out.notes=[]),apps=applied(h,record.id),hasId=id=>apps.some(a=>a.id===id),entry=id=>apps.find(a=>a.id===id);
  if(hasId('p84-u01')){out.damage=String(out.damage||'').replace(/\bCHA\b/g,'INT');out.rangedDamage=String(out.rangedDamage||'').replace(/\bCHA\b/g,'INT');notes.push('Ostrza Zagłady: ataki i strzały podstawowe liczą modyfikator z INT.');}
  if(hasId('p84-u03')){stats.chance=(Number(stats.chance)||0)+10;if(out.rangedDamage)stats.rangedChance=(Number(stats.rangedChance)||0)+10;notes.push('Dramatyczne Operacje: +10 do akcji ofensywnych, −5 do reakcji, odporność na strach.');}
  if(hasId('p84-u08')){stats.armor=(Number(stats.armor)||0)+1;stats.stamina=Math.max(0,(Number(stats.stamina)||0)-4);notes.push('Pełne Opancerzenie: +1 Pancerza, −4 maks. Kondycji.');}
  if(hasId('p84-u10')){stats.hp=Math.max(0,(Number(stats.hp)||0)-4);notes.push('Odrażające Macki: −4 maks. Życia; atak mackami 1d6+2, −10, 3 j.; +5+1/10 INT do Zastraszania Łowcy.');}
  if(hasId('p84-u11')){const n=entry('p84-u11').count||1,hp=n>=2?2+Math.floor((Number(c?.a?.INT)||0)/5):1+Math.floor((Number(c?.a?.INT)||0)/10);stats.hp=(Number(stats.hp)||0)+hp;stats.armor=Math.max(0,(Number(stats.armor)||0)-1);if(n>=2){if(stats.move)stats.move=Math.max(0,stats.move-1);if(stats.charge)stats.charge=Math.max(0,stats.charge-1);if(stats.run)stats.run=Math.max(0,stats.run-1);}notes.push('Przerost: rozmiar '+(n>=2?'bardzo duży':'duży')+', +'+hp+' Życia, −1 Pancerza'+(n>=2?'; zasięg ataku +1,5 j., strzału +2 j., ruch −1/−1/−1':'')+'.');}
  if(hasId('p84-u12')){const e=entry('p84-u12'),types=e.types||[];if(types.includes('offensive')){stats.hp=(Number(stats.hp)||0)+2;stats.stamina=(Number(stats.stamina)||0)+1;}if(types.includes('defensive'))stats.hp=(Number(stats.hp)||0)+4;if(types.includes('cunning')){if(stats.move)stats.move+=1;if(stats.charge)stats.charge+=1;if(stats.run)stats.run+=3;}notes.push('Hybrydyzacja ('+(e.count||1)+'×): typy '+types.map(t=>({offensive:'ofensywny',defensive:'defensywny',cunning:'przebiegły'}[t])).join(', ')+'; dodatkowe ataki/strzały i zdolności typu rozlicz ręcznie.');}
  if(hasId('p84-u13')){stats.hp=(Number(stats.hp)||0)+3;notes.push('Zombestia: +3 Życia, Nieumarły, wskrzeszenie za 1 PP, leczenie otrzymywane −2.');}
  if(hasId('p84-u14')){stats.hp=Math.max(0,(Number(stats.hp)||0)-2);notes.push('Podatność Tkanek: −2 Życia, limit Ulepszeń Towarzysza +3.');}
  if(hasId('p84-u17')){stats.resist=(Number(stats.resist)||0)+1;notes.push('Obślizgłe cielsko: spowolnienie (1,1) wokół, +1 Odporności na magię.');}
  if(hasId('p84-u20')){stats.reactions=(Number(stats.reactions)||0)+1;notes.push('Doczepiany ogon: +1 reakcja, +5 Parady, −5 Uniku; można odrzucić ogon.');}
  if(has(h,'Mechanika doskonała')){const removable=apps.filter(a=>byId[a.id]?.remove).length;if(removable>=4){stats.armor=(Number(stats.armor)||0)+1;stats.hp=(Number(stats.hp)||0)+3;out.damageBonus=(Number(out.damageBonus)||0)+1;notes.push('Mechanika doskonała: 4+ zdejmowalne Ulepszenia — +1 Pancerza, +1 obrażeń, +3 Życia.');}}
 }
 function applyPetSkills(h,c,record,out){
  if(!active(h)||!petFlag(record)||!out?.skillChances)return;
  const apps=applied(h,record.id),hasId=id=>apps.some(a=>a.id===id),skills=out.skillChances;
  if(hasId('p84-u03'))for(const id of ['dodge','parry','endurance'])if(Number.isFinite(skills[id]))skills[id]-=5;
  if(hasId('p84-u20')){if(Number.isFinite(skills.parry))skills.parry+=5;if(Number.isFinite(skills.dodge))skills.dodge-=5;}
 }
 let api=null;
 function render(panel,h,c){
  if(!active(h))return;
  const s=saved(h),knownList=known(h),available=catalog.filter(e=>!knows(h,e.id)),limitValue=limit(h,c),appliedLimit=companionLimit(h,c),prepValue=prep(h),pets=targets(h),research=canResearch(h,c),mutagenCount=s.learned.filter(id=>byId[id]?.mutagen).length,mutagenNote=has(h,'Eksperymenty biologiczne')?'Eksperymenty biologiczne: wszystkie Mutageny są znane bez opracowania.':'',researchNote=research?'':' Wymagana INT ≥ 30 do opracowania nowych Ulepszeń.',statusId='breakthroughStatus',rollReason=learnBlock(h,c,'',true);
  let out='<p class="muted">Pula Przełomowych Ulepszeń: znane <b>'+knownList.length+'</b>, opracowane <b>'+s.learned.length+'/'+limitValue+'</b>; u Towarzysza limit <b>'+appliedLimit+'</b>. Opracowanie: <b>'+researchPP+' PP</b> i 1 godzina. Aplikacja pobiera PP z tabeli; czas i materiały rozliczasz ręcznie. Ulepszenia działają na Zwierzęcego Towarzysza. Rzut 1d20 możesz rozliczyć przyciskiem losowania albo wybrać wiersz z tabeli.'+(mutagenNote?' '+mutagenNote:'')+researchNote+'</p>';
  out+='<div class="cooldown-event-controls"><label>PP: <b>'+prepValue+'</b> <small class="muted">opracowanie '+researchPP+' PP · aplikacja według tabeli</small></label><button type="button" data-breakthrough-roll="1"'+(rollReason?' aria-disabled="true" title="'+esc(rollReason)+'"':'')+'>Losuj 1d20 — opracuj ('+researchPP+' PP)</button>'+(has(h,'Eksperymenty biologiczne')&&!s.mutagenRefundClaimed&&mutagenCount?' <button type="button" data-breakthrough-mutagen-refund="1">Odbierz +'+mutagenCount+' PU za znane Mutageny</button>':'')+'</div>';
  if(!pets.length)out+='<p class="muted">Brak Zwierzęcego Towarzysza. Najpierw przywołaj go w zakładce Towarzysze; Ulepszenia można opracować wcześniej.</p>';
  out+='<details open><summary>Poznane Ulepszenia ('+knownList.length+')</summary>';
  if(!knownList.length)out+='<p class="muted">Brak opracowanych Ulepszeń. Wybierz wiersz z tabeli poniżej lub użyj losowania 1d20.</p>';
  for(const spec of knownList){out+='<article class="breakthrough-row" data-breakthrough-known="'+esc(spec.id)+'"><h4>'+spec.roll+'. '+esc(spec.name)+' <small class="muted">· '+spec.pp+' PP · '+esc(spec.time)+' · '+(spec.remove?'zdejmowalne':'stałe')+'</small></h4><p>'+esc(spec.effect)+'</p>';
   for(const r of pets){const current=applied(h,r.id).find(a=>a.id===spec.id),count=current?.count||0,max=spec.max||1,used=current?.types||[],own=petType(r);
    out+='<div class="breakthrough-target"><b>'+esc(r.name||WarcraftCompanions.byId[r.template]?.name||'Towarzysz')+'</b> <small class="muted">zajęte '+costFor(h,r.id)+'/'+companionLimit(h,c,r.id)+'</small>';
    if(count)out+=' <span class="valid ability-source-tag">zastosowane'+(count>1?' ×'+count:'')+'</span>';
    if(count<max){let choices=null;if(spec.choice==='type'){choices=['offensive','defensive','cunning'].filter(t=>t!==own&&!used.includes(t));out+=' <label>Typ <select data-breakthrough-type="'+esc(spec.id)+'">'+choices.map(t=>'<option value="'+t+'">'+({offensive:'ofensywny',defensive:'defensywny',cunning:'przebiegły'}[t])+'</option>').join('')+'</select></label>';}
     const applyReason=applyBlock(h,c,r.id,spec.id,{type:choices?.[0]});out+=' <button type="button" data-breakthrough-apply="'+esc(spec.id)+'" data-breakthrough-companion="'+esc(r.id)+'"'+(applyReason?' aria-disabled="true" title="'+esc(applyReason)+'"':'')+'>Zaaplikuj ('+spec.pp+' PP, '+esc(spec.time)+')</button>';
    }
    if(count&&spec.remove)out+=' <button type="button" data-breakthrough-remove="'+esc(spec.id)+'" data-breakthrough-companion="'+esc(r.id)+'">Zdejmij</button>';
    out+='</div>';
   }
   out+='</article>';
  }
  out+='</details>';
  if(pets.length&&s.applied.length){out+='<details><summary>Zastosowane u Towarzyszy</summary>';for(const r of pets){const list=applied(h,r.id);if(!list.length)continue;out+='<p><b>'+esc(r.name||WarcraftCompanions.byId[r.template]?.name||'Towarzysz')+'</b> · '+costFor(h,r.id)+'/'+companionLimit(h,c,r.id)+' miejsc: '+list.map(a=>esc(a.spec.name)+(a.count>1?' ×'+a.count:'')+(a.types?.length?' ('+a.types.join('/')+')':'')).join('; ')+'</p>';}out+='</details>';}
  out+='<details><summary>Tabela Ulepszeń do opracowania ('+available.length+')</summary><div class="breakthrough-pool">';
  for(const spec of available){const learnReason=learnBlock(h,c,spec.id);out+='<article class="breakthrough-row"><h4>'+spec.roll+'. '+esc(spec.name)+' <small class="muted">· '+spec.pp+' PP · '+esc(spec.time)+' · '+(spec.remove?'zdejmowalne':'stałe')+'</small></h4><p>'+esc(spec.effect)+'</p><button type="button" data-breakthrough-learn="'+esc(spec.id)+'"'+(learnReason?' aria-disabled="true" title="'+esc(learnReason)+'"':'')+'>Opracuj ('+researchPP+' PP)</button> <a href="#podrecznik-'+spec.page+'" data-handbook-page="'+spec.page+'">Podręcznik · str. '+spec.page+'</a></article>';}
  out+='</div></details><p id="'+statusId+'" class="formula" role="status"></p>';
  panel.innerHTML=out;
  const live=()=>{const currentHero=api?.hero?api.hero():h,currentCalc=api?.calculate?api.calculate(currentHero):c;return [currentHero,currentCalc];};
  const show=message=>{const status=document.getElementById(statusId);if(status)status.textContent=message;};
  const finish=result=>{if(!result)return;if(result.ok&&api){api.update();api.save();}show(result.note);};
  for(const button of panel.querySelectorAll('[data-breakthrough-roll]'))button.onclick=()=>{const [heroNow,calcNow]=live(),blocked=learnBlock(heroNow,calcNow,'',true);if(blocked){show(blocked);return;}if(!confirm('Opracować losowe Przełomowe Ulepszenie? Pobrać '+researchPP+' PP; 1 godzinę rozlicz ręcznie.'))return;finish(learn(heroNow,calcNow,'',{random:true,confirmed:true}));};
  for(const button of panel.querySelectorAll('[data-breakthrough-mutagen-refund]'))button.onclick=()=>{if(!confirm('Odebrać zwrot PU za Mutageny znane przed wyborem „Eksperymentów biologicznych”?'))return;finish(claimMutagenRefund(h));};
  for(const button of panel.querySelectorAll('[data-breakthrough-learn]'))button.onclick=()=>{const [heroNow,calcNow]=live(),id=button.dataset.breakthroughLearn,blocked=learnBlock(heroNow,calcNow,id);if(blocked){show(blocked);return;}if(!confirm('Opracować „'+byId[id].name+'”? Pobrać '+researchPP+' PP; 1 godzinę rozlicz ręcznie.'))return;finish(learn(heroNow,calcNow,id,{confirmed:true}));};
  for(const button of panel.querySelectorAll('[data-breakthrough-apply]'))button.onclick=()=>{const [heroNow,calcNow]=live(),spec=byId[button.dataset.breakthroughApply],type=button.closest('.breakthrough-target')?.querySelector('[data-breakthrough-type="'+CSS.escape(spec.id)+'"]')?.value,blocked=applyBlock(heroNow,calcNow,button.dataset.breakthroughCompanion,spec.id,{type});if(blocked){show(blocked);return;}if(!confirm('Zaaplikować „'+spec.name+'” na Towarzysza? Pobrać '+spec.pp+' PP; '+spec.time+' i materiały rozlicz ręcznie.'))return;finish(apply(heroNow,calcNow,button.dataset.breakthroughCompanion,spec.id,{type}));};
  for(const button of panel.querySelectorAll('[data-breakthrough-remove]'))button.onclick=()=>{const spec=byId[button.dataset.breakthroughRemove];if(!confirm('Zdjąć „'+spec.name+'” z Towarzysza? PP i materiały nie wracają.'))return;finish(remove(h,button.dataset.breakthroughCompanion,spec.id));};
 }
 function init(options){api=options;}
 return {key:pathKey,catalog,byId,fresh,validate,active,saved,targets,knows,mutagenIds,known,applied,limit,companionLimit,companionLimitBonus,canResearch,costFor,learnBlock,learn,claimMutagenRefund,applyBlock,apply,remove,applyPetStats,applyPetSkills,render,init};
})();
