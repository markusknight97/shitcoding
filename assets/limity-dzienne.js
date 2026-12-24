'use strict';
const WarcraftDailyLimits=(()=>{
 const words={raz:1,jeden:1,dwa:2,dwie:2,trzy:3,cztery:4,piec:5,szesc:6,siedem:7,osiem:8,dziewiec:9,dziesiec:10};
 function validate(raw){const out={};for(const [key,value]of Object.entries(raw||{}).slice(0,2000))if(!['__proto__','constructor','prototype'].includes(key)&&key.length<=200&&Number.isInteger(value)&&value>0)out[key]=Math.min(1000000,value);return out;}
   function limit(a,h,c,m){
    if(WarcraftFallenSoldier.active(h)&&WarcraftFallenSoldier.special(a)&&a.name==='W objęciach śmierci')return WarcraftFallenSoldier.bastionLimit(h);
   if(a.id==='druid-balance:1:astrologia')return 1;
  const E=WarcraftAbilityEffects,text=E.parts(E.effective(a,h,c,m)).filter(p=>!p.advance||E.status(h,a.id,p.advance).active).map(p=>p.text).join(' '),n=WarcraftAbilities.norm(text).replace(/\s+/g,' ');
  const re=/((?:\d+\s*\+\s*)?\d+(?:\s*\/\s*\d+)?(?:\s*(?:str|sta|agy|per|int|spt|cha|ws|bs|poziomu|poziom))?|raz|jeden|dwa|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec)\s*(?:razy|raz)?\s*(?:na\s+(?:dzien|dobe|24\s+godzin(?:y)?)(?!\w)|dziennie\b)/g;
  let last=null;for(const match of n.matchAll(re)){
   // Limit per cel/sojusznik wymaga identyfikacji celu, nie jest limitem bohatera.
   if(/(?:cel|sojusznik|wrog|istot)\w*\s*$/.test(n.slice(Math.max(0,match.index-35),match.index)))continue;
   try{const value=words[match[1]]??(/^\d+$/.test(match[1])?Number(match[1]):WarcraftAbilityFormulas.evaluate(match[1].replace(/poziomu/g,'poziom').replace(/\b(str|sta|agy|per|int|spt|cha|ws|bs)\b/g,s=>s.toUpperCase()),h,c).constant);if(Number.isFinite(value))last=Math.max(0,Math.floor(value));}catch(e){/* Niejednoznaczny limit zostaje do rozliczenia z MG. */}
  }
  if(last!==null&&a?.sourceTag==='Ścieżka'&&['Dar Naaru','Gniew Naaru'].includes(a.name)&&WarcraftPaths.has(h,'Czempion Naaru'))return last+2; // Czempion Naaru (str. 76): bonus poziomu 1 ścieżki dodatkowo 2 razy na dzień.
  return last;
 }
 function reason(a,h,c,m){const mountReason=WarcraftPaladin.mountDailyReason(a,h);if(mountReason)return mountReason;const max=limit(a,h,c,m);return max!==null&&(h.dailyUses?.[a.id]||0)>=max?'Wykorzystano limit dzienny „'+a.name+'” ('+(h.dailyUses?.[a.id]||0)+' / '+max+'). Odpoczynek — zacznij nowy dzień w Upływie czasu.':'';}
 function record(a,h,c,m){if(limit(a,h,c,m)===null)return;h.dailyUses=validate(h.dailyUses);h.dailyUses[a.id]=Math.min(1000000,(h.dailyUses[a.id]||0)+1);}
  function newDay(h){
   WarcraftFeastBlessing.newDay(h);
   WarcraftMageDecisions.newDay(h);
   if(typeof WarcraftTitanHeir!=='undefined')WarcraftTitanHeir.newDay(h);
   if(typeof WarcraftTitanPantheon!=='undefined')WarcraftTitanPantheon.newDay(h);
   const ids=Object.keys(h.dailyUses||{}),s=h.castingTurns?.uses;
   if(s)for(const id of ids)for(const key of [id,'cooldown:'+id,'reduction:'+id])delete s[key];
   h.dailyUses={};
  WarcraftClassBooks.newDay(h);
  WarcraftScrolls.newDay(h);
  WarcraftMech.newDay(h);
  const scrap=typeof WarcraftScrap!=='undefined'?WarcraftScrap.newDay(h):'';
  WarcraftCooking.rest(h);
  const dawn=WarcraftForge.dawn(h);
  return 'Nowy dzień: odnowiono dzienne limity użyć (dzień / doba / 24 godziny / noc); zakończono dzienne efekty posiłków.'+(dawn.length?' O świcie wzmocnienia odnowiły ładunki: '+dawn.join(' '):'')+(scrap?' '+scrap:'');
  }
  return {validate,limit,reason,record,newDay};
})();
