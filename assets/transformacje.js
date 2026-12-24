'use strict';
// Jawne profile: str. 24, 128–129, 133, 321–323, 332, 445–446, 524.
const WarcraftTransformations=(()=>{
 const A=WarcraftAbilities,n=A.norm;
 const profiles={
  'Forma Kota':{animal:true,exit:'0,5 tury',damage:'1d10+1/15 AGY',move:[0,0,1]},
  'Forma Niedźwiedzia':{animal:true,exit:'0,5 tury',hp:2,armor:2,damage:'1d6+1/15 STR',move:[-1,1,1]},
  'Forma Wrony':{animal:true,exit:'0,5 tury',damage:'1d4+1/20 AGY',move:[-1,0,0],air:[0,0,1],note:'Lot: zasięg Biegu +1; Kondycja za lot według opisu (ręcznie). Rozmiar: połowa bazowego.'},
  'Forma Jelenia':{animal:true,exit:'0,5 tury',damage:'1d6+1/20 STA',travel:true,size:'large',load:4,note:'Szarża: +1d4+1/10 AGY. Jeździec, juki i skutki powrotu według opisu.'},
  'Forma Morsa':{animal:true,exit:'1 tura',armor:1,damage:'brak',move:[-1,-2,-3],water:[2,3,5]},
  'Duch Wilka':{exit:'0,5 tury',damage:'1d8+1/20 INT+1/20 SPT',fixed:[5,7,12],duration:100,note:'10 minut = 100 tur; przedłużenie za 6 Energii rozlicz ręcznie. Darmowy Ruch w turze wejścia.'},
  'Forma Żaby':{animal:true,exit:'1 tura',hp:5,damage:'1d6+1+1/20 STR',move:[-1,-1,-1],size:'large',skills:{endurance:10},note:'Język, połknięcie, premie przeciw małym celom i leczenie rozlicz według opisu.'},
  'Forma Krokoliszka':{animal:true,exit:'1 tura',hp:4,damage:'2d6+1/8 STR',second:'1d8+1/10 STR',move:[-1,-1,-1],water:[0,2,3],size:'large',skills:{endurance:10},note:'Szczęki: −30 trafienia na lądzie, −15 z wody, bez kary z wody i Ukrycia. Ogon: zasięg 2,5 j. Dzikość ze szczękami: −40/−20/0.'},
  'Forma Wilka':{exit:'0,5 tury',equipment:true,crit:3,move:[0,1,1],damage:'1d6+1/20 AGY',unarmed:true},
  'Forma Drzewca':{exit:'1 tura',hp:2,armor:1,damage:'1d6+1/20 SPT',move:[-1,-1,-1]},
  'Forma Diabłozaura':{animal:true,hp:30,armor:4,damage:'1d12+1d4+1/15 STR+1/10 STA',move:[-1,-2,-2],skills:{dodge:-15,parry:-15},upkeep:{energy:1,stamina:3},note:'Rozmiar 3×3. Powrót: podręcznik nie określa czasu — ustal z MG. −15 do wszystkich reakcji poza Blokiem; inne testy reakcji rozlicz z tą karą, bez obniżania zwykłych akcji.'},
   'Forma Ognistej Wiwerny':{animal:true,hp:4,armor:3,damage:'1d10+1/15 AGY+1/15 INT',move:[1,1,3],skills:{concentration:20,endurance:10},upkeep:{energy:1},upkeepPhase:'end',note:'Rozmiar 3×3. Powrót: podręcznik nie określa czasu — ustal z MG. Odporność na Spętanie; aura i lot według str. 524.'}
 };
 function is(a){return !!a&&(a.types?.some(t=>n(t)==='transformacja')||/typ:\s*transformacja/i.test(a.text)||a.sourceTag==='Rasowe'&&a.name==='Forma Wilka');}
 function resolve(h,id=h.transformation?.id){return A.byId[id]||WarcraftSourceAbilities.owned(h).find(a=>a.id===id);}
 function validate(raw){return raw&&typeof raw.id==='string'&&raw.id.length<300?{id:raw.id,turn:Math.max(1,Math.min(1000000,Math.floor(Number(raw.turn)||1)))}:null;}
 function current(h){const saved=validate(h.transformation);if(!saved||typeof h.current?.hp==='number'&&h.current.hp<=0)return null;const a=resolve(h,saved.id);if(!is(a))return null;
  if(A.byId[a.id]){if(!A.access(h).allowed[a.bookId]?.includes(a.circle))return null;const paid=h.abilityState?.purchases?.includes(a.id)||WarcraftBookPools.allocate(h).active.has(a.id),gift=WarcraftPathBonuses.grants(h).includes(a.id);if(!a.free&&!paid&&!gift)return null;}
  if(a.name==='Duch Wilka'&&(h.castingTurns?.turn||1)-saved.turn>=100)return null;
  return a;
 }
 function profile(h){const a=current(h);if(!a)return null;const p={...profiles[a.name],name:a.name,page:a.page,id:a.id};
  const perks=WarcraftPaths.perks(h),has=name=>perks.some(p=>p.name===name),owned=id=>A.access(h).allowed[A.byId[id]?.bookId]?.includes(A.byId[id]?.circle)&&(h.abilityState?.purchases?.includes(id)||WarcraftBookPools.allocate(h).active.has(id));
  if(owned('druid-feral:3:jednosc-z-natura')){if(a.name==='Forma Niedźwiedzia')Object.assign(p,{hp:5,armor:3,damage:'1d10+1/10 STR'});if(a.name==='Forma Kota')p.catUnity=true;}
  if(a.name==='Duch Wilka'&&h.className==='Szaman'&&h.path==='Stróż Duchów Dziczy')p.animal=true;
  if(a.name==='Forma Drzewca'){if(has('Szybkie ukorzenienie'))Object.assign(p,{exit:'0,5 tury',move:[0,0,0]});if(has('Forma Pradrzewca'))Object.assign(p,{hp:12,damage:'1d8+1/15 SPT',fixed:[2,4,6],size:'large'});}
  if(h.className==='Druid'&&h.path==='Dinomanta'&&h.level>=2){if(a.name==='Forma Morsa')p.damage='1d8+1/10 STA';if(a.name==='Forma Wrony')p.skills={dodge:10};if(a.name==='Forma Jelenia')p.load=6;}
  if(h.environment==='water'&&p.water)p.move=p.water;if(h.environment==='air'&&p.air)p.move=p.air;
  if(a.name==='Forma Krokoliszka')p.skills={...p.skills,dodge:h.environment==='water'?5:-10};
  return p;
 }
 function calculationHero(h){const p=profile(h);if(!p||p.equipment)return h;return {...h,hands:WarcraftWeapons.fresh(),armorPieces:WarcraftEquipment.fresh()};}
 function effective(a,h,text){if(!is(a))return text;const returning=current(h)?.id===a.id,p=returning?profile(h):profiles[a.name];if(!returning){if(a.name==='Forma Wilka')return text+'\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne';if(a.name==='Forma Drzewca')return text+'\nCzas rzucania: '+(WarcraftPaths.perks(h).some(p=>p.name==='Szybkie ukorzenienie')?'0,5 tury':'1 tura')+'\nKoszt: brak\nSzansa: pewne';return text;}
  const time=p?.exit||'według ustalenia z MG';return text.replace(/Czas rzucania:\s*[^;\]\n]+/gi,'').replace(/Koszt:\s*[^;\]\n]+/gi,'')+'\nPowrót do postaci bazowej: akcja „Inne”.\nCzas rzucania: '+time+'\nKoszt: brak';
 }
 function variant(a,h){if(!is(a))return a;const returning=current(h)?.id===a.id;return returning?{...a,castCost:'brak'}:a.name==='Forma Wilka'||a.name==='Forma Drzewca'?{...a,castCost:'brak'}:a.name==='Forma Diabłozaura'||a.name==='Forma Ognistej Wiwerny'?{...a,castCost:'brak'}:a;}
 function restriction(a,h){const p=profile(h);if(!p||is(a)||p.equipment||p.name==='Forma Drzewca')return '';
   const perks=WarcraftPaths.perks(h),has=name=>perks.some(p=>p.name===name);
   if(h.className==='Wojownik'&&h.path==='Dziki Barbarzyńca'&&p.animal){if(a.types?.some(t=>['komenda','okrzyk','stan'].includes(n(t)))||a.kind==='pasywna')return '';if(has('Bohater Ostępów')&&['Heroiczny Cios','Heroiczny Skok'].includes(a.name))return '';}
  if(a.id==='mage-arcane:1:blysk'&&has('Migoczący na horyzoncie'))return '';
  if(n(a.name)==='orzezwienie'&&(WarcraftTalents.selected(h,5)?.name==='Naturalna korelacja'||has('Duchowe Orzeźwienie')))return '';
  if(a.bookId==='mage-fire'&&has('Dziki Duch'))return '';
  if(has('Totemiczna Wola')&&a.types?.some(t=>n(t)==='przywolanie')&&/totem/i.test(a.name))return '';
  if(['Forma Wrony','Forma Morsa','Forma Jelenia','Duch Wilka'].includes(p.name))return p.name+': nie można używać tej zdolności w tej formie (według opisu).';
  if(a.bookId==='druid-feral'||a.types?.some(t=>n(t)==='inne'))return '';
  if(h.path==='Stróż Duchów Dziczy'&&['Forma Kota','Forma Niedźwiedzia'].includes(p.name)&&a.bookId?.startsWith('shaman-')&&a.types?.some(t=>['uderzenie','wzmocnienie ataku','wzmocnienie'].includes(n(t))))return '';
  return p.name+': dostępne są tylko zdolności dozwolone w opisie formy.';
 }
 function apply(h,c){const p=profile(h);if(!p)return c;const source=p.name+' (str. '+p.page+(p.name==='Forma Drzewca'||p.name==='Forma Ognistej Wiwerny'?', 524':'')+')';c.transformation={...p,source};c.transformationSources={};
  for(const [key,value]of Object.entries({hp:p.hp,crit:p.crit,load:p.load}))if(value){c.stats[key]+=value;c.transformationSources[key]=source+': '+(value>0?'+':'')+value;}
  c.armorExact+=p.armor||0;c.armor=Math.floor(c.armorExact);
   const keys=['move','charge','run'];if(p.travel){const base=keys.map(k=>c.stats[k]-(h.summaryEdits?.['stat:'+k]||0));const values=base.every((v,i)=>v>=[5,8,13][i])?base.map((v,i)=>v+[1,2,4][i]):[5,8,13];keys.forEach((k,i)=>{c.stats[k]=values[i]+(h.summaryEdits?.['stat:'+k]||0);});}
   else keys.forEach((k,i)=>{if(p.fixed)c.stats[k]=p.fixed[i]+(h.summaryEdits?.['stat:'+k]||0);else c.stats[k]+=p.move?.[i]||0;});
  for(const k of keys)c.transformationSources[k]=source;
  for(const [id,bonus]of Object.entries(p.skills||{})){const skill=c.skillChances[id];if(skill?.chance!==null&&skill){skill.chance+=bonus;skill.transformationSource=source+': '+bonus;}}
  if(p.name==='Forma Kota'&&A.state(h,c).owned.has('druid-feral:1:wejscie-w-cienie')){c.skillChances.stealth.chance+=10;c.skillChances.stealth.transformationSource='Wejście w cienie (str. 321): +10';}
  if(p.catUnity){const base=WarcraftWeapons.attacks(h,c.a,c.um).basic.damageParts;p.damage=(base?.die?'1d'+base.die:'1')+'+1d4+1/10 AGY';c.transformation.damage=p.damage;}
  if(p.damage&&(!p.unarmed||h.hands.main.catalogId==='none'&&h.hands.off.catalogId==='none')){
   const make=(damage,name,penalty=0)=>{const chance=c.a.WS+10*c.skillState.skills.mbb.rank+h.bonuses.melee+c.overload+penalty;return {slot:'transformation',name,damage:damage==='brak'?'Brak':WarcraftAbilityFormulas.render(damage,h,c).replace(/<[^>]*>/g,''),damageFormula:damage+' · '+source,chance:damage==='brak'?null:Math.floor(chance),formula:'WS + 10×MBB + bonusy'+(penalty?' '+penalty:''),chanceSources:[source],damageSources:[source],transformed:true};};
   const penalty=p.name==='Forma Krokoliszka'?(h.environment==='water'?(h.formHidden?0:-15):-30):0,first=make(p.damage,p.name,penalty);c.attacks.basic=first;c.attacks.melee=[first];if(p.second)c.attacks.melee.push(make(p.second,p.name+' · ogon'));if(!p.equipment)c.attacks.ranged=[];c.stats.melee=first.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;
  }
  c.death=Math.floor(-(10+c.stats.hp/2));return c;
 }
 function sync(h){if(h.transformation&&!current(h))h.transformation=null;}
 function toggle(a,h){if(!is(a))return '';if(current(h)?.id===a.id){const p=profile(h);h.transformation=null;return 'Powrót: '+(p?.exit||'czas ustal z MG')+'; akcja „Inne”.';}h.transformation={id:a.id,turn:h.castingTurns?.turn||1};return 'Aktywna transformacja: '+a.name+'. Poprzednia forma została zastąpiona.';}
 return {is,profiles,validate,current,profile,calculationHero,effective,variant,restriction,apply,sync,toggle};
})();

const WarcraftStardust=(()=>{
  const active=h=>h.className==='Druid'&&h.path==='Adept Astromancji';
  const choices=[{id:'healing',cost:2,label:'Kolejna zdolność lecząca: +1d4+1 Życia'},{id:'true-damage',cost:2,label:'Kolejny Księżycowy Ogień, Słoneczny Blask lub atak podstawowy: obrażenia prawdziwe'},{id:'self-heal',cost:2,label:'Przywróć sobie 1d4+1 Życia (wpisz ręcznie)'},{id:'fate',cost:4,label:'Odzyskaj 1 Punkt Przeznaczenia'}];
  const isMaterial=a=>a?.stardustAction===true&&a.sourceTag==='Ścieżka'&&a.page===134&&a.name==='Materia międzygwiezdna';
  function materialCost(a,h,c){if(!active(h))return {ok:false,reason:'Materia międzygwiezdna wymaga ścieżki Adept Astromancji.'};const choice=choices.find(o=>o.id===a.stardustChoice);if(!choice)return {ok:false,reason:'Wybierz efekt Materii międzygwiezdnej.'};if(choice.id==='fate'&&(Number(h.current.fate)||0)>=c.stats.fate)return {ok:false,reason:'Punkty Przeznaczenia są już na maksimum.'};return {ok:true,items:[{key:'stardust',name:'GP',resource:h.stardust,amount:choice.cost}],raw:choice.cost+' GP',note:'',materialChoice:choice};}
  function useMaterial(h,result){const choice=result.materialChoice;if(!choice)return;const s=WarcraftCasting.validateTurns(h.castingTurns);if(choice.id==='fate')h.current.fate=(Number(h.current.fate)||0)+1;else if(choice.id==='healing'||choice.id==='true-damage'){const key='stardust:'+choice.id;s.uses[key]={turn:s.turn,count:choice.id==='healing'?(s.uses[key]?.count||0)+1:1};}h.castingTurns=s;result.note=choice.id==='self-heal'?'Materia międzygwiezdna: 1d4+1 leczenia — wpisz wynik ręcznie w Życie.':choice.id==='fate'?'Materia międzygwiezdna: odzyskano 1 Punkt Przeznaczenia.':'Materia międzygwiezdna: '+choice.label+'.';}
 const validate=raw=>({current:Math.max(0,Math.min(100,Math.floor(Number(raw?.current)||0)))});
 const maximum=h=>Math.max(0,5+Math.floor(h.level/5)+(WarcraftPaths.perks(h).some(p=>p.name==='Poszerzenie firmamentu')?2:0)+(h.summaryEdits?.gp||0));
 function discharge(a,h){if(!active(h)||a?.sourceTag!=='Ścieżka'||a.page!==134||a.name!=='Wyładowanie')return null;const charges=Math.min(maximum(h),validate(h.stardust).current);return {charges,formula:charges?charges+'d4-'+charges:'0',minimum:0,maximum:3*charges};}
 function sync(h){h.stardust=validate(h.stardust);if(!active(h))h.stardust.current=0;h.stardust.current=Math.min(maximum(h),h.stardust.current);return h.stardust;}
 function add(h){const s=sync(h);if(!active(h))return 0;const before=s.current;s.current=Math.min(maximum(h),before+1);return s.current-before;}
 function onCast(a,h,outcome,returning){if(outcome!=='success'||returning||!a.kind.includes('aktywna')||!['druid-balance','mage-arcane'].includes(a.bookId))return 0;return add(h);}
 function nextTurn(h){if(WarcraftTransformations.profile(h)?.animal)return add(h);return 0;}
  return {active,validate,maximum,sync,add,onCast,nextTurn,discharge,choices,isMaterial,materialCost,useMaterial};
})();
