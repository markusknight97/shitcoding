'use strict';
// Korekta rozpoznania nagłówków z dwukropkiem, bez zmiany historycznych ID.
// Oryginalne źródło: BOOK str. 307–308, 312, 315.
(()=>{
 const slug=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 for(const [number,bookId]of [[307,'monk-wind'],[308,'monk-wind'],[312,'monk-mist'],[315,'monk-brew']]){
  const page=BOOK.pages.find(p=>p.number===number),heads=[...page.text.matchAll(/^Złamanie Limitu: (.+?) \(aktywna\) \[(\d+) PU\]/gm)];
  for(let i=0;i<heads.length;i++){const head=heads[i],name='Złamanie Limitu: '+head[1],id=bookId+':3:'+slug(name),text=page.text.slice(head.index,heads[i+1]?.index??page.text.length).trim(),requires=text.match(/\[Wymagania:[^\]]+\]/)?.[0]||'';
   if(!ABILITY_DATA.abilities.some(a=>a.id===id))ABILITY_DATA.abilities.push({id,name,bookId,className:'Mnich',circle:3,page:number,kind:'aktywna',types:['aktywna',...((text.match(/^Typ: (.+)$/m)?.[1]||'').split(', '))],casting:'darmowe',cost:Number(head[2]),free:false,requirements:requires,text,limitBreak:true});
  }
 }
 for(const a of ABILITY_DATA.abilities)if(!a.limitBreak&&a.className==='Mnich'){const start=a.text.search(/^Złamanie Limitu:/m);if(start>=0)a.text=a.text.slice(0,start).trimEnd();}
})();
