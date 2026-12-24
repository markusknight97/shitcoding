'use strict';
// Zweryfikowane zależności ksiąg Druida (BOOK str. 318–329).
// Efekty na cudzych postaciach nie zmieniają zasobów rzucającego.
const WarcraftDruid=(()=>{
 const A=WarcraftAbilities,T=WarcraftTalents,E=WarcraftAbilityEffects;
 const ids={refresh:'druid-restoration:1:orzezwienie',blue:'druid-balance:3:niebieski-gniew',moon:'druid-balance:1:ksiezycowy-ogien',sun:'druid-balance:1:sloneczny-blask',balance:'druid-balance:2:rownowaga-swiata',unity:'druid-feral:3:jednosc-z-natura',iron:'druid-feral:2:zelaznokora-skora',saturation:'druid-restoration:2:nasycenie',influence:'druid-balance:1:gwiezdne-wplywy'};
 // W źródle jest „Typ; pocisk”; katalog pomijał typ Księżycowego Ognia.
 if(!A.byId[ids.moon].types.includes('pocisk'))A.byId[ids.moon].types.push('pocisk');
 let calculate=null;
 const turns=h=>WarcraftCasting.validateTurns(h.castingTurns),has=(s,id)=>s.owned.has(id),talent=(h,level,name)=>T.forClass(h,'Druid',level)?.name===name;
 const pending=(h,key)=>!!h.castingTurns?.uses?.['druid:'+key];
 function set(h,key,count=1){h.castingTurns=turns(h);h.castingTurns.uses['druid:'+key]={turn:h.castingTurns.turn,count};}
  function clear(h,key){if(h.castingTurns?.uses)delete h.castingTurns.uses['druid:'+key];}
  const hasBlinkProtection=h=>h.className==='Druid'&&h.path==='Adept Astromancji'&&WarcraftPaths.perks(h).some(p=>p.name==='Migoczący na horyzoncie');
  function blinkProtection(h){return h.castingTurns?.uses?.['druid:blink-protection']?.turn===(h.castingTurns?.turn||1)&&hasBlinkProtection(h)?5:0;}
  function influenceEligible(a){const range=a.text.match(/^Zasięg(?:\s+(?:skoku|doskoku))?:\s*([^\n]+)/m)?.[1];return !!range&&/\d/.test(range)&&!/dotyk|rozbłysk|rzucając|siebie/i.test(range)&&!a.types?.some(t=>/^(dotyk|rozbłysk)(?:\s|\(|$)/.test(t));}
  const healing=(a,h)=>/^Leczenie:/m.test(a.text)||a.id===ids.refresh&&talent(h,5,'Oczyszczające Wody');
 function model(h,c,m){
  const owned=id=>has(m.state,id),add=(source,target,field,value,extra={})=>{if(!source||!A.byId[target])return;m.activeRules.push({source:source.id,target,advance:0,field,value,append:!!field,...extra});if(!m.links.has(target))m.links.set(target,[]);if(!m.links.get(target).some(l=>l.source.id===source.id))m.links.get(target).push({source,part:{advance:0},active:true,unlock:null,text:source.text});};
  if(owned(ids.blue))for(const [target,value]of [[ids.moon,'1d6'],[ids.sun,'1d4'],['druid-balance:2:spadajace-gwiazdy','1d6']])add(A.byId[ids.blue],target,'Obrażenia',value,{add:true});
  if(owned(ids.unity)){
   const source=A.byId[ids.unity],bear='druid-feral:1:forma-niedzwiedzia';add(source,bear,'Życie','forma bazowa + 5');add(source,bear,'Dodatkowy pancerz','+3');add(source,bear,'Obrażenia','1d10+1/10 STR [fizyczne]');
   const base=WarcraftWeapons.attacks(h,c.a,c.um).basic.damageParts;add(source,'druid-feral:1:forma-kota','Obrażenia',(base?.die?'1d'+base.die:'1')+'+1d4+1/10 AGY [fizyczne]');
  }
   const fifth=T.forClass(h,'Druid',5);
  if(fifth?.name==='Większe Orzeźwienie')add(fifth,ids.refresh,'Wartość','1d4 + 2 Energii');
  if(fifth?.name==='Symbioza'){
   add(fifth,ids.refresh,'Koszt','0 Energii');add(fifth,ids.refresh,'Cele','Wskazany sojusznik oraz rzucający Druid.');
   add(fifth,ids.refresh,'','Celem jest sojusznik; dzięki Symbiozie Energię odzyskuje również rzucający Druid.',{pattern:/Nie można\s+użyć na sobie\./});
  }
  if(fifth?.name==='Naturalna korelacja')add(fifth,ids.refresh,'Dodatkowe efekty','Można użyć w formie zwierzęcej. Po sukcesie: następny atak podstawowy +10 do szansy i +1/20 SPT obrażeń (bez kumulacji).');
  if(fifth?.name==='Oczyszczające Wody'){add(fifth,ids.refresh,'Leczenie','1d4');add(fifth,ids.refresh,'Typ','natychmiastowe, oczyszczenie');add(fifth,ids.refresh,'Dodatkowe efekty','Oczyszczenie celu. Leczenie i oczyszczenie dotyczą celu Orzeźwienia, nie automatycznie rzucającego.');}
  const zone='druid-restoration:3:strefa-orzezwienia';if(owned(zone))add(A.byId[zone],ids.refresh,'Cele','Wybrany sojusznik i wszyscy sprzymierzeńcy sąsiadujący z nim.'+(fifth?.name==='Symbioza'?' Symbioza dodatkowo obejmuje rzucającego Druida.':''));
  if(owned(ids.balance)){
   add(A.byId[ids.balance],ids.moon,'Synergia Równowagi świata','Udany Księżycowy Ogień wzmacnia następny Słoneczny Blask: +1 tura działania.');
   add(A.byId[ids.balance],ids.sun,'Synergia Równowagi świata','Udany Słoneczny Blask wzmacnia następny Księżycowy Ogień: ignorowanie 2 Pancerza celu.');
   if(pending(h,'next-moon'))add(A.byId[ids.balance],ids.moon,'Ignorowanie Pancerza','2 punkty Pancerza celu — kolejny Księżycowy Ogień.');
   if(pending(h,'next-sun'))add(A.byId[ids.balance],ids.sun,'Dodatkowe efekty','Następny Słoneczny Blask działa o 1 turę dłużej (Równowaga świata).');
  }
   if(owned(ids.influence)&&pending(h,'influence'))for(const a of A.data.abilities.filter(a=>a.kind.includes('aktywna')&&a.id!==ids.influence&&influenceEligible(a))){
    const field=a.text.match(/^(Zasięg(?:\s+(?:skoku|doskoku))?):/m)?.[1];if(field)add(A.byId[ids.influence],a.id,field,'5',{add:true});
   if(/^Szansa:/m.test(a.text)&&!/^Szansa:\s*pewne/m.test(a.text))add(A.byId[ids.influence],a.id,'Szansa','10',{add:true});
  }
  if(c.transformation){const damage=c.attacks.basic.damageFormula.split(' · ')[0];for(const [target,extra]of [['druid-feral:1:dzikosc',''],['druid-feral:3:mocarne-uderzenie',' + 1/15 STA'],['druid-feral:3:dzika-furia','']])if(['Forma Kota','Forma Niedźwiedzia','Forma Krokoliszka','Duch Wilka'].includes(c.transformation.name))add(A.byId[c.transformation.id]||WarcraftTransformations.current(h),target,'Obrażenia',damage+extra+(target==='druid-feral:1:dzikosc'?' [Natura]':' [fizyczne]'));}
  const ritual='druid-restoration:3:rytual-przejrzystosci';if(owned(ritual))add(A.byId[ritual],'druid-restoration:2:omen-przejrzystosci','Alternatywa rytualna','30 minut; dodatkowo 1 Pył Magiczny; 3 przeciwstawne rzuty UM, wymagane 2 sukcesy. Użycie rytualne, Pył i cele rozlicz ręcznie.');
  if(talent(h,25,'Potęga Znaków'))for(const target of ['druid-balance:3:znak-ksiezyca','druid-feral:3:znak-klow-i-pazurow','druid-restoration:3:znak-natury'])add(T.selected(h,25),target,'Cele Znaku','2 sojuszników (nie siebie); wybierz cele na początku walki.');
   if(talent(h,25,'Konstelacja')&&Number(h.current.energy)>2*c.stats.energy/3){const source=T.selected(h,25);for(const a of A.data.abilities.filter(a=>a.kind.includes('aktywna')&&!WarcraftTransformations.is(a)&&/^Obrażenia:/m.test(a.text)))add(source,a.id,'Obrażenia','2+1/20 SPT',{add:true});}
   if(talent(h,15,'Kompost')&&pending(h,'compost'))for(const a of A.data.abilities.filter(a=>healing(a,h)))add(T.selected(h,15),a.id,'Leczenie',a.types.some(t=>/obszarowe|pierścień|stożek|rozbłysk/.test(t))||a.id===ids.refresh&&owned('druid-restoration:3:strefa-orzezwienia')?'1':'3',{add:true});
   if(talent(h,25,'Dzikie Odnowienie')){add(T.selected(h,25),'druid-feral:3:dzika-regeneracja','Koszt','0 Energii');add(T.selected(h,25),'druid-feral:3:dzika-regeneracja','Typ','stan');}
   if(WarcraftStardust.active(h)){const source=WarcraftSourceAbilities.owned(h).find(WarcraftStardust.isMaterial),charges=h.castingTurns?.uses?.['stardust:healing']?.count||0;if(charges)for(const a of A.data.abilities.filter(a=>healing(a,h)))add(source,a.id,'Leczenie',charges+'d4+'+charges,{add:true});if(h.castingTurns?.uses?.['stardust:true-damage'])for(const id of [ids.moon,ids.sun])add(source,id,'Rodzaj obrażeń','prawdziwe');}
 }
 function apply(h,c,state){
  c.druidSaturationActive=has(state,ids.saturation);const used=h.castingTurns?.uses?.['druid:energy-spent'];c.druidSaturationRefund=c.druidSaturationActive&&used?.turn===(h.castingTurns?.turn||1)?Math.min(Math.floor(used.count/4),Math.max(0,c.stats.energy-(Number(h.current.energy)||0))):0;
  if(has(state,'druid-balance:1:perfekcjonizm')&&pending(h,'basic-focus'))for(const d of WarcraftSkills.definitions.filter(d=>d.group==='basic')){c.skillChances[d.id].chance+=10;c.skillChances[d.id].passiveSource='Perfekcjonizm / Skupienie (str. 319, 10): +10 do następnej umiejętności podstawowej';}
  if(has(state,ids.unity)){c.resist+=1;c.druidResistSource='Jedność z naturą (str. 323): +1 Odporności na Magię';}
  const iron=h.castingTurns?.uses?.['druid:iron'];if(iron&&iron.turn===(h.castingTurns?.turn||1)&&has(state,ids.iron)&&['Forma Kota','Forma Niedźwiedzia'].includes(c.transformation?.name)){const bonus=Math.min(2,iron.count);c.armorExact+=bonus;c.armor=Math.floor(c.armorExact);c.druidArmorSource='Żelaznokora skóra (str. 323): +'+bonus+' do początku kolejnej tury';}
  if(talent(h,5,'Naturalna korelacja')&&pending(h,'correlation')){
   const amount=Math.floor(c.a.SPT/20),source='Naturalna korelacja (str. 329): +10 szansy, +'+amount+' obrażeń następnego ataku podstawowego';
   for(const a of new Set([c.attacks.basic,...c.attacks.melee])){if(a.chance===null)continue;a.chance+=10;a.chanceSources=[...(a.chanceSources||[]),source];a.formula+=' + 10 (Naturalna korelacja)';a.damageSources=[...(a.damageSources||[]),source];if(a.damageParts){a.baseDamageParts||={...a.damageParts};a.damageParts={...a.damageParts,flat:a.damageParts.flat+amount,modifier:a.damageParts.modifier+amount};a.damage=(a.damageParts.die?'1d'+a.damageParts.die:'0')+' + '+a.damageParts.modifier;}else a.damage+=' + '+amount;a.damageFormula+=' + '+amount+' (Naturalna korelacja)';}
   c.stats.melee=c.attacks.basic.chance;
  }
   if(has(state,'druid-feral:1:wejscie-w-cienie')&&c.transformation?.name==='Forma Kota'&&pending(h,'shadow-attack'))for(const a of new Set([c.attacks.basic,...c.attacks.melee])){a.damage+=' + 2';a.damageFormula+=' + 2 (Wejście w cienie)';a.damageSources=[...(a.damageSources||[]),'Wejście w cienie (str. 321): +2 po wyjściu z Ukrycia'];}
   if(WarcraftStardust.active(h)&&h.castingTurns?.uses?.['stardust:true-damage'])for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged])){a.damage+=' [prawdziwe]';a.damageFormula+=' · Materia międzygwiezdna (str. 134): obrażenia prawdziwe';a.damageSources=[...(a.damageSources||[]),'Materia międzygwiezdna (str. 134): kolejny atak podstawowy zadaje obrażenia prawdziwe'];}
  return c;
 }
 function restriction(a,h,c){const name=c.transformation?.name,animal=!!c.transformation?.animal,catBear=['Forma Kota','Forma Niedźwiedzia'].includes(name)||name==='Duch Wilka'&&h.path==='Stróż Duchów Dziczy'&&h.level>=4;
  if(['druid-feral:1:dzikosc','druid-feral:2:zamaszysty-cios','druid-feral:3:mocarne-uderzenie','druid-feral:3:dzika-furia'].includes(a.id)&&!catBear&&!(a.id==='druid-feral:1:dzikosc'&&name==='Forma Krokoliszka'))return 'Wymagana Forma Kota lub Forma Niedźwiedzia.';
  if(['druid-feral:1:pazur','druid-feral:2:dziki-ryk','druid-feral:2:tarcza-zywej-kory'].includes(a.id)&&!animal)return 'Wymagana aktywna forma zwierzęca.';return '';
 }
 function dualAllowed(a,h,c,m){if(!has(m.state,ids.blue)||![ids.moon,ids.sun].includes(a.id))return false;const s=turns(h),other=a.id===ids.moon?ids.sun:ids.moon;return s.uses['turn:nonfree']?.count===1&&s.uses[other]?.turn===s.turn&&s.uses[a.id]?.turn!==s.turn;}
 function spend(h,amount){if(amount<=0)return;const s=turns(h),old=s.uses['druid:energy-spent'];set(h,'energy-spent',amount+(old?.turn===s.turn?old.count:0));}
 function onCast(a,h,c,result,outcome){
   const success=outcome==='success',spent=result.items.reduce((sum,i)=>sum+(i.id==='energy'?i.amount:0),0);
  spend(h,spent);
   if(a.id!==ids.influence&&influenceEligible(a))clear(h,'influence');
   if(!success)return;
   if(a.id==='mage-arcane:1:blysk'&&hasBlinkProtection(h)){set(h,'blink-protection');result.note=[result.note,'Migoczący na horyzoncie (str. 134): +5 Ochrony do twojej kolejnej tury.'].filter(Boolean).join(' ');}
  if(a.id===ids.influence)set(h,'influence');
   // TODO (pytanie 5): zużycie premii po porażce do potwierdzenia. Zachowujemy dotychczasowy sukces.
    // Równowaga świata: dopiero potwierdzone trafienie (WarcraftClassBooks.onHit).
   if(a.id===ids.refresh){if(talent(h,5,'Naturalna korelacja'))set(h,'correlation');if(talent(h,5,'Symbioza')){const waiting=h.castingTurns?.uses?.['druid:symbiosis-roll']?.count||0;set(h,'symbiosis-roll',waiting+1);result.note=[result.note,'Symbioza: wpisz wynik 1d4, aby przywrócić sobie Energię (do maksimum); Energię sojusznika rozlicz na jego karcie.'].filter(Boolean).join(' ');}}
   if(healing(a,h))clear(h,'compost');
   if(healing(a,h))delete h.castingTurns?.uses?.['stardust:healing'];
   if([ids.moon,ids.sun].includes(a.id))delete h.castingTurns?.uses?.['stardust:true-damage'];
 }
  function startTurn(h,c,healing){const s=turns(h),wild=!!s.uses['state:wild-renewal']&&talent(h,25,'Dzikie Odnowienie')&&c.transformation?.animal,active=healing&&s.turn>healing.turn&&s.turn<=healing.turn+healing.count;if((!active&&!wild)||Number(h.current.hp)<=0)return 0;const before=Number(h.current.hp)||0;h.current.hp=Math.max(before,Math.min(c.stats.hp,before+Math.ceil(c.stats.hp/10)));return h.current.hp-before;}
  function endTurn(h){if(!calculate)return;const s=turns(h),spent=s.uses['druid:energy-spent'];if(!spent||spent.turn!==s.turn)return;const c=calculate(h),state=A.state(h,c);if(has(state,ids.saturation)){const value=Math.floor(spent.count/4),before=Number(h.current.energy)||0;if(value)h.current.energy=Math.max(before,Math.min(c.stats.energy,before+value));}clear(h,'energy-spent');}
  function onDamage(h,c,result){if(!(result.parts?.some(p=>p.incoming>0)||result.total>0)||h.current.hp<=0)return;const state=A.state(h,c);if(has(state,ids.iron)&&['Forma Kota','Forma Niedźwiedzia'].includes(c.transformation?.name)){const s=turns(h),old=s.uses['druid:iron'];set(h,'iron',Math.min(2,(old?.turn===s.turn?old.count:0)+1));}}
  function event(h,c,name,value){
   if(name==='stardust-basic'){delete h.castingTurns?.uses?.['stardust:true-damage'];return 'Zużyto efekt obrażeń prawdziwych Materii międzygwiezdnej przy ataku podstawowym.';}
   if(name==='damage-dealt'&&talent(h,15,'Kompost')){set(h,'compost');return 'Kompost: wzmocniono kolejną zdolność leczącą.';}
   // TODO (pytanie 4): moment zużycia Naturalnej korelacji do potwierdzenia; bez zmiany starej kontrolki.
   if(name==='basic-attack'){clear(h,'correlation');clear(h,'shadow-attack');return 'Zużyto efekty następnego ataku podstawowego.';}
  if(name==='focus-basic'&&A.state(h,c).owned.has('druid-balance:1:perfekcjonizm')){set(h,'basic-focus');return 'Skupienie (1 tura): +10 do następnej umiejętności podstawowej. Czas akcji rozlicz ręcznie.';}
  if(name==='basic-skill'){clear(h,'basic-focus');return 'Zużyto premię Skupienia do umiejętności podstawowej.';}
  if(name==='leave-stealth'&&c.transformation?.name==='Forma Kota'&&A.state(h,c).owned.has('druid-feral:1:wejscie-w-cienie')){set(h,'shadow-attack');return 'Wejście w cienie: następny atak podstawowy Kota +2 obrażeń.';}
  if(name==='symbiosis-roll'&&talent(h,5,'Symbioza')&&pending(h,'symbiosis-roll')&&Number.isInteger(value)&&value>=1&&value<=4){const before=Number(h.current.energy)||0,waiting=h.castingTurns.uses['druid:symbiosis-roll'].count;h.current.energy=Math.max(before,Math.min(c.stats.energy,before+value));if(waiting>1)set(h,'symbiosis-roll',waiting-1);else clear(h,'symbiosis-roll');return 'Symbioza: +'+(h.current.energy-before)+' Energii (do maksimum).';}return 'Brak właściwego efektu lub wynik poza zakresem 1–4.';
 }
 function sync(h,c){if(!talent(h,5,'Naturalna korelacja'))clear(h,'correlation');if(!talent(h,5,'Symbioza'))clear(h,'symbiosis-roll');if(WarcraftTransformations.current(h)?.name!=='Forma Kota')clear(h,'shadow-attack');if(c){const s=A.state(h,c);if(!has(s,'druid-balance:1:perfekcjonizm'))clear(h,'basic-focus');if(!has(s,'druid-feral:1:wejscie-w-cienie'))clear(h,'shadow-attack');if(!has(s,ids.balance)){clear(h,'next-moon');clear(h,'next-sun');}if(!has(s,ids.influence))clear(h,'influence');}}
  function alternative(a,h,c){const state=c&&A.state(h,c);if(a?.id==='druid-restoration:2:omen-przejrzystosci'&&state?.owned.has('druid-restoration:3:rytual-przejrzystosci'))return {...a,name:'Omen Przejrzystości — Rytuał Przejrzystości',classMinutes:30,text:a.text.replace(/^Czas rzucania:[^\n]*/m,'Czas rzucania: 30 minut')+'\nRytuał: dodatkowy Pył Magiczny, 3 przeciwstawne testy UM i cele rozlicz ręcznie. Sukces oznacza wygranie co najmniej 2 testów.'};if(a?.id!=='druid-feral:2:zamaszysty-cios')return null;if(!state||!has(state,ids.unity)||!E.status(h,ids.unity,3).active)return null;return {...a,name:'Zamaszysty cios — Jedność z naturą',text:a.text.replace(/^Czas rzucania:[^\n]*/m,'Czas rzucania: darmowe').replace(/^Koszt:[^\n]*/m,'Koszt: 2 Energii, 1 Kondycji'),castCost:'2 Energii, 1 Kondycji'};}
 function notice(a){return {
  'druid-balance:1:rownowaga-to-zycie':'Po poznaniu: +10 Koncentracji w Umiejętnościach, z zielonym źródłem.',
  'druid-balance:1:perfekcjonizm':'Skupienie daje +10 do następnej umiejętności podstawowej. Użyj przycisku zgłoszenia Skupienia, a po teście zgłoś zużycie premii; czas akcji (1 tura) rozlicz ręcznie.',
  'druid-balance:2:rownowaga-swiata':'Udane rzuty zapisują wzmocnienie następnego przeciwnego promienia. Aktualny efekt jest widoczny w jego opisie. Pancerz i czas efektu na cudzym celu rozlicz na jego karcie.',
  'druid-balance:3:niebieski-gniew':'Dodatkowe kości są uwzględnione w opisach trzech zaklęć. Można rzucić po jednym Księżycowym Ogniu i Słonecznym Blasku w tej samej turze; nie otwiera to trzeciej niedarmowej zdolności.',
  'druid-balance:3:znak-ksiezyca':'Efekt dotyczy wybranego sojusznika, nie Druida. Koszty zmieniaj na karcie celu; nie obniżamy bezwarunkowo własnych kosztów.',
  'druid-feral:1:wejscie-w-cienie':'W Kocie: automatycznie +10 Ukrycia. Wyjście z Ukrycia zgłoś przyciskiem, aby otrzymać +2 do następnego ataku; po jego wykonaniu zgłoś zużycie premii.',
   'druid-feral:2:zelaznokora-skora':'Każde zgłoszenie dodatnich obrażeń przez „Przyjmij obrażenia” w Kocie/Niedźwiedziu daje +1 Pancerza, maks. +2, również gdy Pancerz lub Osłona pochłonęły całość. Premia działa dopiero na kolejne obrażenia i znika na początku kolejnej tury.',
  'druid-feral:3:jednosc-z-natura':'Automatycznie +1 Odporności na Magię oraz ulepszone profile Kota i Niedźwiedzia. Po 3 Awansach od otrzymania jest oddzielny darmowy wariant Zamaszystego ciosu z kosztem 2 Energii i 1 Kondycji.',
  'druid-feral:3:znak-klow-i-pazurow':'Wzór używa aktualnego AGY Druida. Premię zastosuj na karcie wybranego sojusznika, nie do własnych obrażeń.',
  'druid-restoration:2:nasycenie':'Na „Następna tura” odzyskujesz 1 Energię za każde 4 Energii faktycznie odjęte przez rozpoznane koszty rzutów/podtrzymania w tej turze, do maksimum. Wydatki poza tym mechanizmem rozlicz ręcznie.',
  'druid-restoration:3:strefa-orzezwienia':'Opis Orzeźwienia pokazuje rozszerzone cele i łączy je z talentem poziomu 5. Zasoby i oczyszczenie innych postaci rozlicz na ich kartach.',
  'druid-restoration:3:znak-natury':'Wzór leczenia używa aktualnego SPT Druida; leczenie zastosuj na karcie wybranego sojusznika, nie automatycznie na sobie.',
  'druid-restoration:3:rytual-przejrzystosci':'Omen Przejrzystości pokazuje wariant rytualny. Pył, 30 minut i trzy przeciwstawne testy UM rozlicz ręcznie; zwykły Rzuć pozostaje zwykłym Omenem.'
 }[a.id]||'';}
   return {ids,model,apply,restriction,dualAllowed,onCast,endTurn,startTurn,onDamage,event,sync,alternative,pending,spend,notice,blinkProtection,setCalculator:fn=>{calculate=fn;}};
})();
