// Pochodzenie i rozmiary z rozdziału ras, strony 21–50.
// Nazwy „podras” obejmują też królestwa, klany i inne pochodzenia.
const RACE_DETAILS = (() => {
  const small = new Set(['Gnomy','Gobliny','Murloki','Grummle','Koboldy','Vulpera','Zarodnikowce','Niffeni']);
  const large = new Set(['Draenei','Taureni','Ogry','Mogu','Tol’vir','Furbolgi','Smoczy Służebnicy','Vrykule','Centaury']);
  const origins = {
    'Ludzie':['Królestwo Stormwind','Królestwo Kul’Tiras','Upadłe Królestwa'],
    'Krasnoludy':['Klan Miedziobrodych','Klan Dzikiego Młota','Klan Czarnorytnych'],
    'Gnomy':['Gnomy Gnomereganu','Gnomy Mechagonu'],
    'Królestwo Gilneas':['Ludzie z Gilneas','Worgeni'],
    'Draenei':['Draenei z Exodaru','Armia Światłości','Złamani'],
    'Nocne Elfy':['Kaldorei','Wysoko Urodzeni'],
    'Wysokie Elfy':['Wysokie Elfy: Srebrne Przymierze','Krwawe Elfy: Pakt Upadku','Krwawe Elfy: Łaska Słońca'],
    'Orkowie':['Orkowie Hordy','Orkowie Mag’har','Spaczeni Orkowie'],
    'Taureni':['Klan Krwawego Kopyta','Taureni Wysokogórscy','Taunka'],
    'Ogry':['Ogry Wojownicy','Ogrzy Magowie','Mok’Nathal'],
    'Plemiona Trolli':['Trolle Amani','Trolle Gurubashi','Trolle Drakkari','Trolle Farraki'],
    'Nieumarli':['Porzuceni: Mieszkańcy Lordaeronu','Porzuceni: Umarłe Elfy','San’layn'],
    'Arakkoa':['Wysocy Arakkoa','Przeklęty Arakkoa'],
    'Aqir':['Mantydzi','Nerubianie'],
    'Nagi':['Syrena','Myrmidon'],
    'Jinyu':['Jinyu z Pearlfin','Ankoanie'],
    'Smoczy Służebnicy':['Smocze Pomioty','Drakonidzi','Dracthyr'],
    'Vrykule':['Nadmorskie Klany','Klany Burzowych Szczytów','Ymirjar']
  };
  return Object.fromEntries(BOOK.races.map(r => {
    const size=small.has(r.name)?'small':large.has(r.name)?'large':'medium';
    return [r.name,{size,page:r.page,subraces:(origins[r.name]||[]).map(name=>({name,size:r.name==='Aqir'&&name==='Nerubianie'?'large':r.name==='Smoczy Służebnicy'&&name==='Dracthyr'?'medium':size})),sizeNote:r.name==='Nieumarli'?'Opis Nieumarłych na str. 33 nie określa rozmiaru. Domyślnie ustawiono średni — w razie innego pochodzenia ustal go z MG.':''}];
  }));
})();

// Efekty warunkowe liczone od źródeł, bez zmiany zapisanych korekt gracza.
const WarcraftRaces = (() => {
  const fireBlood=(a,h)=>a.sourceTag==='Rasowe'&&a.name==='Ognista Krew'&&h.race==='Krasnoludy'&&h.subrace==='Klan Czarnorytnych';
  const draenei=(a,h,name)=>a.sourceTag==='Rasowe'&&a.name===name&&h.race==='Draenei'&&h.subrace===({'Dar Naaru':'Draenei z Exodaru','Gniew Naaru':'Armia Światłości','Ścieżka przez Cienie':'Złamani'}[name]);
  // „Dar/Gniew Naaru” działa też jako zdolność ścieżkowa Obrońcy (str. 76) — ta sama obsługa.
  const naaru=(a,h,name)=>a.name===name&&(draenei(a,h,name)||(a.sourceTag==='Ścieżka'&&typeof WarcraftObronca!=='undefined'&&WarcraftObronca.ability(a,h,name)));
  const bloodElf=(a,h)=>a.sourceTag==='Rasowe'&&h.race==='Wysokie Elfy'&&(a.name==='Pakt Upadku'&&h.subrace==='Krwawe Elfy: Pakt Upadku'||a.name==='Światło Studni'&&h.subrace==='Krwawe Elfy: Łaska Słońca');
  function critical(h,c){
    if(h.race!=='Wysokie Elfy'||h.subrace!=='Wysokie Elfy: Srebrne Przymierze')return '';
    const turns=WarcraftCasting.validateTurns(h.castingTurns),key='racial:arcane-purity';if(turns.uses[key]?.turn===turns.turn)return '';
    const before=Number(h.current.energy)||0;if(before>=c.stats.energy)return '';
    WarcraftBerserker.gain(h,c,1);turns.uses[key]={turn:turns.turn,count:1};h.castingTurns=turns;return 'Tajemna Czystość: +'+(h.current.energy-before)+' Energii/Gniewu (limit 1 aktywacji na turę).';
  }
  function damageSourceSensitive(h,c){
    if(h.race==='Draenei')return true;
    const state=WarcraftAbilities.state(h,c),abilities=[...state.owned].map(id=>WarcraftAbilities.byId[id]).filter(Boolean).concat(WarcraftSourceAbilities.owned(h));
    return abilities.some(a=>{const text=WarcraftAbilities.norm(a.text);return /(?:obrazen|obrazeni)[\s\S]{0,120}(?:od wrog|z rak wrog|od sojusz|wlasn)|(?:wrog|sojusznik|wlasn)[\s\S]{0,80}(?:obrazen|obrazeni)/.test(text);});
  }
  function onDamage(h,c,result,source){
    WarcraftRaceReports.damage(h,result.previousHP??result.hp,result,source==='self',result.damageOverTime===true);
    const chapterNote=WarcraftRaceChapter.onDamage(h,c,result,source);
    if(h.race!=='Draenei'||source!=='enemy'||!WarcraftPosthumous.enabled(h,'Męczeński Żywot'))return chapterNote;
    const instances=result.parts?.some(p=>p.incoming>0)||result.total>0?1:0;if(!instances)return '';
    const turns=WarcraftCasting.validateTurns(h.castingTurns),key='racial:martyr',old=turns.uses[key],used=old?.turn===turns.turn?old.count:0,gain=Math.max(0,Math.min(instances,2-used));
    if(!gain)return 'Męczeński Żywot: wykorzystano limit 2 aktywacji w tej turze.';
    turns.uses[key]={turn:turns.turn,count:used+gain};h.castingTurns=turns;
    const before=Number(h.current.energy)||0;WarcraftBerserker.gain(h,c,gain);
    return 'Męczeński Żywot: +'+(h.current.energy-before)+' '+(h.className==='Wojownik'?'Gniewu':'Energii')+' ('+(used+gain)+'/2 aktywacji w turze).';
  }
  function effective(a,h,c,text){
    if(a.sourceTag==='Rasowe'&&a.name==='Tajemna Czystość')return text+'\nObsługa: użyj istniejącego zgłoszenia Krytyk także dla zdolności rzuconej w zakresie krytycznym; limit odzyskania 1 Energii na turę nalicza się automatycznie. Sam przycisk Sukces nie potwierdza wyniku krytycznego.';
    if(a.sourceTag==='Rasowe'&&['Nocni łowcy','Nocne Istoty'].includes(a.name))return text+'\nObsługa: premie naliczane automatycznie. Warunki po zachodzie Słońca ustaw przez wspólny wybór Dzień / Noc.';
    if(a.sourceTag==='Rasowe'&&a.name==='Pamięć Wojny Starożytnych')return text+'\nObsługa: premię przeciw Demonom uwzględnij ręcznie; karta nie wybiera ani nie śledzi celu ofensywy.';
    if(bloodElf(a,h))return text+'\nSzansa: pewne\nZasięg: 10 j.\n'+(a.name==='Pakt Upadku'?'Obrażenia: 1d6+2 [prawdziwe]':'Leczenie: 1d4+1');
    if(naaru(a,h,'Dar Naaru')||naaru(a,h,'Gniew Naaru'))return text+'\nSzansa: pewne\nZasięg: 10 j.\n'+(a.name==='Dar Naaru'?'Leczenie: ':'Obrażenia: ')+'1d6+2'+(a.name==='Gniew Naaru'?' [przebijające, natychmiastowe]':'');
    if(draenei(a,h,'Ścieżka przez Cienie'))return text+'\nSzansa: Ukrycie + 20\nCzas rzucania: darmowe\nKoszt: 2 Energii';
    return text;
  }
  function configure(a,h){
    if(typeof WarcraftObronca!=='undefined')for(const n of WarcraftObronca.NAMES)if(WarcraftObronca.ability(a,h,n))WarcraftObronca.configure(a,h);
    if(fireBlood(a,h)){a.casting='darmowe';a.types=['aktywna','Inne'];a.castCost='3 Energii';}if(a.sourceTag==='Rasowe'&&a.name==='Mistrzowie Ucieczki'&&h.race==='Gnomy'){a.casting='darmowe';a.types=['aktywna','Inne'];a.castCost='2 Energii, 1 Kondycji';}if(draenei(a,h,'Ścieżka przez Cienie')){a.casting='darmowe';a.castCost='2 Energii';}if(bloodElf(a,h)){a.casting='darmowe';a.types=['aktywna','Inne'];a.castCost='brak';}}
  function endShadow(a,h){if(!draenei(a,h,'Ścieżka przez Cienie'))return false;const key='time:'+a.id;if(!h.castingTurns?.uses?.[key])return false;delete h.castingTurns.uses[key];return true;}
  function onCast(a,h,c,result,outcome,options={}){
    if(outcome==='success'&&bloodElf(a,h)){
      const amount=options.racialElfResult,min=a.name==='Pakt Upadku'?0:2,max=a.name==='Pakt Upadku'?1000000:5;
      if(Number.isInteger(amount)&&amount>=min&&amount<=max){
        WarcraftBerserker.gain(h,c,amount);
        if(a.name==='Światło Studni'){if(typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.constellar(h))WarcraftTitanPantheon.heal(h,c,amount);else {const life=Number(h.current.hp)||0;h.current.hp=Math.max(life,Math.min(c.stats.hp,life+amount));}}
        result.note+=' '+a.name+': rozliczono własne zasoby z wpisanej wartości '+amount+'; cudzy cel rozlicz przy stole.';
      }else result.note+=' '+a.name+': własne zasoby i cudzy cel rozlicz ręcznie.';
    }
    if(outcome==='success'&&naaru(a,h,'Dar Naaru')){
      const amount=options.racialNaaruHeal;
      if(Number.isInteger(amount)&&amount>=3&&amount<=8){
        if(typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.constellar(h))WarcraftTitanPantheon.heal(h,c,amount);
        else {const before=Number(h.current.hp)||0;h.current.hp=Math.max(before,Math.min(c.stats.hp,before+amount));}
        result.note+=' Dar Naaru: rozliczono własne leczenie z wpisanego wyniku '+amount+' (do maksimum).';
      }else result.note+=' Dar Naaru: leczenie celu 1d6+2 rozlicz ręcznie.';
    }
    if(outcome==='success'&&draenei(a,h,'Ścieżka przez Cienie')){h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses['time:'+a.id]={turn:h.castingTurns.turn,count:100};result.note+=' Ścieżka przez Cienie: magiczne Ukrycie na 10 minut. Ujawnienie przed końcem czasu rozlicz ręcznie.';}
    if(a.sourceTag==='Rasowe'&&a.name==='Mistrzowie Ucieczki'&&h.race==='Gnomy'&&outcome==='success'){
      h.castingTurns=WarcraftCasting.validateTurns(h.castingTurns);h.castingTurns.uses['time:racial-escape']={turn:h.castingTurns.turn,count:1};result.note+=' Mistrzowie Ucieczki: do końca tej tury nie wywołujesz ataków okazji.';
    }
    if(!fireBlood(a,h)||outcome!=='success')return;
    if(options.racialFireCleansed===true){
      if(typeof WarcraftTitanPantheon!=='undefined'&&WarcraftTitanPantheon.constellar(h))WarcraftTitanPantheon.heal(h,c,3);
      else {const before=Number(h.current.hp)||0;h.current.hp=Math.max(before,Math.min(c.stats.hp,before+3));}
      result.note+=' Ognista Krew: potwierdzono oczyszczenie magicznego efektu; przywrócono do 3 Życia. Usunięcie efektu rozlicz ręcznie.';
    }else result.note+=' Ognista Krew: bez potwierdzonego oczyszczenia nie przywrócono Życia.';
  }
  async function prepare(a,h,outcome){
    if(bloodElf(a,h)&&outcome==='success')return new Promise(resolve=>{
      const pact=a.name==='Pakt Upadku',d=document.createElement('dialog');d.id='racialElfDialog';d.innerHTML='<form method="dialog"><h2>'+a.name+'</h2><p>'+(pact?'Rozlicz przy stole prawdziwe obrażenia celu (1d6+2, z uwzględnieniem modyfikatorów). Wpisz faktycznie zadane obrażenia, aby odzyskać tyle Energii.':'Wpisz rzeczywisty wynik 1d4+1. Własne Życie i Energia zostaną przywrócone do maksimum; leczenie wybranego celu rozlicz ręcznie.')+'</p><label>'+(pact?'Faktycznie zadane obrażenia':'Wynik 1d4+1')+'<input name="amount" type="number" min="'+(pact?0:2)+'" max="'+(pact?1000000:5)+'" step="1" required></label><div class="dialog-actions"><button value="apply">Rozlicz własne zasoby</button><button value="manual" formnovalidate>Rozlicz ręcznie</button><button value="cancel" formnovalidate>Anuluj użycie</button></div></form>';
      d.addEventListener('close',()=>{const answer=d.returnValue,value=Number(d.querySelector('input').value);d.remove();resolve(answer==='apply'?{racialElfResult:value}:answer==='manual'?{}:null);},{once:true});document.body.append(d);d.showModal();
    });
    if(naaru(a,h,'Dar Naaru')&&outcome==='success')return new Promise(resolve=>{
      const d=document.createElement('dialog');d.id='racialNaaruDialog';d.innerHTML='<form method="dialog"><h2>Dar Naaru</h2><p>Leczenie 1d6+2 w zasięgu 10 j. Własne leczenie: wpisz rzeczywisty wynik kości. Inny cel rozlicz ręcznie.</p><label>Wynik 1d6+2<input name="heal" type="number" min="3" max="8" step="1" required></label><div class="dialog-actions"><button value="self">Ulecz siebie</button><button value="manual" formnovalidate>Inny cel / rozlicz ręcznie</button><button value="cancel" formnovalidate>Anuluj użycie</button></div></form>';
      d.addEventListener('close',()=>{const answer=d.returnValue,value=Number(d.querySelector('input').value);d.remove();resolve(answer==='self'?{racialNaaruHeal:value}:answer==='manual'?{}:null);},{once:true});document.body.append(d);d.showModal();
    });
    if(!fireBlood(a,h)||outcome!=='success')return {};
    return new Promise(resolve=>{
      const d=document.createElement('dialog');d.id='racialFireBloodDialog';d.innerHTML='<form method="dialog"><h2>Ognista Krew</h2><p>Czy oczyszczenie jednego negatywnego efektu magicznego się powiedzie? Efekt usuń ręcznie. Potwierdzenie przywróci do 3 Życia po opłaceniu użycia.</p><div class="dialog-actions"><button value="yes">Tak — oczyść i ulecz</button><button value="no">Nie — użyj bez leczenia</button><button value="cancel">Anuluj użycie</button></div></form>';
      d.addEventListener('close',()=>{const answer=d.returnValue;d.remove();resolve(answer==='yes'?{racialFireCleansed:true}:answer==='no'?{}:null);},{once:true});document.body.append(d);d.showModal();
    });
  }
  function apply(h,c){
    if(h.race==='Nocne Elfy'&&h.subrace==='Kaldorei'){
      const night=WarcraftClassBooks.saved(h).environment.night,bonus=night?4:2;c.stats.crit+=bonus;c.racialStatSources||={};c.racialStatSources.crit='Nocni łowcy (str. 26): +'+bonus+'%'+(night?' po zachodzie Słońca':'');
      if(night)for(const id of ['dodge','parry','stealth'])if(Number.isFinite(c.skillChances[id]?.chance)){c.skillChances[id].chance+=5;c.skillChances[id].passiveSource=[c.skillChances[id].passiveSource,'Nocne Istoty (str. 26): +5 po zachodzie Słońca'].filter(Boolean).join(' · ');}
    }
    if(h.race!=='Krasnoludy'||h.subrace!=='Klan Dzikiego Młota')return;
    const hp=Number(h.current?.hp),maximum=c.stats.hp;
    if(!Number.isFinite(hp)||maximum<=0||hp*3>=maximum)return;
    c.racialStatSources={};
    for(const [key,bonus]of Object.entries({crit:4,move:1,charge:1,run:2})){
      c.stats[key]+=bonus;
      c.racialStatSources[key]='Tatuaże Burzy (str. 22): +'+bonus+(key==='crit'?'%':' j.')+' przy Życiu poniżej 1/3 maksimum';
    }
  }
  return {apply,configure,prepare,onCast,effective,endShadow,onDamage,damageSourceSensitive,critical};
})();
