'use strict';
// Warcraft RPG 10.1.0, str. 61–63. Cudze cele i rzuty kośćmi rozlicza gracz.
const WarcraftWarriorFurther=(()=>{
 const T=WarcraftWarriorPathTools,P=T.path('Pogromca'),E=T.path('Wojownik Żywiołów'),B=T.path('Karczemny Awanturnik');
 const state=T.counters('warrior-further'),timed=T.counters('time:warrior-further');
 const elements=['Powietrza','Ognia','Wody','Ziemi'],books=['shaman-air','shaman-fire','shaman-water','shaman-earth'];
 const active=h=>P.active(h)||E.active(h)||B.active(h),has=(h,n)=>active(h)&&WarcraftPaths.perks(h).some(p=>p.name.split(/\s*\[/)[0]===n);
 const energy=h=>(E.active(h)||B.active(h))?h.extraResources?.find(r=>r.id===(E.active(h)?'elemental-energy':'brawler-energy')):null;
 const leather=h=>has(h,'Barbarzyńca')&&['head','torso','arms','legs'].every(s=>h.armorPieces[s].type==='leather');
 const maximum=(h,c)=>Math.max(0,Math.min(1000000,(E.active(h)?5+Math.floor(h.level/5)+(h.level>=17?2:0)+(h.level>=22?2:0)+(leather(h)?2:0):4+Math.floor(c.a.STA/5)+(h.level>=13?2:0)+(c.pathAuxEnergyBonus||0))+(h.summaryEdits?.['extra:'+(E.active(h)?'elemental-energy':'brawler-energy')]||0)));
 const restore=(h,n)=>{const r=energy(h);return r&&!WarcraftTime.regenerationBlocked(h)?T.restore(r,r.maximum,n):0;};
 function sync(h,c){
  for(const [key,name]of [['fate','Harpun Przeznaczenia'],['hunter','Zatwardziały Myśliwy'],['brew-crit','Szał od gorzały'],['brawl','Karczemna Bójka'],...elements.map((_,i)=>['gift-'+i,'Dary Żywiołów'])])if(!has(h,name))timed.drop(h,key);
  if(!has(h,'Gniew Żywiołów'))state.drop(h,'wrath');
  if(!active(h))return false;
  if(P.active(h)||B.active(h)){
   const key=WarcraftPaths.key(h);h.pathBonuses||={};h.pathBonuses[key]||={choices:{},attributes:{}};const saved=h.pathBonuses[key];
   if(!saved.furtherItem&&h.inventory.length<500){const name=P.active(h)?'Szczęśliwy Harpun':'Ulubiony Kufel',id=P.active(h)?'slayerHarpoon':'brawlerMug',present=Object.values(h.hands).some(it=>it.catalogId===id)||h.inventory.some(it=>it.type==='weapon'&&it.weapon?.catalogId===id||B.active(h)&&it.type==='equipment'&&it.armor?.pathItem==='brawler-mug')||B.active(h)&&Object.values(h.armorPieces).some(mug);if(!present){const item=WarcraftInventory.fresh();item.id='path-'+id+'-'+Date.now();item.type='weapon';item.name=name;item.rarity='magic';item.weapon.catalogId=id;item.weapon.name=name;item.weapon.rarity='magic';item.effects=WarcraftWeapons.catalog[id].effect;h.inventory.push(item);}saved.furtherItem=true;}
  }
  if(!E.active(h)&&!B.active(h))return false;h.extraResources||=[];let r=energy(h);const max=maximum(h,c);if(!r){if(h.extraResources.length>=30)return false;h.extraResources.push({id:E.active(h)?'elemental-energy':'brawler-energy',name:E.active(h)?'Energia Żywiołów':'Energia Awanturnika',maximum:max,current:max});return true;}if(max>r.maximum&&r.current===r.maximum)r.current=max;r.maximum=max;r.current=Math.min(r.current,max);delete r.formula;return false;
 }
 const spent=h=>state.entry(h,'spent')?.turn===T.turn(h)?state.get(h,'spent'):0;
 const isShaman=a=>books.includes(a.bookId);
 const mug=it=>it?.catalogId==='brawlerMug'||it?.pathItem==='brawler-mug';
 const harpoon=it=>it?.catalogId==='slayerHarpoon';
 function equipment(h,total){if(!active(h))return;const held=WarcraftWeapons.active(h.hands,h),step=1+Math.floor(h.level/5);if(P.active(h)&&held.some(([,it])=>harpoon(it))){total.bonuses.STR+=step+(has(h,'Oręż Pogromcy')?1:0);total.bonuses.STA+=step+(has(h,'Oręż Pogromcy')?1:0);if(has(h,'Oręż Pogromcy')){total.bonuses.PER+=step+1;total.bonuses.AGY+=step+1;}}if(B.active(h)&&(held.some(([,it])=>mug(it))||Object.entries(h.armorPieces).some(([slot,it])=>mug(it)&&WarcraftEquipment.active(slot,it)))){total.bonuses.STR+=2;total.bonuses.STA+=step;total.bonuses.CHA+=step;}}
 function profile(h,it,base){if(P.active(h)&&harpoon(it)){if(has(h,'Oręż Pogromcy')&&WarcraftWeapons.hands(it)===2)return {...base,die:12,attr:'STR',divisor:8};if(has(h,'Furia Myśliwego'))return {...base,die:10,attr:'STR',divisor:15};}return base;}
 function configure(a,h){if(!active(h)||a.sourceTag!=='Ścieżka')return;const usable=a.furtherGift!==undefined||a.name==='Harpun Przeznaczenia'||a.name==='Pijany Zwycięzca';a.kind=usable?'aktywna':'pasywna';a.types=usable?['aktywna','Inne']:['pasywna'];a.casting=usable?'darmowe':'nie dotyczy';if(usable)a.castCost=a.name==='Harpun Przeznaczenia'?'1 Punkt Przeznaczenia':'brak';}
 function sources(h,list){if(!E.active(h)||!has(h,'Dary Żywiołów'))return [];const base=list.find(a=>a.sourceTag==='Ścieżka'&&a.name==='Dary Żywiołów');return base?elements.map((name,i)=>({...base,id:base.id+':dar-'+i,name:'Dar '+name,furtherGift:i,text:base.text+'\nTyp: Inne\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne'})):[];}
 const clock=h=>h.combatEvents?.clock||0;
 const giftRemaining=(h,i)=>Math.max(0,(h.combatEvents?.cooldowns?.['warrior-gift-'+i]||0)-clock(h));
 function cooldown(a,h){if(!active(h))return null;let remaining;if(a.furtherGift!==undefined)remaining=Math.min(...Array.from({length:h.level>=13?2:1},(_,i)=>giftRemaining(h,i)));else if(a.name==='Pijany Zwycięzca')return null;else return null;return {interval:600,remaining,readyAt:T.turn(h)+remaining,castAt:null};}
 function restriction(a,h){if(a.furtherGift!==undefined&&timed.live(h,'gift-'+a.furtherGift))return 'Ten Dar jest już aktywny.';if(a.name==='Harpun Przeznaczenia'&&P.active(h)&&timed.live(h,'fate'))return 'Harpun Przeznaczenia jest już aktywny.';if(a.name==='Pijany Zwycięzca'&&B.active(h)&&!Object.entries(h.armorPieces).some(([s,it])=>mug(it)&&WarcraftEquipment.active(s,it)))return 'Pijany Zwycięzca wymaga Ulubionego Kufla jako talizmanu.';return '';}
 function prepare(a,h){
  if(!B.active(h))return a;
  if(a.id==='war-arms:1:heroiczny-rzut'&&has(h,'Rozwalmy tę budę!'))return {...a,furtherDrinkThrow:mug(a.furtherThrown)||confirm('Rozwalmy tę budę!: czy wybrana broń do Heroicznego rzutu to kufel, butelka lub beczka?')};
  if(a.id==='monk-brew:1:antalek'&&has(h,'Rozsierdzony Pijak'))return {...a,furtherAngry:confirm('Rozsierdzony Pijak: dopłacić 1 Gniewu za dodatkowe kości Osłony?')};
  if(a.name!=='Pijany Zwycięzca')return a;
  const raw=prompt('Pijany Zwycięzca: podaj aktualną karę do szans z Tabeli Mocnej Głowy (wartość bezwzględna, 0–1000000).');
  if(raw===null||!raw.trim())return null;const n=Number(raw.replace(',','.'));
  if(!Number.isInteger(n)||n<0||n>1000000){alert('Podaj nieujemną liczbę całkowitą.');return null;}
  return {...a,furtherPenalty:n};
 }
 function cost(a,h,raw){if(!B.active(h))return raw;if(a.name==='Pijany Zwycięzca')return (h.combatEvents?.cooldowns?.['brawler-winner']||0)>clock(h)?'1 Punkt Przygotowania':'brak';if(a.furtherAngry&&raw!==null)return raw+', 1 Gniewu';if(has(h,'Do bitki i do wypitki')&&spent(h)>=3&&a.bookId==='monk-brew'&&a.name==='Ognisty Oddech')return '1 Energii';return raw;}
 function effective(a,h,c,text){if(!active(h))return text;if(a.furtherGift!==undefined||a.name==='Harpun Przeznaczenia'||a.name==='Pijany Zwycięzca')text+='\nTyp: Inne\nCzas rzucania: darmowe\nKoszt: '+cost(a,h,a.castCost||'brak')+'\nSzansa: pewne';
  if(E.active(h)&&isShaman(a)){text=text.replace(/^(Obrażenia:[^\n]*)/gm,line=>line.replace(/\bINT\b/g,'SPT'));if(has(h,'Gniew Żywiołów')&&state.get(h,'wrath'))text=text.replace(/^(Szansa:[^\n]*)/gm,'$1 + '+state.get(h,'wrath')*5+' (Gniew Żywiołów)');}
  if(leather(h))text=text.replace(/^(Szansa:(?![^\n]*pewne)[^\n]*)/gm,'$1 + 5 (Barbarzyńca)');
  if(B.active(h)&&a.bookId==='monk-brew')text=text.replace(/^(Szansa:[^\n]*)/gm,line=>line.replace(/\bUM\b/g,String(c.skillChances.endurance.chance+(c.globalActionPenalty||0))));
  if(a.furtherAngry)text=text.replace(/^(Wartość osłony:[^\n]*)/gm,'$1 + '+(h.current.hp<c.stats.hp/3?'2d4':'1d4')+' (Rozsierdzony Pijak)');
  if(has(h,'Zamykamy Bar')&&a.id==='monk-brew:1:cios-gasimy-swiatlo')text=text.replace(/^(Obrażenia:[^\n]*)/gm,'$1 + 1d4 (Zamykamy Bar)')+'\nZamykamy Bar: przeciw odporności na Ogłuszenie niezdany test odbiera celowi 0,5 tury; rozlicz na celu.';
  if(B.active(h)&&a.name==='Antałek'&&has(h,'Gniewne Popijanie')&&spent(h)>=5&&!a.furtherBaseTime)text=text.replace(/^(Czas rzucania:\s*)(\d+(?:[.,]\d+)?)\s+tur[^\n]*/gm,(_,p,n)=>{const v=Math.max(0,Number(n.replace(',','.'))-.5);return p+(v?v.toString().replace('.',',')+' tury':'darmowe');});
  if(B.active(h)&&has(h,'Do bitki i do wypitki')&&spent(h)>=3&&a.name==='Ognisty Oddech')text=text.replace(/^(Koszt:)[^\n]*/gm,'$1 1 Energii').replace(/^(Obrażenia:[^\n]*)/gm,'$1 + 1');
  if(B.active(h)&&timed.live(h,'brawl')&&['war-arms:1:heroiczny-cios','war-arms:1:heroiczny-rzut'].includes(a.id))text=text.replace(/^(Obrażenia:[^\n]*)/gm,'$1 + '+state.get(h,'brawl'));
  if(a.furtherDrinkThrow)text=text.replace(/^(Obrażenia:[^\n]*)/gm,'$1 + 1 (Rozwalmy tę budę!)');
  if(a.name==='Pijany Zwycięzca')text+='\nObsługa: wpisana kara zostaje dodana do globalnego modyfikatora akcji. Bez licznika użyć i automatycznego usuwania premii; dalsze korekty w Podsumowaniu.';
  if(P.active(h)&&a.sourceTag==='Ścieżka'&&/^Furia Myśliwego|^Okrzyk Pogromcy/.test(a.name))text+='\nObsługa: ostateczny cios, dodatkową reakcję / odzysk Triumfu i limit na danego wroga rozlicz ręcznie. Bez globalnego zgłoszenia upadku celu.';
  if(P.active(h)&&a.name==='Bez litości!')text+='\nObsługa: podwójną cyfrę rzutu i dostęp do jednoręcznej broni dystansowej sprawdź przy stole; darmowy strzał zgłoś istniejącym przyciskiem z opcją darmowego ataku.';
  if(a.name==='Harpun Przeznaczenia')text+='\nObsługa: aktywuj przy rzucie na inicjatywę lub zaraz po nim. Efekt kończy się po walce, najpóźniej po 30 turach.';
  return text;
 }
 function onCast(a,h,c,p,outcome){if(!active(h))return;const beforeSpent=spent(h);
  if(E.active(h)&&isShaman(a))state.drop(h,'wrath');
  const rage=p.items.filter(i=>i.id==='energy').reduce((s,i)=>s+i.amount,0);if(rage){state.put(h,'spent',spent(h)+rage);if(has(h,'Gniew Żywiołów'))state.put(h,'wrath',state.get(h,'wrath')+rage);}
  if(outcome!=='success')return;
  if(a.furtherGift!==undefined){timed.put(h,'gift-'+a.furtherGift,10);h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);const slot=Array.from({length:h.level>=13?2:1},(_,i)=>i).find(i=>!giftRemaining(h,i))??0;h.combatEvents.cooldowns['warrior-gift-'+slot]=clock(h)+600;if(h.level>=22&&c.a.CHA>=40)p.note+=' Ryk Żywiołów: wybrane istoty w 10 j. testują Koncentrację; porażka: 2d4 prawdziwych i Ogłuszenie, sukces: połowa obrażeń. Rozlicz przy stole.';}
  if(P.active(h)&&a.name==='Harpun Przeznaczenia')timed.put(h,'fate',30);
  if(B.active(h)&&a.name==='Pijany Zwycięzca'&&Number.isInteger(a.furtherPenalty)){h.summaryEdits||={};h.summaryEdits.actionPenalty=Math.max(-1000000,(h.summaryEdits.actionPenalty||0)-a.furtherPenalty);h.combatEvents=WarcraftCombatEvents.validate(h.combatEvents);if((h.combatEvents.cooldowns['brawler-winner']||0)<=clock(h))h.combatEvents.cooldowns['brawler-winner']=clock(h)+600;}
  if(has(h,'Szał od gorzały')&&['Antałek','Szybki Łyk'].includes(a.name))timed.put(h,'brew-crit',2);
  if(B.active(h)&&a.name==='Antałek'&&has(h,'Gniewne Popijanie')&&beforeSpent>=5&&/^Czas rzucania:\s*darmow/m.test(WarcraftAbilityEffects.effective({...a,furtherBaseTime:true},h,c)))state.put(h,'extra-time',(state.entry(h,'extra-time')?.turn===T.turn(h)?state.get(h,'extra-time'):0)+1);
 }
 function apply(h,c){if(!active(h))return c;const held=WarcraftWeapons.active(h.hands,h);
  if(P.active(h)&&held.some(([,it])=>harpoon(it)))c.skillChances.parry.chance+=3+Math.floor(h.level/5);
  if(has(h,'Harpun Przeznaczenia')&&timed.live(h,'fate')){c.stats.speed+=4;if(T.shield(held))c.handTotals.block+=3;else c.stats.crit+=3;for(const a of T.attacks(c))if(harpoon(h.hands[a.slot])){a.chance+=5;a.formula+=' + 5 (Harpun Przeznaczenia)';}}
  if(P.active(h)&&has(h,'Upór Pogromcy')){c.resist+=2;c.stats.stamina+=3;}
  if(timed.live(h,'hunter')&&has(h,'Zatwardziały Myśliwy'))c.skillChances.endurance.chance+=7;
  if(B.active(h))c.skillChances.endurance.chance+=5;
  if(has(h,'Szał od gorzały')&&timed.live(h,'brew-crit'))c.stats.crit+=4;
  if(leather(h)){c.stats.crit+=2;for(const a of T.attacks(c,true)){a.chance+=5;a.formula+=' + 5 (Barbarzyńca)';}}
  if(E.active(h)&&timed.live(h,'gift-0')){c.stats.move++;c.stats.charge++;c.stats.run+=2;}
  return c;
 }
 function startTurn(h,c,combat,messages){if(combat&&has(h,'Cel Gniewu')){const raw=prompt('Cel Gniewu: największa istota w zasięgu 5 j. na początku tury: 0 — brak, 1 — duża, 2 — bardzo duża lub większa.','0');if(raw!==null&&/^[012]$/.test(raw.trim()))WarcraftBerserker.gain(h,c,Number(raw));}}
 function endTurn(h,c,messages){
  if(!has(h,'Dary Żywiołów'))return;
  for(let i=0;i<4;i++)if(timed.live(h,'gift-'+i)){
   if(i===1)WarcraftBerserker.gain(h,c,1);
   if(i===2){restore(h,1);if(h.level>=13)T.restore(h.current,c.stats.hp,2,'hp');}
   if(i===3){const value=2+(h.level>=10?1:0)+(h.level>=20?1:0);WarcraftClassBooks.ownShield(h,value,5,2);messages.push('Dar Ziemi: własna Osłona '+value+' do końca następnej tury.');}
   if(h.level>=13&&i!==2)messages.push(['Większy Dar Powietrza: opcjonalnie 1d4 prawdziwych obrażeń celowi w 5 j.','Większy Dar Ognia: 1 prawdziwych obrażeń celom rozbłysku.','','Większy Dar Ziemi: opcjonalna Osłona 3 dla sojusznika w 5 j. do końca następnej tury.'][i]);
  }
 }
 const improvised=(h,slot)=>/^improvised[12]$/.test(h.hands[slot||'main']?.catalogId);
 function brawl(h){restore(h,1);state.put(h,'brawl',Math.min(2,state.get(h,'brawl')*(timed.live(h,'brawl')?1:0)+1));timed.put(h,'brawl',10);}
 function basic(h,c,kind,slot){if(has(h,'Zatwardziały Myśliwy')&&confirm('Zatwardziały Myśliwy: czy rzut ataku podstawowego był udany (niezależnie od reakcji celu)?'))timed.put(h,'hunter',1);if(has(h,'Karczemna Bójka')&&improvised(h,slot)&&confirm('Karczemna Bójka: czy ten atak podstawowy zadał obrażenia bronią improwizowaną?'))brawl(h);return has(h,'Do bitki i do wypitki')&&kind==='melee'&&mug(h.hands[slot||'main'])?'Do bitki i do wypitki: po trafieniu Kuflem cel otrzymuje Spowolnienie (1,2) i liczy się jako spowolniony gorzałką. Rozlicz na celu.':'';}
 function afterCast(a,h,c,result,outcome){
  if(!B.active(h)||!a.id.endsWith(':heroiczny-rzut'))return;
  if(outcome==='success'&&has(h,'Karczemna Bójka')&&/^improvised[12]$/.test(a.furtherThrown?.catalogId)&&confirm('Karczemna Bójka: czy Heroiczny rzut bronią improwizowaną zadał obrażenia?'))brawl(h);
  if(has(h,'Rozwalmy tę budę!')&&a.furtherDrinkThrow){result.note+=' Rozwalmy tę budę!: +1 obrażeń.';const raw=prompt('Rozwalmy tę budę!: podaj rzeczywisty wynik 1d4 Gniewu (1–4). Anuluj — rozlicz ręcznie.');if(raw!==null&&/^[1-4]$/.test(raw.trim()))WarcraftBerserker.gain(h,c,Number(raw));else result.note+=' Gniew rozlicz ręcznie.';}
 }
 function entries(h){if(!active(h))return [];const out=[];for(let i=0;i<4;i++)if(E.active(h)&&timed.live(h,'gift-'+i))out.push({label:'Dar '+elements[i],note:'Pozostało '+(timed.entry(h,'gift-'+i).turn+10-T.turn(h))+' tur.',source:'Wojownik Żywiołów, str. 62'});if(P.active(h)&&timed.live(h,'fate'))out.push({label:'Harpun Przeznaczenia',note:'+5 ataku Harpunem, +4 Inicjatywy i +3% krytyka lub Bloku; do końca walki, maks. 3 minuty.',source:'str. 61'});if(P.active(h)&&['head','torso','arms','legs'].some(slot=>['light','plate'].includes(h.armorPieces[slot].type)))out.push({label:'Wilk Morski — niedostępny typ pancerza',note:'Pogromca traci dostęp do pancerzy lekkich i płytowych. Zmień wyposażenie albo uzgodnij wyjątek z MG; karta nie usuwa przedmiotów.',source:'str. 61'});return out;}
 function markup(h){return B.active(h)?'<section class="path-milestone"><h4>Ulubiony Kufel</h4><p>Przedmiot początkowy trafia jednorazowo do plecaka. Zdejmij go do plecaka przed zmianą postaci przedmiotu.</p><button type="button" data-further-mug>Przełącz Kufel w plecaku: broń / talizman</button></section>':'';}
 const mugItem=item=>item?.type==='weapon'?item.weapon?.catalogId==='brawlerMug':item?.type==='equipment'&&item.armor?.pathItem==='brawler-mug';
 function convertMug(h,itemId){
  if(!B.active(h))return false;
  const item=h.inventory.find(it=>(!itemId||it.id===itemId)&&mugItem(it));
  if(!item){alert('Najpierw przenieś Ulubiony Kufel do plecaka.');return false;}
  const record=item.type==='weapon'?item.weapon:item.armor,shared={name:item.name,effects:item.effects,rarity:item.rarity,weight:item.weight,armorBonus:record.armorBonus,resistBonus:record.resistBonus,bonuses:{...record.bonuses}};
  if(item.type==='weapon'){
   item.type='equipment';item.slot='talisman';item.armor={...WarcraftEquipment.freshItem('talisman'),...item.armor,...shared,type:'accessory',equipped:true,pathItem:'brawler-mug'};
  }else{
   item.type='weapon';item.weapon={...WarcraftWeapons.freshItem(),...item.weapon,...shared,catalogId:'brawlerMug'};
  }
  return true;
 }
 function finishCombat(h){const out={};if(has(h,'Gniew Żywiołów')&&state.get(h,'wrath'))out['warrior-further:wrath']={turn:1,count:state.get(h,'wrath')};if(has(h,'Karczemna Bójka')&&timed.live(h,'brawl')){out['warrior-further:brawl']={turn:1,count:state.get(h,'brawl')};out['time:warrior-further:brawl']={turn:1,count:timed.entry(h,'brawl').turn+timed.entry(h,'brawl').count-T.turn(h)};}return out;}
 function effectLabel(key){const name=key.replace('time:warrior-further:','');if(name.startsWith('gift-'))return 'Dar '+elements[Number(name.slice(5))];return {fate:'Harpun Przeznaczenia',hunter:'Zatwardziały Myśliwy — Wytrzymałość +7','brew-crit':'Szał od gorzały — krytyk +4%','brawl':'Karczemna Bójka — obrażenia Heroicznego Ciosu / Rzutu'}[name]||'';}
 function decorate(h){const r=energy(h);if(!r)return;const input=document.getElementById('extra-current-'+r.id),hint=document.getElementById('extra-formula-'+r.id);if(!input||!hint)return;hint.textContent=(E.active(h)?'Moc Żywiołów: 5 + ⌊poziom/5⌋, premie ścieżki i korekta maksimum. Regeneracja przez Dar Wody.':'Pijak: 4 + ⌊STA/5⌋, premie i korekta maksimum. Regeneracja +1 na turę.')+' Osobna pula, niezależna od Gniewu.';hint.classList.add('ability-effect-change');for(const b of input.closest('.resource').querySelectorAll('[data-edit-resource],[data-delete-resource]'))b.hidden=true;}
 const extraHalves=h=>B.active(h)&&state.entry(h,'extra-time')?.turn===T.turn(h)?state.get(h,'extra-time'):0;
 const flat=(h,it,value)=>has(h,'Rozwalmy tę budę!')&&/^improvised[12]$/.test(it.catalogId)?0:value;
 return {active,has,energy,maximum,restore,sync,leather,equipment,profile,configure,sources,cooldown,restriction,prepare,cost,effective,onCast,afterCast,apply,startTurn,endTurn,basic,entries,markup,convertMug,mugItem,extraHalves,flat,finishCombat,effectLabel,decorate};
})();
