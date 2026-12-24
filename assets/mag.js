'use strict';
// Warcraft RPG 10.1.0, str. 369–382. Tylko obserwowalne efekty własne.
const WarcraftMage=(()=>{
 const A=WarcraftAbilities,ids={icicles:'mage-frost:1:lodowe-sople',mastery:'mage-arcane:3:mistrzostwo-energii',blast:'mage-arcane:1:tajemny-wybuch',missiles:'mage-arcane:1:tajemne-pociski',heat:'mage-fire:3:nagrzewanie',focus:'mage-arcane:3:skupienie-magii',phoenix:'mage-fire:3:plomien-feniksa',evocation:'mage-arcane:3:ewokacja'};
 const turn=h=>h.castingTurns?.turn||1,uses=h=>h.castingTurns?.uses||{},owned=(h,c)=>A.state(h,c).owned;
 const number=(v,max=1000000)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;
 const validate=raw=>({heat:number(raw?.heat),idle:number(raw?.idle,10)}),saved=h=>validate(h.mageBooks);
 const pool=(h,name)=>h.extraResources?.find(r=>A.norm(r.name)===A.norm(name));
 function touch(h){if(h.mageBooks?.idle)h.mageBooks={...saved(h),idle:0};}
 function put(h,key,count=1){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);if(count>0)h.castingTurns.uses[key]={turn:turn(h),count};else delete h.castingTurns.uses[key];}
 const remaining=(h,key)=>{const v=uses(h)[key];return v?Math.max(0,v.turn+v.count-turn(h)):0;};
 function sync(h,c){let changed=false;const k=owned(h,c);for(const [id,name,max]of [[ids.icicles,'Lodowe Sople',5],[ids.mastery,'Przeładowanie',4]])if(k.has(id)&&!pool(h,name)&&(h.extraResources||[]).length<30){h.extraResources||=[];h.extraResources.push({id:id===ids.icicles?'mage-icicles':'mage-overload',name,maximum:max,current:0});changed=true;}return changed;}
 function stat(c,key,value,source){c.stats[key]+=value;c.talentNotes[key]=[c.talentNotes[key],source+': +'+value].filter(Boolean).join('; ');}
 function skill(c,key,value,source){const s=c.skillChances[key];if(Number.isFinite(s?.chance)){s.chance+=value;s.passiveSource=[s.passiveSource,source+': +'+value].filter(Boolean).join('; ');}}
 function apply(h,c){const k=owned(h,c);
  if(k.has('mage-arcane:2:tajemne-mistrzostwo')){stat(c,'energy',2,'Tajemne Mistrzostwo');skill(c,'aura',10,'Tajemne Mistrzostwo');}
  if(k.has('mage-arcane:1:podstawy-korzystania-z-rozdzek-i-kosturow')&&WarcraftWeapons.active(h.hands,h).some(([,w])=>w.catalogId==='staff'))for(const key of ['dodge','parry'])skill(c,key,5,'Podstawy korzystania z różdżek i kosturów');
  if(k.has('mage-fire:3:piromania'))stat(c,'crit',4,'Piromania');
  if(k.has(ids.focus)){stat(c,'preparation',1,'Skupienie Magii');if(remaining(h,'time:mage:focus'))stat(c,'crit',1+Math.floor(c.a.INT/10),'Skupienie Magii');}
  if(k.has(ids.heat)){stat(c,'speed',uses(h)['combat:mage:initiative']?.count||0,'Nagrzewanie');if(remaining(h,'time:mage:heat'))stat(c,'crit',10,'Nagrzanie');}
  if(k.has('mage-frost:2:lodowa-tarcza')&&uses(h)['active-state:mage-frost:2:lodowa-tarcza']){c.armorExact++;c.armor=Math.floor(c.armorExact);c.timedArmorSource=[c.timedArmorSource,'Lodowa Tarcza: +1 Pancerza'].filter(Boolean).join('; ');}
  const resistance=k.has(ids.phoenix)?remaining(h,'time:mage:phoenix'):0;if(resistance){c.resist+=resistance;c.paladinResistSource=[c.paladinResistSource,'Płomień Feniksa: +'+resistance+' Odporności na Magię'].filter(Boolean).join('; ');}
 }
 function effective(a,h,c,text){const k=owned(h,c);
   if(a.id==='mage-fire:1:kula-ognia'&&a.name==='Ognisty Pocisk'){const dice=Math.max(0,Math.floor(h.level/5)-1);text=text.replace(/^Obrażenia:[^\n]*/m,'Obrażenia: 1d10'+(dice?'+'+dice+'d4':'')+' [Ogień]').replace(/^Koszt:[^\n]*/m,'Koszt: 0 Energii');if(WarcraftTalents.mageBooks(h).includes('mage-frost'))text=text.replace(/^(Typ:[^\n]*)/m,'$1, spowolnienie (2,1)');}
  if(k.has('mage-frost:2:wzmocnione-spowolnienie'))text=text.replace(/spowolnienie\s*\((\d+),\s*(\d+)\)/gi,(_,x,y)=>'spowolnienie ('+x+','+(Number(y)+1)+')');
  if(k.has('mage-frost:3:zlodowacenie')&&a.bookId==='mage-frost'){const slow=text.match(/spowolnienie\s*\((\d+),/i);if(slow)text+='\nZlodowacenie: Unik spowolnionego celu −'+(Number(slow[1])*5)+'; rozlicz na celu.';}
  if(['mage-fire:2:ognista-tarcza','mage-frost:2:lodowa-tarcza'].includes(a.id)&&!/^Koszt:/m.test(text))text+='\nKoszt: brak';
  if(a.id==='mage-universal:1:wyczarowanie-jedzenia')text=text.replace(/^Koszt:[^\n]*/m,'Koszt: 1 Punkt Przygotowania')+'\nPrzygotowanie: 10 minut bez bazowej regeneracji Energii — czas i powstały prowiant rozlicz ręcznie.';
  if(a.id==='mage-arcane:1:zebranie-magii')text=text.replace(/^Koszt:[^\n]*/m,'Koszt: 3 Energii')+'\nPodtrzymywanie: 1 Energii na koniec każdej kolejnej tury; cel i podtrzymanie rozlicz ręcznie.';
  if(remaining(h,'time:mage:focus')&&k.has(ids.focus)&&a.bookId?.startsWith('mage-')&&a.kind.includes('aktywna'))text+='\nSkupienie Magii — krytyk: +3 obrażeń zamiast 150%; Grad: +1 instancja. Wynik i obrażenia rozlicz ręcznie.';
   return WarcraftMageDecisions.effective(a,h,c,text);
 }
 function restriction(a,h){if(a.id===ids.icicles&&(pool(h,'Lodowe Sople')?.current||0)<5)return 'Lodowe Sople wymagają 5 ładunków.';return '';}
 const dualAllowed=(a,h)=>a.id==='mage-universal:1:rozproszenie'||a.id===ids.phoenix&&uses(h)['mage:last-critical']&&turn(h)-uses(h)['mage:last-critical'].turn<=1;
 function restore(h,c,value){if(WarcraftMageDecisions.energyLocked(h))return 0;return WarcraftBerserker.gain(h,c,value);}
 function onCast(a,h,c,result,outcome){touch(h);sync(h,c);const k=owned(h,c),notes=[];
  if(a.id===ids.icicles){const p=pool(h,'Lodowe Sople');if(p)p.current=0;}
   if(k.has(ids.mastery)){const p=pool(h,'Przeładowanie');if(a.id===ids.blast&&p){p.current=outcome==='success'?Math.min(4,p.current+1):0;notes.push('Przeładowanie: '+p.current+'/4.');}if(a.id===ids.missiles&&p){const n=p.current;p.current=0;result.mageOverload=n;if(n)notes.push('Mistrzostwo Energii: zużyto '+n+' ładunków; podaj wynik 2d'+n+' Energii do maksimum.');}}
  if(outcome==='success'){
   if(k.has(ids.icicles)&&a.bookId==='mage-frost'&&a.id!==ids.icicles&&(!a.types?.some(t=>A.norm(t)==='stan')||uses(h)['active-state:'+a.id])){const p=pool(h,'Lodowe Sople');if(p)p.current=Math.min(5,p.current+1);h.mageBooks={...saved(h),idle:0};}
   if(a.id===ids.evocation)notes.push('Ewokacja: +'+restore(h,c,c.a.INT)+' Energii do maksimum.');
   if(a.id===ids.focus)put(h,'time:mage:focus',100);
   if(a.id===ids.phoenix){put(h,'time:mage:phoenix',2);notes.push('Płomień Feniksa: +2 Odporności na Magię, następna tura +1, kolejna 0. Dwa darmowe pociski rozlicz ręcznie.');}
   if(a.id==='mage-frost:3:lodowa-kula')put(h,'time:mage:orb',3);
   if(a.id==='mage-fire:2:runa-ognia'||a.id==='mage-arcane:3:pryzmat-arkanum'){const prefix=a.id==='mage-fire:2:runa-ognia'?'time:mage:rune:':'time:mage:prism:',index=Array.from({length:1000},(_,i)=>i).find(i=>!uses(h)[prefix+i]);if(index!==undefined)put(h,prefix+index,a.id==='mage-fire:2:runa-ognia'?11:5);}
  }
  if(k.has('mage-arcane:3:przyspieszenie-fazowe')&&[ids.blast,ids.missiles].includes(a.id))notes.push('Przyspieszenie Fazowe: możesz wykonać jeden darmowy Ruch po tym rzucie.');
  result.note=[result.note,...notes].filter(Boolean).join(' ');
 }
 function event(h,c,event,ability){touch(h);if(event!=='critical')return '';put(h,'mage:last-critical');const k=owned(h,c);if(!ability||!k.has(ability)||!A.byId[ability]?.kind.includes('aktywna')||!k.has(ids.heat))return '';h.mageBooks={...saved(h),heat:saved(h).heat+1};put(h,'combat:mage:initiative',(uses(h)['combat:mage:initiative']?.count||0)+1);return 'Nagrzewanie: +1 Inicjatywy do końca walki i +1 Nagrzania.';}
 function activateHeat(h,c){if(!owned(h,c).has(ids.heat)||saved(h).heat<3||remaining(h,'time:mage:heat'))return false;h.mageBooks={...saved(h),heat:saved(h).heat-3};put(h,'time:mage:heat',3);return true;}
 function finishCombat(h,c){const kept={};for(const [key,v]of Object.entries(uses(h))){if(key.startsWith('time:mage:')){const count=remaining(h,key);if(count)kept[key]={turn:1,count};}else if(key.startsWith('active-state:mage-'))kept[key]={turn:1,count:v.count};else if(A.byId[key]?.bookId?.startsWith('mage-')){const info=WarcraftCasting.cooldownInfo(A.byId[key],h,c);if(info.remaining)kept['cooldown:'+key]={turn:1,count:info.remaining};}else if(key.startsWith('cooldown:mage-')){const count=remaining(h,key);if(count)kept[key]={turn:1,count};}}return kept;}
 function outside(h,minutes){if(!minutes||!pool(h,'Lodowe Sople'))return;h.mageBooks={...saved(h),idle:Math.min(10,saved(h).idle+minutes*10)};if(h.mageBooks.idle>=10)pool(h,'Lodowe Sople').current=0;}
 const effectLabel=key=>key==='time:mage:focus'?'Skupienie Magii':key==='time:mage:phoenix'?'Płomień Feniksa — malejąca Odporność na Magię; pociski ręczne':key==='time:mage:heat'?'Nagrzanie — +10% krytyka':key==='time:mage:orb'?'Lodowa Kula — trafione cele i Sople ręczne':key.startsWith('time:mage:rune:')?'Runa Ognia — wybuch zgłoś ręcznie':key.startsWith('time:mage:prism:')?'Pryzmat Arkanum — obrażenia i zniszczenie ręczne':'';
 let api;
 function refresh(h,c){let panel=document.getElementById('mageEffects');if(!panel){panel=document.createElement('section');panel.id='mageEffects';panel.className='active-transformation';document.getElementById('timePassage').after(panel);}const k=owned(h,c);panel.hidden=!k.has(ids.heat);panel.replaceChildren();if(panel.hidden)return;const p=document.createElement('p');p.textContent='Nagrzanie: '+saved(h).heat+' ład. · +'+(uses(h)['combat:mage:initiative']?.count||0)+' Inicjatywy w tej walce.';const b=document.createElement('button');b.type='button';b.textContent='Zużyj 3 Nagrzania — +10% krytyka';b.disabled=saved(h).heat<3||!!remaining(h,'time:mage:heat');b.onclick=()=>{if(activateHeat(api.hero(),api.calculate(api.hero()))){api.update();api.save();}};panel.append(p,b);}
 return {ids,validate,saved,sync,apply,effective,restriction,dualAllowed,onCast,event,activateHeat,finishCombat,outside,effectLabel,refresh,touch,init:callbacks=>{api=callbacks;}};
})();
