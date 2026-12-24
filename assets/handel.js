'use strict';
const WarcraftTrade=(()=>{
 for(const item of SHOP_ITEMS)if(item.category==='Artykuły spożywcze')item.type='consumable';
 const MAX=1000000000000;
 const valid=value=>typeof value==='number'&&Number.isSafeInteger(value)&&value>=0&&value<=MAX;
 const validate=value=>valid(value)?value:0;
 const coins=value=>({gold:Math.floor(value/10000),silver:Math.floor(value/100)%100,copper:value%100});
 const sum=(gold,silver,copper)=>{if(![gold,silver,copper].every(v=>Number.isSafeInteger(v)&&v>=0))throw Error('Podaj nieujemne, całkowite liczby monet.');const total=gold*10000+silver*100+copper;if(!valid(total))throw Error('Kwota jest zbyt duża.');return total;};
 function price(base,percent,delta,quantity){
  if(![base,percent,delta,quantity].every(Number.isFinite)||base<0||percent< -100||!Number.isInteger(quantity)||quantity<1||quantity>10000)throw Error('Sprawdź cenę, procent i liczbę sztuk.');
  const unit=Math.floor((base*(100+percent)/100+delta)+1e-7),total=unit*quantity;
  if(!valid(unit)||!valid(total))throw Error('Cena po zmianach musi być nieujemna i mieścić się w limicie.');return {unit,total};
 }
 function label(value){const c=coins(value);return `${c.gold} zł · ${c.silver} sr · ${c.copper} md`;}
  function itemRecord(item,quantity,recordId){
   if(!portable(item)||!Number.isInteger(quantity)||quantity<1||quantity>10000||typeof item.weight!=='number'||!Number.isFinite(item.weight)||item.weight<0||item.weight*quantity>1000000)return null;
   const consumable=item.type==='consumable',out=WarcraftInventory.fresh();out.id=recordId;out.name=(!consumable&&quantity>1?quantity+' × ':'')+item.name;out.type=consumable?'consumable':'equipment';out.quantity=consumable?quantity:1;out.weight=consumable?item.weight:Number((item.weight*quantity).toFixed(8));out.effects=item.effects+(!consumable&&quantity>1?`\nLiczba sztuk: ${quantity}. Waga jednej sztuki: ${item.weight} j.`:'')+`\n${item.source||'Suplement Przedmiotów'}, str. ${item.page}.`;out.slot=item.slot||'other';out.rarity=item.rarity||'ordinary';
  if(item.weapon){out.type='weapon';out.weapon.catalogId=item.weapon;out.weapon.grip=WarcraftWeapons.catalog[item.weapon].hands;}
  if(item.armorType)out.armor.type=item.armorType;
   const recipe=item.source==='Księga Kucharska'&&WarcraftCooking.recipes.find(a=>a.name===item.name&&a.page===item.page);if(recipe)out.cookingRecipe=recipe.id;
   return WarcraftInventory.validate([out])[0];
 }
  let api=null,selected=SHOP_ITEMS[0];
  // Nie usuwamy dawnych wpisów gracza ani historycznych ID katalogu.
  const portable=item=>!['standard-107','standard-108'].includes(item.id)&&!/\[Wierzchowiec\]/i.test(item.name);
  function itemName(item){if(!item.effects?.includes('Księga Technologii, str.'))return item.name;const match=item.name.match(/^(\d+ × )?(.*)$/),source=SHOP_ITEMS.find(i=>i.originalName===match?.[2]);return source?(match[1]||'')+source.name:item.name;}
  function needsCreatorInt(item){return item.type==='consumable'&&/\bINT\b/.test(item.effects||'');}
  function potionEffects(item){let text=item.effects||'';if(!needsCreatorInt(item))return text;const known=Number.isInteger(item.creatorInt)&&item.creatorInt>=0;const part=divisor=>Number(divisor)===0?'Błąd wzoru: dzielenie przez zero':known?String(Math.floor(item.creatorInt/Number(divisor))):'INT twórcy / '+divisor+' (nie podano INT)';text=text.replace(/\{\{([^{}]*\bINT\b[^{}]*)\}\}/g,(_,formula)=>known?'{{'+formula.replace(/\bINT\b/g,String(item.creatorInt))+'}}':formula.replace(/\bINT\b/g,'INT twórcy (nie podano INT)')).replace(/1\s*\/\s*(\d+)\s*INT\b/g,(_,divisor)=>part(divisor)).replace(/\bINT\s*\/\s*(\d+)/g,(_,divisor)=>part(divisor));return text;}
  function itemEffects(item){
   const text=potionEffects(item);
   if(!text.includes('Księga Technologii, str.'))return text;
   for(const source of SHOP_ITEMS){
    if(!source.originalName)continue;
    for(const prefix of ['PROJEKT: ','']){
     const heading=prefix+source.originalName;
     if(text.startsWith(heading)&&/^(?:\s|\[)/.test(text.slice(heading.length)))return (prefix?'Projekt: ':'')+source.name+text.slice(heading.length);
    }
   }
   return text;
  }
 const $=id=>document.getElementById(id);
 const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function render(h){if(!api)return;h.wallet=validate(h.wallet);const c=coins(h.wallet);for(const key of ['gold','silver','copper'])$('money-'+key).textContent=c[key].toLocaleString('pl-PL');}
 function error(id,e){$(id).textContent=e.message||String(e);}
 function walletPreview(){try{const total=sum(Number($('moneyGold').value),Number($('moneySilver').value),Number($('moneyCopper').value)),h=api.hero(),mode=$('moneyMode').value,result=mode==='set'?total:mode==='add'?h.wallet+total:h.wallet-total;if(!valid(result))throw Error('Brak pieniędzy lub przekroczony limit portfela.');$('moneyPreview').textContent='Po zmianie: '+label(result);$('moneyError').textContent='';return result;}catch(e){error('moneyError',e);$('moneyPreview').textContent='';return null;}}
 function openWallet(){const h=api.hero();h.wallet=validate(h.wallet);const c=coins(h.wallet);$('moneyMode').value='set';$('moneyGold').value=c.gold;$('moneySilver').value=c.silver;$('moneyCopper').value=c.copper;walletPreview();$('moneyDialog').showModal();}
  function shopPreview(free=false){
   free=free===true;$('shopPriceFields').disabled=free;
   try{if($('shopSelection').disabled||!portable(selected))throw Error('Wybierz przenośny przedmiot.');const q=Number($('shopQuantity').value),weight=Number($('shopWeight').value);if(!$('shopWeight').value||!Number.isFinite(weight)||weight<0||weight*q>1000000)throw Error('Podaj obciążenie jednej sztuki (uzgodnij z MG, jeśli źródło go nie określa).');if(!Number.isInteger(q)||q<1||q>10000)throw Error('Podaj liczbę sztuk od 1 do 10000.');
    if(!free&&!$('shopBase').value)throw Error('Źródło nie podaje ceny gotowego wyrobu. Wpisz cenę uzgodnioną z MG albo użyj „Dodaj do bagażu” bez opłaty.');
    const base=Number($('shopBase').value)*Number($('shopBaseUnit').value),delta=Number($('shopDelta').value)*Number($('shopDeltaUnit').value),p=free?{unit:0,total:0}:price(base,Number($('shopPercent').value),delta,q);
    $('shopTotal').textContent=(free?'Bez opłaty':`Za sztukę: ${label(p.unit)} · Razem: ${label(p.total)}`)+` · Obciążenie: ${Number((weight*q).toFixed(8)).toLocaleString('pl-PL')} j.`;
    $('shopError').textContent=p.total>api.hero().wallet?'Brak wystarczającej liczby monet.':'';$('shopBuy').disabled=p.total>api.hero().wallet;return {...p,quantity:q,weight,free};
  }catch(e){error('shopError',e);$('shopTotal').textContent='';$('shopBuy').disabled=true;return null;}
 }
   function chooseItem(id){const item=SHOP_ITEMS.find(item=>item.id===id&&portable(item));if(!item)return;selected=item;$('shopCreatorInt').value='';$('shopCreatorInt').closest('label').hidden=!needsCreatorInt(item);const unit=item.price!==null&&item.price%100===0?100:1;$('shopBaseUnit').value=unit;$('shopBase').value=item.price===null?'':item.price/unit;$('shopWeight').value=item.weight===null?'':item.weight;$('shopPercent').value='0';$('shopDelta').value='0';$('shopDeltaUnit').value='100';
   $('shopDescription').innerHTML=`<h3>${esc(item.name)}</h3><div class="shop-source-description">${WarcraftInventory.effectsHTML(item.effects)}</div><p class="muted">${item.type==='consumable'?'Przedmiot Używalny · ':''}${esc(item.source||'Suplement Przedmiotów')} · str. ${item.page}<br>Cena gotowego wyrobu: ${item.price===null?'nie podano — ustal z MG':esc(label(item.price))}${item.priceNote?' · '+esc(item.priceNote):''}<br>Waga sztuki: ${item.weight===null?'nie podano — uzupełnij poniżej':item.weight.toLocaleString('pl-PL')+' j.'}</p>`;shopPreview();
 }
  function filterShop(){const query=$('shopSearch').value.toLocaleLowerCase('pl'),category=$('shopCategory').value,items=SHOP_ITEMS.filter(item=>portable(item)&&(!category||item.category===category)&&(!query||(item.name+' '+item.effects).toLocaleLowerCase('pl').includes(query)));
   $('shopItems').innerHTML=items.map(item=>`<option value="${item.id}">${esc(item.name)} — ${item.price===null?'cena do ustalenia':esc(label(item.price))} — ${item.weight===null?'masa do ustalenia':item.weight.toLocaleString('pl-PL')+' j.'}</option>`).join('');$('shopCount').textContent=`Przedmioty: ${items.length}`;
   $('shopAdd').disabled=!items.length;
   if(items.length){const item=items.find(item=>item.id===selected.id)||items[0];$('shopSelection').disabled=false;$('shopItems').value=item.id;chooseItem(item.id);}else{$('shopDescription').textContent='Brak przedmiotów pasujących do filtrów.';$('shopSelection').disabled=true;$('shopBuy').disabled=true;$('shopTotal').textContent='';}
 }
 function init(callbacks){
  api=callbacks;
   const host=$('moneyPanel');host.innerHTML='<div class="coin-grid"><div class="coin gold"><span>Złote Monety</span><b id="money-gold">0</b></div><div class="coin silver"><span>Srebrne Monety</span><b id="money-silver">0</b></div><div class="coin copper"><span>Miedziane Monety</span><b id="money-copper">0</b></div></div><div class="money-actions"><button type="button" id="editMoney">Modyfikuj ilość pieniędzy</button><button type="button" class="primary" id="openShop">Kup standardowe przedmioty</button></div><p class="muted">1 złota = 100 srebrnych; 1 srebrna = 100 miedzianych. Dawne notatki o pieniądzach nie są automatycznie zamieniane w saldo — ustaw je przy pierwszym użyciu portfela.</p>';
   $('addInventoryBtn').textContent='Stwórz własny ekwipunek';$('openShop').textContent='Kup/dodaj standardowe przedmioty';
   const inventoryActions=document.createElement('div');inventoryActions.className='inventory-actions';$('addInventoryBtn').before(inventoryActions);inventoryActions.append($('addInventoryBtn'),$('openShop'));
  const wallet=document.createElement('dialog');wallet.id='moneyDialog';wallet.innerHTML='<form id="moneyForm"><h2>Modyfikuj ilość pieniędzy</h2><label>Rodzaj zmiany<select id="moneyMode"><option value="set">Ustaw stan portfela</option><option value="add">Dodaj monety</option><option value="subtract">Odejmij monety</option></select></label><div class="fields three"><label>Złote monety<input id="moneyGold" type="number" min="0" max="1000000000000" step="1" required></label><label>Srebrne monety<input id="moneySilver" type="number" min="0" max="1000000000000" step="1" required></label><label>Miedziane monety<input id="moneyCopper" type="number" min="0" max="1000000000000" step="1" required></label></div><p id="moneyPreview" class="valid" aria-live="polite"></p><p id="moneyError" class="invalid" role="alert"></p><div class="dialog-actions"><button type="button" id="cancelMoney">Anuluj</button><button type="submit" class="primary">Zatwierdź</button></div></form>';document.body.append(wallet);
   const shop=document.createElement('dialog');shop.id='shopDialog';shop.innerHTML=`<form id="shopForm" novalidate><h2>Kup/dodaj standardowe przedmioty</h2>
   <div class="fields"><label>Szukaj<input type="search" id="shopSearch"></label><label>Kategoria / Księga<select id="shopCategory"><option value="">Wszystkie</option></select></label></div><p id="shopCount" class="muted"></p>
   <label>Przedmiot — cena i waga jednej sztuki<select id="shopItems" size="7" required></select></label><div id="shopDescription"></div>
   <fieldset id="shopSelection"><legend>Dodanie do plecaka</legend><div class="fields"><label>Liczba sztuk / wytworów przepisu<input id="shopQuantity" type="number" min="1" max="10000" step="1" value="1" required></label><label>Obciążenie jednej sztuki (j.)<input id="shopWeight" type="number" min="0" max="1000000" step="any" required placeholder="Ustal z MG, jeśli nie podano"></label></div>
   <fieldset id="shopPriceFields"><legend>Cena zakupu gotowego przedmiotu</legend><div class="fields"><label>Cena bazowa sztuki (możesz zmienić)<input id="shopBase" type="number" min="0" max="1000000000000" step="any" required placeholder="Cena uzgodniona z MG"></label><label>Monety ceny bazowej<select id="shopBaseUnit"><option value="1">Miedziane</option><option value="100">Srebrne</option><option value="10000">Złote</option></select></label><label>Zmiana procentowa (− = rabat, + = dopłata)<input id="shopPercent" type="number" min="-100" max="1000000" step="any" value="0" required></label><label>Zmiana kwotowa za sztukę (− lub +)<input id="shopDelta" type="number" step="any" value="0" required></label><label>Monety zmiany kwotowej<select id="shopDeltaUnit"><option value="1">Miedziane</option><option value="100" selected>Srebrne</option><option value="10000">Złote</option></select></label></div></fieldset></fieldset>
   <p class="muted">Cena sztuki = bazowa × (1 + procent / 100) + zmiana kwotowa. Ułamki miedzianej monety zaokrąglamy w dół. Brak ceny gotowego wyrobu nie oznacza ceny 0; koszt składników nie jest ceną sprzedaży.</p><p id="shopTotal" class="valid" aria-live="polite"></p><p id="shopError" class="invalid" role="alert"></p>
   <p class="muted">Przedmiot trafia do plecaka, bez zakładania ani uruchamiania efektu. Dodanie własnego wyrobu nie pobiera składników, PU ani czasu — rozlicz je ręcznie. Wierzchowce i pojazdy nie są dodawane do plecaka. Zaklinanie istniejącego wyposażenia nie jest osobnym przedmiotem.</p><div class="dialog-actions"><button id="cancelShop" type="button">Anuluj</button><button id="shopBuy" type="submit" class="primary">Kup</button><button id="shopAdd" type="button">Dodaj do bagażu</button></div></form>`;document.body.append(shop);
   const creatorLabel=document.createElement('label');creatorLabel.hidden=true;creatorLabel.innerHTML='Podaj INT twórcy mikstury (opcjonalnie)<input id="shopCreatorInt" type="number" min="0" max="1000000" step="1" placeholder="Pomiń — uzupełnisz w szczegółach przedmiotu">';$('shopDescription').after(creatorLabel);
   $('shopCategory').insertAdjacentHTML('beforeend',[...new Set(SHOP_ITEMS.map(i=>i.category))].map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join(''));
  $('editMoney').onclick=openWallet;$('cancelMoney').onclick=()=>wallet.close();$('moneyMode').onchange=()=>{if($('moneyMode').value==='set'){const c=coins(api.hero().wallet);$('moneyGold').value=c.gold;$('moneySilver').value=c.silver;$('moneyCopper').value=c.copper;}else for(const id of ['moneyGold','moneySilver','moneyCopper'])$(id).value='0';walletPreview();};
  for(const id of ['moneyGold','moneySilver','moneyCopper'])$(id).addEventListener('input',walletPreview);
  $('moneyForm').onsubmit=e=>{e.preventDefault();if(!$('moneyForm').reportValidity())return;const total=walletPreview();if(total===null)return;api.hero().wallet=total;wallet.close();api.update();api.save();};
   $('openShop').onclick=()=>{$('shopSearch').value='';$('shopCategory').value='';$('shopQuantity').value='1';filterShop();shop.showModal();};$('cancelShop').onclick=()=>shop.close();$('shopSearch').oninput=filterShop;$('shopCategory').onchange=filterShop;$('shopItems').onchange=()=>chooseItem($('shopItems').value);
   for(const id of ['shopQuantity','shopWeight','shopBase','shopBaseUnit','shopPercent','shopDelta','shopDeltaUnit'])$(id).addEventListener('input',shopPreview);
  function addItem(free){const p=shopPreview(free);if(!$('shopForm').reportValidity()||!$('shopItems').value||$('shopSelection').disabled||!p)return;const h=api.hero();if(p.total>h.wallet)return;if(h.inventory.length>=500){error('shopError','Limit bagażu wynosi 500 wpisów.');return;}
     const record=itemRecord({...selected,weight:p.weight},p.quantity,globalThis.crypto?.randomUUID?.()||'shop-'+Date.now()+'-'+Math.random().toString(36).slice(2));if(!record){error('shopError','Nie udało się dodać przedmiotu.');return;}if(needsCreatorInt(record)&&$('shopCreatorInt').value!=='')record.creatorInt=Number($('shopCreatorInt').value);record.effects+=p.free?'\nDodano bez opłaty. Ewentualne wytwarzanie i składniki rozlicz ręcznie.':`\nZapłacono: ${label(p.total)} (${label(p.unit)} za sztukę).`;for(const profile of [record.weapon,record.armor])profile.effects=record.effects;h.wallet-=p.total;h.inventory.push(record);shop.close();api.renderInventory();api.update();api.save();}
  $('shopForm').onsubmit=e=>{e.preventDefault();addItem(false);};$('shopAdd').onclick=()=>addItem(true);
 }
   return {validate,coins,sum,price,label,itemRecord,itemName,itemEffects,needsCreatorInt,init,render,items:SHOP_ITEMS};
})();
