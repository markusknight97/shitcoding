'use strict';
// Rangi 4–5 umiejętności podstawowych: karty bierne/aktywne, stałe premie
// liczbowe i warunkowe pule PU na konkretne księgi. Efekty wymagające rzutu,
// decyzji MG lub stanu celu pozostają opisane w karcie, ale nie są zgadywane.
const WarcraftSkillEffects=(()=>{
 const S=WarcraftSkills,A=WarcraftAbilities;
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
 const skillPage=id=>RULE_DESCRIPTIONS.skills[id]?.page||0;
 const skillName=id=>RULE_DESCRIPTIONS.skills[id]?.name||S.byId[id]?.name||id;
 let rankHero=null,rankSignature='',rankCache={};

 function signature(h){
  return JSON.stringify([h.race,h.subrace,h.className,h.path,h.level,h.startingMastery,h.mbb,h.mbs,h.racialChapter,h.posthumous,h.forge,h.talents,h.pathBonuses,h.skills]);
 }

 // Rangi liczone bez wywoływania WarcraftSkills.state(), aby pule ksiąg nie
 // uruchamiały pełnego domykania zdolności podczas zwykłego sprawdzania dostępu.
 function ranks(h){
  const next=signature(h);if(rankHero===h&&rankSignature===next)return rankCache;
  const free=Object.fromEntries(S.definitions.map(d=>[d.id,0]));
  const refunded=id=>h.race==='Kolcobestie'&&S.byId[id]?.group==='basic'&&h.racialChapter?.basicRefunds?.includes(id);
  const grant=(id,rank)=>{if(!S.byId[id]||refunded(id))return;free[id]=Math.max(free[id]||0,Number(rank)||0);};
  const cls=RULE_DATA.classes[h.className];
  if(cls){for(const [id,rank]of Object.entries(cls.skills||{}))grant(id,rank);if(cls.choice){const id=Object.hasOwn(cls.choice,h.startingMastery)?h.startingMastery:Object.keys(cls.choice)[0];grant(id,cls.choice[id]);}}
  const race=S.racial(h);
  for(const source of race.sources||[]){for(const [id,rank]of Object.entries(source.skills||{}))grant(id,rank);for(const [id,amount]of Object.entries(source.advancedGifts||{})){if(!S.byId[id]||refunded(id))continue;free[id]=Math.min(3,(free[id]||0)+amount);}}
  free.mbb=Math.max(free.mbb,h.mbb||0);free.mbs=Math.max(free.mbs,h.mbs||0);
  for(const [id,rank]of Object.entries(WarcraftPaths.totals(h).skills||{}))if(!refunded(id))free[id]=Math.max(free[id]||0,rank);
  if(WarcraftForge.active(h)&&WarcraftForge.saved(h).weapon==='soul-dragon')free.mbs=Math.min(3,free.mbs+1);
  const out={};
  for(const d of S.definitions){const max=S.maximum(d),source=h.skills?.[d.id],purchases=Array.isArray(source?.purchases)?source.purchases.length:0,base=free[d.id]||0;out[d.id]=Math.min(max,base+Math.min(purchases,Math.max(0,max-base)));}
  rankHero=h;rankSignature=next;rankCache=out;return out;
 }
 function rank(h,id){return ranks(h)[id]||0;}

 function levelText(id,number){return RULE_DESCRIPTIONS.skills[id]?.levels?.find(level=>level.rank===number)?.text||'';}
 function bodyText(id,number){return levelText(id,number).replace(/^\+\s*5\s+szansy na sukces\s*[,;]\s*/i,'').trim();}

 const definitions={
  acrobatics:{4:[{kind:'passive',slug:'niezachwiana-rownowaga',name:'Niezachwiana równowaga'}],5:[{kind:'passive',slug:'zawsze-na-cztery-lapy',name:'Zawsze na cztery łapy'}]},
  athletics:{
   4:[{kind:'passive',slug:'atletyka-4',name:'Atletyka — ranga 4',note:'Automatycznie: +1 Maksymalnego Obciążenia i +1 Zasięgu Rzutu są już doliczone do statystyk.'}],
   5:[{kind:'passive',slug:'atletyka-5',name:'Atletyka — ranga 5',note:'Automatycznie: +2 Maksymalnego Obciążenia i +1 Kondycji są już doliczone. Obrażenia Szarży licz od +1/10 AGY zamiast +1/20 AGY.'}]
  },
  bluff:{
   4:[{kind:'passive',slug:'szczescie-oszusta',name:'Szczęście Oszusta'}],
   5:[{kind:'active',slug:'blef-w-walce',name:'Blef w Walce',casting:'darmowe',castCost:'brak',limit:'raz na godzinę',note:'Ręcznie: kara dla reakcji wroga = 5 × stopnie sukcesu rzutu na Blefowanie.'}]
  },
  riding:{
   4:[{kind:'passive',slug:'jezdziec',name:'Jeździec',note:'Automatycznie: dostęp do Księgi Manewrów Jeździeckich i darmowa „Swoboda w siodle”, jeśli nie masz już dostępu. W przeciwnym razie pojawia się pula 2 PU.'}],
   5:[{kind:'passive',slug:'wierzchowce-latajace',name:'Jeździectwo — wierzchowce latające'}]
  },
  sleight:{
   4:[{kind:'passive',slug:'szybkie-dobywanie',name:'Szybkie dobywanie'}],
   5:[{kind:'passive',slug:'niewykrywalny',name:'Niewykrywalny'}]
  },
  tinkering:{
   4:[{kind:'passive',slug:'poczatkujacy-inzynier',name:'Początkujący Inżynier',note:'Automatycznie: dostęp do Księgi Technologii i darmowy „Majster”, jeśli nie masz już dostępu. W przeciwnym razie pojawia się pula 2 PU.'}],
   5:[{kind:'passive',slug:'majsterkowanie-5',name:'Majsterkowanie — ranga 5',note:'Automatycznie: pula 3 PU na Księgę Technologii jest widoczna w sekcji „PU na konkretne księgi”.'}]
  },
  mysticism:{
   4:[{kind:'passive',slug:'zaklinacz',name:'Zaklinacz',note:'Automatycznie: dostęp do Księgi Zaklinania i darmowe „Odczarowanie”, jeśli nie masz już dostępu. W przeciwnym razie pojawia się pula 2 PU. Posiadane już Odczarowanie daje +1 PU zwykłe.'}],
   5:[{kind:'passive',slug:'mistycyzm-5',name:'Mistycyzm — ranga 5'}]
  },
  performance:{
   4:[{kind:'passive',slug:'doskonaly-aktor',name:'Doskonały aktor'}],
   5:[{kind:'passive',slug:'slawa',name:'Sława'}]
  },
  locks:{
   4:[{kind:'passive',slug:'wszystko-sie-otworzy',name:'Wszystko się otworzy!'}],
   5:[{kind:'passive',slug:'mistrz-wlamania',name:'Mistrz Włamania'}]
  },
  medicine:{
   4:[{kind:'passive',slug:'chirurg-polowy',name:'Chirurg polowy',note:'Ręcznie: +1/10 INT do leczenia „Zabezpieczenia Rany” i +1d4 przy co najmniej 4 stopniach sukcesu.'}],
   5:[{kind:'passive',slug:'cudowny-lekarz',name:'Cudowny Lekarz',note:'Ręcznie: przerzut testu medycznego raz na dzień; +2d4 przy sukcesie lub +1d4 przy porażce „Leczenia Ran”.'}]
  },
  swimming:{
   5:[
    {kind:'passive',slug:'plywanie-5-kondycja',name:'Pływanie — +3 Kondycji',text:'+3 Kondycji.',note:'Automatycznie: +3 Kondycji jest już doliczone do statystyk.'},
    {kind:'active',slug:'lepsza-termoregulacja',name:'Lepsza Termoregulacja',casting:'darmowe',castCost:'4 Kondycji',limit:'maksymalnie raz na turę',text:'„Lepsza Termoregulacja (aktywna)” – przywracasz sobie 2d4 brakujących punktów Życia.',note:'Po rzuceniu podaj wynik 2d4 — karta doda go do Życia.'}
   ]
  },
  diplomacy:{
   4:[{kind:'passive',slug:'wygadanemu-ujdzie-plazem',name:'Wygadanemu ujdzie płazem'}],
   5:[{kind:'active',slug:'mistrz-pierwszego-wrazenia',name:'Mistrz Pierwszego Wrażenia',casting:'według opisu',castCost:'brak',chance:'Przekonywanie & Dyplomacja',text:'„Mistrz Pierwszego Wrażenia (aktywna)” – po chwili rozmowy z nowo napotkaną istotą możesz wykonać rzut na pierwsze wrażenie. W zależności od wyniku, pierwotnego nastawienia i okoliczności MG opisuje poprawę stosunku rozmówcy.',note:'Ręcznie: wynik i zmianę nastawienia opisuje MG.'}]
  },
  search:{
   4:[{kind:'passive',slug:'oko-do-szczegolow',name:'Oko do szczegółów',note:'Automatycznie: wybór +1% krytyka lub +1 maks. Energii jest w wierszu „Przeszukiwanie”. Stopnie sukcesu 1d4−1 i użycie raz na dzień rozlicz ręcznie.'}],
   5:[{kind:'passive',slug:'sokole-oko',name:'Sokole Oko',note:'Ręcznie: przerzut testu Spostrzegawczości lub Przeszukiwania raz na dzień.'}]
  },
  craft:{
   4:[{kind:'passive',slug:'jak-to-jest-byc-skryba',name:'Jak to jest być skrybą?',note:'Automatycznie: dostęp do Księgi Inskrypcji i darmowe „Odczarowanie”, jeśli nie masz już dostępu. W przeciwnym razie pojawia się pula 2 PU. Posiadane już Odczarowanie daje +1 PU zwykłe.'}],
   5:[{kind:'passive',slug:'kreatywny-umysl',name:'Kreatywny umysł',note:'Ręcznie: rzut na Rękodzielnictwo i +10 do pierwotnego rzutu, 3 razy na dzień.'}]
  },
  survival:{
   4:[
    {kind:'passive',slug:'lowy-ksiega-kucharska',name:'Łowy — Księga Kucharska',text:'Postać otrzymuje dostęp do Księgi Kucharskiej. Jeśli ma już dostęp, otrzymuje zamiast tego 1 PU do wykorzystania na zawartość tej księgi.',note:'Automatycznie: dostęp lub pula 1 PU jest rozliczana w sekcji „PU na konkretne księgi”.'},
    {kind:'active',slug:'lowy',name:'Łowy',casting:'darmowe',castCost:'brak',text:'„Łowy (aktywna)” – jeśli widzisz cel lub właśnie wpadłeś na jego trop przy pomocy rzutu na „Sztukę Przetrwania”, możesz wyznaczyć go sobie za Cel Łowów. Przez następną godzinę zyskujesz +30 do rzutów na tropienie tego celu, a przy porażce możesz wybrać tylko 1 stopień porażki.'}
   ],
   5:[{kind:'active',slug:'mistrz-przetrwania',name:'Mistrz Przetrwania we wszelkim terenie',casting:'darmowe',castCost:'brak',limit:'raz na godzinę',text:'„Mistrz Przetrwania we wszelkim terenie (aktywna)” – do końca tury stajesz się niewrażliwy na spowolnienie (istniejące zdejmujesz) i możesz poruszać się po Trudnym Terenie bez kar.',note:'Ręcznie: zdejmij spowolnienie i ignoruj Trudny Teren do końca tury.'}]
  },
  trade:{
   4:[{kind:'passive',slug:'ochrona-pieniadza',name:'Ochrona Pieniądza',note:'Ręcznie: raz dziennie użyj szansy Targowania przy rzucie na Koncentrację.'}],
   5:[{kind:'active',slug:'awatar-banku-swiatowego',name:'Awatar Banku Światowego',casting:'darmowe',castCost:'brak',limit:'raz na dzień',text:'„Awatar Banku Światowego (aktywna)” – regenerujesz 1d(1/10 CHA)+1 Energii. Możesz też sprawić, że szansa kolejnej umiejętności podstawowej będzie równa szansie Targowania, jeśli jest wyższa.',note:'Po rzuceniu podaj wynik regeneracji Energii — karta doda go do maksimum.'}]
  },
  world:{
   4:[{kind:'passive',slug:'a-to-ciekawostka',name:'A to ciekawostka!'}],
   5:[{kind:'active',slug:'przydatny-fakt',name:'Przydatny Fakt',casting:'3 tury',castCost:'brak',chance:'Wiedza o Świecie',limit:'raz na 10 minut',text:'„Przydatny Fakt (aktywna)” – wykonaj rzut na Wiedzę o Świecie, by doradzić sojusznikowi. Sukces daje +5 do jego testu umiejętności podstawowej, a co najmniej 4 stopnie sukcesu dodatkowe +5.',note:'Ręcznie: akcja zajmuje 3 tury i wymaga skupienia sojusznika.'}]
  },
  intimidation:{
   4:[{kind:'passive',slug:'zastraszanie-bojowe',name:'Zastraszanie Bojowe'}],
   5:[{kind:'passive',slug:'moc-strachu',name:'Moc Strachu'}]
  },
  information:{
   4:[{kind:'passive',slug:'szybkie-poszukiwania',name:'Szybkie poszukiwania'}],
   5:[{kind:'passive',slug:'informacja-z-tylu-glowy',name:'Informacja z tyłu głowy'}]
  },
  sailing:{
   4:[{kind:'passive',slug:'dusza-zeglarza',name:'Dusza Żeglarza',note:'Automatycznie: +1 maks. Przeznaczenia działa tylko przy zaznaczonym „na pokładzie okrętu” w wierszu „Żegluga”. Tego punktu nie można użyć na Tryb Heroiczny.'}],
   5:[{kind:'passive',slug:'refleks-wilka-morskiego',name:'Refleks Wilka Morskiego',note:'Ręcznie: dodatkowa reakcja Unik lub Parada, 3 razy na dzień, tylko w wodzie lub na pokładzie okrętu.'}]
  }
 };

 function activeMeta(part){
  return ['Typ: Inne','Czas rzucania: '+(part.casting||'według opisu'),'Koszt: '+(part.castCost||'brak'),'Szansa: '+(part.chance||'pewne'),part.limit?'Ograniczenie: '+part.limit:''].filter(Boolean).join('\n');
 }
 function owned(h){
  const out=[],current=ranks(h);
  for(const [id,levels]of Object.entries(definitions))for(const [number,parts]of Object.entries(levels)){
   if(current[id]<Number(number))continue;
   for(const part of parts){
    const passive=part.kind==='passive',text=[part.text??bodyText(id,Number(number)),part.note].filter(Boolean).join('\n\n')+(passive?'':'\n'+activeMeta(part));
    out.push({id:'skill:'+id+':'+number+':'+part.slug,name:part.name,text,page:skillPage(id),kind:passive?'pasywna':'aktywna',types:passive?['pasywna']:['aktywna','Inne'],casting:passive?'nie dotyczy':part.casting||'według opisu',sourceTag:'Umiejętność',sourceDetail:'Umiejętność podstawowa · '+skillName(id)+' · ranga '+number,...(passive?{}:{castCost:part.castCost||'brak'})});
   }
  }
  return out;
 }

 const poolRules=[
  {id:'skill-craft-4',name:'Jak to jest być skrybą? · ranga 4 (masz już dostęp)',tag:'Umiejętność',level:1,total:2,books:['inscription'],circles:[1,2],accessCircles:[1,2],grantAccess:false,skillBook:'inscription',requiresPrior:true,test:h=>rank(h,'craft')>=4},
  {id:'skill-mysticism-4',name:'Zaklinacz · ranga 4 (masz już dostęp)',tag:'Umiejętność',level:1,total:2,books:['enchanting'],circles:[1,2],accessCircles:[1,2],grantAccess:false,skillBook:'enchanting',requiresPrior:true,test:h=>rank(h,'mysticism')>=4},
  {id:'skill-tinkering-4',name:'Początkujący Inżynier · ranga 4 (masz już dostęp)',tag:'Umiejętność',level:1,total:2,books:['technology'],circles:[1],accessCircles:[1],grantAccess:false,skillBook:'technology',requiresPrior:true,test:h=>rank(h,'tinkering')>=4},
  {id:'skill-tinkering-5',name:'Majsterkowanie · ranga 5',tag:'Umiejętność',level:1,total:3,books:['technology'],circles:[1],accessCircles:[1],grantAccess:false,skillBook:'technology',test:h=>rank(h,'tinkering')>=5},
  {id:'skill-survival-4',name:'Łowy · ranga 4 (masz już dostęp)',tag:'Umiejętność',level:1,total:1,books:['cooking'],circles:[1,2],accessCircles:[1,2],grantAccess:false,skillBook:'cooking',requiresPrior:true,test:h=>rank(h,'survival')>=4},
  {id:'skill-riding-4',name:'Jeździec · ranga 4 (masz już dostęp)',tag:'Umiejętność',level:1,total:2,books:['riding'],circles:[1,2],accessCircles:[1,2],grantAccess:false,skillBook:'riding',requiresPrior:true,test:h=>rank(h,'riding')>=4}
 ];
 WarcraftBookPools.register(poolRules);

 const resourceEffects={
  'skill:swimming:5:lepsza-termoregulacja':{resource:'hp',label:'Życia',max:()=>8},
  'skill:trade:5:awatar-banku-swiatowego':{resource:'energy',label:'Energii',max:(h,c)=>1+Math.floor((c?.a?.CHA||0)/10)}
 };
 function applyResult(id,h,c,value){
  const spec=resourceEffects[id];if(!spec)return {ok:false,amount:0,note:'Ten efekt nie ma automatycznego zasobu.'};
  const max=Math.max(0,Math.floor(spec.max(h,c))),amount=Math.max(0,Math.min(max,Math.floor(Number(value)||0))),resource=spec.resource,ceiling=Math.max(0,Math.floor(c?.stats?.[resource]||0)),current=Math.max(0,Math.floor(Number(h.current?.[resource])||0)),next=Math.min(ceiling,current+amount);
  h.current[resource]=next;
  return {ok:true,amount:next-current,note:spec.label+': +'+(next-current)+' (do maksimum '+ceiling+').'};
 }
 function afterCast(a,h,c,result,outcome){
  if(outcome!=='success')return '';
  const spec=resourceEffects[a.id];if(!spec)return '';
  const max=Math.max(0,Math.floor(spec.max(h,c))),current=Math.max(0,Math.floor(Number(h.current?.[spec.resource])||0)),ceiling=Math.max(0,Math.floor(c?.stats?.[spec.resource]||0));
  const dialog=document.createElement('dialog');dialog.innerHTML='<form method="dialog"><h2>'+clean(a.name)+' — wynik</h2><p>Podaj wynik rzutu. Karta doda go do zasobu do maksimum. Bieżąco: '+current+' / '+ceiling+'.</p><label>Wynik (0–'+max+')<input name="skillResult" type="number" min="0" max="'+max+'" step="1" required value="0"></label><p class="muted">Anulowanie nie zmienia zasobu; efekt nadal zużywa akcję i limit.</p><div class="dialog-actions"><button type="button" data-skill-result-cancel value="cancel">Pomiń</button><button type="submit" value="add" class="primary">Dodaj wynik</button></div></form>';document.body.append(dialog);
  return new Promise(resolve=>{
   const close=()=>{const apply=dialog.returnValue==='add',value=dialog.querySelector('[name="skillResult"]')?.value;dialog.remove();if(!apply){resolve('');return;}const done=applyResult(a.id,h,c,value);resolve(done.ok?done.note:'');};
   dialog.querySelector('[data-skill-result-cancel]').onclick=()=>{dialog.returnValue='cancel';dialog.close();};
   dialog.addEventListener('close',close);
   dialog.showModal();
  });
 }

 function refundPU(h,c){
  const craft=rank(h,'craft')>=4,mysticism=rank(h,'mysticism')>=4;if(!craft&&!mysticism)return 0;
  const saved=h.abilityState||{},ids=[...(saved.purchases||[]),...(h.restrictedPU?.purchases||[]).map(p=>p.ability)];
  if(ids.some(id=>A.byId[id]?.name==='Odczarowanie'))return 1;
  if(saved.purchases?.includes('warlock-destruction:1:zaklinanie')||WarcraftForge.hasGift(h,'Zaklinanie'))return 1;
  if(craft&&mysticism){const prior=WarcraftBookPools.priorAccess?.(h,c);if(prior&&!prior.inscription?.length&&!prior.enchanting?.length)return 1;}
  return 0;
 }

 return {rank,ranks,owned,applyResult,afterCast,refundPU,definitions};
})();
