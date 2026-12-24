'use strict';
// Złom (str. 384): zasób postaci ze zdolnością „Złom”. Dzienna generacja: 1/15 INT po nowym dniu.
// Zasób o nazwie „Złom” jest od razu rozpoznawany przez parser kosztów zdolności (str. 384, np. stacje).
const WarcraftScrap=(()=>{
  const ID='tinker-general:1:zlom';
  let calc=null;
  function setCalculator(fn){calc=fn;}
  function resource(h){return (h.extraResources||[]).find(r=>r.id==='scrap'||WarcraftAbilities.norm(r.name)==='zlom');}
  function owned(h){if(!calc)return false;try{const c=calc(h);return WarcraftAbilities.state(h,c).owned.has(ID);}catch{return false;}}
  function sync(h){if(!owned(h))return false;h.extraResources||=[];if(resource(h))return false;if(h.extraResources.length>=30)return false;h.extraResources.push({id:'scrap',name:'Złom',current:0});return true;}
  function newDay(h){const r=resource(h);if(!r||!owned(h))return '';const gain=Math.max(0,Math.floor(calc(h).a.INT/15));if(!gain)return '';r.current=Math.min(1000000,(Number(r.current)||0)+gain);return 'Złom: wygenerowano '+gain+' j. dziennie (1/15 INT, str. 384). Dejmij punkty ręcznie, gdy materiały zużyjesz.';}
  return {sync,newDay,resource,setCalculator,owned};
})();
