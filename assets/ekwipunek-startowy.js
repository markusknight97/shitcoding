'use strict';
const WarcraftStartingEquipment=(()=>{
 const E=WarcraftEquipment,standard=(id,extra={})=>({standard:id,...extra});
 const food=n=>standard(65,{quantity:n,consumable:true}),rope=()=>standard(45,{name:'Lina (20 metrów)',weight:1});
 const charm=(name,stats={},random=[])=>({name,weight:.25,slot:'talisman',stats,random});
 const sets={
  'Wojownik':{page:51,items:[standard(28,{name:'Kolczuga'}),food(5)],choices:[{label:'Broń',options:[['Miecz dwuręczny',[standard(5)]],['Topór jednoręczny i tarcza (15% blok)',[standard(1),standard(44)]]]},{label:'Broń do rzucania',options:[['3 oszczepy',[standard(10,{quantity:3})]],['5 toporów do rzucania',[standard(11,{quantity:5})]]]}]},
  'Paladyn':{page:51,items:[standard(28,{name:'Kolczuga'}),standard(53,{quantity:5,consumable:true}),food(4)],choices:[{label:'Broń',options:[['Miecz dwuręczny',[standard(5)]],['Maczuga jednoręczna i tarcza (15% blok)',[standard(2),standard(44)]]]}]},
  'Łowca':{page:52,items:[rope(),standard(46,{quantity:5,consumable:true}),standard(48),food(6)],choices:[{label:'Broń',options:[['Dzida dwuręczna',[standard(8,{name:'Dzida dwuręczna'})]],['Łuk i 40 strzał',[standard(16),standard(19,{quantity:40,consumable:true})]]]}]},
  'Łotr':{page:52,items:[standard(54),rope(),food(4)],choices:[{label:'Broń',options:[['2 sztylety',[standard(4,{quantity:2})]],['Miecz dwuręczny',[standard(5)]],['Sztylet, kusza jednoręczna i 30 bełtów',[standard(4),standard(13),standard(20,{quantity:30,consumable:true})]]]}]},
  'Kapłan':{page:53,items:[standard(9),charm('Święty wisiorek',{},[{amount:3,attributes:true}]),standard(46,{quantity:4,consumable:true}),food(4)]},
  'Mnich':{page:53,items:[standard(8),standard(32,{name:'Napierśnik'}),standard(34,{name:'Nogawice'}),standard(48),food(5)]},
  'Druid':{page:54,items:[standard(9),charm('Znak lasu',{},[{amount:2},{amount:2}]),standard(48),food(6)]},
  'Szaman':{page:54,items:[standard(28,{name:'Napierśnik'}),food(5)],choices:[{label:'Broń',options:[['Maczuga dwuręczna',[standard(7)]],['Topór jednoręczny i Talizman wody',[standard(1),charm('Talizman wody',{energy:1})]]]}]},
  'Czarnoksiężnik':{page:55,items:[standard(9),charm('Serce Impa',{hp:2},[{amount:2}]),{name:'Fiolka z krwią Eredara',weight:.25,consumable:true,effects:'Zwiększa szansę na sukces twoich zdolności o 20 i ich obrażenia o 2 na 5 tur. Użycie i efekt rozlicz ręcznie.'},food(4)]},
  'Mag':{page:55,items:[standard(9),{name:'Mniejsza Mikstura Energii',weight:.25,consumable:true,effects:'Efekt według opisu mikstury w Księdze Tajemnic Alchemicznych; użycie i regeneracja ręczne.'},standard(36,{name:'Szata'}),food(4)]},
  'Majster':{page:56,items:[standard(32,{name:'Skórzana Kurtka'}),{name:'Żółty Proch (8 j.)',weight:8},{name:'Części o wartości 50 srebra',weight:null},food(4)],choices:[{label:'Broń',options:[['Młot dwuręczny',[standard(7)]],['Broń palna dwuręczna i 30 pocisków wraz z prochem',[standard(18),standard(21,{quantity:30,consumable:true})]]]}]}
 };
 let dialog,form,current,callbacks,definitions;
 const el=(tag,text)=>{const node=document.createElement(tag);if(text)node.textContent=text;return node;};
 function descriptors(name,choices=[]){const set=sets[name];if(!set)throw Error('Brak zestawu dla tej klasy.');return [...set.items,...(set.choices||[]).flatMap((group,i)=>group.options[choices[i]??0]?.[1]||[])];}
 function record(spec,className,picks=[],weight=spec.weight){
  const set=sets[className],source=spec.standard!==undefined?SHOP_ITEMS.find(i=>i.id==='standard-'+spec.standard):spec.consumable?SHOP_ITEMS.find(i=>i.name.toLocaleLowerCase('pl')===spec.name.toLocaleLowerCase('pl')):null;
  const item=source?WarcraftTrade.itemRecord({...source,name:spec.name||source.name,weight:spec.weight??source.weight,...(spec.standard===44?{weapon:'shield'}:{}),...(spec.consumable?{type:'consumable'}:{})},spec.consumable?(spec.quantity||1):1,crypto.randomUUID()):WarcraftInventory.fresh();
  if(!source){item.id=crypto.randomUUID();item.name=spec.name;item.weight=weight;item.type=spec.consumable?'consumable':'equipment';item.quantity=spec.quantity||1;item.slot=spec.slot||'other';if(spec.slot)item.armor={...E.fresh()[spec.slot],equipped:true};item.effects=spec.effects||'';}
  if(item.weight===null||!Number.isFinite(item.weight)||item.weight<0)throw Error('Uzupełnij masę przedmiotu.');
  const stats={...spec.stats};for(const [i,choice]of (spec.random||[]).entries()){const key=picks[i];if(!(E.attributes.includes(key)||!choice.attributes&&E.statKeys.includes(key)))throw Error('Wybierz premię przedmiotu.');stats[key]=(stats[key]||0)+choice.amount;}
  const profile=item.type==='weapon'?item.weapon:item.armor;
  for(const [key,value]of Object.entries(stats)){if(E.attributes.includes(key))profile.bonuses[key]=(profile.bonuses[key]||0)+value;else{profile.statBonuses||={};profile.statBonuses[key]=(profile.statBonuses[key]||0)+value;}}
  if(Object.keys(stats).length)item.effects+='\nPremie: '+Object.entries(stats).map(([k,v])=>'+'+v+' '+(definitions?.[k]?.[0]||k)).join(', ')+'.';
  item.effects+='\nEkwipunek początkowy: '+className+' — Klasy, str. '+set.page+'.';
  for(const p of [item.weapon,item.armor]){p.name=item.name;p.effects=item.effects;p.rarity=item.rarity;}
  return WarcraftInventory.validate([item])[0];
 }
 function fields(){
  const host=form.querySelector('[data-starting-items]');host.replaceChildren();const choices=[...form.querySelectorAll('[data-starting-choice]')].map(n=>Number(n.value)),items=descriptors(current.className,choices);
  items.forEach((spec,i)=>{const source=SHOP_ITEMS.find(s=>s.id==='standard-'+spec.standard),section=el('section'),name=spec.name||source?.name;section.append(el('p',(spec.quantity>1?spec.quantity+' × ':'')+name));
   (spec.random||[]).forEach((choice,j)=>{const label=el('label','Premia +'+choice.amount+' — wynik uzgodniony z MG'),select=el('select');select.required=true;select.dataset.startingBonus=i+'-'+j;const placeholder=el('option','Wybierz parametr');placeholder.value='';select.append(placeholder);for(const key of [...E.attributes,...(choice.attributes?[]:E.statKeys)]){const option=el('option',definitions?.[key]?.[0]||key);option.value=key;select.append(option);}label.append(select);section.append(label);});
   if(spec.weight===null){const label=el('label','Masa (j.) — ustal z MG'),input=el('input');input.type='number';input.min='0';input.max='1000000';input.step='any';input.required=true;input.dataset.startingWeight=i;label.append(input);section.append(label);}
   host.append(section);
  });
 }
 function open(h,api){
  if(h.startingEquipmentClass){alert('Przedmioty startowe zostały już przyznane dla klasy '+h.startingEquipmentClass+'. Po zmianie klasy musisz ręcznie usunąć wcześniejsze przedmioty i dodać nowe.');return;}
  if(!sets[h.className])return;current=h;callbacks=api;
  if(!dialog){dialog=el('dialog');dialog.id='startingEquipmentDialog';form=el('form');form.id='startingEquipmentForm';dialog.append(form);document.body.append(dialog);}
  form.replaceChildren(el('h2','Ekwipunek początkowy — '+h.className),el('p','Zestaw otrzymasz raz na postać, bez opłaty, do plecaka. Przedmioty nie zostaną automatycznie założone. Źródło: Klasy, str. '+sets[h.className].page+'.'));
  (sets[h.className].choices||[]).forEach((group,i)=>{const label=el('label',group.label),select=el('select');select.dataset.startingChoice=i;group.options.forEach(([name],j)=>{const option=el('option',name);option.value=j;select.append(option);});select.onchange=fields;label.append(select);form.append(label);});
  const host=el('div');host.dataset.startingItems='';form.append(host);const error=el('p');error.className='invalid';error.setAttribute('role','alert');form.append(error);const actions=el('div');actions.className='dialog-actions';const later=el('button','Później');later.type='button';later.onclick=()=>dialog.close();const submit=el('button','Dodaj zestaw do plecaka');submit.type='submit';submit.className='primary';actions.append(later,submit);form.append(actions);fields();
  form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity()||current.startingEquipmentClass)return;try{const specs=descriptors(current.className,[...form.querySelectorAll('[data-starting-choice]')].map(n=>Number(n.value))),items=[];specs.forEach((spec,i)=>{const picks=(spec.random||[]).map((_,j)=>form.querySelector(`[data-starting-bonus="${i}-${j}"]`).value),weight=form.querySelector(`[data-starting-weight="${i}"]`);for(let n=0;n<(spec.consumable?1:spec.quantity||1);n++)items.push(record(spec,current.className,picks,weight?Number(weight.value):spec.weight));});if(current.inventory.length+items.length>500)throw Error('Brak miejsca w plecaku (limit 500 wpisów).');current.inventory.push(...items);current.startingEquipmentClass=current.className;dialog.close();callbacks.render();callbacks.save();}catch(e){error.textContent=e.message;}};
  dialog.showModal();
 }
 function init(api,stats){definitions=stats;const field=document.querySelector('[data-field="className"]'),button=el('button','Ekwipunek początkowy');button.type='button';button.id='startingEquipmentButton';button.onclick=()=>open(api.hero(),api);field.closest('label').append(button);}
 return {sets,descriptors,record,open,init};
})();
