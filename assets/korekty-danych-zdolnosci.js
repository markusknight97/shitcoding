'use strict';
// Str. 298: nagłówek „Schizma (pasywa)” nie został rozpoznany przy ekstrakcji.
// Zachowujemy historyczne ID Zarzutu i jego zapisane zakupy/odnowienia.
(()=>{
 const index=ABILITY_DATA.abilities.findIndex(a=>a.id==='priest-discipline:2:zarzut');
 if(index<0)return;
 const accusation=ABILITY_DATA.abilities[index],page=BOOK.pages.find(p=>p.number===298).text;
 const heading='Schizma (pasywa)',schism=page.split(heading+'\n')[1].split('\nSłowo Mocy: Nagana')[0].trim();
 accusation.text=accusation.text.split('\n'+heading)[0].trim();
 if(!ABILITY_DATA.abilities.some(a=>a.id==='priest-discipline:2:schizma'))ABILITY_DATA.abilities.splice(index+1,0,{id:'priest-discipline:2:schizma',name:'Schizma',bookId:'priest-discipline',className:'Kapłan',circle:2,page:298,kind:'pasywna',types:['pasywna'],casting:'Pasywna',cost:2,free:false,requirements:'',text:'Schizma (pasywna)\n'+schism});
})();
// Str. 365: dwa nagłówki z wymaganiami w tym samym wierszu zlały się
// z Przywołaniem Większego Demona. Historyczne ID i ceny zostają zachowane.
(()=>{
 const abilities=ABILITY_DATA.abilities,page=BOOK.pages.find(p=>p.number===365).text;
 const greater=abilities.find(a=>a.id==='warlock-demons:3:przywolanie-wiekszego-demona');
 if(greater){greater.text=greater.text.split('\nImp-onujące Impy (pasywna)')[0];greater.requirements='[Wymagania: poziom 15]';}
 const specs=[['imp-onujace-impy','Imp-onujące Impy',2,'Ekspertyza Przywołania Pomniejszego Demona'],['ekspertyza-przywolania-pomniejszego-demona','Ekspertyza Przywołania Pomniejszego Demona',3,'Imp-onujące Impy']];
 for(let i=0;i<specs.length;i++){
  const [slug,name,cost,excluded]=specs[i],start=page.indexOf(name+' (pasywna)'),end=page.indexOf((i===0?specs[1][1]:'Mistrzostwo Przywołania Pomniejszego Demona')+' (pasywna)',start+1),id='warlock-demons:3:'+slug;
  if(!abilities.some(a=>a.id===id))abilities.push({id,name,bookId:'warlock-demons',className:'Czarnoksiężnik',circle:3,page:365,kind:'pasywna',types:['pasywna'],casting:'Pasywna',cost,free:false,requirements:'[!nie można wykupić, jeśli wykupiono „'+excluded+'”!]',text:page.slice(start,end).trim()});
 }
 const portal=abilities.find(a=>a.id==='warlock-destruction:3:mroczny-portal');if(portal)portal.requirements='Wymagania: „Niestabilna Teleportacja”, INT >= 55';
})();

// Str. 384: Złom (pasywna/aktywna) dzielony na dwie zdolności — część pasywna zostaje przy
// historycznym ID (tinker-general:1:zlom), część aktywna dostaje osobny wpis (osobna zakładka
// Aktywne). Oba wpisy omijają zakładkę Inżynierii (routing w app.js korzysta ze znacznika zlomSplit).
(()=>{
 const abilities=ABILITY_DATA.abilities,index=abilities.findIndex(a=>a.id==='tinker-general:1:zlom');
 if(index<0||abilities.some(a=>a.id==='tinker-general:1:zlom-aktywna'))return;
 const zlom=abilities[index],cut=zlom.text.search(/\nAktywna\s*\n?:/);
 if(cut<0)return;
 const passiveBody=zlom.text.slice(0,cut).replace(/^Złom \(pasywna\/aktywna\)\nPasywna:\n/,'');
 const activeBody=zlom.text.slice(cut).replace(/^\nAktywna\s*\n?:\s*/,'').replace(/^./,c=>c.toUpperCase());
 zlom.kind='pasywna';zlom.types=['pasywna'];zlom.casting='Pasywna';zlom.zlomSplit=true;
 zlom.text='Złom (pasywna)\n'+passiveBody.trim();
 abilities.splice(index+1,0,{id:'tinker-general:1:zlom-aktywna',name:'Złom',bookId:'tinker-general',className:'Majster',circle:1,page:384,kind:'aktywna',types:['aktywna','inne'],casting:'10 minut',cost:0,free:true,requirements:'[Wymagania: „Złom”]',zlomSplit:true,text:'Złom (aktywna)\n'+activeBody.trim()});
})();
