'use strict';
const WarcraftWeapons = (() => {
  const E=WarcraftEquipment;
  const catalog={};
  function add(id,name,kind,hands,die,attr,divisor,effect='',extra={}){catalog[id]={name,kind,hands,die,attr,divisor,effect,flat:0,...extra};}
  add('none','Pusta dłoń','none',1,0,'STR',20);
  add('slayerHarpoon','Szczęśliwy Harpun','melee',1,6,'STR',20,'Pogromca, str. 61: skalowane premie tylko podczas używania.',{flexible:true});
  add('brawlerMug','Ulubiony Kufel','melee',1,6,'STR',20,'Karczemny Awanturnik, str. 63: skalowane premie tylko podczas używania.');
  add('sword1','Miecz jednoręczny','melee',1,6,'STR',20,'Sukces Parady w zakresie 5 + WS/2 wzmacnia następny atak o 1 (do 2 razy).');
  add('axe1','Topór jednoręczny','melee',1,6,'STR',20,'Trafienie w zakresie 5 + WS/2 nakłada krwawienie: 2 prawdziwe obrażenia przez 2 tury; bez kumulacji.');
  add('mace1','Młot / maczuga jednoręczna','melee',1,6,'STR',20,'Trafienie w zakresie 5 + WS/2 ignoruje 2 Pancerza celu.');
  add('pole1','Broń drzewcowa jednoręczna','melee',1,6,'STR',20,'Atak reakcji w zakresie 5 + WS/2 wzmacnia następny atak o 1 (do 2 razy).');
  add('dagger','Sztylet','melee',1,6,'PER',20,'Obrażenia korzystają z PER. Ukryty sztylet: −25 do testów Przeszukiwania w celu jego znalezienia.');
  add('sword2','Miecz dwuręczny','melee',2,10,'STR',10,'Sukces Parady w zakresie 5 + WS/2 wzmacnia następny atak o 2 (do 2 razy).');
  add('axe2','Topór dwuręczny','melee',2,10,'STR',10,'Trafienie w zakresie 5 + WS/2 nakłada krwawienie: 2 prawdziwe obrażenia przez 3 tury; bez kumulacji.');
  add('mace2','Młot / maczuga dwuręczna','melee',2,10,'STR',10,'Trafienie w zakresie 5 + WS/2 ignoruje 3 Pancerza celu.');
  add('pole2','Broń drzewcowa dwuręczna','melee',2,10,'STR',10,'Atak reakcji w zakresie 5 + WS/2 wzmacnia następny atak o 2 (do 2 razy).');
  add('staff','Kostur','melee',2,8,'STR',10,'+5 UM. W jednej dłoni: 1d6 + STR/20; w dwóch: 1d8 + STR/10.',{flexible:true,um:5});
  add('javelin','Oszczep / harpun','thrown',1,8,'STR',20,'20% szansy na złamanie po rzucie. W zwarciu: −10 do trafienia.');
  add('throwAxe','Topór do miotania','thrown',1,6,'STR',20,'10% szansy na złamanie po rzucie. W zwarciu: −10 do trafienia.');
  add('throwDagger','Sztylet do rzucania','thrown',1,6,'PER',20,'10% szansy na złamanie po rzucie. W zwarciu: −10 do trafienia.');
  add('crossbow1','Kusza jednoręczna','ranged',1,6,'PER',20,'Trafienie strzałem w zakresie 5 + BS/2 stopni sukcesu zapewnia penetrację 1 Pancerza.');
  add('gun1','Broń palna jednoręczna','ranged',1,6,'PER',20,'Strzał w zakresie 5 + BS/2: dodatkowa amunicja i +1d4 obrażeń.');
  add('wand','Różdżka','ranged',1,6,'INT',20,'Do szansy strzału dodaje UM/5. Wymaga odpowiedniej zdolności pasywnej.',{wand:true});
  add('bow','Łuk','ranged',2,8,'PER',10,'Po strzale z Ukrycia: darmowy test Ukrycie −10 pozwala pozostać w ukryciu.');
  add('crossbow2','Kusza dwuręczna','ranged',2,8,'PER',10,'Strzał z 3 stopniami sukcesu zapewnia penetrację 2 Pancerza.');
  add('gun2','Broń palna dwuręczna','ranged',2,8,'PER',10,'Strzał w zakresie 5 + BS/2: zużycie 2 dodatkowych amunicji i +1d6 obrażeń.');
  add('shield','Tarcza','shield',1,0,'STR',20,'15% szansy na Blok. Wymaga odpowiedniej zdolności pasywnej.',{block:15});
  add('improvisedShield','Tarcza improwizowana','shield',1,0,'STR',20,'10% szansy na Blok. Wymaga odpowiedniej zdolności pasywnej.',{block:10});
  add('improvised1','Broń improwizowana jednoręczna','melee',1,6,'STR',20,'−10 do trafienia; obrażenia 1d6 − 1 + STR/20.',{flat:-1,penalty:-10});
  add('improvised2','Broń improwizowana dwuręczna','melee',2,10,'STR',10,'−10 do trafienia; obrażenia 1d10 − 2 + STR/10.',{flat:-2,penalty:-10});
  add('customMelee','Własna broń wręcz','melee',1,6,'STR',20,'Parametry i efekty ustal z MG.',{custom:true,flexible:true});
  add('customRanged','Własna broń dystansowa','ranged',1,6,'PER',20,'Parametry i efekty ustal z MG.',{custom:true,flexible:true});
  add('customThrown','Własna broń miotana','thrown',1,6,'STR',20,'W zwarciu: −10 do trafienia. Pozostałe parametry ustal z MG.',{custom:true,flexible:true});
   add('item','Inny przedmiot (np. talizman)','item',1,0,'STR',20,'Sam przedmiot nie jest bronią. Bonusy wpisz poniżej.');
   add('grimoire','Grymuar Mrocznych Mocy','item',1,0,'STR',20,'Talent Grymuar (str. 366). Wymaga ukończenia zadania; premie INT/SPT i wiedza Księgi liczone automatycznie, gdy jest trzymana w aktywnej dłoni.');
  const number=v=>typeof v==='number'&&Number.isFinite(v)?Math.max(-100000,Math.min(100000,v)):0;
  const item=()=>({catalogId:'none',name:'',grip:1,rarity:'ordinary',effects:'',weight:0,hitBonus:0,damageBonus:0,armorBonus:0,resistBonus:0,umBonus:0,die:6,damageAttr:'STR',divisor:20,bonuses:Object.fromEntries(E.attributes.map(k=>[k,0]))});
  const fresh=()=>({main:item(),off:item()});
   const hands=item=>catalog[item.catalogId].flexible?item.grip:catalog[item.catalogId].hands;
   // Przed calculate: Uścisk nie ma wymagań zależnych od cech ani wyposażenia.
   // Sprawdzamy realne źródło nabycia i dostęp bez wywoływania pełnego calculate.
   const giant=h=>!!h&&WarcraftWarriorBooks.unconditional(h,'war-fury:3:uscisk-giganta');
   const melee=item=>['melee','thrown'].includes(catalog[item.catalogId]?.kind);
   const giantPair=(equipment,h)=>giant(h)&&melee(equipment.main)&&melee(equipment.off);
   const effectiveHands=(item,h,equipment=h?.hands)=>equipment&&giantPair(equipment,h)&&Object.values(equipment).includes(item)&&melee(item)?1:hands(item);
   const kingdomPair=(equipment,h)=>h&&melee(equipment.main)&&hands(equipment.main)===2&&catalog[equipment.off.catalogId]?.kind==='shield'&&(WarcraftKnight.has(h,'Obrońca Królestwa')||WarcraftPaths.has?.(h,'Ciężar Sprawiedliwości'));
   function canEquip(h,item,hand){if(hand==='main')return true;if(hand!=='off')return false;return hands(item)===1&&hands(h.hands.main)!==2||giant(h)&&melee(item)&&melee(h.hands.main)||kingdomPair({...h.hands,off:item},h);}
   function equipSlots(h,item,hand){const next={...h.hands,[hand]:item};return hand==='main'&&hands(item)===2&&!giantPair(next,h)&&!kingdomPair(next,h)?['main','off']:[hand];}
  function validateItem(source){
      const out=item();
      if(!source||typeof source!=='object')return out;
      if(Object.hasOwn(catalog,source.catalogId))out.catalogId=source.catalogId;
      for(const key of ['name','effects'])if(typeof source[key]==='string')out[key]=source[key].slice(0,key==='name'?200:10000);
      if(source.techMod===true)out.techMod=true;
       if(typeof source.soulId==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(source.soulId))out.soulId=source.soulId;
       if(source.forgeGifts){out.forgeGifts=WarcraftForge.itemGifts(source.forgeGifts);out.forgeCharges=WarcraftForge.sanitizeCharges(source.forgeGifts,source.forgeCharges);}
       if(source.grip===2)out.grip=2;
       if(source.smithWork)out.smithWork=WarcraftSmithWork.validate(source.smithWork);
      if(Object.hasOwn(E.rarities,source.rarity))out.rarity=source.rarity;
      out.weight=typeof source.weight==='number'&&Number.isFinite(source.weight)?Math.max(0,Math.min(1000000,source.weight)):0;
      for(const key of ['hitBonus','damageBonus','armorBonus','resistBonus','umBonus'])out[key]=number(source[key]);
      out.die=Math.max(0,Math.min(100,Math.floor(source.die===undefined?6:number(source.die))));
      if(E.attributes.includes(source.damageAttr))out.damageAttr=source.damageAttr;
      out.divisor=Math.max(1,Math.floor(source.divisor===undefined?20:number(source.divisor)));
      for(const key of E.attributes)out.bonuses[key]=Math.floor(number(source.bonuses?.[key]));
      return out;
  }
  function validate(raw){
    return {main:validateItem(raw?.main),off:validateItem(raw?.off)};
  }
   function active(equipment,h){const paired=giantPair(equipment,h)||kingdomPair(equipment,h),held=Object.entries(equipment).filter(([slot,it])=>it.catalogId!=='none'&&(slot==='main'||paired||hands(equipment.main)!==2&&hands(it)===1));return h?WarcraftBerserker.fists(h,equipment,held):held;}
  function totals(equipment,h){
    const result={bonuses:Object.fromEntries(E.attributes.map(k=>[k,0])),armor:0,resist:0,um:0,block:0};
     for(const [,it]of active(equipment,h)){for(const key of E.attributes)result.bonuses[key]+=it.bonuses[key];result.armor+=it.armorBonus;result.resist+=it.resistBonus;result.um+=(catalog[it.catalogId].um||0)+it.umBonus;result.block=Math.max(result.block,catalog[it.catalogId].block||0);}
    if(h&&WarcraftForge.active(h)){const selected=WarcraftForge.saved(h).weapon,soul=WarcraftForge.weapons[selected];if(soul&&active(equipment,h).some(([,it])=>it.catalogId===selected))for(const key of soul.attributes)result.bonuses[key]+=1+Math.floor(h.level/5);}
    return result;
  }
  function attacks(h,a,um){
     const equipped=active(h.hands,h),berserker=WarcraftBerserker.weaponContext(h,equipped);
    function describe(slot,it,mode){
      const original=catalog[it.catalogId],flat=WarcraftWarriorFurther.flat(h,it,original.flat),d=flat===original.flat?original:{...original,flat},thrown=d.kind==='thrown',ranged=mode==='ranged';
       const baseProfile={attr:d.custom?it.damageAttr:d.attr,divisor:d.custom?it.divisor:it.catalogId==='staff'&&hands(it)===1?20:d.divisor,die:d.custom?it.die:it.catalogId==='staff'&&hands(it)===1?6:d.die};
        const {attr,divisor:normalDivisor,die}=WarcraftWarriorFurther.profile(h,it,WarcraftBerserker.profile(h,it,baseProfile,mode,berserker));
       const giantGrip=hands(it)===2&&effectiveHands(it,h)===1,divisor=giantGrip&&attr==='STR'?20:normalDivisor,trMod=h&&it.techMod===true&&(WarcraftMech.has(h,'Technologiczne Bronie')||(typeof WarcraftSzalonyNaukowiec!=='undefined'&&WarcraftSzalonyNaukowiec.has(h,'Technologiczne Bronie'))),mechSub=WarcraftMech.substitute(h)||trMod,dmgAttr=mechSub&&attr==='STR'?'INT':attr;
      const modifier=Math.floor(a[dmgAttr]/divisor+d.flat+it.damageBonus);
      const damageParts={die,attr:dmgAttr,divisor,flat:d.flat+it.damageBonus,modifier};
      const base=ranged?a.BS+10*(thrown?h.mbb:h.mbs):a.WS+10*h.mbb;
      const wand=d.wand&&ranged;
       const chance=wand&&um===null?null:Math.floor(base+it.hitBonus+(ranged?(wand?um/5:0):(d.penalty||0)+(thrown?-10:0))+(h.bonuses[ranged?'ranged':'melee']||0))-(ranged&&a.STR<30&&WarcraftForge.has(it,'Modyfikacja: Moździerz')?10:0);
       return {slot,name:it.name||d.name,chance,damage:(die?'1d'+die:'0')+(modifier<0?' − '+Math.abs(modifier):' + '+modifier),formula:(ranged?'BS + 10 × '+(thrown?'MBB':'MBS'):'WS + 10 × MBB')+(wand?' + UM/5':'')+(!ranged&&thrown?' − 10 (broń miotana w zwarciu)':'')+(!ranged&&d.penalty?' − 10 (improwizowana)':'')+' + bonusy',damageFormula:(die?'1d'+die:'0')+' + '+dmgAttr+'/'+divisor+' + '+(d.flat+it.damageBonus),damageParts,...(giantGrip?{baseDamageParts:{...damageParts,divisor:mechSub&&'STR'===dmgAttr?dmgAttr:normalDivisor,modifier:Math.floor(a[dmgAttr]/normalDivisor+d.flat+it.damageBonus)},damageSources:['Uścisk Giganta: broń liczona jako jednoręczna, '+(dmgAttr==='STR'?'STR':'INT')+'/20 (str. 253)']}:{}),mode,effect:d.effect};
    }
    const melee=equipped.filter(([,it])=>['melee','thrown'].includes(catalog[it.catalogId].kind)).map(([slot,it])=>describe(slot,it,'melee'));
    const ranged=equipped.filter(([,it])=>['ranged','thrown'].includes(catalog[it.catalogId].kind)).map(([slot,it])=>describe(slot,it,'ranged'));
    const bareDivisor=berserker.taran?15:20;
    const unarmed={slot:'none',name:'Bez broni',chance:Math.floor(a.WS+10*h.mbb+h.bonuses.melee),damage:String(Math.floor(1+a.STR/bareDivisor)),formula:'WS + 10 × MBB + bonusy',damageFormula:'1 + STR/'+bareDivisor,mode:'melee',effect:'Atak bez broni, str. 8.',...WarcraftPosthumous.unarmed(h,a)};
    return {basic:melee[0]||unarmed,melee:melee.length?melee:[unarmed],ranged};
  }
   return {catalog,fresh,freshItem:item,validate,validateItem,hands,effectiveHands,giant,giantPair,canEquip,equipSlots,active,totals,attacks};
})();
