'use strict';
// Księgi Łotra 10.1.0: wyłącznie efekty o obserwowalnych warunkach.
const WarcraftRogue=(()=>{
 const ids={luck:'rogue-assassination:1:szczescie-zabojcy',backup:'rogue-assassination:1:plan-zapasowy',heart:'rogue-shadows:2:mroczne-serce',fast:'rogue-shadows:2:szybki-i-ciemny',defense:'rogue-combat:1:postawa-defensywna',adrenaline:'rogue-combat:3:naplyw-adrenaliny',dance:'rogue-shadows:3:taniec-cieni'};
 const known=(h,c)=>WarcraftAbilities.state(h,c).owned;
 const timed=(h,id)=>{const s=h.castingTurns,v=s?.uses?.['time:'+id];return !!v&&s.turn<v.turn+v.count;};
 function apply(h,c){const k=known(h,c);if(k.has(ids.luck)){c.stats.fate++;c.talentNotes.fate=(c.talentNotes.fate||'')+' Szczęście Zabójcy: +1.';}if(k.has(ids.fast)){c.stats.speed+=3;c.talentNotes.speed=(c.talentNotes.speed||'')+' Szybki i Ciemny: +3.';}if(k.has(ids.heart)&&c.skillChances.stealth?.chance!==null&&c.skillChances.stealth){c.skillChances.stealth.chance+=5;c.skillChances.stealth.passiveSource='Mroczne Serce: +5';}if(timed(h,ids.defense))for(const id of ['dodge','parry','endurance'])if(c.skillChances[id]?.chance!==null&&c.skillChances[id]){c.skillChances[id].chance+=5;c.skillChances[id].passiveSource=(c.skillChances[id].passiveSource||'')+' Postawa defensywna: +5';}if(timed(h,ids.dance)){c.handTotals.block+=15;c.paladinBlockSource=[c.paladinBlockSource,'Taniec Cieni: +15%'].filter(Boolean).join('; ');}}
 function restriction(a,h,c){return a.id===ids.adrenaline&&Number(h.current.hp)>=c.stats.hp/2?'Napływ Adrenaliny wymaga mniej niż 50% maksymalnego Życia.':'';}
 function onCast(a,h,c,outcome){if(outcome!=='success')return;if(a.id===ids.backup){const before=Number(h.current.stamina)||0;h.current.stamina=Math.max(before,Math.min(c.stats.stamina,before+2));}const duration=a.id===ids.defense?1:[ids.adrenaline,ids.dance].includes(a.id)?3:0;if(duration){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses['time:'+a.id]={turn:h.castingTurns.turn,count:duration};}}
 function startTurn(h,c){const s=h.castingTurns,v=s?.uses?.['time:'+ids.adrenaline];if(!v||s.turn<=v.turn||s.turn>v.turn+3)return;WarcraftBerserker.gain(h,c,2);}
 return {ids,apply,restriction,onCast,startTurn,timed};
})();
