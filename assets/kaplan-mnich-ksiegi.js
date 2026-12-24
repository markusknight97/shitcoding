'use strict';
// Warcraft RPG 10.1.0, str. 292–317. Tylko obserwowalne własne efekty.
const WarcraftClericMonk=(()=>{
 const A=WarcraftAbilities;
 const ids={discipline:'priest-discipline:1:samodyscyplina',staff:'priest-discipline:1:podstawy-korzystania-z-rozdzek-i-kosturow',censure:'priest-light:3:cenzura',treasury:'priest-light:1:skarbnica-wiary',vision:'priest-shadow:3:uderzenie-wizji',mind:'priest-shadow:1:uderzenie-umyslu',fading:'priest-shadow:1:zanikanie',zeal:'priest-discipline:2:blogoslawiona-gorliwosc',purify:'priest-light:1:oczyszczenie',comfort:'priest-light:1:swiete-slowo-pocieszenie',bull:'monk-brew:1:bycze-zycie',balance:'monk-brew:2:rownowaga-gorzelnika',clear:'monk-brew:1:czysty-umysl-brak-zmartwien',winds:'monk-wind:2:wiatry-krytyczne',ki:'monk-mist:2:ki-otoczenia',wave:'monk-mist:1:pocisk-fali',constant:'monk-mist:3:stala-fala-niebianskiego-przyplywu',healer:'monk-mist:2:lekarz-z-powolania'};
 const turn=h=>h.castingTurns?.turn||1;
 const timed=(h,id)=>{const v=h.castingTurns?.uses?.['time:'+id];return !!v&&turn(h)<v.turn+v.count;};
 const pending=(h,id)=>h.castingTurns?.uses?.[id]?.turn===turn(h);
 function put(h,id,count){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses[id]={turn:turn(h),count};}
 const clearMind=(h,k)=>k.has(ids.clear)&&(Number(h.insanity)||0)===0;
 function skill(c,id,bonus,source){const s=c.skillChances[id];if(!Number.isFinite(s?.chance))return;s.chance+=bonus;s.passiveSource=[s.passiveSource,source+': +'+bonus].filter(Boolean).join('; ');}
 function stat(c,id,bonus,source){c.stats[id]+=bonus;c.talentNotes[id]=[c.talentNotes[id],source+': +'+bonus].filter(Boolean).join('; ');}
 function attackBonus(c,amount,source){for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged])){if(Number.isFinite(a.chance)){a.chance+=amount;a.formula+=' + '+amount+' ('+source+')';a.chanceSources=[...(a.chanceSources||[]),source+': +'+amount];}}c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;}
 function apply(h,c){const k=A.state(h,c).owned;
  if(k.has(ids.discipline))stat(c,'courage',10,'Samodyscyplina');
  if(k.has(ids.staff)&&WarcraftWeapons.active(h.hands,h).some(([,it])=>it.catalogId==='staff'))for(const id of ['dodge','parry'])skill(c,id,5,'Podstawy korzystania z różdżek i kosturów');
  if(k.has(ids.bull)){const bonus=1+Math.floor(c.a.STA/15);if(h.className==='Wojownik'&&h.path==='Karczemny Awanturnik')c.pathAuxEnergyBonus=bonus;else stat(c,'energy',bonus,'Bycze Życie');}
  if(k.has(ids.balance))skill(c,'concentration',5,'Równowaga Gorzelnika');
  if(clearMind(h,k)){stat(c,'fate',1,'Czysty umysł, brak zmartwień');attackBonus(c,3,'Czysty umysł, brak zmartwień');}
  if(k.has(ids.winds))for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))a.criticalBonus=(a.criticalBonus||0)+4;
  if(k.has(ids.censure)){attackBonus(c,5,'Cenzura');for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged])){const p=a.damageParts;if(p){a.damageParts={...p,flat:p.flat+1,modifier:p.modifier+1};a.damage=(p.die?'1d'+p.die:'0')+' + '+(p.modifier+1);}else a.damage+=' + 1';a.damageFormula+=' + 1 (Cenzura)';a.damageSources=[...(a.damageSources||[]),'Cenzura: +1'];}}
  if(timed(h,ids.ki))stat(c,'crit',Math.floor(c.a.SPT/10),'Ki otoczenia');
  if(timed(h,ids.fading)){c.armorExact++;c.armor=Math.floor(c.armorExact);c.timedArmorSource=[c.timedArmorSource,'Zanikanie: +1 do początku następnej tury'].filter(Boolean).join('; ');}
  const wind=h.castingTurns?.uses?.['monk:wind-armor'];if(wind?.turn===turn(h)&&k.has('monk-wind:3:pancerz-wiatru')){const bonus=Math.min(2,wind.count);c.armorExact+=bonus;c.armor=Math.floor(c.armorExact);c.timedArmorSource=[c.timedArmorSource,'Pancerz Wiatru: +'+bonus].filter(Boolean).join('; ');}
 }
 function model(h,c,m){const k=m.state.owned,add=(source,target,field,value,extra={})=>{m.activeRules.push({source,target,advance:0,field,value,...extra});if(!m.links.has(target))m.links.set(target,[]);m.links.get(target).push({source:A.byId[source],part:{advance:0},active:true,unlock:null,text:A.byId[source].text});};
  if(k.has(ids.constant)){add(ids.constant,ids.wave,'Czas rzucania','0,5 tury');add(ids.constant,ids.wave,'Koszt','0 Energii');}
  if(k.has(ids.vision))add(ids.vision,ids.mind,'Obrażenia','1d8+1/15 SPT [Cień]');
  if(k.has(ids.treasury)&&Number(h.current.energy)===c.stats.energy)for(const a of A.data.abilities)for(const field of ['Wartość leczenia','Leczenie','Uzdrowienie'])if(new RegExp('^'+field+':','m').test(a.text))add(ids.treasury,a.id,field,'2+1/5 poziomu',{add:true});
 }
 function effective(a,h,c,text){const k=A.state(h,c).owned;
  if(clearMind(h,k)&&a.kind.includes('aktywna'))text=text.replace(/^(Szansa:[^\n]*)$/m,(line)=>/pewn[eyaą]/i.test(line)?line:line+' + 3');
  if(a.id===ids.purify){const v=h.castingTurns?.uses?.['cleric:purify'],n=v?.turn===turn(h)?Math.min(19,v.count):0;text=text.replace(/^Koszt:[^\n]*/m,'Koszt: '+2**n+' Energii');}
  if(pending(h,'cleric:zeal')&&a.id!==ids.zeal&&a.kind.includes('aktywna')){text=text.replace(/^Czas rzucania:\s*(0,5|1|1,5|2) tur(?:y|a)?\s*$/m,(_,n)=>{const v=Number(n.replace(',','.'))-0.5;return 'Czas rzucania: '+(v<=0?'darmowe':String(v).replace('.',',')+' tury');});if(!a.types.some(t=>/^uderzenie/.test(t)))text=text.replace(/^(Zasięg:\s*)([\d+ /A-Z.,-]+)$/m,'$1$2 + 3');}
   return WarcraftClassBooks.effective(a,h,c,text);
 }
 function restriction(a,h){return a.id===ids.comfort&&(Number(h.insanity)||0)>10?'Święte Słowo: Pocieszenie wymaga najwyżej 10 Punktów Szaleństwa.':'';}
 function onCast(a,h,c,outcome){if(a.id===ids.purify){const v=h.castingTurns?.uses?.['cleric:purify'];put(h,'cleric:purify',Math.min(20,(v?.turn===turn(h)?v.count:0)+1));}if(a.id!==ids.zeal&&a.kind.includes('aktywna'))delete h.castingTurns?.uses?.['cleric:zeal'];if(outcome!=='success')return;if(a.id===ids.zeal)put(h,'cleric:zeal',1);if(a.id===ids.ki)put(h,'time:'+a.id,2);if(a.id===ids.fading)put(h,'time:'+a.id,1);}
 function event(h,c,event){const k=A.state(h,c).owned;if(['move','charge','run'].includes(event)&&k.has('monk-wind:1:ruch-to-zdrowie'))put(h,'monk:moved',1);if(event==='critical'&&k.has('monk-wind:3:pancerz-wiatru')){const v=h.castingTurns?.uses?.['monk:wind-armor'];put(h,'monk:wind-armor',Math.min(2,(v?.turn===turn(h)?v.count:0)+1));return 'Pancerz Wiatru: +1 Pancerza do początku następnej tury (łącznie maks. +2).';}return '';}
 function endTurn(h,c){if(!pending(h,'monk:moved')||!A.state(h,c).owned.has('monk-wind:1:ruch-to-zdrowie'))return;WarcraftBerserker.gain(h,c,1);delete h.castingTurns.uses['monk:moved'];}
 return {ids,apply,model,effective,restriction,onCast,timed,event,endTurn};
})();
