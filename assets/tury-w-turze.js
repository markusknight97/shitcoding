'use strict';
// Ilość tur w turze (podręcznik str. 11, „Otrzymywanie/utrata tur”).
// Baza: 1 tura do dyspozycji (0,5 + 0,5 albo akcja za 1 turę). Wartość maksymalną
// zmienia ręczna korekta ✎ w Podsumowaniu (summaryEdits['turns'], w turach) — w niej
// rozliczane są też zdolności i efekty dające dodatkowe „tury w turze”.
// Pula jest zużywana przez niedarmowe zdolności o czasie „X tury”; liczymy w połówkach
// tury (1 połówka = 0,5 tury), aby zapis w castingTurns.uses pozostał całkowitoliczbowy.
const WarcraftTurnBudget=(()=>{
 const textarea=a=>(a&&typeof a.text==='string')?a.text:'';
 function state(h){
  const turns=WarcraftCasting.validateTurns(h.castingTurns),use=turns.uses['turn:spent'];
  const spent=use&&use.turn===turns.turn?use.count:0;
    const max=2+Math.round((WarcraftSummaryEdits.bonus(h,'turns'))*2)+WarcraftBattleBard.extraHalves(h)+WarcraftWarriorFurther.extraHalves(h)+WarcraftRaceChapter.extraHalves(h)+(WarcraftRaceReports.goblin(h)?1:0)+(typeof WarcraftTitanPantheon!=='undefined'?WarcraftTitanPantheon.extraHalves(h):0);
  return {turn:turns.turn,maxHalves:Math.max(0,max),spent,remaining:Math.max(0,max)-spent};
 }
 // Tekst z p.11: licznik „Pozostało”. Wartość ≤ 0 pokazujemy jako brak tur.
 function text(halves){
  if(!Number.isFinite(halves))return '';
  if(halves<=0)return 'brak tur (wyłącznie akcje darmowe)';
  const t=halves/2,rounded=Math.round(t*100)/100;
  const value=Number.isInteger(rounded)?String(rounded):String(rounded).replace('.',',');
  return value+(rounded===1?' tura':!Number.isInteger(rounded)?' tury':rounded%10>=2&&rounded%10<=4&&(rounded%100<12||rounded%100>14)?' tury':' tur');
 }
 // Koszt czasu rzucania w połówkach tury: 0 = darmowe/Inne, null = czas niejednoznaczny
 // (np. minuty, „według opisu”) — taki rzut nie jest pilnowany i rozliczaj ręcznie.
 function costOf(a,h,c,m){
  if(!a||!a.kind||!a.kind.includes('aktywna'))return 0;
  let casting='';
  try{casting=(WarcraftAbilityEffects.effective(a,h,c,m)||textarea(a));}catch(e){casting=textarea(a);}
  const line=String(casting).match(/Czas rzucania:\s*([^\n;\]]+)/i)?.[1]||a.casting||'';
  if(/^reakcja$/i.test(line.trim()))return 0;
  if(/darmow|natychmiastow/i.test(line))return 0;
    if(WarcraftCasting.isOther(a)&&!a.scrollId&&a.name!=='Bitewny Rytm'&&!a.dragonLairOther&&!a.racialTimedOther)return 0;
  if(/p[óoł]*\s*tur/i.test(line)&&!/(\d+(?:[.,]\d+)?)/.test(line))return 1;
  const match=line.match(/(\d+(?:[.,]\d+)?)\s*(?:pełne\s+)?tur(?:a|e|y|ach|z[ey])?\b/i);
  if(!match)return null;
  return Math.max(1,Math.round(Number(match[1].replace(',','.'))*2));
 }
 // Treść licznika do Podsumowania: maksimum i pozostało w bieżącej turze.
 function display(h){
  const s=state(h);
  return {max:text(s.maxHalves),remaining:'Pozostało: '+text(s.remaining),spent:s.spent,maxHalves:s.maxHalves,remainingHalves:s.remaining};
 }
  const actionNames={attack:'Atak',shot:'Strzał',reaction:'Reakcja',ability:'Użycie zdolności',move:'Ruch',other:'Inne'};
  function actionType(a,h,c,m){
    const full=WarcraftAbilityEffects.effective(a,h,c,m),casting=full.match(/^Czas rzucania:\s*(.+)$/m)?.[1]||a.casting||'';
    if(/darmow|natychmiastow/i.test(casting))return null;
    const types=(full.match(/^Typ:\s*(.+)$/m)?.[1]||a.types?.join(',')||'').split(/[,;]/).map(WarcraftAbilities.norm);
    if(WarcraftCasting.isOther(a,h)||types.includes('inne'))return 'other';
    if(types.includes('uderzenie')||types.includes('atak'))return 'attack';if(types.includes('strzal'))return 'shot';
    if(types.includes('reakcja'))return 'reaction';if(types.includes('translokacja')||types.includes('ruch'))return 'move';
    return 'ability';
  }
  function actionReason(h,type,c){if(!type||['move','other'].includes(type)||WarcraftBerserker.repeat(h,c))return '';const s=WarcraftCasting.validateTurns(h.castingTurns),used=s.uses['turn:action:'+type];return used?.turn===s.turn?'Wykorzystano akcję typu „'+actionNames[type]+'” w tej turze.':'';}
  function recordAction(h,type,halves=0){const s=WarcraftCasting.validateTurns(h.castingTurns);for(const [key,count]of [['turn:action:'+type,type?1:0],['turn:spent',halves]])if(count){const old=s.uses[key];s.uses[key]={turn:s.turn,count:(old?.turn===s.turn?old.count:0)+count};}h.castingTurns=s;}
  return {state,text,costOf,display,actionNames,actionType,actionReason,recordAction};
})();
