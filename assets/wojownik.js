'use strict';
// Warcraft RPG 10.1.0, str. 260. Brak zgłoszenia nie potwierdza trafienia ani celu.
const WarcraftWarrior=(()=>{
 const has=(h,l,n)=>WarcraftTalents.selected(h,l)?.id==='Wojownik:'+l+':'+n;
 const turn=h=>h.castingTurns?.turn||1;
 const uses=h=>h.castingTurns?.uses||{};
 const put=(h,key,count=1)=>{h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[key]={turn:turn(h),count};};
 const now=(h,key)=>uses(h)[key]?.turn===turn(h);
 const clock=h=>h.combatEvents?.clock||0;
 const shout=a=>a.types?.some(t=>WarcraftAbilities.norm(t)==='okrzyk');
 const berserk=h=>!!uses(h)['active-state:war-fury:2:stan-berserkera'];
 const grants=h=>has(h,5,3)?['war-arms:1:okrzyk-bitewny','war-fury:1:demoralizujacy-okrzyk','war-protection:1:prowokujacy-okrzyk','war-protection:1:okrzyk-obronny']:[];
 function syncResources(h){
  if(h.className!=='Wojownik')return false;
  h.extraResources||=[];
  if(h.extraResources.some(r=>WarcraftAbilities.norm(r.name||'')==='triumf')||h.extraResources.length>=30)return false;
  const token=(type,value)=>({type,value});
  h.extraResources.push({id:'warrior-triumph'+(h.extraResources.some(r=>r.id==='warrior-triumph')?'-'+Date.now().toString(36):''),name:'Triumf',current:0,maximum:0,formula:{version:1,tokens:[{type:'value',key:'attr:CHA'},token('operator','/'),token('number',5),token('operator','-'),token('number',2),token('operator','+'),{type:'value',key:'level'},token('operator','/'),token('number',10)]}});
  return true;
 }
 const hourly=a=>['Wojownik:20:4','Wojownik:25:2','Wojownik:25:4'].includes(a.warriorTalentId);
 function configure(a){const id=a.warriorTalentId;
  if(['Wojownik:20:4','Wojownik:25:2','Wojownik:25:4'].includes(id)){a.castCost='brak';a.casting='darmowe';a.kind='aktywna';a.types=['aktywna','Inne'];}
  if(id==='Wojownik:5:1'){a.castCost='2 Triumfu';a.casting='darmowe';a.types=['aktywna','okrzyk'];}
  if(id==='Wojownik:20:3'){a.castCost='brak';a.casting='1 tura';a.types=['aktywna','uderzenie'];}
 }
 function effective(a,h,c,text){if(h.className!=='Wojownik')return text;
  const id=a.warriorTalentId;
  if(id==='Wojownik:20:3')text+='\nObrażenia: 1d12+1/10 STR\nSzansa: WS + MBB + 5\nCzas rzucania: 1 tura\nKoszt: brak';
  if(id==='Wojownik:5:1'){const rank=c.skillState?.skills?.intimidation?.rank||0;text+='\nStrach: '+(rank>=4?10:0)+'\nZasięg: 3+1/20 CHA\nCzas rzucania: darmowe\nKoszt: 2 Triumfu\nSzansa: pewne\nObsługa: limit raz na 4 tury na ten sam cel rozlicz ręcznie.';}
  if(id==='Wojownik:5:2')text+='\nObrażenia: '+Math.min(4,Math.floor(h.level/5))+'d4 [prawdziwe]\nObsługa: prosta linia, cele i reakcje pozostają ręczne.';
  if(id==='Wojownik:5:3')text+='\nObsługa: cztery okrzyki i refundacja zakupionych PU są automatyczne. +1 maksimum jest doliczane do zasobu Triumf (stałego lub ze wzorem), bez odnawiania punktów. Wojownik otrzymuje licznik automatycznie, o ile nie osiągnięto limitu własnych zasobów.';
  if(id==='Wojownik:15:4')text+='\nObrażenia: 1d4+1/20 CHA [prawdziwe]';
  if(id==='Wojownik:25:1')text+='\nLeczenie: 2+1/10 STA\nObsługa: warunek braku obrażeń, przytomność, leczenie i +2 zasięgu okrzyków potwierdź ręcznie; sama edycja Życia nie potwierdza leczenia talentem.';
  if(id==='Wojownik:15:1')text+='\nObsługa: przy rozpoczęciu walki ustaw 3 Gniewu w obecnym liczniku; karta nie ma zgłoszenia początku walki.';
  if(id==='Wojownik:20:1')text+='\nObsługa: utratę przytomności / śmierć sojusznika, +3 bieżącego Gniewu (do maksimum) i limit raz na tego samego sojusznika na godzinę rozlicz ręcznie wraz z MG. Wydanie 1 Gniewu i darmowe, pewne Zabezpieczenie Rany rozlicz ręcznie.';
  if(id==='Wojownik:20:2')text+='\nObsługa: po sukcesie Szarży rozlicz jeden Heroiczny Cios bez Gniewu ręcznie; przycisk Szarża nie potwierdza sukcesu.';
  if(id==='Wojownik:20:3')text+='\nObsługa: po faktycznym zadaniu obrażeń dopisz 6 Gniewu, do maksimum. Sam sukces rzutu nie przyznaje Gniewu.';
  if(id==='Wojownik:20:4')text+='\nObsługa: następny okrzyk zużyje wzmocnienie. Dopisz ręcznie Triumf równy liczbie objętych celów, maksymalnie 4.';
  if(id==='Wojownik:25:3')text+='\nObsługa: obrażenia podstawowe i Gniew za przyjęcie obrażeń przez formularz są automatyczne w Stanie Berserkera. Karę −20 w następnej turze po próbie reakcji rozlicz ręcznie.';
  if(id==='Wojownik:25:4')text+='\nObsługa: zgłoszenie Szarży zużywa darmową akcję. Odnowienie po śmierci lub utracie przytomności celu ostatniej Szarży potwierdź ręcznie jako wyjątek odnowienia; karta nie identyfikuje tego celu.';
  if(['Wojownik:20:4','Wojownik:25:2','Wojownik:25:4'].includes(id))text+='\nCzas rzucania: darmowe\nKoszt: brak';
  if(shout(a)&&has(h,15,4))text+='\nSmoczy ryk — obrażenia: 1d4+1/20 CHA [prawdziwe]; Rozbłysk na wrogów na polach przyległych, rozlicz na celach.';
  if(now(h,'warrior:calm')&&has(h,25,2))text=text.replace(/^(Koszt:[^\n]*)/gm,line=>line.replace(/\d+\s+(?:Gniewu|Energii)/gi,'0 Gniewu'));
  return text;
 }
 function restriction(a,h){if(h.className!=='Wojownik')return '';
  if(a.id==='war-arms:1:heroiczny-cios'&&has(h,25,2)&&now(h,'warrior:calm')&&now(h,a.id))return 'Śmiertelnie Spokojny: tylko jeden Heroiczny Cios w tej turze.';
  if(shout(a)&&now(h,'warrior:shout'))return 'Triumf: maksymalnie jeden okrzyk na turę.';
  if(a.warriorTalentId==='Wojownik:20:4'&&uses(h)['warrior:triumphant'])return 'Triumfalny Okrzyk oczekuje na następny okrzyk.';
  if(a.warriorTalentId==='Wojownik:25:4'&&uses(h)['warrior:charge-free'])return 'Darmowa Szarża oczekuje na użycie.';
  if(a.warriorTalentId==='Wojownik:25:4'&&uses(h)[a.id]&&turn(h)-uses(h)[a.id].turn<2)return 'Szarże za szarżami: aktywacja najwyżej raz na 2 tury, także po odnowieniu przez cel.';
  return '';
 }
 function cooldown(a,h){if(!hourly(a))return null;const ready=h.combatEvents?.cooldowns?.['warrior-'+a.warriorTalentId.replace(/:/g,'-').toLowerCase()],remaining=Math.max(0,(ready||0)-clock(h));return {interval:600,remaining,readyAt:turn(h)+remaining,castAt:null};}
 function onCast(a,h,c,result,outcome){if(h.className!=='Wojownik')return;
  if(shout(a)){put(h,'warrior:shout');if(uses(h)['warrior:triumphant']&&has(h,20,4)){delete h.castingTurns.uses['warrior:triumphant'];result.note+=' Triumfalny Okrzyk zużyty: przywróć Triumf równy liczbie objętych celów (maks. 4), do maksimum.';}if(has(h,15,4)&&outcome==='success')result.note+=' Smoczy ryk: Rozbłysk 1d4+'+Math.floor(c.a.CHA/20)+' prawdziwych obrażeń wrogom na polach przyległych — rozlicz na celach.';}
  if(hourly(a)){h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);h.combatEvents.cooldowns['warrior-'+a.warriorTalentId.replace(/:/g,'-').toLowerCase()]=clock(h)+(outcome==='success'?600:1);}
  if(outcome!=='success')return;
  if(a.warriorTalentId==='Wojownik:25:2'){put(h,'warrior:calm');put(h,'time:warrior:calm');result.note+=' Śmiertelnie Spokojny: koszt Gniewu 0 do końca tury; najwyżej jeden Heroiczny Cios w tej turze.';}
  if(a.warriorTalentId==='Wojownik:20:4'){put(h,'warrior:triumphant');result.note+=' Następny okrzyk przywróci Triumf — liczbę celów (maks. 4) rozlicz ręcznie.';}
  if(a.warriorTalentId==='Wojownik:25:4'){put(h,'warrior:charge-free');result.note+=' Następna Szarża jest darmowa. Zgłoś jej wykonanie przyciskiem Szarża.';}
  if(a.warriorTalentId==='Wojownik:20:3')result.note+=' Po zadaniu obrażeń dopisz 6 Gniewu do maksimum; sukces rzutu nie potwierdza obrażeń.';
 }
 function event(h,event,c){if(h.className!=='Wojownik')return '';
  if(event==='move'||event==='charge')put(h,'warrior:moved');
  if(event!=='charge')return '';
  const notes=[];
  if(has(h,15,3)&&!uses(h)['warrior:first-charge']){put(h,'warrior:first-charge');notes.push('Śmiała Szarża: pierwsza Szarża — +3 j. zasięgu i −15 do zniweczenia niedarmową reakcją.');}
  if(has(h,5,2))notes.push('Tratująca Szarża: '+Math.min(4,Math.floor(h.level/5))+'d4 prawdziwych obrażeń; prostą linię i cele potwierdź ręcznie.');
  if(has(h,20,2))notes.push('Heroiczna Szarża: tylko po sukcesie rozlicz jeden Heroiczny Cios bez Gniewu ręcznie.');
  if(has(h,25,4)&&uses(h)['warrior:charge-free']){delete h.castingTurns.uses['warrior:charge-free'];notes.push('Szarże za szarżami: zużyto darmową Szarżę.');}
  return notes.join(' ');
 }
 function nextTurn(h,messages){if(h.className!=='Wojownik')return;
  if(has(h,15,2)&&uses(h)['warrior:moved']?.turn!==turn(h)-1){put(h,'warrior:position');put(h,'time:warrior:position');messages.push('Utrzymanie Pozycji: Ochrona (7) do końca obecnej tury — pod warunkiem zgłoszenia każdego Ruchu/Szarży w poprzedniej turze.');}
  if(has(h,25,1))messages.push('Drugi oddech: jeśli od końca ostatniej tury nie otrzymałeś obrażeń i jesteś przytomny, przywróć 2+1/10 STA Życia. Jeśli rzeczywiście odzyskałeś Życie, okrzyki w tej turze mają +2 zasięgu; rozlicz ręcznie.');
 }
 function damage(h,c,result){WarcraftWarriorBooks.onDamage(h,c,result);}
 function apply(h,c){if(h.className!=='Wojownik')return;
  if(has(h,15,3)&&!uses(h)['warrior:first-charge']){c.stats.charge+=3;c.talentNotes.charge=(c.talentNotes.charge||'')+' Śmiała Szarża (str. 260): +3 do pierwszej Szarży; −15 do zniweczenia niedarmową reakcją.';}
  if(has(h,25,3)&&berserk(h)){const bonus=Math.floor(c.a.STR/20);for(const a of new Set([c.attacks.basic,...c.attacks.melee])){const p=a.damageParts||{die:0,attr:'STR',divisor:20,flat:1,modifier:Math.floor(1+c.a.STR/20)};a.baseDamageParts||={...p};a.damageParts={...p,flat:p.flat+bonus,modifier:p.modifier+bonus};a.damage=(p.die?'1d'+p.die:'0')+(a.damageParts.modifier<0?' − '+Math.abs(a.damageParts.modifier):' + '+a.damageParts.modifier);a.damageFormula+=' + '+bonus+' (Prawdziwy Berserker, str. 260)';a.damageSources=[...(a.damageSources||[]),'Prawdziwy Berserker +'+bonus+' (str. 260)'];}}
 }
 const protection=h=>has(h,15,2)&&now(h,'warrior:position')?7:0;
 return {has,grants,syncResources,configure,effective,restriction,cooldown,onCast,event,nextTurn,damage,apply,protection};
})();

// Pieśniarz Bitewny, str. 68. Bez automatycznego rozliczania cudzych celów.
const WarcraftBattleBard=(()=>{
 const active=h=>h.className==='Wojownik'&&h.path==='Pieśniarz Bitewny'&&h.level>=1;
 const perks=h=>active(h)?WarcraftPaths.perks(h):[];
 const has=(h,name)=>perks(h).some(p=>p.name===name);
 const uses=h=>h.castingTurns?.uses||{};
 const put=(h,key,count=1)=>{h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[key]={turn:h.castingTurns.turn,count};};
 const instrument=h=>active(h)&&!!uses(h)['combat:bard-instrument'];
 const enhancement=a=>a.types?.some(t=>WarcraftAbilities.norm(t)==='wzmocnienie ataku')||/^Typ:[^\n]*wzmocnienie ataku/im.test(a.text);
 const ready=(a,h)=>has(h,'Mocny Akord')&&enhancement(a)&&!!uses(h)['combat:bard-chord'];
 const attackReady=h=>has(h,'Mocny Akord')&&uses(h)['combat:bard-attack']&&(h.castingTurns?.turn||1)<uses(h)['combat:bard-attack'].turn+2;
  const discount=text=>String(text).replace(/(\d+)\s+(Gniewu|Energii)\b/gi,(_,n,unit)=>Math.max(0,Number(n)-3)+' '+unit);
  const shout=a=>a.types?.some(t=>WarcraftAbilities.norm(t)==='okrzyk');
  function songEffects(h,c){const bonus=has(h,'Instrumentalista')?Math.floor(c.a.CHA/20):0;return [{id:1,label:'Leczenie',text:'1d4+'+(1+bonus)+' Życia'},{id:2,label:'Energia / Gniew',text:(1+bonus)+' Energii/Gniewu'},{id:3,label:'Obrażenia',text:'1d4'+(bonus?'+'+bonus:'')+' przebijających obrażeń'},...(has(h,'Pieśń Potęgi')?[{id:4,label:'Pieśń Potęgi',text:'+3 trafienia krytycznego do końca następnej tury celu'}]:[]),...(has(h,'Wzmacniająca Pieśń -')?[{id:5,label:'Wzmacniająca Pieśń',text:'+1 do kolejnych obrażeń celu'}]:[])];}
  function chooseSong(h,id){if(!active(h)||!Number.isInteger(id)||id<0||id>5||id===4&&!has(h,'Pieśń Potęgi')||id===5&&!has(h,'Wzmacniająca Pieśń -'))return false;if(id)put(h,'combat:bard-song',id);else delete h.castingTurns?.uses?.['combat:bard-song'];return true;}
  function prepare(a,h,c,outcome){if(!active(h)||!shout(a)||outcome!=='success')return a;const songChoice=songEffects(h,c).find(e=>e.id===uses(h)['combat:bard-song']?.count);return {...a,bardSongChoice:songChoice?.id||0,bardChorus:has(h,'Chórzysta')&&confirm('Chórzysta: dopłacić 2 Gniewu, aby Wojenna Pieśń objęła 2 dodatkowe istoty? Bez dopłaty — jeden cel. Nie możesz być celem tych efektów.')};}
  function cost(a,h,raw){return active(h)&&has(h,'Chórzysta')&&shout(a)&&a.bardChorus&&raw!==null?(raw.trim()==='brak'?'2 Gniewu':raw+', 2 Gniewu'):raw;}
 function configure(a,h){if(!active(h)||a.sourceTag!=='Ścieżka'||a.bardConfigured)return;a.bardConfigured=true;
  const rules={
   'Mocny Akord':{cost:'1 Triumfu',casting:'według opisu',types:['aktywna'],extra:'Czas aktywacji i ewentualny test ustal z MG — str. 68 nie podaje tych parametrów. Premia nie kumuluje się.'},
   'Bitewny Rytm':{cost:'brak',casting:'0,5 tury',types:['aktywna','Inne'],extra:'Zasięg: 1/10 CHA\nSzansa: Odgrywanie i Występy + 10'},
   'Ogłuszające nuty':{cost:'2 Triumfu',casting:'darmowe',types:['aktywna','okrzyk'],extra:'Szansa: Odgrywanie i Występy + 10\nOgraniczenie: raz na 3 tury; Ogłuszenie (10) rozlicz na celu.'},
   'Bardowska Inspiracja':{cost:'1 Punkt Przygotowania',casting:'1 godzina',types:['aktywna','Inne'],extra:'Szansa: Odgrywanie i Występy\nCzas rytuału oraz bonusy +10 na sojusznikach przez 24h rozlicz ręcznie; jeden bonus na akcję, po rzucie.'},
   'Oniemiające Solo':{cost:'4 Triumfu',casting:'1 tura',types:['aktywna','okrzyk'],extra:'Zasięg: 3+1/10 CHA\nSzansa: Odgrywanie i Występy\nOgraniczenie: raz na godzinę; Koncentrację wrogów i efekty na sojusznikach rozlicz ręcznie.'}
  },rule=rules[a.name];
  if(rule){a.kind='aktywna';a.types=rule.types;a.castCost=rule.cost;a.casting=rule.casting;a.text+='\nTyp: '+rule.types.slice(1).join(', ')+'\nCzas rzucania: '+rule.casting+'\nKoszt: '+rule.cost+'\n'+rule.extra;}
  else {a.kind='pasywna';a.types=['pasywna'];a.casting='nie dotyczy';}
 }
 function song(h,c){const bonus=has(h,'Instrumentalista')?Math.floor(c.a.CHA/20):0;
  return 'Wojenna Pieśń — wybierz efekt (str. 68):\n• Leczenie: 1d4+'+(1+bonus)+' Życia jednemu celowi.\n• Przywrócenie: '+(1+bonus)+' Energii/Gniewu jednemu celowi.\n• Obrażenia: 1d4'+(bonus?'+'+bonus:'')+' [przebijające] jednemu celowi.'+
   (has(h,'Pieśń Potęgi')?'\n• Pieśń Potęgi: +3 trafienia krytycznego do końca następnej tury celu.':'')+
   (has(h,'Wzmacniająca Pieśń -')?'\n• Wzmacniająca Pieśń: +1 do kolejnych obrażeń celu.':'')+
   '\nNie możesz być celem. Zasięg równy okrzykowi; bez okrzyku: 6 j. Cele, leczenie i obrażenia rozlicz ręcznie.'+
     (has(h,'Chórzysta')?'\nChórzysta — zasięg: '+(instrument(h)?'premia +4 j. nieaktywna — korzystasz z instrumentu.':'+4 j. do zasięgu okrzyków i wywołanej nimi Wojennej Pieśni; bez okrzyku pozostaje 6 j.')+'\nChórzysta: opcjonalna dopłata 2 Gniewu obejmuje 2 dodatkowe istoty (dopłatę wybierz przy rzucie; cele rozlicz na ich kartach).':'');
 }
 function model(h,c,m){if(!active(h))return;const owned=WarcraftSourceAbilities.owned(h),songAbility=owned.find(a=>a.name==='Wojenna Pieśń');if(!songAbility)return;
  const link=(target,source,text)=>{const links=m.links.get(target)||[];links.push({source,part:{advance:0},active:true,unlock:null,text,page:68,highlight:true});m.links.set(target,links);};
  for(const p of perks(h).filter(p=>['Chórzysta','Instrumentalista','Pieśń Potęgi','Wzmacniająca Pieśń -','Triumfalny zryw','Wirtuoz','Dźwięczna tarcza'].includes(p.name)))link(songAbility.id,p,p.text);
  for(const a of [...WarcraftAbilities.data.abilities,...owned])if(a.types?.some(t=>WarcraftAbilities.norm(t)==='okrzyk'))link(a.id,songAbility,song(h,c));
 }
 function renderSong(text,h,c){const render=t=>WarcraftAbilityFormulas.render(t,h,c),bonus=has(h,'Instrumentalista')?Math.floor(c.a.CHA/20):0;if(bonus<=0)return render(text);return text.split('\n').map(line=>{const m=line.match(/^(•\s*(?:Leczenie|Przywrócenie|Obrażenia):\s*)(1d4(?:\+\d+)?|\d+)(.*)$/);return m?render(m[1])+'<span class="ability-effect-change" title="Instrumentalista (str. 68): +'+bonus+' z 1/20 CHA">'+render(m[2])+'</span>'+render(m[3]):render(line);}).join('\n');}
 function effective(a,h,c,text){if(!active(h))return text;
  if(a.sourceTag==='Ścieżka'&&a.name==='Wojenna Pieśń')return song(h,c);
   if(a.types?.some(t=>WarcraftAbilities.norm(t)==='okrzyk')&&has(h,'Chórzysta')&&!instrument(h))text=text.replace(/^(Zasięg:)\s*([^\n]+)/gm,(line,label,value)=>/\d/.test(value)?label+' '+value.replace(/\s*j\.?\s*$/i,'')+' + 4':line);
  if(ready(a,h)){text=text.replace(/^(Koszt:)([^\n]*)/gm,(_,label,cost)=>label+discount(cost));text+='\nMocny Akord — obrażenia: +1 do wzmacnianego ataku (po sukcesie).\nMocny Akord — koszt: −3 Gniewu, minimum 0; następne wzmocnienie ataku zużywa premię.';}
   if(a.bardChorus&&has(h,'Chórzysta')&&shout(a))text+='\nChórzysta — wybrany wariant: dopłata 2 Gniewu za 2 dodatkowe istoty; koszt uwzględniono w płatności.';
  if(a.sourceTag==='Ścieżka'&&a.name==='Ciężka muzyka, nie pancerz')text+='\nAutomatycznie: +2 maksimum Triumfu, Odgrywanie i Występy — rangi 1 i 2. Brak dostępu do pancerzy płytowych; już noszone przedmioty usuń ręcznie.';
  if(a.sourceTag==='Ścieżka'&&a.name==='Godna Prezencja')text+='\nAutomatycznie: '+(Object.values(h.armorPieces||{}).some(p=>p.type==='light')?'premia nieaktywna — nosisz pancerz lekki.':'+10 CHA (brak elementów pancerza lekkiego).');
  if(a.sourceTag==='Ścieżka'&&a.name==='Dźwięczna tarcza')text+='\nBonus do Bloku: '+(1+Math.floor(c.a.CHA/20))+'. Blok i aktywację Wojennej Pieśni zgłoś/rozlicz ręcznie.';
  return text;
 }
 function onCast(a,h,c,result,outcome,choice={}){if(!active(h))return;
  if(ready(a,h)){delete h.castingTurns.uses['combat:bard-chord'];if(outcome==='success'){put(h,'combat:bard-attack');delete h.castingTurns.uses['weapon:bard:main'];delete h.castingTurns.uses['weapon:bard:off'];for(const slot of choice.slots||[])put(h,'weapon:bard:'+slot);}result.note+=' Mocny Akord zużyty: koszt Gniewu −3, po sukcesie +1 do wzmacnianego ataku (do końca kolejnej tury).';}
  if(a.sourceTag==='Ścieżka'&&a.name==='Mocny Akord'&&outcome==='success'){put(h,'combat:bard-chord');result.note+=' Mocny Akord: następne wzmocnienie ataku kosztuje o 3 Gniewu mniej i zwiększa obrażenia ataku o 1.';}
   if(outcome==='success'&&shout(a)){const effect=songEffects(h,c).find(e=>e.id===a.bardSongChoice);result.note+=' '+(effect?'Wojenna Pieśń — '+effect.label+': '+effect.text+'. '+(a.bardChorus&&has(h,'Chórzysta')?'Do 3 wybranych istot.':'Jedna wybrana istota.')+' Nie możesz być celem. Zasięg równy okrzykowi; skutki rozlicz na kartach celów.':song(h,c));if(a.bardChorus&&has(h,'Chórzysta'))result.note+=' Chórzysta: wybrano objęcie 2 dodatkowych istot.';}
 }
 function apply(h,c){if(!active(h))return;
  if(has(h,'Dźwięczna tarcza')&&(c.handTotals.blockBase||c.handTotals.block))c.handTotals.block+=1+Math.floor(c.a.CHA/20);
  if(attackReady(h))for(const a of new Set([c.attacks.basic,...c.attacks.melee])){if((uses(h)['weapon:bard:main']||uses(h)['weapon:bard:off'])&&!uses(h)['weapon:bard:'+a.slot])continue;const p=a.damageParts||{die:0,attr:'STR',divisor:20,flat:1,modifier:Math.floor(1+c.a.STR/20)};a.damageParts={...p,flat:p.flat+1,modifier:p.modifier+1};a.damage=(p.die?'1d'+p.die:'0')+(p.modifier+1<0?' − '+Math.abs(p.modifier+1):' + '+(p.modifier+1));a.damageFormula+=' + 1 (Mocny Akord, str. 68)';}
 }
  function consumeAttack(h,slot){if(!attackReady(h)||slot&&(uses(h)['weapon:bard:main']||uses(h)['weapon:bard:off'])&&!uses(h)['weapon:bard:'+slot])return;if(slot){delete h.castingTurns.uses['weapon:bard:'+slot];if(uses(h)['weapon:bard:main']||uses(h)['weapon:bard:off'])return;}delete h.castingTurns.uses['combat:bard-attack'];delete h.castingTurns.uses['weapon:bard:main'];delete h.castingTurns.uses['weapon:bard:off'];}
 function extraHalves(h){const u=uses(h)['turn:bard-extra'];return has(h,'Instrumentalista')&&instrument(h)&&u?.turn===(h.castingTurns?.turn||1)?1:0;}
 function roll(h,degrees){if(!has(h,'Instrumentalista')||!instrument(h)||!Number.isInteger(degrees)||degrees<0||degrees>1000)return false;put(h,'combat:bard-roll');delete h.castingTurns.uses['combat:bard-stock'];if(degrees>=2)put(h,'combat:bard-stock',Math.floor(degrees/2));return true;}
 function useExtra(h){const stock=uses(h)['combat:bard-stock'];if(!has(h,'Instrumentalista')||!instrument(h)||!stock||uses(h)['turn:bard-extra']?.turn===(h.castingTurns?.turn||1))return false;stock.count--;if(!stock.count)delete h.castingTurns.uses['combat:bard-stock'];put(h,'turn:bard-extra');return true;}
  function initUI(api,host){const panel=document.createElement('section');panel.id='bardControls';panel.innerHTML='<h4>Pieśniarz Bitewny · str. 68</h4><label>Efekt Wojennej Pieśni przy okrzyku<select id="bardSongChoice"></select></label><p id="bardSongPreview" class="muted"></p><label><input type="checkbox" id="bardInstrument"> Korzystam z instrumentu w tej walce</label><div id="bardInstrumentRoll"><label>Stopnie sukcesu Odgrywania i Występów na początku walki <input id="bardDegrees" type="number" min="0" max="1000" step="1" value="0"></label><button type="button" id="bardRecordRoll">Zapisz wynik rzutu</button><button type="button" id="bardExtraTurn">Wykorzystaj dodatkowe 0,5 tury</button><p id="bardStock" class="muted"></p></div>';host.append(panel);
   panel.querySelector('#bardSongChoice').onchange=e=>{if(chooseSong(api.hero(),Number(e.target.value))){api.update();api.save();}};
  panel.querySelector('#bardInstrument').onchange=e=>{const h=api.hero();if(e.target.checked)put(h,'combat:bard-instrument');else delete h.castingTurns?.uses?.['combat:bard-instrument'];api.update();api.save();};
  panel.querySelector('#bardRecordRoll').onclick=()=>{const h=api.hero(),input=panel.querySelector('#bardDegrees');if(!input.reportValidity())return;if(uses(h)['combat:bard-roll']&&!confirm('Wynik początku tej walki już zapisano. Czy MG zatwierdził jego zastąpienie?'))return;roll(h,Number(input.value));api.update();api.save();};
  panel.querySelector('#bardExtraTurn').onclick=()=>{if(useExtra(api.hero())){api.update();api.save();}};
 }
  function refreshUI(h,c){const panel=document.getElementById('bardControls');if(!panel)return;panel.hidden=!active(h);panel.querySelector('#bardInstrument').closest('label').hidden=!has(h,'Instrumentalista')&&!has(h,'Chórzysta');panel.querySelector('#bardInstrument').checked=instrument(h);panel.querySelector('#bardInstrumentRoll').hidden=!has(h,'Instrumentalista');panel.querySelector('#bardStock').textContent='Pozostałe dodatkowe połówki tury w tej walce: '+(uses(h)['combat:bard-stock']?.count||0)+'. Można wykorzystać jedną na turę. Koniec walki usuwa zapas.';panel.querySelector('#bardRecordRoll').disabled=!instrument(h);panel.querySelector('#bardExtraTurn').disabled=!instrument(h)||!uses(h)['combat:bard-stock']||uses(h)['turn:bard-extra']?.turn===(h.castingTurns?.turn||1);if(active(h)&&c){const options=songEffects(h,c),select=panel.querySelector('#bardSongChoice');select.replaceChildren(new Option('— pełne przypomnienie, bez wyboru —','0'),...options.map(effect=>new Option(effect.label,String(effect.id))));select.value=String(options.some(e=>e.id===uses(h)['combat:bard-song']?.count)?uses(h)['combat:bard-song'].count:0);const chosen=options.find(e=>String(e.id)===select.value);panel.querySelector('#bardSongPreview').textContent=(chosen?chosen.text+'. ':'')+'Nie możesz być celem; skutki rozlicz na kartach wybranych istot. Chórzysta pyta o dopłatę przed rzutem. Wirtuoz, Triumfalny zryw i Blok nadal są rozliczane ręcznie zgodnie z wcześniejszym ustaleniem.';}}
  return {active,has,instrument,configure,song,renderSong,model,effective,ready,discount,onCast,apply,attackReady,consumeAttack,extraHalves,roll,useExtra,initUI,refreshUI,songEffects,chooseSong,prepare,cost};
})();
