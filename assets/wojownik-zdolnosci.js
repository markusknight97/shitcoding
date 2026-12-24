'use strict';
// Księgi Wojownika, 10.1.0 str. 252–259. Tylko znane warunki własnej karty.
// Sukces rzucania nie zastępuje zgłoszenia trafienia ani liczby/celów obrażeń.
const WarcraftWarriorBooks=(()=>{
 const ids={rage:'war-fury:1:gniew',dual:'war-fury:1:walka-oburacz',body:'war-fury:1:kulturystyka',berserk:'war-fury:2:stan-berserkera',improvedBerserk:'war-fury:3:ulepszony-stan-berserkera',giant:'war-fury:3:uscisk-giganta',triumph:'war-arms:1:triumf',battle:'war-arms:2:stan-bitewny',improvedBattle:'war-arms:3:ulepszony-stan-bitewny',duelist:'war-arms:3:mistrz-pojedynkow',shield:'war-protection:1:podstawy-obrony',muscles:'war-protection:1:wiara-w-miesnie',defense:'war-protection:2:stan-obronny',improvedDefense:'war-protection:3:ulepszony-stan-obronny',heavy:'war-protection:3:ciezki-metal'};
 const owned=(h,c)=>WarcraftAbilities.state(h,c).owned;
 // Rozwiązywanie zdolności bez wymagań, zanim policzymy bonusy przedmiotów.
 // Pełne state/calculate w tym miejscu tworzyłoby cykl: broń → cechy → broń.
 const resolving=new WeakSet();
 function unconditional(h,id){const A=WarcraftAbilities,a=A.byId[id];if(!a||a.requirements||resolving.has(h))return false;
  if(WarcraftPathBonuses.grants(h).includes(id)||WarcraftWarrior.grants(h).includes(id))return true;
  const s=h.abilityState||A.fresh(),starting=A.startingGroups(h).some(group=>group.length===1?group[0].id===id:s.starting?.includes(id)&&group.some(a=>a.id===id));
  if(!starting&&!a.free&&!s.purchases?.includes(id)&&!h.restrictedPU?.purchases?.some(p=>p.ability===id))return false;
  // Profil rasowy Krasnoluda liczy przedmioty; podczas samego ustalania dostępu
  // nie może ponownie rozwiązywać uprawnienia do drugiej broni.
  resolving.add(h);try{const available=s.storyExceptions?.includes(id)||A.access(h).allowed[a.bookId]?.includes(a.circle);if(!available)return false;return !!(s.purchases?.includes(id)||a.free||starting||WarcraftBookPools.allocate(h).active.has(id));}finally{resolving.delete(h);}
 }
 const uses=h=>h.castingTurns?.uses||{},turn=h=>h.castingTurns?.turn||1;
 const stance=(h,id,known)=>!!uses(h)['active-state:'+id]&&(known?known.has(id):unconditional(h,id));
 const effects={
  block:{ability:'war-protection:2:blok-tarcza',label:'Blok tarczą: +10 do Bloku'},
  pain:{ability:'war-protection:3:ignorowanie-bolu',label:'Ignorowanie Bólu: 50% obrażeń po Osłonie i redukcjach'},
  bastion:{ability:'war-protection:2:ostatni-bastion',label:'Ostatni Bastion: zachowujesz przytomność, próg śmierci bez zmian'},
  flurry:{ability:'war-fury:3:grad-ciosow',label:'Grad Ciosów: 3 darmowe ataki jednoręczne, szansa −30; zużycie ataków ręczne'},
  devastation:{ability:'war-protection:3:dewastacja',label:'Dewastacja: następny atak +1d4; klątwę na trafionym celu rozlicz ręcznie',attack:true},
  bash:{ability:'war-protection:1:walniecie',label:'Walnięcie: następny atak przerywa podtrzymywanie i wycisza trafiony cel na 1 turę',attack:true},
  mortal:{ability:'war-arms:3:zabojczy-cios',label:'Zabójczy Cios: następny atak zadaje obrażenia prawdziwe, podwójne przeciw Osłonom',attack:true},
  multistrike:{ability:'war-fury:2:wielocios',label:'Wielocios: następny atak główną bronią obejmuje dodatkowe cele; razem maks. 4',attack:true},
  overcome:{ability:'war-arms:2:pokonanie',label:'Pokonanie: od następnej tury, 50% obrażeń mimo zniweczenia (rozlicz na celu)'},
  shout:{ability:'war-protection:1:okrzyk-obronny',label:'Okrzyk obronny: +15 do następnej reakcji, od kolejnej tury; zużycie ręczne'}
 };
 const effectKey=name=>'time:warrior-book:'+name;
 const weapons=h=>WarcraftWeapons.active(h.hands,h).filter(([,it])=>['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind));
 const applies=(h,name,slot)=>!uses(h)['weapon:'+name+':main']&&!uses(h)['weapon:'+name+':off']||!!uses(h)['weapon:'+name+':'+slot]&&turn(h)<uses(h)['weapon:'+name+':'+slot].turn+2;
 const targeted=h=>weapons(h).length>1&&(WarcraftBattleBard.attackReady(h)||Object.entries(effects).some(([name,spec])=>spec.attack&&effect(h,name)));
 function consumeWeapon(h,slot){for(const [name,spec]of Object.entries(effects))if(spec.attack&&(!slot||applies(h,name,slot))){delete h.castingTurns?.uses?.['weapon:'+name+':'+(slot||'main')];if(!slot)delete h.castingTurns?.uses?.['weapon:'+name+':off'];if(!uses(h)['weapon:'+name+':main']&&!uses(h)['weapon:'+name+':off'])delete h.castingTurns?.uses?.[effectKey(name)];}}
 function syncResources(h,c){if(!owned(h,c).has('war-fury:3:pragnienie-juchy')||h.extraResources.some(r=>WarcraftAbilities.norm(r.name)==='jucha')||h.extraResources.length>=30)return false;h.extraResources.push({id:'warrior-jucha',name:'Jucha',current:0,maximum:7});return true;}
 function useJucha(h,c,crush=false){const r=h.extraResources.find(r=>WarcraftAbilities.norm(r.name)==='jucha'),known=owned(h,c);if(!known.has('war-fury:3:pragnienie-juchy')||!r||r.current<7||crush&&!known.has('war-fury:3:pragnienie-zmiazdzenia'))return false;r.current-=7;h.current.hp=Math.max(h.current.hp,Math.min(c.stats.hp,h.current.hp+5));if(crush)put(h,'warrior:crush',4);else WarcraftBerserker.gain(h,c,2);return true;}
 function effect(h,name,known){const v=uses(h)[effectKey(name)],spec=effects[name],slots=['main','off'].filter(s=>uses(h)['weapon:'+name+':'+s]);return !!spec&&!!v&&turn(h)<v.turn+v.count&&(!spec.attack||!slots.length||slots.some(s=>applies(h,name,s)))&&(known?known.has(spec.ability):unconditional(h,spec.ability));}
 function put(h,key,count){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[key]={turn:turn(h),count};}
 const shieldHeld=h=>WarcraftWeapons.active(h.hands,h).some(([,it])=>WarcraftWeapons.catalog[it.catalogId].kind==='shield');
 function base(h,c){const known=owned(h,c),stats={},notes={};const add=(key,value,source)=>{stats[key]=(stats[key]||0)+value;notes[key]=(notes[key]||'')+' '+source+': '+(value>=0?'+':'')+value+'.';};
  if(known.has(ids.body)&&c.a.STR>=40)add('load',4,'Kulturystyka (str. 252)');
  if(known.has(ids.improvedBerserk))for(const [key,value]of [['speed',3],['move',1],['charge',1],['run',2]])add(key,value,'Ulepszony Stan Berserkera (str. 253)');
  if(known.has(ids.improvedDefense))add('hp',10,'Ulepszony Stan Obronny (str. 259)');
  if(known.has(ids.muscles)){add('courage',5,'Wiara w mięśnie (str. 258)');if(c.a.STA>c.a.SPT){add('courage',(c.a.STA-c.a.SPT)/2,'Wiara w mięśnie — STA zamiast SPT');}}
  return {known,stats,notes};
 }
 function damageBonus(a,flat,dice,source,c){const p=a.damageParts||{die:0,attr:'STR',divisor:20,flat:1,modifier:Math.floor(1+c.a.STR/20)};a.baseDamageParts||={...p};a.damageParts={...p,flat:p.flat+flat,modifier:p.modifier+flat};const value=a.damageParts.modifier;a.damage=(p.die?'1d'+p.die:'0')+(dice?' + '+dice:'')+(value<0?' − '+Math.abs(value):' + '+value);a.damageFormula+=(dice?' + '+dice:'')+(flat<0?' − '+Math.abs(flat):' + '+flat);a.damageSources=[...(a.damageSources||[]),source];a.warriorDamage=true;}
 function apply(h,c){const known=c.warriorBooks?.known||owned(h,c),battle=stance(h,ids.battle,known),berserk=stance(h,ids.berserk,known),defense=stance(h,ids.defense,known),notes=[];
  if(h.className==='Wojownik'&&!known.has(ids.shield))c.handTotals.block=0;
  if(battle){for(const a of c.attacks.melee)if(Number.isFinite(a.chance)){a.chance+=5;a.formula+=' + 5 (Stan bitewny)';a.chanceSources=[...(a.chanceSources||[]),'Stan bitewny: +5 (str. 256)'];}for(const id of ['parry','dodge'])if(Number.isFinite(c.skillChances[id]?.chance)){c.skillChances[id].chance+=5;c.skillChances[id].passiveSource=(c.skillChances[id].passiveSource||'')+' Stan bitewny: +5.';}if(c.handTotals.block>0)c.handTotals.block+=5;notes.push('Stan bitewny: +5 do podstawowych ataków wręcz, uderzeń i reakcji.');}
  if(defense&&known.has(ids.improvedDefense)){c.armorExact++;c.armor=Math.floor(c.armorExact);c.warriorArmorSource='Ulepszony Stan Obronny: +1 Pancerza (str. 259).';}
  if(effect(h,'block',known)&&shieldHeld(h)&&c.handTotals.block>0)c.handTotals.block+=10;
  for(const a of c.attacks.melee){let flat=0,diceCount=0;const sources=[];
   const physical=h.hands[a.slot];if(physical&&WarcraftWeapons.hands(physical)===2&&WarcraftWeapons.effectiveHands(physical,h)===1){const single=WarcraftWeapons.catalog[physical.catalogId.replace(/2$/,'1')];if(single)a.effect=single.effect;}
   if(berserk&&known.has(ids.improvedBerserk)&&h.current.energy>=6){flat++;sources.push('Ulepszony Stan Berserkera: +1 przy co najmniej 6 Gniewu');}
   if(defense&&known.has(ids.improvedDefense)){flat++;sources.push('Ulepszony Stan Obronny: +1');}
   const item=h.hands[a.slot],two=item&&WarcraftWeapons.effectiveHands(item,h)===2;
   if(two&&known.has(ids.improvedBattle)){flat--;diceCount++;sources.push('Ulepszony Stan Bitewny: +1d4−1 dla broni trzymanej dwuręcznie');}
   if(effect(h,'devastation',known)&&applies(h,'devastation',a.slot)){diceCount++;sources.push('Dewastacja: +1d4 do następnego ataku (str. 259)');}
   if(flat||diceCount)damageBonus(a,flat,diceCount?diceCount+'d4':'',sources.join('; '),c);
   if(effect(h,'mortal',known)&&applies(h,'mortal',a.slot)){a.damageType='prawdziwe';a.shieldDamageMultiplier=2;a.damageFormula+=' · Zabójczy Cios: prawdziwe; ×2 przeciw Osłonie';a.warriorDamage=true;}
   if(two&&known.has(ids.duelist)){a.criticalBonus=(a.criticalBonus||0)+4;notes.push('Mistrz pojedynków: +4 do trafienia krytycznego ataku '+a.name+'.');}
  }
  if(battle&&known.has(ids.improvedBattle))notes.push('Ulepszony Stan Bitewny: Heroiczny Cios może krytykować; atak podstawowy/Heroiczny Cios w dolnej połowie zakresu krytyka zadaje 200% (wynik rzutu rozlicz ręcznie).');
  if(known.has(ids.dual)&&c.attacks.melee.length>1)notes.push('Walka oburącz: po ataku jednoręcznym możesz wykonać dodatkowy atak drugą bronią raz na turę.');
  if(effect(h,'flurry',known)){const chances=c.attacks.melee.filter(a=>h.hands[a.slot]&&WarcraftWeapons.effectiveHands(h.hands[a.slot],h)===1).map(a=>a.name+': '+(a.chance-30)+'%');notes.push('Grad Ciosów: do 3 darmowych ataków w tej turze; '+chances.join('; ')+'. Liczbę wykorzystanych ataków rozlicz ręcznie.');}
  for(const [name,spec]of Object.entries(effects))if(spec.attack&&effect(h,name,known))notes.push(spec.label+'. Zużycie zgłoś przyciskiem ataku podstawowego.');
  c.warriorChargeDamageBonus=(known.has('war-arms:1:prawdziwa-szarza')?1:0)+(known.has('war-protection:3:pancerna-szarza')?Math.floor(c.a.STA/20):0);if(c.warriorChargeDamageBonus)notes.push('Szarża: +'+c.warriorChargeDamageBonus+' obrażeń z posiadanych zdolności.');
  if(effect(h,'bastion',known))notes.push('Ostatni Bastion: przy 0/ujemnym Życiu zachowujesz przytomność, ale nadal możesz umrzeć po osiągnięciu progu śmierci.');
  c.combatEventNotes=[c.combatEventNotes,...notes].filter(Boolean).join(' ');c.stats.melee=c.attacks.basic.chance;
  const whirl=uses(h)['warrior:whirl'];if(known.has('war-arms:3:wir-ostrzy')&&whirl&&turn(h)<=whirl.turn+1)for(const id of ['parry','dodge'])if(Number.isFinite(c.skillChances[id]?.chance)){c.skillChances[id].chance-=10;c.skillChances[id].passiveSource=(c.skillChances[id].passiveSource||'')+' Wir Ostrzy — podtrzymywanie: −10.';}
 }
 function effective(a,h,c,text){const known=c.warriorBooks?.known||owned(h,c);
  if(stance(h,ids.battle,known)&&a.types?.some(t=>['uderzenie','reakcja'].includes(WarcraftAbilities.norm(t))))text=text.replace(/^(Szansa:[^\n]*)/m,'$1 + 5');
  if(!a.bookId?.startsWith('war-'))return text;
  if(a.id==='war-fury:2:wielocios'){const main=WarcraftWeapons.active(h.hands,h).find(([slot,it])=>slot==='main'&&['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind));if(main){const calm=WarcraftWarrior.has(h,25,2)&&uses(h)['warrior:calm']?.turn===turn(h),n=calm?0:a.warriorWeaponCost??(WarcraftWeapons.effectiveHands(main[1],h)===2?5:3);text=text.replace(/^Koszt:[^\n]*/m,'Koszt: '+n+' Gniewu');text+='\nPrzy dwóch broniach wybierz wzmacnianą broń lub obie; koszt obu jest sumowany.';}}
  if(a.id==='war-arms:3:zabojczy-cios'){text=text.replace(/^Czas:/m,'Czas rzucania:');if(uses(h)['warrior:mortal-discount'])text=text.replace(/^Koszt:\s*(\d+) Gniewu/m,(_,n)=>'Koszt: '+Math.max(0,Number(n)-1)+' Gniewu');}
  if(a.id==='war-arms:1:heroiczny-skok')text=text.replace(/^(Szansa:\s*)umiejętność\s*[„"]Atletyka[”"]/m,'$1Atletyka');
  if(a.id==='war-arms:1:heroiczny-rzut')text+='\nOgraniczenie: raz na turę. Broń z ekwipunku i jej obrażenia wybierz przy stole.';
  if(a.id==='war-protection:1:grzmotniecie-tarcza')text+='\nOgraniczenie: raz na 2 tury.';
  if(a.id==='war-arms:1:lamacz-mieczy')text+='\nRozbrojenie — szansa: WS + MBB + 10\nRozbrojenie — czas: 0,5 tury; cel i jego obronę rozlicz ręcznie.';
  if(a.id==='war-fury:1:rozplatanie'&&known.has('war-arms:3:masywne-ciecie')){text=text.replace(/4 Gniewu \(broń dwuręczna\)/,'3 Gniewu (broń dwuręczna)').replace(/jego\s+szansa\s+na\s+trafienie\s+i\s+szansa\s+na\s+trafienie\s+krytyczne\s+są\s+przepołowione\./i,'jego szansa na trafienie i szansa na trafienie krytyczne nie są przepołowione.');text+='\nMasywne Cięcie: bez przepoławiania szansy trafienia i krytyka; koszt 3 Gniewu dla broni dwuręcznej / 2 dla jednoręcznej (także z Uściskiem Giganta).';}
  if(a.id===ids.giant)text+='\nAutomatycznie: druga broń dwuręczna jest aktywna przy dwóch broniach do walki wręcz. W tej parze bronie liczą się jako jednoręczne, zachowują kości obrażeń, a przelicznik STR wynosi 1/20. Pojedyncza broń trzymana dwuręcznie zachowuje zwykłe parametry.';
  if(a.id==='war-arms:1:heroiczny-cios'&&known.has(ids.improvedBattle)&&stance(h,ids.battle,known)){const extra=known.has(ids.duelist)&&WarcraftWeapons.active(h.hands,h).some(([,it])=>['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind)&&WarcraftWeapons.effectiveHands(it,h)===2)?4:0,crit=Math.floor(c.stats.crit+extra);text+='\nUlepszony Stan Bitewny — krytyk: zakres 1–'+crit+'; wynik 1–'+Math.floor(crit/2)+' zadaje 200% zamiast 150%. Wynik rzutu i obrażenia rozlicz ręcznie.';}
  if(a.id===ids.muscles)text+='\nAutomatycznie: do Odwagi używana jest wyższa z wartości STA/SPT, dodatkowo +5 do testu.';
  if(a.id===ids.body)text+='\nAutomatycznie: '+(c.a.STR>=40?'+4 Obciążenia.':'bonus Obciążenia wymaga 40 STR.')+' Rzuty Atletyki i opcjonalne wydanie Kondycji rozlicz ręcznie.';
  return text;
 }
 function changedFields(a,h,c){const known=c.warriorBooks?.known||owned(h,c),fields=[];if(stance(h,ids.battle,known)&&a.types?.some(t=>['uderzenie','reakcja'].includes(WarcraftAbilities.norm(t))))fields.push('Szansa');if(a.id==='war-fury:2:wielocios'&&WarcraftWeapons.active(h.hands,h).some(([slot,it])=>slot==='main'&&['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind)))fields.push('Koszt');if(a.id==='war-arms:3:zabojczy-cios')fields.push('Czas rzucania');if(a.id==='war-arms:1:heroiczny-skok')fields.push('Szansa');if(a.id==='war-arms:1:heroiczny-cios'&&known.has(ids.improvedBattle)&&stance(h,ids.battle,known))fields.push('Ulepszony Stan Bitewny — krytyk');return fields;}
 function restriction(a,h){if(['war-protection:1:grzmotniecie-tarcza','war-protection:2:blok-tarcza'].includes(a.id)&&!shieldHeld(h))return 'Zdolność wymaga tarczy w aktywnej dłoni.';if(a.id==='war-arms:3:egzekucja'&&!WarcraftWeapons.active(h.hands,h).some(([,it])=>['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind)&&WarcraftWeapons.effectiveHands(it,h)===2))return 'Egzekucja wymaga broni dwuręcznej do walki wręcz; para z Uściskiem Giganta liczy się jako jednoręczna.';if(a.id==='war-fury:3:grad-ciosow'&&!WarcraftWeapons.active(h.hands,h).some(([,it])=>['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind)&&WarcraftWeapons.effectiveHands(it,h)===1))return 'Grad Ciosów wymaga broni do walki wręcz trzymanej jednorącz.';return '';}
 function onCast(a,h,c,result,outcome,choice={}){const known=owned(h,c);
  if(a.id==='war-arms:3:zabojczy-cios')delete h.castingTurns.uses['warrior:mortal-discount'];
  if(a.id==='war-arms:3:wir-ostrzy'){const state=a.warriorMaintaining?uses(h)['warrior:whirl']:null;if(!state)put(h,'warrior:whirl-cooldown',5);if(outcome==='success')put(h,'warrior:whirl',state?state.count+1:1);else delete h.castingTurns.uses['warrior:whirl'];}
  if(outcome!=='success')return;
  if(a.id==='war-arms:1:heroiczny-cios'&&known.has('war-arms:3:zabojczy-cios')&&choice.heroicLanded===true)put(h,'warrior:mortal-discount',1);
   if(a.id==='war-fury:2:krwawy-szal'&&Number.isInteger(choice.rage))WarcraftBerserker.gain(h,c,choice.rage);
  if(choice.throwId)result.note+=' '+(a.text.match(/^Wybrana broń:.*$/m)?.[0]||'')+' · '+(a.text.match(/^Obrażenia:.*$/m)?.[0]||'');
   if(['war-arms:3:wir-ostrzy','war-protection:2:uderzenie-grzmotu'].includes(a.id)&&Number.isInteger(choice.hits))WarcraftBerserker.gain(h,c,Math.min(a.id==='war-arms:3:wir-ostrzy'?3:1000000,choice.hits));
  if(choice.thunderPiercing)result.note+=' Nawałnica Grzmotu: obrażenia przebijające.';
  if(a.id==='war-protection:2:blok-tarcza')put(h,effectKey('block'),known.has(ids.heavy)?2:1);
  if(a.id==='war-protection:3:ignorowanie-bolu')put(h,effectKey('pain'),1);
  if(a.id==='war-protection:2:ostatni-bastion')put(h,effectKey('bastion'),2);
  if(a.id==='war-fury:3:grad-ciosow')put(h,effectKey('flurry'),1);
  for(const [name,spec]of Object.entries(effects))if(spec.attack&&spec.ability===a.id){const previous=effect(h,name,known);for(const slot of ['main','off'])if(!previous||!applies(h,name,slot))delete h.castingTurns.uses['weapon:'+name+':'+slot];put(h,effectKey(name),2);for(const slot of choice.slots||[])put(h,'weapon:'+name+':'+slot,1);}
  if(a.id==='war-arms:2:pokonanie')put(h,effectKey('overcome'),3);
  if(a.id==='war-protection:1:okrzyk-obronny')put(h,effectKey('shout'),3);
  if(a.id==='war-protection:1:grzmotniecie-tarcza'&&known.has(ids.heavy)&&effect(h,'block',known)){h.castingTurns.uses[effectKey('block')].count++;result.note+=' Ciężki Metal: aktywny Blok tarczą wydłużony o 1 turę.';}
 }
  function startTurn(h,c,messages){const known=owned(h,c);if(known.has(ids.rage))WarcraftBerserker.gain(h,c,1);}
 function endTurn(h,c,messages){if(stance(h,ids.berserk)&&owned(h,c).has(ids.improvedBerserk)&&h.current.energy>=6){const before=h.current.hp;h.current.hp=Math.max(before,Math.min(c.stats.hp,before+2));messages.push('Ulepszony Stan Berserkera: +'+(h.current.hp-before)+' Życia.');}}
 function outside(h,c,minutes,messages,{finishCombat=false}={}){const known=owned(h,c);if((minutes>0||finishCombat)&&known.has(ids.rage)){h.current.energy=0;messages.push('Gniew poza walką: 0.');}
  if(minutes>0&&known.has(ids.triumph)){WarcraftWarrior.syncResources(h);WarcraftResourceFormulas.apply(h,c);h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);const key='warrior-triumph-minutes',sum=(h.combatEvents.cooldowns[key]||0)+minutes,gain=Math.floor(sum/30);h.combatEvents.cooldowns[key]=sum%30;const r=h.extraResources.find(r=>WarcraftAbilities.norm(r.name)==='triumf');if(r&&gain){const before=r.current;r.current=Math.min(r.maximum,before+gain);messages.push('Triumf: +'+(r.current-before)+' za '+gain+' pełnych okresów po 30 minut poza walką, do maksimum.');}}
 }
  function onDamage(h,c,result){if(!stance(h,ids.berserk))return;const instances=result.parts?.some(p=>p.incoming>0)||result.total>0?1:0;WarcraftBerserker.gain(h,c,instances*(WarcraftWarrior.has(h,25,3)?2:1));WarcraftBerserker.onDamage(h,c,result);}
 const painActive=h=>effect(h,'pain');
 const conscious=h=>effect(h,'bastion');
 const attackRelevant=h=>Object.entries(effects).some(([name,spec])=>spec.attack&&effect(h,name));
 function consumeAttack(h,slot){consumeWeapon(h,slot);}
 function variant(a,h,choice={}){let text=a.text,casting=a.casting;const slot=choice.slots?.[0];
  if(a.id==='war-fury:2:wielocios'&&slot){const cost=(choice.slots||[]).reduce((sum,s)=>sum+(WarcraftWeapons.effectiveHands(h.hands[s],h)===2?5:3),0);text=text.replace(/^Koszt:.*$/m,'Koszt: '+cost+' Gniewu');a={...a,warriorWeaponCost:cost};}
  if(a.id==='war-arms:1:heroiczny-rzut'&&choice.throwId){const it=choice.throwId.startsWith('hand:')?h.hands[choice.throwId.slice(5)]:h.inventory.find(it=>it.id===choice.throwId)?.weapon;if(it){const d=WarcraftWeapons.catalog[it.catalogId],profile=WarcraftWarriorFurther.profile(h,it,{die:d.custom?it.die:d.die,attr:d.custom?it.damageAttr:d.attr,divisor:d.custom?it.divisor:20});const formula=(profile.die?'1d'+profile.die:'0')+' + '+profile.attr+'/'+profile.divisor+' + '+(WarcraftWarriorFurther.flat(h,it,d.flat||0)+it.damageBonus);text=text.replace(/^Obrażenia:.*$/m,'Obrażenia: '+formula);text+='\nWybrana broń: '+(it.name||d.name);a={...a,furtherThrown:{...it}};}}
  const whirl=uses(h)['warrior:whirl'];if(a.id==='war-arms:3:wir-ostrzy'&&whirl&&whirl.count<3&&turn(h)===whirl.turn+1){text=text.replace(/Zdolności można użyć raz na\s*5 tur\./,'').replace(/^Czas rzucania:.*$/m,'Czas rzucania: '+(choice.outcome==='failure'?'0,5 tury':'1 tura'));casting=choice.outcome==='failure'?'0,5 tury':'1 tura';a={...a,warriorMaintaining:true};}
  if(choice.thunderPiercing)text=text.replace(/^Koszt:\s*(\d+) Gniewu.*$/m,(_,n)=>'Koszt: '+(Number(n)+1)+' Gniewu + 1 Kondycji');
  return {...a,text,casting};
 }
 function cooldown(a,h){if(a.id!=='war-arms:3:wir-ostrzy')return null;const start=uses(h)['warrior:whirl-cooldown'],s=uses(h)['warrior:whirl'];if(!start)return null;const maintaining=s&&s.count<3&&turn(h)===s.turn+1;return {interval:5,remaining:maintaining?0:Math.max(0,start.turn+5-turn(h)),readyAt:start.turn+5,castAt:start.turn};}
 function askNumber(message,max=1000000){const value=prompt(message);if(value===null)return null;if(!/^\d+$/.test(value.trim())||Number(value)>max){alert('Podaj nieujemną liczbę całkowitą do '+max+'.');return askNumber(message,max);}return Number(value);}
 function choose(a,h,c,outcome){const choice={outcome},w=weapons(h),attack=a.types?.some(t=>WarcraftAbilities.norm(t)==='wzmocnienie ataku');
  if(w.length>1&&attack&&(Object.values(effects).some(s=>s.attack&&s.ability===a.id)||WarcraftBattleBard.ready(a,h))){const both=a.id==='war-fury:2:wielocios',answer=prompt('Wybierz broń do wzmocnienia: 1 — główna, 2 — pomocnicza'+(both?', 3 — obie (suma kosztów)':'')+'.');if(answer===null)return null;if(!['1','2',...(both?['3']:[])].includes(answer.trim())){alert('Nieprawidłowy wybór broni.');return null;}choice.slots=answer.trim()==='3'?['main','off']:[answer.trim()==='1'?'main':'off'];}
  if(a.id==='war-arms:1:heroiczny-rzut'){const items=[...WarcraftWeapons.active(h.hands,h).map(([slot,it])=>({id:'hand:'+slot,it})),...h.inventory.filter(it=>it.type==='weapon'&&it.quantity>0).map(it=>({id:it.id,it:it.weapon}))].filter(({it})=>!it.berserkerFist&&WarcraftWeapons.effectiveHands(it,h)===1&&['melee','thrown'].includes(WarcraftWeapons.catalog[it.catalogId].kind));if(!items.length){alert('Brak broni jednoręcznej do Heroicznego rzutu.');return null;}const n=askNumber('Wybierz broń do Heroicznego rzutu:\n'+items.map((x,i)=>(i+1)+' — '+(x.it.name||WarcraftWeapons.catalog[x.it.catalogId].name)).join('\n'),items.length);if(n===null||n<1)return null;choice.throwId=items[n-1].id;}
  if(outcome==='success'){
   if(a.id==='war-arms:1:heroiczny-cios'&&owned(h,c).has('war-arms:3:zabojczy-cios')){const n=prompt('Czy cel zniweczył Heroiczny Cios reakcją? 1 — tak, 2 — nie. Anuluj przerywa zgłoszenie bez kosztów.');if(n===null||!['1','2'].includes(n.trim()))return null;choice.heroicLanded=n.trim()==='2';}
    if(a.id==='war-fury:2:krwawy-szal'){choice.rage=askNumber('Ile Gniewu dodać z Krwawego Szału? Podaj pełną wartość po rzucie.'+(WarcraftBerserker.raging(h)?' Niepohamowany szał: wpisz wynik PRZED podwojeniem; karta pomnoży go przez 2.':''));if(choice.rage===null)return null;}
   if(['war-arms:3:wir-ostrzy','war-protection:2:uderzenie-grzmotu'].includes(a.id)){choice.hits=askNumber('Ilu wrogów trafiono?');if(choice.hits===null)return null;}
   if(a.id==='war-protection:2:uderzenie-grzmotu'&&owned(h,c).has('war-protection:3:nawalnica-grzmotu'))choice.thunderPiercing=confirm('Nawałnica Grzmotu: dopłacić 1 Gniewu i 1 Kondycji za obrażenia przebijające?');
  }return choice;
 }
 function effectLabel(key,h){const name=key.startsWith('time:warrior-book:')?key.slice(18):'';let label=effects[name]?.label;if(label&&h){if(turn(h)>uses(h)[key]?.turn)label=label.replace('od następnej tury, ','').replace('od kolejnej tury; ','');const slots=['main','off'].filter(s=>uses(h)['weapon:'+name+':'+s]);if(slots.length)label+=' · '+slots.map(s=>s==='main'?'broń główna':'broń pomocnicza').join(', ');}return label;}
 const effectVisible=(h,key)=>!key.startsWith('time:warrior-book:')||effect(h,key.slice(18));
 const effectRemaining=(key,remaining)=>['time:warrior-book:overcome','time:warrior-book:shout'].includes(key)?Math.min(2,remaining):remaining;
 return {ids,unconditional,owned,base,apply,effective,changedFields,restriction,onCast,startTurn,endTurn,outside,onDamage,painActive,conscious,effectLabel,effectVisible,effectRemaining,stance,attackRelevant,consumeAttack,weapons,targeted,syncResources,useJucha,variant,choose,cooldown};
})();
