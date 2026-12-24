'use strict';
const WarcraftEquipment = (() => {
  const attributes=['WS','BS','STR','AGY','STA','INT','SPT','PER','CHA'];
  const slots={head:'Głowa',torso:'Tułów',arms:'Ręce',legs:'Nogi',talisman:'Talizman',cloak:'Peleryna',other:'Inne'};
  const types={none:'Brak elementu',cloth:'Tkanina',leather:'Skóra',light:'Pancerz lekki',plate:'Pancerz płytowy',accessory:'Przedmiot dodatkowy'};
  const rarities={ordinary:'Zwyczajny',magic:'Magiczny',artifact:'Artefakt',relic:'Relikt'};
  // Strona 487: głowa/ręce/nogi mają te same wartości; tułów własny wiersz.
  const table={cloth:[[.25,.25,.5,.75],[.75,.75,1,1.25]],leather:[[.5,.5,.75,1],[1,1,1.25,1.5]],light:[[.75,.75,1,1.25],[1.25,1.25,1.5,1.75]],plate:[[1,1,1.25,1.5],[1.5,1.5,1.75,2]]};
  const number=v=>typeof v==='number'&&Number.isFinite(v)?Math.max(-1000000,Math.min(1000000,v)):0;
  const statKeys=['hp','energy','crit','xpRate','speed','move','charge','run','range','throwRange','stamina','load','courage','preparation','fate'];
  const statBonuses=raw=>Object.fromEntries(statKeys.filter(k=>number(raw?.[k])).map(k=>[k,number(raw[k])]));
  // Rodzaje pancerza dostępne klasom (podręcznik, tabela pancerzy) i zmiany
  // wynikające z perków ścieżek. Zmiana jest wyłącznie ostrzeżeniem — karta
  // nie zdejmuje ani nie wyłącza niedostępnego elementu.
  const armorTypes=['cloth','leather','light','plate'];
  const baseArmor={
    Wojownik:['cloth','leather','light','plate'],Paladyn:['cloth','leather','light','plate'],
    Łowca:['cloth','leather','light'],Łotr:['cloth','leather'],Kapłan:['cloth'],
    Mnich:['cloth','leather'],Druid:['cloth','leather'],Szaman:['cloth','leather','light'],
    Czarnoksiężnik:['cloth'],Mag:['cloth'],Majster:['cloth','leather']
  };
  const armorChanges={
    'p61-l1-0-2':{remove:['light','plate']},'p66-l1-0-1':{remove:['light','plate']},
    'p68-l1-0-2':{remove:['plate']},'p69-l1-0-0':{remove:['plate']},
    'p84-l1-0-0':{remove:['light']},'p85-l1-0-3':{remove:['light']},'p86-l1-0-0':{remove:['light']},
    'p122-l1-0-3':{remove:['leather']},'p143-l1-0-1':{remove:['leather','light']},'p145-l1-0-0':{remove:['light']},
    'p91-l8-2-0':{add:['light','plate']},'p101-l7-2-0':{add:['light']},
    'p105-l1-0-2':{add:['leather']},'p105-l12-3-1':{add:['light']},'p107-l1-0-2':{add:['leather']},
    'p118-l11-2-1':{add:['light']},'p119-l10-3-2':{add:['light']},
    'p151-l1-0-0':{add:['leather']},'p154-l1-0-1':{add:['light']},'p159-l9-2-1':{add:['leather']},
    'p166-l7-2-0':{add:['light']}
  };
  const accessory=slot=>['talisman','cloak','other'].includes(slot);
  function armorAccess(h){
    const className=h?.className||'',base=baseArmor[className]||armorTypes;
    const selected=typeof WarcraftPaths!=='undefined'&&WarcraftPaths.perks?WarcraftPaths.perks(h)||[]:[];
    const blackFlight=className==='Kapłan'&&h?.path==='Zawierzony Smokom'&&h?.pathBonuses?.['Kapłan|Zawierzony Smokom']?.flight==='black'&&selected.some(p=>p.id==='p106-l12-3-1');
    return Object.fromEntries(armorTypes.map(type=>{
      const label=types[type],baseAllowed=base.includes(type);
      let allowed=baseAllowed,source=null,blockedBy=null;
      for(const perk of selected){
        const change=armorChanges[perk.id];if(!change)continue;
        if(change.remove?.includes(type)){allowed=false;blockedBy=perk;source=null;}
        if(change.add?.includes(type)){allowed=true;source=perk;blockedBy=null;}
      }
      if(type==='leather'||type==='light')if(blackFlight&&!allowed){allowed=true;source='Czarne Smocze Stado';blockedBy=null;}
      let reason='';
      if(!allowed)reason=blockedBy?'Perk „'+blockedBy.name+'” ('+(h?.path||'ścieżka')+', str. '+blockedBy.page+') odbiera klasie '+className+' dostęp do: '+label+'.':'Klasa '+className+' nie ma dostępu do: '+label+'.';
      return [type,{type,label,allowed,base:baseAllowed,reason,source:typeof source==='string'?{name:source}:source?{perkId:source.id,name:source.name,page:source.page}:null,blockedBy:blockedBy?{perkId:blockedBy.id,name:blockedBy.name,page:blockedBy.page}:null}];
    }));
  }
  const freshItem=slot=>({name:'',type:accessory(slot)?'accessory':'none',equipped:false,rarity:'ordinary',effects:'',weight:0,armorBonus:0,resistBonus:0,bonuses:Object.fromEntries(attributes.map(k=>[k,0]))});
  const fresh=()=>Object.fromEntries(Object.keys(slots).map(slot=>[slot,freshItem(slot)]));
  function validateItem(slot,item){
      const out=freshItem(slot);
      if(!item||typeof item!=='object')return out;
      for(const field of ['name','effects'])if(typeof item[field]==='string')out[field]=item[field].slice(0,field==='name'?200:10000);
      if(Object.hasOwn(types,item.type))out.type=item.type;
      if(accessory(slot)){out.type='accessory';out.equipped=typeof item.equipped==='boolean'?item.equipped:typeof item.type==='string'&&item.type!=='none';}
       if(Object.hasOwn(rarities,item.rarity))out.rarity=item.rarity;
       out.weight=typeof item.weight==='number'&&Number.isFinite(item.weight)?Math.max(0,Math.min(1000000,item.weight)):0;
       out.armorBonus=number(item.armorBonus);out.resistBonus=number(item.resistBonus);
        if(item.statBonuses)out.statBonuses=statBonuses(item.statBonuses);
        if(item.smithWork)out.smithWork=WarcraftSmithWork.validate(item.smithWork);
       if(item.forgeGifts){out.forgeGifts=WarcraftForge.itemGifts(item.forgeGifts);out.forgeCharges=WarcraftForge.sanitizeCharges(item.forgeGifts,item.forgeCharges);}
        if(item.forgeMechanical===true)out.forgeMechanical=true;
         if(item.nagaBelt===true)out.nagaBelt=true;
         if(item.pathItem==='brawler-mug')out.pathItem='brawler-mug';
      for(const key of attributes)out.bonuses[key]=Math.floor(number(item.bonuses?.[key]));
      return out;
  }
  function validate(raw){
    return Object.fromEntries(Object.keys(slots).map(slot=>[slot,validateItem(slot,raw?.[slot])]));
  }
  // Slot oznacza noszenie. Dawny checkbox equipped nie wyłącza już akcesoriów.
  const active=(slot,item)=>accessory(slot)?!!(item.name?.trim()||item.effects?.trim()||item.weight||item.armorBonus||item.resistBonus||item.rarity&&item.rarity!=='ordinary'||Object.values(item.bonuses||{}).some(Boolean)||Object.values(statBonuses(item.statBonuses)).some(Boolean)):item.type!=='none';
  function magicalItems(h){const rarities=['magic','artifact','relic'];return [...Object.entries(h.armorPieces).filter(([slot,item])=>active(slot,item)&&rarities.includes(item.rarity)).map(([slot,item])=>item.name||slots[slot]),...WarcraftWeapons.active(h.hands,h).filter(([,item])=>rarities.includes(item.rarity)).map(([,item])=>item.name||WarcraftWeapons.catalog[item.catalogId].name)];}
  function value(slot,item){return !active(slot,item)?0:(!accessory(slot)&&table[item.type]?table[item.type][slot==='torso'?1:0][Object.keys(rarities).indexOf(item.rarity)]:0)+(item.armorBonus||0);}
  function totals(pieces){
    const bonuses=Object.fromEntries(attributes.map(k=>[k,0])),stats=Object.fromEntries(statKeys.map(k=>[k,0]));let armor=0,resist=0;
    for(const slot of Object.keys(slots)){const item=pieces[slot];armor+=value(slot,item);if(active(slot,item)){resist+=item.resistBonus||0;for(const key of attributes)bonuses[key]+=item.bonuses[key];for(const [key,value]of Object.entries(statBonuses(item.statBonuses)))stats[key]+=value;}}
    if(active('torso',pieces.torso)&&WarcraftForge.has(pieces.torso,'Akumulator Magiczny'))stats.energy+=3;
    return {armor,resist,bonuses,stats};
  }
   function damage({physical=0,magic=0,piercing=0,trueDamage=0,hp,shield=0,armor=0,resist=0,ignorePain=false}){
    const positive=v=>Math.max(0,Math.floor(number(v)));
    let remainingShield=positive(shield);const parts=[];
    for(const [name,amount,reduction]of [['Fizyczne',physical,positive(armor)],['Magiczne',magic,positive(armor)+positive(resist)],['Przebijające',piercing,positive(resist)],['Prawdziwe',trueDamage,0]]){
      const incoming=positive(amount),absorbed=Math.min(incoming,remainingShield);remainingShield-=absorbed;
       const afterShield=incoming-absorbed,rawLoss=Math.max(0,afterShield-reduction),loss=ignorePain?Math.floor(rawLoss/2):rawLoss;
       parts.push({name,incoming,absorbed,reduction:Math.min(afterShield,reduction),loss,...(rawLoss>loss?{mitigated:rawLoss-loss}:{})});
    }
    const total=parts.reduce((s,p)=>s+p.loss,0);
    return {parts,total,hp:Math.floor(number(hp))-total,shield:remainingShield};
  }
  return {attributes,slots,types,rarities,accessory,active,magicalItems,fresh,freshItem,validate,validateItem,value,totals,damage,statKeys,statBonuses,armorTypes,baseArmor,armorChanges,armorAccess};
})();
