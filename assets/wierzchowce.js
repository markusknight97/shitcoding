'use strict';
// Suplement Wierzchowców (str. 497–504, budżety z instrukcji zasilają zasady str. 497–498).
// • Segment w zakładce Towarzysze/Istoty przywołane: 12 szablonów ze statblockami str. 499–504,
//   pełna ręczna edycja (edytor istot), imię własne, wejście/zejście (1 tura / 0,5 tury).
// • Na wierzchowcu zasięgi Ruch/Szarża/Bieg postaci = zasięgi wierzchowca (+ Świetliste Kodo +1/+2/+3).
const WarcraftMounts=(()=>{
 const C=WarcraftCompanions,esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const data=[
  // [id,name,page,cena,hp,attack,move,reactions,[unik,parada,w,konc,spoz],odwaga,udzwig,pancerz,pasywy[],attrs,przyklad]
  ['mount-niebojowy-sredni','Wierzchowiec Niebojowy (Średni)',499,'75 srebrnych monet',8,'1d4+1 [fizyczne], 30%','5/-/12',1,[40,'-',25,25,45],25,5,'Tkanina',['Odskok: Wierzchowiec może używać reakcji „Unik” przeciwko akcjom typu „Atak”. Szansa na sukces tak użytego uniku zmniejsza się o 20.','Defensywny: Nie może wykonywać ataku podstawowego w tej samej turze co jeździec.'],'20 10 16 40 14 30 16 14 22','Osiodłany Szczurek'],
  ['mount-bojowy-sredni','Wierzchowiec Bojowy (Średni)',499,'3 srebrnych monet',12,'1d4+2 [fizyczne], 45%','5/7/12',1,[45,'-',35,25,35],50,4,'Lekki',['Odskok: Wierzchowiec może używać reakcji „Unik” przeciwko akcjom typu „Atak”. Szansa na sukces tak użytego uniku zmniejsza się o 20.','Niezłamany: Wykonuje test na odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/3 swojej maksymalnej wartości.'],'28 10 20 40 18 22 16 16 18','Dzik'],
  ['mount-niebojowy-duzy','Wierzchowiec Niebojowy (Duży)',500,'1 złota moneta',11,'1d6+1 [fizyczne], 30%','5/-/12',1,[35,'-',25,25,45],30,8,'Tkanina',['Odskok: Wierzchowiec może używać reakcji „unik” przeciwko akcjom typu „atak”. Szansa na sukces tak użytego uniku zmniejsza się o 20.','Defensywny: Nie może wykonywać ataku podstawowego w tej samej turze co jeździec.'],'20 10 24 40 18 30 18 14 22','Koń podróżny'],
  ['mount-bojowy-duzy','Wierzchowiec Bojowy (Duży)',500,'4 złote monety',15,'1d6+2 [fizyczne], 45%','5/7/12',1,[45,'-',35,25,35],50,7,'Lekki',['Odskok: Wierzchowiec może używać reakcji „Unik” przeciwko akcjom typu „Atak”. Szansa na sukces tak użytego uniku zmniejsza się o 20.','Niezłamany: Wykonuje test na odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/3 swojej maksymalnej wartości.'],'28 10 28 40 22 22 18 16 18','Koń bitewny'],
  ['mount-niebojowy-duzy-pociagowy','Wierzchowiec Niebojowy (Duży) · Pociągowy',501,'1,5 złotych monet',14,'1d8+1 [fizyczne], 30%','4/-/10',1,[20,20,30,25,40],35,12,'Tkanina',['Defensywny: Nie może wykonywać ataku podstawowego w tej samej turze co jeździec.','Pociągowy: Może przekroczyć udźwig o maks. 3 jednostki, jednak jego zasięgi ruchów zmniejszą się o 1 za każdą nadliczbową jednostkę.'],'20 10 32 40 28 22 16 16 18','Kodo pakunkowy'],
  ['mount-bojowy-duzy-pociagowy','Wierzchowiec Bojowy (Duży) · Pociągowy',501,'5 złotych monet',18,'1d8+2 [fizyczne], 45%','4/6/10',1,[20,40,40,25,30],55,11,'Lekki',['Niezłamany: Wykonuje test na odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/3 swojej maksymalnej wartości.','Pociągowy: Może przekroczyć udźwig o maks. 3 jednostki, jednak jego prędkość zmniejsza się o 1 za każdą nadliczbową jednostkę.'],'28 10 40 40 32 22 16 16 18','Racicznik'],
  ['mount-elitarny-lekki-sredni','Wierzchowiec Elitarny Lekki (Średni)',502,'6 złotych monet',16,'1d6+3 [fizyczne], 60%','6/8/14',2,[45,25,35,35,50],45,5,'Skórzany',['Waleczny: Wykonuje test na Odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/4 swojej maksymalnej wartości.'],'45 10 30 40 27 40 22 30 18','Raptor'],
  ['mount-elitarny-ciezki-sredni','Wierzchowiec Elitarny Ciężki (Średni)',502,'8 złotych monet',24,'1d8+2 [fizyczne], 50%','5/7/13',1,[35,40,40,35,50],55,7,'Płytowy',['Waleczny: Wykonuje test na Odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/4 swojej maksymalnej wartości.'],'40 10 35 40 30 35 22 30 18','Baran bojowy'],
  ['mount-elitarny-lekki-duzy','Wierzchowiec Elitarny Lekki (Duży)',503,'8 złotych monet',22,'1d8+3 [fizyczne], 60%','6/8/14',2,[45,25,35,35,50],45,7,'Skórzany',['Waleczny: Wykonuje test na Odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/4 swojej maksymalnej wartości.'],'45 10 30 40 27 40 22 30 18','Przerośnięty wilk'],
  ['mount-elitarny-ciezki-duzy','Wierzchowiec Elitarny Ciężki (Duży)',503,'10 złotych monet',30,'1d10+2 [fizyczne], 50%','5/7/13',1,[35,40,40,35,50],55,9,'Płytowy',['Waleczny: Wykonuje test na Odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/4 swojej maksymalnej wartości.'],'40 10 35 40 32 35 22 30 18','Niedźwiedź w goglach'],
  ['mount-elitarny-lekki-duzy-ii','Wierzchowiec Elitarny Lekki (Duży) · Biegły',504,'12 złotych monet',28,'1d10+3 [fizyczne], 60%','6/8/14',2,[45,25,40,35,50],55,9,'Skórzany',['Waleczny: Wykonuje test na Odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/4 swojej maksymalnej wartości.'],'45 10 40 40 35 35 22 30 18','Gibki bazyliszek'],
  ['mount-elitarny-ciezki-duzy-ii','Wierzchowiec Elitarny Ciężki (Duży) · Najeżdżający',504,'16 złotych monet',36,'1d12+2 [fizyczne], 50%','5/5/11',1,[25,40,45,35,45],65,11,'Płytowy',['Waleczny: Wykonuje test na Odwagę po otrzymaniu obrażeń, tylko jeżeli jego życie spadło poniżej 1/4 swojej maksymalnej wartości.'],'40 10 45 40 40 32 22 30 18','Wyszkolony Elekk']
 ];
 const text=t=>[t.name,'Życie: '+t.hp,'Atak podstawowy: '+t.attack,'Akcje reakcji: '+t.reactions,'Zasięg ruchu: '+t.move,'Szansa na:','Unik: '+t.szansa[0],'Parada: '+t.szansa[1],'Wytrzymałość: '+t.szansa[2],'Koncentracja: '+t.szansa[3],'Spostrzegawczość: '+t.szansa[4],'Odwaga: '+t.odwaga+'%','Udźwig: '+t.udzwig+' j.','Najcięższy pancerz: '+t.pancerz,'Efekty pasywne:',...t.pasywy.map(p=>'• '+p),'WS BS STR AGY STA PER INT SPT CHA',t.attrs,'Pochodzenie: Suplement Wierzchowców (str. '+t.page+'); Standardowa cena: '+t.cena+'.; przykładowy wierzchowiec: '+t.przyklad+'.'].join('\n');
 const catalog=[];
 for(const row of data){
  const [id,name,page,cena,hp,attack,move,reactions,szansa,odwaga,udzwig,pancerz,pasywy,attrs,przyklad]=row;
  const t={id,name,page,text:'',mount:true};
  Object.assign(t,{cena,hp,attack,move,reactions,szansa,attrs,przyklad});
  t.odwaga=odwaga;t.udzwig=udzwig;t.pancerz=pancerz;t.pasywy=pasywy;
  t.text=text(t);
  WarcraftCompanions.catalog.push(t);WarcraftCompanions.byId[t.id]=t;catalog.push(t);
 }
 let api;
 const isMount=r=>r.source==='wierzchowce'||catalog.some(t=>t.id===r.template);
 const record=h=>(h.companions||[]).find(r=>r.id===h.mount&&isMount(r))||((h.companions||[]).find(r=>r.id===h.mount)??null);
 function riding(h){if(!h.mount)return null;const r=record(h);if(!r){h.mount='';return null;}return r;}
 function down(h){if(!h.mount)return;h.mount='';}
 const kodoOn=h=>!!(typeof WarcraftSloncowierca!=='undefined'&&WarcraftSloncowierca.has?.(h,'Świetliste Kodo'));
 function apply(h,c){
  const r=riding(h);if(!r)return;
  let p;try{p=C.profile(h,c,r);}catch(e){return;}
  const kodo=kodoOn(h)?[1,2,3]:[0,0,0];
  ['move','charge','run'].forEach((key,i)=>{
   const offset=h.summaryEdits?.['stat:'+key]||0,base=c.stats[key]-offset;
   const target=(p.stats[key]||0)+kodo[i];
   c.stats[key]=Math.max(0,target)+offset;
   c.racialStatSources||={};
   c.racialStatSources[key]='Na wierzchowcu „'+(r.name||p.template.name)+'”'+(kodo[i]?' (+Świetliste Kodo +'+kodo[i]+')':'')+' — str. '+p.template.page;
  });
  if((r.current?.hp??p.stats.hp)<=0){down(h);c.combatEventNotes=[c.combatEventNotes,'Wierzchowiec pada — jeździec spada (str. 498): 1d4+1 obrażeń prawdziwych i powalenie, bez bezpiecznego lądowania.'].filter(Boolean).join(' ');}
 }
 // ——— UI: segment tworzenia i dosiadania w zakładce Towarzysze ———
 function setupPanel(options){api=options;
  const panel=document.getElementById('character-companions');if(!panel)return;
  const sec=document.createElement('section');sec.className='card';sec.id='mountPanel';
  sec.innerHTML='<h3>Wierzchowce — Suplement (str. 497–504)</h3><p class="muted">Statblocki wg tabel z podręcznika; każde pole można edytować w edytorze istoty (imię własne, statblock, notatki). Wejście na wierzchowca: 1 tura, zejście: 0,5 tury (akcje translokacji, generują ataki okazji). Jeździec za zgodą „Jeździectwo (1)”; wierzchowiec dzieli inicjatywę z jeźdźcem i nie działa bez polecenia (0,5 tury, 1/turę). Zasięgi jeźdźca (Ruch/Szarża/Bieg) przyjmują wartości wierzchowca; perk Świetliste Kodo dodaje na wierzchowcu +1 Ruchu, +2 Szarży i +3 Biegu.</p><label>Typ wierzchowca<select id="mountTemplate">'+catalog.map(t=>'<option value="'+t.id+'">'+esc(t.name)+' · str. '+t.page+'</option>').join('')+'</select></label><button type="button" id="addMount">Dodaj wierzchowca</button><p id="mountStatus" role="status"></p>';
  const list=document.getElementById('companionList');
  list.parentNode.insertBefore(sec,list);
  document.getElementById('addMount').onclick=()=>{
   const h=api.hero(),c=api.calculate(h),template=document.getElementById('mountTemplate').value;
   const result=C.createRecords(h,c,template,{quantity:1,source:'wierzchowce',persistent:true});
   api.update();api.save();
   document.getElementById('mountStatus').textContent=result.ok?result.note:'Nie udało się dodać wierzchowca.';
  };
  document.addEventListener('click',e=>{
   const b=e.target.closest('[data-mount-enter],[data-mount-exit]');if(!b)return;
   const h=api.hero(),id=b.dataset.mountEnter||b.dataset.mountExit,entering=!!b.dataset.mountEnter;
   if(entering&&h.mount&&h.mount!==id&&!confirm('Wierzchowiec zostaje odwołany, gdy dosiadasz innego. Zamienić dosiadaną istotę (str. 497)?'))return;
   const halves=entering?2:1,budget=WarcraftTurnBudget.state(h),missing=halves-budget.remaining;
   if(missing>0&&!confirm('To akcja typu translokacja: '+WarcraftTurnBudget.text(halves)+'. Brakuje '+(missing)+' — czy MG zezwolił na wyjątek?'))return;
   WarcraftTurnBudget.recordAction(h,'move',halves);
   if(entering)h.mount=id;else if(h.mount===id)h.mount='';
   api.update();api.save();
  });
 }
 function decorate(h,c){
  if(!api)return;
  const r=riding(h);
  for(const m of h.companions||[]){
   const card=document.querySelector('#companionList [data-companion="'+CSS.escape(m.id)+'"]');if(!card)continue;
   let p;try{p=C.profile(h,c,m);}catch(e){continue;}
   const ridable=(p.stats.move||0)>0&&!WarcraftFallenSoldier.squire(h,m);
   let box=card.querySelector('.mount-controls');
   if(!ridable&&m.id!==h?.mount){if(box)box.remove();continue;}
   if(!box){box=document.createElement('div');box.className='mount-controls fields';if(!card.querySelector('.companion-statline'))card.append(box);else card.querySelector('.companion-statline').before(box);}
   box.innerHTML='';
   const name=esc(m.name||p.template.name);
   if(m.id===(h?.mount||null)){
    box.innerHTML='<button type="button" data-mount-exit="'+esc(m.id)+'">Zejdź z wierzchowca (0,5 tury)</button>';
    const note=document.createElement('small');
    note.textContent='Ruch/Szarża/Bieg jeźdźca = '+[p.stats.move,p.stats.charge,p.stats.run].join('/')+' (str. '+p.template.page+')'+(kodoOn(h)?'; Świetliste Kodo: +1 Ruchu, +2 Szarży, +3 Biegu':'')+'.';
    box.append(note);
   }else{
    const button=document.createElement('button');button.type='button';button.textContent='Wejdź na wierzchowca (1 tura) — '+name;
   if(h.mount&&h.mount!==m.id){button.disabled=true;button.title='Najpierw zejdź z dosiadanej istoty (str. 497).';}
   button.setAttribute('data-mount-enter',m.id);
    box.append(button);
   }
  }
  const status=document.getElementById('mountStatus');
  if(status){
   const ridden=r&&(h.companions||[]).find(x=>x.id===r.id);
   status.textContent=ridden?('Dosiadasz: '+(ridden.name||C.byId[ridden.template]?.name||'istota')+'.'):'';
  }
 }
 function validateMount(raw,companions){return typeof raw==='string'&&raw.length<100&&companions.some(r=>r.id===raw)?raw:'';}
 // ——— Integracja z modułem Towarzyszy (opakowania init/render/dismiss) ———
 const baseInit=C.init;
 C.init=options=>{baseInit(options);setupPanel(options);};
 const baseRender=C.render;
 C.render=(h,c)=>{baseRender(h,c);decorate(h,c);};
 const baseDismiss=C.dismiss;
 C.dismiss=(h,id,opts)=>{const ok=baseDismiss(h,id,opts);if(ok&&h.mount===id)down(h);return ok;};
 return {mounts:catalog,riding,apply,decorate,validateMount,down};
})();
