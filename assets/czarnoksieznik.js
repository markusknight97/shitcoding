'use strict';
// Warcraft RPG 10.1.0, str. 354–365. Bez losowania i bez ewidencji wrogów.
const WarcraftWarlock=(()=>{
 const A=WarcraftAbilities;
 const ids={incantation:'warlock-destruction:1:inkantacja-do-chaosu',discharge:'warlock-destruction:3:niestabilne-wyladowania',staff:'warlock-affliction:1:podstawy-korzystania-z-rozdzek-i-kosturow',soul:'warlock-affliction:1:zepsuta-dusza',abyss:'warlock-affliction:3:dusza-spaczona-magia-otchlani',game:'warlock-affliction:2:gra-chaosu',bolt:'warlock-demons:1:demoniczny-pocisk',strength:'warlock-demons:2:demoniczna-sila',imps:'warlock-demons:3:imp-onujace-impy',expert:'warlock-demons:3:ekspertyza-przywolania-pomniejszego-demona',lesser:'warlock-demons:2:przywolanie-pomniejszego-demona',eye:'warlock-demons:1:oko-kilrogga',portal:'warlock-destruction:3:mroczny-portal',passage:'warlock-demons:2:demoniczne-przejscie',communication:'warlock-demons:2:rytual-komunikacji-z-wirujaca-otchlania'};
 const turn=h=>h.castingTurns?.turn||1,uses=h=>h.castingTurns?.uses||{},owned=(h,c)=>A.state(h,c).owned;
 const put=(h,key,count=1)=>{h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[key]={turn:turn(h),count};};
 const del=(h,key)=>{delete h.castingTurns?.uses?.[key];};
 const current=(h,key)=>uses(h)[key]?.turn===turn(h);
 const demon=r=>{const t=WarcraftCompanions.byId[r.template];return !!t&&t.page>=208&&t.page<=224&&r.source!=='manual-statblock';};
 const demons=h=>(h.companions||[]).filter(demon);
 const cone='warlock-destruction:1:stozek-promieni-spaczenia',wave='warlock-destruction:1:fala-fel';
 const felReady=(a,h,c)=>a.id===cone&&!!uses(h)['warlock:fel-wave']&&owned(h,c).has(wave);
 const nextSoul=(h,c)=>owned(h,c).has(ids.soul)&&uses(h)['warlock:soul-ready']?.turn===turn(h)-1;
 function baseHalves(a,h,c,text){const line=(text||a.text).match(/^Czas rzucania:\s*([^\n]+)/m)?.[1]||a.casting||'',m=line.match(/^(\d+(?:[.,]\d+)?)\s*tur/i);return m?Math.round(Number(m[1].replace(',','.'))*2):null;}
 const gameReady=(a,h,c,text)=>a.id!==ids.game&&owned(h,c).has(ids.game)&&current(h,'warlock:game')&&(baseHalves(a,h,c,text)||0)>=2;
 const add=(text,label,amount)=>text.replace(new RegExp('^('+label+':)([^\\n]*)','m'),(_,prefix,raw)=>prefix+raw.replace(/\s*(\[[^\n]*\])?$/,(_,suffix)=>' + '+amount+(suffix?' '+suffix:'')));
 // Goła Doskonałość (str. 151): liczy się noszony tułów — jak u Dzikiego Barbarzyńcy (str. 66).
 const bare=h=>WarcraftPaths.has?.(h,'Goła Doskonałość')&&WarcraftPaths.key(h)==='Czarnoksiężnik|Łowca Demonów'&&!WarcraftEquipment.active('torso',h.armorPieces.torso);
 function attributes(h){if(!bare(h))return {};const bonus=2+Math.floor(h.level/5);return Object.fromEntries(['WS','BS','STR','AGY','STA','PER','INT','SPT','CHA'].map(k=>[k,bonus]));}
 function apply(h,c){const k=owned(h,c);
  if(bare(h)){c.armorExact+=0.5;c.armor=Math.floor(c.armorExact);c.warlockArmorSource='Goła Doskonałość (str. 151): +0,5 Pancerza przy pustym tułowiu';}
  if(k.has(ids.discharge)){c.stats.crit+=3;c.talentNotes.crit=[c.talentNotes.crit,'Niestabilne Wyładowania: +3'].filter(Boolean).join('; ');}
  if(k.has(ids.staff)&&WarcraftWeapons.active(h.hands,h).some(([,w])=>w.catalogId==='staff'))for(const key of ['dodge','parry']){const s=c.skillChances[key];if(Number.isFinite(s?.chance)){s.chance+=5;s.passiveSource=[s.passiveSource,'Podstawy korzystania z różdżek i kosturów (Czarnoksiężnik): +5'].filter(Boolean).join('; ');}}
 }
 function effective(a,h,c,text){const k=owned(h,c);
  if(a.id===ids.bolt){const count=demons(h).length,extra=Math.floor(count/2);if(extra)text=add(text,'Obrażenia',extra+'d4');text+='\nKontrolowane Demony: '+count+'; dodatkowe kości: '+extra+'d4.';}
  if(felReady(a,h,c))text=text.replace(/^(Typ:[^\n]*)/m,'$1, Inne, przebijające')+'\nFala Fel: kolejny Stożek jest akcją Inne i zadaje obrażenia przebijające; nadal kosztuje 0,5 tury i Energię.';
  if(a.kind.includes('aktywna')&&nextSoul(h,c)){text=add(text,'Szansa',k.has(ids.abyss)?10:5);if(k.has(ids.abyss))text=add(text,'Obrażenia',1);text+='\nZepsuta Dusza: premia zostanie zużyta przy tej próbie rzucania, także przy porażce.';}
  if(a.kind.includes('aktywna')&&gameReady(a,h,c,text)){const halves=baseHalves(a,h,c,text);text=text.replace(/^Czas rzucania:[^\n]*/m,'Czas rzucania: '+String((halves-1)/2).replace('.',',')+' tury');text=add(text,'Szansa',-15);text+='\nGra Chaosu: premia i kara dotyczą tej próby; wygasają na końcu tury.';}
  if(a.id===ids.incantation)text+='\nOgraniczenie: można użyć maksymalnie 2 razy na turę. Wynik 1d6 i jego skutki rozlicz ręcznie.';
  if(a.id===ids.eye)text=text.replace(/^Koszt:[^\n]*/m,'Koszt: 2 Energii')+'\nPodtrzymanie: automatycznie 1 Energii na początku kolejnej tury; brak Energii odwołuje Oko. Czas przywołania wymaga ustalenia: opis podaje 10 minut i 60 tur.';
  if(a.id===ids.portal)text=text.replace(/^Koszt:[^\n]*/m,'Koszt: 10 Energii')+'\nObsługa na karcie: otwarcie wstrzymuje bazową regenerację Energii do jawnego zamknięcia. Trzy testy, czas rzucania i 2 Energii za przejście rozlicz ręcznie.';
  if(a.id===ids.communication)text=text.replace(/^Koszt:[^\n]*/m,'Koszt: 2 Punkty Przygotowania, 15 Energii')+'\nObsługa na karcie: po sukcesie regeneracja Energii zablokowana do zakończenia komunikacji. Przygotowanie 30 minut i czas rozmowy rozlicz w Upływie czasu.';
  if(a.id===ids.passage)text+='\nObsługa na karcie: otwarcie widoczne do końca walki; położenie portali, przejścia i testy celu ręczne.';
  if(a.id===ids.discharge)text+='\nObsługa na karcie: +3 krytyka automatycznie. Mnożnik 150% / 200% i wyłączenie obrażeń w czasie rozlicz przy rzucie.';
  return text;
 }
 function onCast(a,h,c,result,outcome){const k=owned(h,c);
  if(felReady(a,h,c))del(h,'warlock:fel-wave');
  if(a.kind.includes('aktywna')){if(nextSoul(h,c))del(h,'warlock:soul-ready');if(gameReady(a,h,c,a.text))del(h,'warlock:game');}
  if(outcome!=='success')return;
  if(k.has(ids.soul))put(h,'warlock:soul-ready');
  if(a.id===ids.game)put(h,'warlock:game');
  if(a.id===ids.strength)put(h,'warlock:strength');
  if(a.id===ids.portal)put(h,'warlock:portal');
  if(a.id===ids.communication)put(h,'warlock:communication');
  if(a.id===ids.passage)put(h,'combat:warlock:passage');
 }
 function companion(h,c,r,p){if(!demon(r))return;const k=owned(h,c);
  if(r.template==='creature-zalosny-imp'&&k.has(ids.imps)){p.stats.hp+=2;p.stats.rangedChance=(p.stats.rangedChance||0)+5;p.rangedDamage='1d8+3';p.notes.push('Imp-onujące Impy: +2 maks. Życia, +5 strzału, obrażenia strzału 1d8+3.');}
  if(k.has(ids.strength)&&current(h,'warlock:strength')){p.stats.chance+=10;if(p.rangedDamage)p.stats.rangedChance=(p.stats.rangedChance||0)+10;for(const key of Object.keys(p.skillChances))if(Number.isFinite(p.skillChances[key]))p.skillChances[key]+=10;p.notes.push('Demoniczna Siła: +10 szansy na sukces w tej turze; także zdolności Demona rozlicz z tą premią.');}
 }
 const sleepPersistent=(h,c,r)=>r.persistent||r.source===ids.lesser&&owned(h,c).has(ids.expert);
 const blocked=h=>!!(uses(h)['warlock:portal']||uses(h)['warlock:communication']);
 function startTurn(h,messages){for(const r of [...(h.companions||[])])if(r.source===ids.eye){if(h.current.energy>=1){h.current.energy--;messages.push('Oko Kilrogga: podtrzymanie −1 Energii.');}else{WarcraftCompanions.dismiss(h,r.id);messages.push('Oko Kilrogga: odwołane z braku Energii.');}}}
 function finishCombat(h){const kept={};for(const key of ['warlock:portal','warlock:communication','warlock:fel-wave'])if(uses(h)[key])kept[key]={turn:1,count:1};for(const id of [ids.game,'warlock-demons:3:przywolanie-impa-kawalerzysty']){const explicit=uses(h)['cooldown:'+id],used=uses(h)[id],remaining=explicit?explicit.turn+explicit.count-turn(h):used?used.turn+3-turn(h):0;if(remaining>0)kept['cooldown:'+id]={turn:1,count:remaining};}return kept;}
 function critical(h,c,ability){if(ability!==cone||!owned(h,c).has(cone)||!owned(h,c).has(wave))return '';put(h,'warlock:fel-wave');return 'Fala Fel: następny Stożek jako Inne, obrażenia przebijające.';}
 function outside(h,minutes){if(minutes>=1)del(h,'warlock:fel-wave');}
 const repeatAllowed=a=>a.id===ids.incantation||a.id==='warlock-affliction:3:oczy-inkwizytora';
 function restriction(a,h,c,options={}){if(a.id===ids.lesser&&options.companion&&(h.companions||[]).some(r=>r.source===ids.lesser&&r.template===options.companion.template))return 'Pomniejsze Demony muszą być różnego rodzaju (Ekspertyza, str. 365).';return '';}
 let api;
 function refresh(h,c){let panel=document.getElementById('warlockEffects');if(!panel){panel=document.createElement('section');panel.id='warlockEffects';panel.className='active-transformation';document.getElementById('timePassage').after(panel);}panel.replaceChildren();const k=owned(h,c);panel.hidden=!blocked(h)&&!nextSoul(h,c)&&!current(h,'warlock:game')&&!current(h,'warlock:strength')&&!uses(h)['combat:warlock:passage'];if(panel.hidden)return;
  const info=document.createElement('p');info.textContent=[nextSoul(h,c)?'Zepsuta Dusza: następna próba +'+(k.has(ids.abyss)?'10 szansy i +1 obrażeń':'5 szansy'):'',current(h,'warlock:game')?'Gra Chaosu: następna zdolność za ≥1 turę krótsza o 0,5 tury i −15 szansy':'',current(h,'warlock:strength')?'Demoniczna Siła: Demony +10 szansy w tej turze':'',uses(h)['combat:warlock:passage']?'Demoniczne Przejście otwarte do końca walki':''].filter(Boolean).join(' · ');panel.append(info);
  for(const [key,label]of [['warlock:portal','Zamknij Mroczny Portal'],['warlock:communication','Zakończ komunikację z Otchłanią']])if(uses(h)[key]){const p=document.createElement('p');p.textContent=key==='warlock:portal'?'Mroczny Portal otwarty — bazowa regeneracja Energii wstrzymana. Przejścia: 2 Energii za istotę, rozlicz ręcznie.':'Komunikacja z Otchłanią — bazowa regeneracja Energii wstrzymana.';const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.warlockClose=key;button.onclick=()=>{del(api.hero(),key);api.update();api.save();};panel.append(p,button);}
 }
 return {ids,attributes,apply,effective,onCast,companion,demons,sleepPersistent,blocked,startTurn,finishCombat,critical,outside,felReady,repeatAllowed,restriction,refresh,init:callbacks=>{api=callbacks;}};
})();
