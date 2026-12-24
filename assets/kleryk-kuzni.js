'use strict';
// Jawne reguły suplementu, str. 525–528. Poznanie przepisu nie wzmacnia wyposażenia.
const WarcraftForge=(()=>{
 const book='forge-gifts',active=h=>h.className==='Paladyn'&&h.path==='Kleryk Kuźni'&&h.level>=1;
 const weapons={
  'soul-hammer':{name:'Młot Błogosławionego Ognia',kind:'melee',hands:2,die:12,attr:'STR',divisor:8,attributes:['WS','STR','SPT'],effect:'Aktywacja efektu Młota Dwuręcznego powoduje Ogłuszenie (−10) i dodatkowe SPT/20 obrażeń Ognia; od poziomu 15 Ogłuszenie (0).'},
  'soul-bastion':{name:'Bastion Kowadła',kind:'melee',hands:2,die:6,attr:'STR',divisor:10,attributes:['STR','STA','SPT'],block:15,effect:'Tarcza trzymana oburącz. Blokuje linię strzału wrogom. Raz na turę może wymusić gorszy z dwóch rzutów uderzenia/strzału w sąsiedniego sojusznika.'},
  'soul-companion':{name:'Wierny Towarzysz Kowala',kind:'melee',hands:1,die:8,attr:'STR',divisor:15,attributes:['SPT','CHA','STA'],effect:'+2 do limitu utrzymywanych Wzmocnień (nie poznanych). Wzmocnienia bez kuźni i w połowie czasu.'},
  'soul-dragon':{name:'Węglowy Smok',kind:'ranged',hands:2,die:10,attr:'PER',divisor:8,attributes:['BS','CHA','STA'],effect:'Przy wyborze +1 ranga MBS. Wzmocnienia ataku mogą wzmacniać strzał podstawowy.'}
 };
 for(const [id,w]of Object.entries(weapons))WarcraftWeapons.catalog[id]={...w,flat:0,effect:w.effect+' Bonus Cech ('+w.attributes.join(', ')+'): 1 + poziom/5 (w dół), str. 525.'};
 ABILITY_DATA.books.push({id:book,name:'Dary Kuźni — Wzmocnienia',className:'Suplement',page:526,end:528});
 const gifts=[];
 for(const page of BOOK.pages.filter(p=>p.number>=526&&p.number<=528)){
  const marks=[...page.text.matchAll(/Nazwa: (.+?) Czas wykonania: ([\s\S]*?) Wymagania: ([\s\S]*?)(?=\n|\tTyp)/g)];
  for(let i=0;i<marks.length;i++){
   const m=marks[i],text=page.text.slice(m.index,marks[i+1]?.index??page.text.length).replace(/\s+/g,' ').trim(),name=m[1].replace(/ \(pasywna\)$/,''),id=book+':'+page.number+':'+i;
   // Pełne wymagania mogą przechodzić do następnego wiersza nagłówka.
   const requirements=text.match(/Wymagania: (.*?)(?= Typ(?: przedmiotu)?:| Efekt:)/)?.[1]||m[3];
   const a={id,name,bookId:book,className:'Paladyn',circle:1,page:page.number,kind:'wzmocnienie',types:['wzmocnienie przedmiotu'],casting:'według czasu wykonania',cost:0,free:false,requirements:requirements==='brak'?'':requirements,text,forgeGift:true};gifts.push(a);ABILITY_DATA.abilities.push(a);
  }
 }
 const byId=Object.fromEntries(gifts.map(a=>[a.id,a])),smith=gifts.find(a=>a.name==='Kowal');
 function validate(raw){return {weapon:Object.hasOwn(weapons,raw?.weapon)?raw.weapon:'',learned:[...new Set((Array.isArray(raw?.learned)?raw.learned:[]).filter(id=>byId[id]&&id!==smith.id))],exchangedAt:Math.max(0,Math.min(25,Math.floor(Number(raw?.exchangedAt)||0)))};}
 const saved=h=>validate(h.forge);
 const knownLimit=h=>2+Math.floor((Math.min(25,Math.max(1,h.level))-1)/3);
 function maintainedLimit(h){const l=h.level;return 3+Math.floor(l/6)+(WarcraftWeapons.active(h.hands,h).some(([,it])=>it.catalogId==='soul-companion')?2:0);}
 const hasPerk=(h,name)=>active(h)&&WarcraftPaths.perks(h).some(p=>p.name===name);
 const hasGift=(h,name)=>active(h)&&saved(h).learned.slice(0,knownLimit(h)).some(id=>byId[id]?.name===name);
 function requirements(a,h,c,known){if(!active(h))return false;const req=a.requirements,level=Number(req.match(/poziom (\d+)/)?.[1]||1);if(h.level<level||/INT >= 20/.test(req)&&c.a.INT<20)return false;if(/Księgi Technologii/.test(req)&&!WarcraftAbilities.access(h).allowed.technology?.length)return false;for(const m of req.matchAll(/„([^”]+)”/g))if(!gifts.some(g=>g.name.toLocaleLowerCase('pl')===m[1].replace(/\s+/g,' ').toLocaleLowerCase('pl')&&known.has(g.id)))return false;return true;}
 function owned(h,c){const out=new Set();if(!active(h))return out;out.add(smith.id);const ids=saved(h).learned.slice(0,knownLimit(h));for(let pass=0;pass<gifts.length;pass++)for(const id of ids)if(requirements(byId[id],h,c,out))out.add(id);return out;}
 function canLearn(a,h,c){const s=saved(h),known=owned(h,c);return active(h)&&a.forgeGift&&a.id!==smith.id&&!s.learned.includes(a.id)&&s.learned.length<knownLimit(h)&&requirements(a,h,c,known);}
 function learn(id,h,c){const a=byId[id];if(!a||!canLearn(a,h,c))return false;h.forge={...saved(h),learned:[...saved(h).learned,id]};return true;}
 function forget(id,h,allowExtra=false){const s=saved(h);if(!active(h)||h.level<=1||s.exchangedAt===h.level&&!allowExtra||!s.learned.includes(id))return false;h.forge={...s,learned:s.learned.filter(x=>x!==id),exchangedAt:h.level};return true;}
 function equip(h,id){if(!active(h)||!weapons[id])return false;h.forge={...saved(h),weapon:id};const w=weapons[id],slots=w.hands===2?['main','off']:['main'];h.inventory||=[];const replacement=Object.values(h.hands).find(it=>it.catalogId===id)||h.inventory.find(it=>it.weapon?.catalogId===id)?.weapon;h.inventory=h.inventory.filter(it=>!weapons[it.weapon?.catalogId]);
  for(const slot of ['main','off'])if(weapons[h.hands[slot].catalogId])h.hands[slot]=WarcraftWeapons.fresh()[slot];
  for(const slot of slots){const old=h.hands[slot];if(old.catalogId==='none')continue;const item=WarcraftInventory.fresh();item.id='forge-stored-'+Date.now()+'-'+slot;item.type='weapon';item.name=old.name||WarcraftWeapons.catalog[old.catalogId].name;item.effects=old.effects||WarcraftWeapons.catalog[old.catalogId].effect;item.rarity=old.rarity;item.weapon=JSON.parse(JSON.stringify(old));h.inventory.push(item);}
  h.hands.main=replacement||{...WarcraftWeapons.fresh().main,catalogId:id,name:w.name};if(w.hands===2)h.hands.off=WarcraftWeapons.fresh().off;return true;}
  function itemGifts(raw){const ids=[...new Set((Array.isArray(raw)?raw:[]).filter(id=>byId[id]&&/Typ(?: przedmiotu)?:/.test(byId[id].text)))],normal=ids.find(id=>byId[id].name!=='Modyfikacja: Moździerz'),mortar=ids.find(id=>byId[id].name==='Modyfikacja: Moździerz');return [normal,mortar].filter(Boolean);}
  const names=it=>itemGifts(it.forgeGifts).map(id=>byId[id].name);
  const has=(it,name)=>names(it).includes(name);
  const description=it=>itemGifts(it.forgeGifts).map(id=>byId[id].name+' — '+byId[id].text.split('Efekt: ')[1]).join('\n');
  function targets(h){return [...Object.entries(h.hands).filter(([,it])=>it.catalogId!=='none').map(([slot,it])=>({key:'hand:'+slot,it,weapon:true,slot,label:it.name||WarcraftWeapons.catalog[it.catalogId].name})),...Object.entries(h.armorPieces).filter(([slot,it])=>WarcraftEquipment.active(slot,it)).map(([slot,it])=>({key:'armor:'+slot,it,slot,label:it.name||WarcraftEquipment.slots[slot]})),...(h.inventory||[]).filter(it=>it.type!=='consumable').map(entry=>({key:'bag:'+entry.id,it:entry.type==='weapon'?entry.weapon:entry.armor,weapon:entry.type==='weapon',slot:entry.slot,label:entry.name+' (plecak)'}))];}
  function compatible(a,t){const n=a.name,id=t.it.catalogId,d=WarcraftWeapons.catalog[id];if(t.weapon){if(n==='Modyfikacja: Moździerz')return id==='soul-dragon';if(['Magiczne strzały','Modyfikacja: Celownik'].includes(n))return ['bow','crossbow1','crossbow2','gun1','gun2','soul-dragon'].includes(id);if(n==='Modyfikacja: Topienie')return ['crossbow1','crossbow2','gun1','gun2','soul-dragon'].includes(id);if(n==='Broń powracająca')return d.kind==='thrown';if(['Odpychająca Tarcza','Utwardzona Tarcza'].includes(n))return d.kind==='shield'||id==='soul-bastion';return ['Przewodnik Błyskawic','Naczynie Błyskawic'].includes(n)&&['melee','ranged','thrown'].includes(d.kind);}
   if(['Działo wbudowane','Ostrzę ręczne'].includes(n))return t.slot==='arms'&&t.it.forgeMechanical===true;
   const slot={'Buty Szybkości':'legs','Rozżarzone Kroki':'legs','Runa Osłony Umysłu':'head','Runa Ujawnienia':'arms','Runa Konwersji':'arms','Akumulator Magiczny':'torso','Pancerz Wykuty Światłem':'torso'}[n];return slot===t.slot&&(!['Rozżarzone Kroki','Pancerz Wykuty Światłem'].includes(n)||['light','plate'].includes(t.it.type));}
  const count=h=>targets(h).reduce((sum,t)=>sum+itemGifts(t.it.forgeGifts).filter(id=>byId[id].name!=='Modyfikacja: Moździerz'||itemGifts(t.it.forgeGifts).length===1).length,0);
  function canApply(h,c,id,t){const a=byId[id];if(!a||!owned(h,c).has(id)||!compatible(a,t))return false;const ids=itemGifts(t.it.forgeGifts);if(ids.includes(id))return false;const mortar=a.name==='Modyfikacja: Moździerz',extra=ids.some(x=>byId[x].name!=='Modyfikacja: Moździerz');return !(extra&&!mortar)&&((mortar&&ids.length||!mortar&&has(t.it,'Modyfikacja: Moździerz'))||count(h)<maintainedLimit(h));}
  function apply(h,c,id,key){const t=targets(h).find(t=>t.key===key);if(!t||!canApply(h,c,id,t))return false;t.it.forgeGifts=[...itemGifts(t.it.forgeGifts),id];return true;}
  // Wpis ręczny: pomija własne poznanie/limit.
  function applyAlly(h,key,name){const gift=gifts.find(a=>a.name===name);if(!gift)return {ok:false,reason:'Nieznane Wzmocnienie.'};const t=targets(h).find(t=>t.key===key);if(!t)return {ok:false,reason:'Brak przedmiotu w tym miejscu.'};if(!compatible(gift,t))return {ok:false,reason:'„'+gift.name+'” nie pasuje do tego przedmiotu.'};const ids=itemGifts(t.it.forgeGifts);if(ids.includes(gift.id))return {ok:false,reason:'Ten przedmiot ma już to Wzmocnienie.'};const mortar=gift.name==='Modyfikacja: Moździerz',extra=ids.some(x=>byId[x].name!=='Modyfikacja: Moździerz');if(extra&&!mortar)return {ok:false,reason:'Przedmiot może mieć tylko jedno Wzmocnienie (wyjątek: Moździerz na Węglowym Smoku).'};t.it.forgeGifts=[...ids,gift.id];return {ok:true,note:t.label+' · '+gift.name+' wpisany z pominięciem limitów Kleryka (efekt sojusznika).'};}
  function remove(h,key,id){const t=targets(h).find(t=>t.key===key);if(!t)return false;t.it.forgeGifts=itemGifts(t.it.forgeGifts).filter(x=>x!==id);return true;}
  const extraWeight=it=>has(it,'Modyfikacja: Moździerz')?4:0;
  // Wzmocnienia z ładunkami: ładunek zużywany ręcznie, ładowanie 1 j. Magicznego pyłu, odnowienie o świcie.
  const charged={'Buty Szybkości':{cap:5,dawn:[4,1]},'Runa Osłony Umysłu':{cap:5,dawn:[4,1]},'Runa Ujawnienia':{cap:5,dawn:[4,1]},'Runa Konwersji':{cap:5,dawn:[4,1]},'Przewodnik Błyskawic':{cap:5,dawn:[4,1]},'Naczynie Błyskawic':{cap:10,dawn:[6,2]},'Odpychająca Tarcza':{cap:5,dawn:[4,1]},'Utwardzona Tarcza':{cap:1,dawn:null}};
  function sanitizeCharges(gifts,raw){const out={};for(const id of itemGifts(gifts)){const name=byId[id].name,spec=charged[name];if(!spec)continue;const value=Number.isFinite(raw?.[name])?raw[name]:spec.cap;out[name]=Math.max(0,Math.min(spec.cap,Math.floor(value)));}return out;}
  const chargesOf=(it,name)=>{const spec=charged[name];return spec&&has(it,name)?Math.max(0,Math.min(spec.cap,Number.isFinite(it.forgeCharges?.[name])?Math.floor(it.forgeCharges[name]):spec.cap)):null;};
  const chargeTargets=h=>targets(h).flatMap(t=>itemGifts(t.it.forgeGifts).filter(id=>charged[byId[id].name]).map(id=>({key:t.key,it:t.it,label:t.label,name:byId[id].name,spec:charged[byId[id].name]})));
  function setCharge(h,key,name,delta){const t=chargeTargets(h).find(t=>t.key===key&&t.name===name);if(!t)return false;const current=chargesOf(t.it,name),next=Math.max(0,Math.min(t.spec.cap,current+delta));if(next===current)return false;t.it.forgeCharges={...(t.it.forgeCharges||{}),[name]:next};return true;}
  const spend=(h,key,name)=>setCharge(h,key,name,-1);
  function load(h,key,name){const t=chargeTargets(h).find(t=>t.key===key&&t.name===name);if(!t)return {ok:false,reason:'Przedmiot nie ma tego Wzmocnienia.'};const current=chargesOf(t.it,name);if(current>=t.spec.cap)return {ok:false,reason:'„'+t.name+'” ma już komplet ładunków ('+t.spec.cap+').'};const bottle=(h.inventory||[]).find(i=>i.type==='consumable'&&/Butelka Magicznego Pyłu/i.test(i.name||''));if(!bottle||bottle.quantity<1)return {ok:false,reason:'Ładowanie kosztuje 1 j. Magicznego pyłu [0,5 tury] — brak Butelki Magicznego Pyłu w plecaku.'};bottle.quantity--;t.it.forgeCharges={...(t.it.forgeCharges||{}),[name]:current+1};return {ok:true,note:t.label+' · '+t.name+': +1 ładunek ('+(current+1)+'/'+t.spec.cap+'); zużyto 1 j. Magicznego pyłu, czas 0,5 tury rozlicz przez Upływ czasu.'};}
  function dawn(h){const notes=[];for(const t of chargeTargets(h)){const spec=t.spec;if(!spec.dawn)continue;const current=chargesOf(t.it,t.name),amount=Math.floor(Math.random()*spec.dawn[0])+1+spec.dawn[1],next=Math.min(spec.cap,current+amount);if(next===current)continue;t.it.forgeCharges={...(t.it.forgeCharges||{}),[t.name]:next};notes.push(t.label+' · '+t.name+': +'+(next-current)+' ładunków (świt) → '+next+'/'+spec.cap+'.');}return notes;}
  function profiles(h,c){const u=h.castingTurns?.uses||{},aim=u['time:class:aim'],aimed=!!aim&&(h.castingTurns?.turn||1)<aim.turn+aim.count&&u['class:aim-kind']?.count===2;
   for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged])){const it=h.hands[a.slot];if(!it)continue;const text=description(it);if(text){a.effect+='\n'+text;a.forgeGifts=names(it);}
    if(a.mode!=='ranged')continue;const delta=(has(it,'Modyfikacja: Celownik')?2:0)-(has(it,'Modyfikacja: Topienie')?6:0)+(has(it,'Modyfikacja: Moździerz')?3:0);a.range=Math.max(0,c.stats[WarcraftWeapons.catalog[it.catalogId].kind==='thrown'?'throwRange':'range']+delta);
    if(delta)a.rangeSources=[has(it,'Modyfikacja: Celownik')?'Modyfikacja: Celownik +2':null,has(it,'Modyfikacja: Topienie')?'Modyfikacja: Topienie −6':null,has(it,'Modyfikacja: Moździerz')?'Modyfikacja: Moździerz +3':null].filter(Boolean);
    if(has(it,'Modyfikacja: Celownik')&&aimed&&a.chance!==null){a.chance+=5;a.formula+=' + 5 (Celownik)';}
   }
  }
  return {active,weapons,book,gifts,byId,smith,validate,saved,knownLimit,maintainedLimit,hasPerk,hasGift,requirements,owned,canLearn,learn,forget,equip,itemGifts,names,has,description,targets,compatible,count,canApply,apply,applyAlly,remove,extraWeight,profiles,charged,sanitizeCharges,chargesOf,chargeTargets,setCharge,spend,load,dawn};
})();
