'use strict';
// Warcraft RPG 10.1.0. Katalog gotowych przedmiotów, nie automat wytwarzania.
// null oznacza brak ceny/masy gotowego wyrobu w źródle, a nie darmowy/lekki przedmiot.
const BOOK_CRAFT_ITEMS=(()=>{
 const out=[],books=Object.fromEntries(ABILITY_DATA.books.map(b=>[b.id,b.name]));
 const text=page=>BOOK.pages.find(p=>p.number===page).text.replace(/\s+/g,' ').trim();
 const slug=s=>s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 function add(name,page,source,effects,options={}){out.push({id:'crafted-'+page+'-'+slug(name),name,page,source,category:source,price:null,weight:null,crafted:true,effects,...options});}
 function rows(page,names,source,options={}){
  const pageText=text(page),positions=[];let from=0;
  for(const name of names){const index=pageText.indexOf(name,from);if(index<0)throw Error('Brak wiersza katalogu: '+name+' (str. '+page+')');positions.push(index);from=index+name.length;}
  names.forEach((name,i)=>add(name,page,source,pageText.slice(positions[i],positions[i+1]??pageText.length).split(/KRĄG III|Mikstury Poziomu Trzeciego/)[0].trim(),options));
 }
 const alchemy=books.alchemy;
 rows(422,['Mikstura Prawdziwego Spokoju','Mikstura Wewnętrznej Spójności','Mikstura Płonącej Bramy','Mikstura Niewidzialności','Mikstura Pustynnego Żaru','Mikstura Zlodowacenia','Mikstura Wewnętrznego Ciepła','Chłodnik'],alchemy,{type:'consumable',weight:.25});
 rows(423,['Mniejsza Mikstura Lecząca','Mniejsza Mikstura Energii','Mikstura Bańki Wodnej','Mikstura Mgły','Mikstura Stalowego Żołądka','Mikstura Fotosyntezy','Mikstura Lewitacji','Mikstura Eksplozji','Mikstura Lepkiego Smaru','Mikstura Śliskiego Smaru','Środek Usypiający','Prosta Trucizna','Środek Przeczyszczający','Mikstura Magicznego Oczyszczenia','Butelka Magicznego Pyłu'],alchemy,{type:'consumable',weight:.25});
 rows(424,['Mikstura Lecząca','Mikstura Energii','Mikstura Silnych Rąk','Mikstura Szybkich Nóg','Mikstura Wyostrzenia Wzroku','Butelka Feromonów','Piorun w Kolbie','Niestabilna Mikstura','Mikstura Zmiany Aparycji','Mikstura Zmiany Rozmiaru'],alchemy,{type:'consumable',weight:.25});
 rows(425,['Butelka Skrystalizowanej Magii','Większa Mikstura Leczenia','Większa Mikstura Energii','Mikstura Kwasu Spaczenia','Mikstura Promienia','Mikstura Brutalnej Siły','Mikstura Ekstremalnej Gibkości','Mikstura Sokolego Oka','Silna Trucizna'],alchemy,{type:'consumable',weight:.25});
 for(const item of out)item.effects+='\nMasa jednej mikstury: 0,25 j. (str. 420). Wartości zależne od Cech dotyczą alchemika, nie osoby pijącej. Użycie i efekty rozlicz ręcznie.';
 for(const a of ABILITY_DATA.abilities.filter(a=>a.bookId==='cooking'&&a.kind==='przepis'))add(a.name,a.page,books.cooking,a.text+'\nZasady ogólne (str. 431): standardowy wytwór przepisu zapewnia prowiant dla 1 osoby na 3 dni; standardowa przydatność wynosi 3 doby, chyba że przepis podaje inaczej. Efekty rozlicz ręcznie.',{type:'consumable'});
 const basicCooking=[['Porcja mięsa','Porcjowanie','Rozcieranie Przypraw Wytrawnych'],['Przyprawy Wytrawne','Rozcieranie Przypraw Wytrawnych','Rozcieranie Przypraw Słodkich'],['Przyprawy Słodkie','Rozcieranie Przypraw Słodkich','Rozcieranie Przypraw Ostrych'],['Przyprawy Ostre','Rozcieranie Przypraw Ostrych','Chleb [']];
 for(const [name,start,end]of basicCooking){const t=text(432);add(name,432,books.cooking,t.slice(t.indexOf(start),t.indexOf(end)),{type:'consumable'});}
 const explosives=new Set(['PROJEKT: GRANAT','PROJEKT: BOMBA MIEDZIOWA','PROJEKT: MINA PEŁZAJĄCA','PROJEKT: BOOM-BOT']);
 for(const a of ABILITY_DATA.abilities.filter(a=>a.bookId==='technology'&&['projekt','przepis'].includes(a.kind))){
  if(/Klasa:\s*[^\n]*wierzchowiec/i.test(a.text))continue;
  const weight=a.text.match(/Waga:\s*([\d,.]+)\s*j\./i),originalName=a.name.replace(/^PROJEKT:\s*/,''),name=originalName[0]+originalName.slice(1).toLocaleLowerCase('pl').replace('g08l1n','G08L1N'),description=a.text.replace(a.name,(a.name.startsWith('PROJEKT:')?'Projekt: ':'')+name);
  add(name,a.page,books.technology,description+'\nKatalog gotowego wyrobu: koszty części nie są ceną sprzedaży. Działanie urządzenia, ładunki i warunki użycia rozlicz ręcznie.',{originalName,type:explosives.has(a.name)||a.name==='PROJEKT: FLARA'?'consumable':'equipment',weight:weight?Number(weight[1].replace(',','.')):null,rarity:/Klasa:\s*przedmiot magiczny/i.test(a.text)?'magic':'ordinary'});
 }
 for(const a of ABILITY_DATA.abilities.filter(a=>a.bookId==='inscription'&&a.name.startsWith('Zwój ')))add(a.name.replace(/:$/,''),a.page,books.inscription,a.text+'\nZasady zwojów (str. 429): użycie przedmiotu; zwoje są niszczone po użyciu, chyba że ich opis podaje inaczej. Zaklęcie, jego twórcę i pozostałe użycia dopisz w efekcie przedmiotu.',{type:'consumable'});
 const others=[
  ['warlock-affliction:1:kamien-zycia','Kamień Życia',.05,'consumable'],
  ['necromancy:1:kamien-duszy','Kamień Duszy',null,'consumable'],
  ['necromancy:3:filakterium','Filakterium',10,'equipment'],
  ['mage-universal:2:utworzenie-krysztalow-komunikacji','Para Kryształów Komunikacji',null,'equipment'],
  ['mage-universal:2:utworzenie-krysztalu-many','Kryształ Many',null,'consumable'],
  ['blood:3:krwawy-fetysz','Krwawy Fetysz',null,'consumable'],
  ['blood:2:krwawe-zwierciadlo','Krwawe Zwierciadło',null,'equipment'],
  ['tinker-support:3:awaryjny-defibrylator','Awaryjny Defibrylator',.5,'equipment'],
  ['tinker-fortification:3:projekt-mech-plecak','Mech-Plecak',2,'equipment']
 ];
 for(const [id,name,weight,type]of others){const a=ABILITY_DATA.abilities.find(a=>a.id===id);if(!a)throw Error('Brak źródła wytworu: '+id);add(name,a.page,books[a.bookId],a.text,{weight,type});}
 const poisonText=text(282),poisons=['Przeciwkrzepliwa','Dezorientacji','Martwicza','Niestabilnej Magii'];
 poisons.forEach((name,i)=>{const start=poisonText.indexOf(name),end=poisonText.indexOf(poisons[i+1]||'Użycie Trucizny:',start);add('Trucizna '+name.toLowerCase(),282,'Zabójstwo — Trucizny na Bronie',poisonText.slice(start,end)+'\n'+poisonText.slice(poisonText.indexOf('Użycie Trucizny:'),poisonText.indexOf('Szczęście Zabójcy')),{type:'consumable',weight:.1});});
 const totems=['Totem niedźwiedzia','Totem kota','Totem wrony','Totem jelenia','Totem morsa','Totem żaby','Totem krokoliszka'],totemText=text(444);
 totems.forEach((name,i)=>{const start=totemText.indexOf(name),end=i+1<totems.length?totemText.indexOf(totems[i+1],start):totemText.length;add(name,444,books.swamps,totemText.slice(start,end)+'\nPrzygotowanie: 1 Punkt Przygotowania i 30 minut. Magia totemu zużywa się przy użyciu. Efekt zależy od klasy (str. 444).',{type:'consumable',weight:.2});});
 add('Fiolka z krwią Eredara',55,'Klasy — Czarnoksiężnik','Zwiększa szansę na sukces twoich zdolności o 20 i ich obrażenia o 2 na 5 tur. Efekt i zużycie rozlicz ręcznie.',{type:'consumable',weight:.25});
 return out;
})();
SHOP_ITEMS.push(...BOOK_CRAFT_ITEMS);
