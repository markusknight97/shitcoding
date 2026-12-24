'use strict';
const WarcraftExperience=(()=>{
 function change(current,amount,rate){if(![current,amount,rate].every(Number.isFinite)||!Number.isInteger(amount)||Math.abs(amount)>1000000||rate<0)throw Error('Podaj prawidłową, całkowitą liczbę PD.');const applied=amount>0?Math.floor(amount*rate/100):amount,next=current+applied;if(!Number.isSafeInteger(next)||next<0||next>1000000)throw Error('Łączne doświadczenie musi mieścić się w zakresie 0–1 000 000 PD.');return {applied,next};}
  const levelCost=h=>h.level>=25?null:25+(h.level+1)*25;
  const nextLevel=h=>levelCost(h)===null?null:Math.max(0,Math.floor(levelCost(h)-h.xp));
  function advance(h){const cost=levelCost(h);if(cost===null)return {ok:false,reason:'Postać ma już maksymalny poziom (25).'};if(h.xp<cost)return {ok:false,reason:`Za mało doświadczenia: posiadasz ${h.xp} PD, a awans wymaga ${cost} PD (brakuje ${cost-h.xp} PD).`};return {ok:true,level:h.level+1,xp:h.xp-cost,cost};}
  return {change,nextLevel,levelCost,advance};
})();
