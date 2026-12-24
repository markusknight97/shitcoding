'use strict';
// Warcraft RPG 10.1.0, str. 60. Ścieżka jest niezależna od talentu o nazwie Prawdziwy Berserker.
const WarcraftBerserker=(()=>{
 const tools=WarcraftWarriorPathTools;
 const {active,has,perks}=tools.path('Berserker');
 const {get,put,drop}=tools.counters('berserker'),rampage=tools.counters('time:berserker');
 const {turn}=tools;
 const stateRequirements=[['blood','Krew na rękach'],['retaliation','Prawdziwy Berserker'],['bastion','Bastion Gniewu']];
 const raging=(h,selected)=> (selected?selected.has('Niepohamowany szał'):has(h,'Niepohamowany szał'))&&rampage.live(h,'rampage');
 const rageAbility=a=>a.sourceTag==='Ścieżka'&&a.name==='Niepohamowany szał';
 const low=(h,c)=>Number(h.current.hp)<c.stats.hp/2;
 const weapons=h=>tools.weapons(WarcraftWeapons.active(h.hands,h),true);
 const unarmed=h=>weapons(h).length===0;
 const repeat=(h,c)=>has(h,'Ramiona ponad bronie')&&Number(c?.a?.STR)>=40;
 const gain=(h,c,amount)=>tools.restore(h.current,c.stats.energy,Math.max(0,amount)*(raging(h)?2:1),'energy');
 function fists(h,equipment,held){
  if(!has(h,'Ramiona ponad bronie'))return held;
  const result=[...held];let emptyHands;
  for(const slot of ['main','off']){
   if(equipment[slot].catalogId!=='none'||slot==='off'&&WarcraftWeapons.hands(equipment.main)===2)continue;
   emptyHands||=WarcraftWeapons.fresh();
   result.push([slot,{...emptyHands[slot],catalogId:'customMelee',name:slot==='main'?'Pięść — główna':'Pięść — pomocnicza',die:8,damageAttr:'STR',divisor:20,berserkerFist:true}]);
  }
  return result.sort((a,b)=>(a[0]==='main'?0:1)-(b[0]==='main'?0:1));
 }
 function weaponContext(h,held,selected){
  if(!active(h))return {active:false};
  selected||=perks(h);held||=WarcraftWeapons.active(h.hands,h);
  return {active:true,slaughter:selected.has('Rzeź')&&tools.weapons(held,true).length===1,taran:selected.has('Niezniszczalny Taran')&&tools.shield(held)};
 }
 function profile(h,it,base,mode='melee',context=weaponContext(h)){
  if(!context.active)return base;
  const out={...base};
  if(context.slaughter&&tools.isWeapon(it)){
   const two=WarcraftWeapons.effectiveHands(it,h)===2;
   out.die=two?12:8;out.attr='STR';out.divisor=two?10:20;
  }
  if(mode==='melee'&&context.taran){out.attr='STR';out.divisor=15;}
  return out;
 }
 function configure(a,h){if(!active(h)||a.sourceTag!=='Ścieżka')return;if(rageAbility(a)){a.kind='aktywna';a.types=['aktywna','Inne'];a.casting='darmowe';a.castCost='brak';}else{a.kind='pasywna';a.types=['pasywna'];a.casting='nie dotyczy';}}
 function cooldown(a,h){if(!active(h)||!rageAbility(a))return null;const remaining=Math.max(0,(h.combatEvents?.cooldowns?.['berserker-rampage']||0)-(h.combatEvents?.clock||0));return {interval:600,remaining,readyAt:turn(h)+remaining,castAt:null};}
 function restriction(a,h,c){const inRage=raging(h);if(inRage&&a.types?.some(t=>WarcraftAbilities.norm(t)==='reakcja'))return 'Niepohamowany szał: nie możesz wykonywać reakcji, również darmowych.';if(active(h)&&rageAbility(a)){if(inRage)return 'Niepohamowany szał jest już aktywny.';if(!low(h,c))return 'Niepohamowany szał wymaga Życia poniżej połowy maksimum.';}return '';}
 function cost(a,h,raw){return has(h,'Krew na rękach')&&a.id==='war-fury:2:krwawy-szal'&&raw!==null?raw.replace(/\d+\s+(?:(?:punkty|punktów|punkt)\s+)?Życia/i,Math.max(0,4-Math.min(2,get(h,'blood')))+' Życia'):raw;}
 function effective(a,h,c,text){if(!active(h))return text;if(a.id==='war-fury:2:krwawy-szal')text=cost(a,h,text);
  if(tools.shout(a)&&low(h,c)&&has(h,'Ujście Szału'))text=text.replace(/^Zasięg:\s*([^\n]+)/gm,'Zasięg: ($1) * 2');
  if(a.id==='war-fury:1:demoralizujacy-okrzyk'&&has(h,'Demoralizujące Jęki'))text+='\nDemoralizujące Jęki: kara na sukces celu większa o 5; po otrzymaniu przez niego obrażeń dodatkowo o 2. Rozlicz na celu, bez rejestru przeciwników.';
  if(rageAbility(a))text+='\nTyp: Inne\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne\nCzas trwania: 2 tury\nObsługa: generacja Gniewu ×2 (wyniki wpisuj przed podwojeniem); +10% krytyka; zakaz wszystkich reakcji. Odnowienie: godzina zegara gry.';
  if(a.sourceTag==='Ścieżka'&&a.name==='Rzeź')text+='\nObsługa: śmierć / nieprzytomność wroga w 5 j., wcześniejsze obrażenia i +2 Gniewu rozlicz ręcznie. Bez zgłoszenia upadku celu.';
  return text;
 }
 function sync(h){
  const selected=perks(h);
  for(const [key,name]of stateRequirements)if(get(h,key)&&!selected.has(name))drop(h,key);
  if(!selected.has('Niepohamowany szał'))rampage.drop(h,'rampage');
 }
 function onDamage(h,c,result){if(has(h,'Prawdziwy Berserker')&&WarcraftWarriorBooks.stance(h,WarcraftWarriorBooks.ids.berserk)&&(result.parts?.some(p=>p.incoming>0)||result.total>0))put(h,'retaliation');}
 function basic(h,c,kind){if(!active(h)||kind!=='melee')return '';const notes=[];if(get(h,'retaliation')){put(h,'retaliation',0);notes.push('Prawdziwy Berserker (ścieżka): ten atak +5 szansy i +1 obrażeń; premia zużyta przy deklaracji.');}if(has(h,'Krew na rękach')&&confirm('Krew na rękach: czy atak podstawowy trafił wroga (rzut na obrażenia, trafienie niezniweczone reakcją)?')){put(h,'blood',Math.min(2,get(h,'blood')+1));notes.push('Krew na rękach: następny Krwawy Szał kosztuje o '+get(h,'blood')+' Życia mniej.');}return notes.join(' ');}
 function onCast(a,h,c,p,outcome){if(!active(h))return;if(a.id==='war-fury:2:krwawy-szal')put(h,'blood',0);if(outcome!=='success'||!rageAbility(a))return;rampage.put(h,'rampage',2);h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);h.combatEvents.cooldowns['berserker-rampage']=h.combatEvents.clock+600;}
 function endTurn(h){if(has(h,'Bastion Gniewu')&&WarcraftWarriorBooks.conscious(h))put(h,'bastion',Math.min(2,get(h,'bastion')+1));}
 function startTurn(h){if(get(h,'bastion')&&!WarcraftWarriorBooks.conscious(h))put(h,'bastion',0);}
 function finishCombat(h){return has(h,'Krew na rękach')&&get(h,'blood')?{'berserker:blood':{turn:1,count:Math.min(2,get(h,'blood'))}}:{};}
 function apply(h,c){
  if(!active(h))return c;
  const selected=perks(h),below=low(h,c),retaliation=get(h,'retaliation');
  const held=WarcraftWeapons.active(h.hands,h);
  const {slaughter,taran}=weaponContext(h,held,selected);
  const fists=selected.has('Ramiona ponad bronie');
  const armor=get(h,'bastion')+(below&&selected.has('Wola Przetrwania')?1:0);
  if(armor){c.armorExact+=armor;c.armor=Math.floor(c.armorExact);c.warriorArmorSource=[c.warriorArmorSource,'Berserker: +'+armor+' Pancerza (Wola Przetrwania / Bastion Gniewu, str. 60)'].filter(Boolean).join('; ');}
  if(below&&selected.has('Zaprzeczenie')){c.resist+=2;c.druidResistSource=[c.druidResistSource,'Zaprzeczenie: +2 Odporności na Magię (str. 60)'].filter(Boolean).join('; ');}
  if(below&&selected.has('Emocje')){c.stats.move++;c.stats.charge++;c.stats.run+=2;}
  const crit=(below&&selected.has('Desperacja')?4:0)+(raging(h,selected)?10:0);
  if(crit){c.stats.crit+=crit;c.talentNotes.crit=(c.talentNotes.crit||'')+' Berserker: +'+crit+'% (str. 60).';}
  if(slaughter)for(const a of c.attacks.ranged){a.warriorDamage=true;a.damageSources=[...(a.damageSources||[]),'Rzeź: obrażenia jedynej używanej broni (str. 60)'];}
  const flat=(below&&selected.has('Adrenalina')?1:0)+(retaliation?1:0);
  for(const a of tools.attacks(c)){
   if(slaughter||taran||fists&&h.hands[a.slot]?.catalogId==='none'){
    a.warriorDamage=true;a.damageSources=[...(a.damageSources||[]),'Broń Berserkera: Ramiona ponad bronie / Rzeź / Niezniszczalny Taran (str. 60)'];
   }
   if(flat)tools.damage(a,flat,' + '+flat+' (Berserker, str. 60)','Berserker: Adrenalina / następny atak po obrażeniach');
   if(retaliation){a.chance+=5;a.formula+=' + 5 (Prawdziwy Berserker — ścieżka)';a.chanceSources=[...(a.chanceSources||[]),'Prawdziwy Berserker (ścieżka, str. 60): +5 do następnego ataku'];}
  }
  return c;
 }
 function entries(h){const out=[];if(!active(h))return out;if(get(h,'retaliation'))out.push({label:'Prawdziwy Berserker — ścieżka',note:'Następny atak podstawowy +5 szansy i +1 obrażeń; zużycie przy deklaracji.',source:'Berserker, str. 60'});if(get(h,'blood'))out.push({label:'Krew na rękach',note:'Następny Krwawy Szał: koszt Życia −'+get(h,'blood')+'.',source:'Berserker, str. 60'});if(raging(h))out.push({label:'Niepohamowany szał',note:'Gniew ×2, krytyk +10%, zakaz wszystkich reakcji.',source:'Berserker, str. 60'});return out;}
 return {active,has,raging,rageAbility,low,weapons,unarmed,repeat,gain,fists,profile,weaponContext,configure,cooldown,restriction,cost,effective,sync,onDamage,basic,onCast,endTurn,startTurn,finishCombat,apply,entries};
})();
