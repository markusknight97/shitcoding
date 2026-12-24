'use strict';
const WarcraftSkills=(()=>{
 const definitions=RULE_DATA.definitions;
 const byId=Object.fromEntries(definitions.map(d=>[d.id,d]));
 const maximum=d=>d.group==='basic'?5:3;
  const cost=(d,rank,h)=>WARCRAFT_BALANCE.skillCosts[d.group][rank-1]-(h?.race==='Pandareni'&&d.group==='battle'&&rank===3?1:0);
  const required=(d,rank)=>WARCRAFT_BALANCE.skillLevels[d.group][rank-1]||1;
 const fresh=()=>{const out=Object.fromEntries(definitions.map(d=>[d.id,{purchases:[],attribute:'',bonus:0}]));out.search.choice='';out.sailing.aboard=false;return out;};
  function validate(raw){const out=fresh();for(const d of definitions){const s=raw?.[d.id];if(!s||typeof s!=='object')continue;out[d.id].purchases=Array.isArray(s.purchases)?s.purchases.slice(0,maximum(d)).filter(p=>p==='general'||p==='racial'||p==='basic'&&d.group==='basic'):[];if(typeof s.attribute==='string')out[d.id].attribute=s.attribute.slice(0,3);if(typeof s.bonus==='number'&&Number.isFinite(s.bonus))out[d.id].bonus=Math.max(-10000,Math.min(10000,s.bonus));}out.search.choice=raw?.search?.choice==='energy'?'energy':raw?.search?.choice==='crit'?'crit':'';out.sailing.aboard=!!raw?.sailing?.aboard;return out;}
 function racial(h){
     const race=RULE_DATA.races[h.race],sources=[race.base,race.subraces[h.subrace]].filter(Boolean).map(source=>WarcraftPosthumous.racialSource(h,source)).concat(WarcraftDragonChampion.additionalRaceSources(h),WarcraftRaceChapter.totals(h)),attributes={},stats={};let generalPU=0,basicPU=0;
   for(const source of sources){for(const [k,v]of Object.entries(source.attributes))attributes[k]=(attributes[k]||0)+v;for(const [k,v]of Object.entries(source.stats))stats[k]=(stats[k]||0)+v;generalPU+=source.generalPU;basicPU+=source.basicPU;}
    const milestones=Math.floor(h.level/5),add=(k,v)=>attributes[k]=(attributes[k]||0)+v;
     if(h.race==='Krasnoludy'&&WarcraftPosthumous.enabled(h,'Pragnienie Odkryć')){const count=WarcraftEquipment.magicalItems(h).length;add('SPT',count);add('STA',count);}
    if(h.race==='Nocne Elfy'&&WarcraftPosthumous.enabled(h,'Dzieci Gwiazd'))add('SPT',2*milestones);
    if(h.race==='Wysokie Elfy'&&WarcraftPosthumous.enabled(h,'Magiczne Zmysły'))add('PER',2*milestones);
    if(h.race==='Taureni'&&WarcraftPosthumous.enabled(h,'Długa Wędrówka')||h.race==='Tuskarrowie'&&WarcraftPosthumous.enabled(h,'Przetrwanie w Chłodzie'))add('STA',2*milestones);
    if(h.race==='Gobliny'&&WarcraftPosthumous.enabled(h,'Niewyparzona Gęba'))add('CHA',2*milestones);
   if(h.race==='Ogry'&&h.subrace==='Ogry Wojownicy')add('STR',2*milestones);
   if(h.race==='Gnomy'&&h.subrace==='Gnomy Gnomereganu'&&h.level>=20){add('INT',2);add('CHA',2);generalPU++;}
   if(h.race==='Arakkoa')generalPU+=[2,4,6,8].filter(l=>h.level>=l).length;
    if(h.race==='Nagi'&&h.subrace==='Myrmidon'){add('STR',Math.min(5,milestones));add('STA',Math.min(5,milestones));if(typeof WarcraftHumanNaga!=='undefined'&&WarcraftHumanNaga.perk(h,'scout'))basicPU+=2;}
   if(h.race==='Murloki'&&h.level>=3){add('AGY',2);add('STA',2);}
   if(h.race==='Murloki'&&h.level>=18)add('STA',4);
    if(h.race==='Aqir'&&WarcraftPosthumous.enabled(h,'Wysłannik Przedwiecznych Bogów'))stats.resist=(stats.resist||0)+1;
   return {attributes,stats,generalPU,basicPU,sources};
 }
 function state(h){
   const race=racial(h),cls=RULE_DATA.classes[h.className],free=Object.fromEntries(definitions.map(d=>[d.id,0]));let duplicateGeneral=0,duplicateBasic=0;
    function grant(id,rank){const d=byId[id];if(h.race==='Kolcobestie'&&d.group==='basic'&&h.racialChapter?.basicRefunds?.includes(id)){duplicateBasic+=rank;return;}const overlap=Math.min(free[id],rank);for(let r=1;r<=overlap;r++)if(d.group==='basic')duplicateBasic++;else duplicateGeneral+=cost(d,r,h);free[id]=Math.max(free[id],rank);}
   for(const [id,rank]of Object.entries(cls.skills))grant(id,rank);
   if(cls.choice){const id=Object.hasOwn(cls.choice,h.startingMastery)?h.startingMastery:Object.keys(cls.choice)[0];grant(id,cls.choice[id]);}
   for(const source of race.sources){for(const [id,rank]of Object.entries(source.skills))grant(id,rank);for(const [id,amount]of Object.entries(source.advancedGifts)){if(free[id]+amount>3)duplicateGeneral+=2*(free[id]+amount-3);free[id]=Math.min(3,free[id]+amount);}}
   // Rangi z dawnych zapisów nie są nowym prezentem ani nowym zakupem.
    free.mbb=Math.max(free.mbb,h.mbb||0);free.mbs=Math.max(free.mbs,h.mbs||0);
    // Ścieżka daje rangę, nie zakup PU; nie modyfikujemy historii zakupów.
     for(const [id,rank]of Object.entries(WarcraftPaths.totals(h).skills)){if(h.race==='Kolcobestie'&&byId[id]?.group==='basic'&&h.racialChapter?.basicRefunds?.includes(id))duplicateBasic+=rank;else free[id]=Math.max(free[id]||0,rank);}
    if(WarcraftForge.active(h)&&WarcraftForge.saved(h).weapon==='soul-dragon')free.mbs=Math.min(3,free.mbs+1);
    const skills={},racialSpent={basic:0,battle:0,advanced:0};let spentGeneral=0,spentBasic=0;
   for(const d of definitions){const source=h.skills[d.id],activeCount=Math.min(source.purchases.length,maximum(d)-free[d.id]);let general=0,basic=0;
       for(let i=0;i<activeCount;i++){const c=cost(d,free[d.id]+i+1,h);if(source.purchases[i]==='racial')racialSpent[d.group]+=c;else if(source.purchases[i]==='basic')basic+=c;else general+=c;}
     spentGeneral+=general;spentBasic+=basic;skills[d.id]={free:free[d.id],rank:free[d.id]+activeCount,activeCount,purchased:source.purchases.length,general,basic};
   }
      const akunda=h.race==='Trolle Zandalari'&&WarcraftRaceChapter.patron(h)==='akunda',racialTotal={basic:akunda?2:0,battle:akunda?2:0,advanced:akunda?2:0,shared:h.race==='Kolcobestie'?2:0},sharedSpent=Object.values(racialSpent).reduce((a,b)=>a+b,0),racialRemaining=Object.fromEntries(['basic','battle','advanced'].map(group=>[group,racialTotal.shared?racialTotal.shared-sharedSpent:racialTotal[group]-racialSpent[group]]));
      return {race,skills,spentGeneral,spentBasic,duplicateGeneral,duplicateBasic,racialSpent,racialTotal,racialRemaining,generalPU:race.generalPU+duplicateGeneral,basicPU:race.basicPU+cls.basicPU+duplicateBasic+(h.className==='Mag'&&h.path==='Dziedzic Tytanów'&&h.level>=13?2:0)};
 }
  function attributes(h,d){if(d.id==='survival'&&h.race==='Vulpera'&&WarcraftPosthumous.enabled(h,'Mistrzowie Przetrwania'))return ['AGY','PER'];return d.attributes;}
 function chances(h,a,states,{overload=0,hasMelee=false}={}){
   const output={};for(const d of definitions){const r=states.skills[d.id].rank,choices=attributes(h,d),stored=h.skills[d.id],attribute=choices.includes(stored.attribute)?stored.attribute:choices[0];
     let modifier;if(d.group==='basic')modifier=[0,10,20,30,35,40][r];else modifier=(d.id==='dodge'?[0,10,15,15]:d.id==='aura'?[0,10,20,25]:d.id==='martial'?[0,10,20,30]:[0,10,20,20])[r];
     let chance=d.group==='advanced'?null:Math.floor((d.group==='basic'?15:10)+(a[attribute]||0)/2+modifier+(states.race.stats[d.id]||0)+stored.bonus+overload);
     if(d.id==='parry'&&!hasMelee)chance=Math.floor(chance/2);
     output[d.id]={attribute,choices,modifier,chance};
   }return output;
 }
 return {definitions,byId,maximum,cost,required,fresh,validate,racial,state,chances,attributes};
})();
