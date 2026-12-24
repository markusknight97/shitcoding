'use strict';
const WarcraftInventory=(()=>{
 const E=WarcraftEquipment,W=WarcraftWeapons;
  const fresh=()=>({id:'',type:'equipment',name:'',effects:'',weight:0,quantity:1,slot:'other',rarity:'ordinary',weapon:W.freshItem(),armor:E.freshItem('other')});
 function validate(raw){
  const used=new Set(),out=[];
  for(const [index,source]of (Array.isArray(raw)?raw.slice(0,500):[]).entries()){
   if(!source||typeof source!=='object'||typeof source.name!=='string'||!source.name.trim())continue;
   const item=fresh();item.name=source.name.trim().slice(0,200);item.effects=typeof source.effects==='string'?source.effects.slice(0,10000):'';
   item.id=typeof source.id==='string'&&source.id?source.id.slice(0,100):'bag-'+index;while(used.has(item.id))item.id+='-'+index;used.add(item.id);
       item.type=['weapon','consumable'].includes(source.type)?source.type:'equipment';
       if(item.type==='consumable'&&source.spellScroll){const scroll=WarcraftScrolls.validateItem(source.spellScroll);if(scroll)item.spellScroll=scroll;}
      if(source.mageStowed===true)item.mageStowed=true;
      if(source.mageProduct)item.mageProduct=WarcraftMageDecisions.validateProduct(source.mageProduct);
       if(source.alchemyPotion===true&&item.type==='consumable')item.alchemyPotion=true;
       if(Number.isInteger(source.janiExpires)&&source.janiExpires>0&&source.janiExpires<=1000000000)item.janiExpires=source.janiExpires;
       if(Number.isInteger(source.creatorInt)&&source.creatorInt>=0&&source.creatorInt<=1000000)item.creatorInt=source.creatorInt;
      if(item.type==='consumable'&&Object.hasOwn(WarcraftCooking.byId,source.cookingRecipe))item.cookingRecipe=source.cookingRecipe;
     item.quantity=typeof source.quantity==='number'&&Number.isFinite(source.quantity)?Math.max(0,Math.min(1000000,Math.floor(source.quantity))):1;
     if(item.type==='consumable'&&item.quantity>0&&typeof source.cookingFraction==='number'&&source.cookingFraction>0&&source.cookingFraction<1)item.cookingFraction=source.cookingFraction;
    item.weight=typeof source.weight==='number'&&Number.isFinite(source.weight)?Math.max(0,Math.min(1000000,source.weight)):0;
    // Dawne zakupy żywności zapisywano jako jeden element wyposażenia z masą łączną.
    if(item.type==='equipment'){
      const match=item.name.match(/^(?:(\d+) × )?(.+)$/),food=SHOP_ITEMS.find(i=>i.category==='Artykuły spożywcze'&&i.name===match[2]&&item.effects.includes('Suplement Przedmiotów, str. '+i.page+'.'));
      if(food){const quantity=Number(match[1]||1);if(quantity>=1&&quantity<=1000000){item.type='consumable';item.name=food.name;item.quantity=quantity;item.weight/=quantity;}}
    }
   if(Object.hasOwn(E.slots,source.slot))item.slot=source.slot;
   if(Object.hasOwn(E.rarities,source.rarity))item.rarity=source.rarity;
    item.weapon=W.validateItem(source.weapon);
    if(!['melee','ranged','thrown','shield','item'].includes(W.catalog[item.weapon.catalogId].kind))item.weapon.catalogId='customMelee';
    item.armor=E.validateItem(item.slot,source.armor);
   if(['talisman','cloak','other'].includes(item.slot)){item.armor.type='accessory';item.armor.equipped=true;}else if(!['cloth','leather','light','plate'].includes(item.armor.type))item.armor.type='cloth';
   for(const record of [item.weapon,item.armor]){record.name=item.name;record.effects=item.effects;record.rarity=item.rarity;}
   if(source.lifeStone)item.lifeStone=WarcraftWarlockDecisions.validateStone(source.lifeStone);
   out.push(item);
  }
  return out;
 }
   const totalWeight=items=>items.reduce((sum,item)=>sum+item.weight*(item.type==='consumable'?WarcraftCooking.ingredientQuantity(item):1)+(item.type==='weapon'?WarcraftForge.extraWeight(item.weapon):0),0);
  function effectsHTML(value){
    const esc=s=>WarcraftResourceFormulas.renderInline(s);
    // Znaki z fontów PDF zastępujemy listami HTML wyłącznie przy wyświetlaniu.
    const lines=String(value||'Brak dodatkowego efektu.').replace(/\r\n?/g,'\n').replace(/[\uf0b7\uf0a7\uf076\uf0d8]/g,'•').replace(/([^\n])([•▪◦●])/g,'$1\n$2').replace(/([•▪◦●])\s*\n\s*/g,'$1 ').replace(/(^|\n)\s*-\s*\n\s*/g,'$1• ').replace(/[ \t]+(?=[1-9]\.\s+\p{Lu})/gu,'\n').split('\n');
    const blocks=[];let paragraph=[],items=[],kind='';
    const flushParagraph=()=>{if(paragraph.length){blocks.push('<p>'+esc(paragraph.join('\n'))+'</p>');paragraph=[];}};
    const flushList=()=>{if(items.length){blocks.push('<'+kind+'>'+items.map(t=>'<li>'+esc(t)+'</li>').join('')+'</'+kind+'>');items=[];kind='';}};
    for(const raw of lines){const line=raw.trim();if(!line){flushParagraph();flushList();continue;}const match=line.match(/^(?:[•▪◦●]|-(?=\s))\s*(.*)$/)||line.match(/^\d+[.)]\s+(.*)$/);if(match){flushParagraph();const next=/^\d/.test(line)?'ol':'ul';if(kind&&kind!==next)flushList();kind=next;items.push(match[1]);continue;}
      const heading=/^(?:[\p{L}][^.!?]{0,65}:|Katalog gotowego|Księga |Suplement Przedmiotów|Dodano bez|Zapłacono:|Zasady |Przygotowanie:)/u.test(line);
      if(items.length&&!heading)items[items.length-1]+=' '+line;else{flushList();paragraph.push(line);}
    }
    flushParagraph();flushList();return blocks.join('');
  }
   function brief(item){const recipe=WarcraftCooking.recipeFor(item);if(recipe)return WarcraftCooking.effectText(recipe);const text=WarcraftTrade.itemEffects(item).replace(/\r\n?/g,'\n'),effect=text.match(/\bEfekty?:\s*([\s\S]*?)(?=\n(?:Zasady ogólne|Katalog gotowego|Dodano bez opłaty|Zapłacono|[^\n]*, str\. \d+\.|Składniki:|Czas przygotowania:|Czas wykonania:)|$)/i)?.[1],usage=[...text.matchAll(/^(?:Użycie|Sposób użycia):[^\n]*/gim)].map(m=>m[0]);if(effect)return [effect.trim(),...usage.filter(t=>!effect.includes(t))].join(' ');if(/Składniki:|Czas przygotowania:|PROJEKT:|Projekt:|Zasady ogólne|Katalog gotowego/.test(text))return usage.join(' ')||'Pełny opis i zasady użycia po rozwinięciu.';return text.split(/\n(?:Dodano bez opłaty|Zapłacono|[^\n]*, str\. \d+\.)/)[0].trim();}
   // Noszony pancerz zachowuje masę do zdjęcia, lecz nie zwiększa obciążenia.
  // Wyłączenie dotyczy pancerzy, nie broni ani akcesoriów.
   const equippedWeight=h=>[...Object.values(h.hands),...Object.entries(h.armorPieces).filter(([slot,item])=>E.accessory(slot)||item.nagaBelt||!E.active(slot,item)).map(([,item])=>item)].reduce((sum,item)=>sum+(typeof item.weight==='number'&&Number.isFinite(item.weight)?Math.max(0,item.weight):0)+WarcraftForge.extraWeight(item),0);
  function wearable(item){
    if(item.type==='weapon')return true;
    if(item.type!=='equipment'||!E.slots[item.slot])return false;
    if(item.slot!=='other')return true;
    const name=item.name.replace(/^\d+ × /,''),catalog=SHOP_ITEMS.find(entry=>entry.name===name);
    return !catalog||!!catalog.slot||!!catalog.armorType;
  }
  function equip(h,id,hand='main'){
    const index=h.inventory.findIndex(it=>it.id===id);if(index<0)return false;const source=h.inventory[index],weapon=source.type==='weapon';
    if(!wearable(source))return false;
    if(weapon&&!['main','off'].includes(hand))return false;
     if(weapon&&!W.canEquip(h,source.weapon,hand))return false;
    if(!weapon&&(!E.slots[source.slot]||!E.accessory(source.slot)&&source.armor.type==='none'))return false;
     const slots=weapon?W.equipSlots(h,source.weapon,hand):[source.slot];
    const displaced=[];for(const slot of slots){const old=weapon?h.hands[slot]:h.armorPieces[slot],present=weapon?old.catalogId!=='none':E.active(slot,old)||old.name||old.effects||old.armorBonus||old.resistBonus||Object.values(old.bonuses).some(Boolean);if(!present)continue;const entry=fresh();entry.id='swapped-'+Date.now()+'-'+slot;entry.type=weapon?'weapon':'equipment';entry.slot=weapon?'other':slot;entry.name=old.name||(weapon?W.catalog[old.catalogId].name:E.slots[slot]);entry.effects=old.effects||(weapon?W.catalog[old.catalogId].effect:'');entry.rarity=old.rarity;entry[weapon?'weapon':'armor']=JSON.parse(JSON.stringify(old));displaced.push(entry);}
    if(h.inventory.length-1+displaced.length>500)return false;
    const record=JSON.parse(JSON.stringify(source[weapon?'weapon':'armor']));record.name=source.name;record.effects=source.effects;record.rarity=source.rarity;
    record.weight=source.weight;
    for(const entry of displaced)entry.weight=entry[weapon?'weapon':'armor'].weight||0;
    h.inventory.splice(index,1);h.inventory.push(...displaced);
     if(weapon){h.hands[hand]=record;if(hand==='main'&&slots.includes('off'))h.hands.off=W.freshItem();}else{if(E.accessory(source.slot))record.equipped=true;h.armorPieces[source.slot]=record;}
    return true;
  }
   return {fresh,validate,totalWeight,equippedWeight,wearable,equip,effectsHTML,brief};
})();
