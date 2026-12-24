'use strict';
// Ścieżka Słońcowiercy (Paladyn, str. 75) — automatyzacja wspomagająca:
// • Świetliste Kodo: +1 Pancerza na wierzchowcu (bonus do zasięgu wymaga ustalenia MG — ręcznie).
// • Słoneczny Wojownik / Strażnik Dnia: warunek „światło dnia” — przełącznik „Słońce świeci”.
// • Słoneczny Ruch: suma deklaracji Ruchu/Szarży/Biegu w turze ≥ 6 j. → +2% krytyka,
//   maks. +8% (= 4 stacki) na czas jednej walki; jeden stack na turę (automatyka i ręczny
//   przycisk zaliczają się do tego samego limitu — bez podwójnego nabijania).
// • Pasterz Duchów: pula 2 PU (Krąg II wybranej Księgi Żywiołów) + darmowa zdolność
//   Kręgu II tej księgi (wybór w panelu ścieżki) — granty w mechanika-sciezek.js.
const WarcraftSloncowierca=(()=>{
 let api;
 const key=h=>h.className+'|'+h.path,isKey=h=>key(h)==='Paladyn|Słońcowierca';
 const turn=h=>h.castingTurns?.turn||1;
 function uses(h){h.castingTurns=(h.castingTurns&&h.castingTurns.uses)?h.castingTurns:WarcraftCasting.validateTurns(h.castingTurns);return h.castingTurns.uses||{};}
 function has(h,name){return isKey(h)&&WarcraftPaths.has(h,name);}
 const hasPerk=has;
 const movePerk=h=>hasPerk(h,'Słoneczny Ruch');
 const sunPerks=h=>hasPerk(h,'Słoneczny Wojownik')||hasPerk(h,'Strażnik Dnia');
 const sunOn=h=>sunPerks(h)&&h.sunshine===true;
 const moveUse=h=>uses(h)['sunfarer:move'],stacks=h=>Math.min(4,uses(h)['sunfarer:stack']?.count||0);
 function distanceToday(h){const m=uses(h)['sunfarer:move'];return m?.turn===turn(h)?m.count:0;}
 function stackTurn(h){const s=uses(h)['sunfarer:stack-turn'];return s?.turn===turn(h);}
 function grantStack(h){const s=uses(h),t=turn(h);if(s['sunfarer:stack-turn']?.turn===t)return null;
  const before=stacks(h);s['sunfarer:stack']={turn:t,count:Math.min(4,before+1)};s['sunfarer:stack-turn']={turn:t,count:1};
  return before>=stacks(h)?'— limit: maks. 8% (4 stacki) już osiągnięto.':'stack '+stacks(h)+'/4';}
 // Sumuje odległości deklarowanych akcji ruchu w bieżącej turze; jeden stack na turę.
 function track(h,distance,source){const s=uses(h),t=turn(h);distance=Math.max(0,Math.floor(distance||0));
  if(!distance)return '';
  const before=distanceToday(h);s['sunfarer:move']={turn:t,count:before+distance};
  const after=before+distance;
  if(after>=6&&before<6&&!stackTurn(h)){const note=grantStack(h);
   return 'Słoneczny Ruch (str. 75): suma przemieszczenia '+(source?source+' — ':'')+after+' j. ≥ 6 j. — +2% krytyka ('+(note||stacks(h)+'/4')+').';
  }
  if(before<6&&after<6)return 'Słoneczny Ruch (str. 75): suma przemieszczenia w turze '+after+' j. (potrzebne jeszcze '+(6-after)+' j.).';
  return 'Słoneczny Ruch (str. 75): suma przemieszczenia w turze '+after+' j.; dodatkowy stack w tej turze nie przysługuje (maks. 1/turę).';}
 function move(h,c,event){if(!movePerk(h)||!c)return '';const d=c.stats?.[event];return track(h,d,'Ruch/Szarża/Bieg po statystyce ('+Math.max(0,Math.floor(d||0))+' j.)');}
 function manual(h,distance){return track(h,distance,'ręczne zgłoszenie');}
 function endCombat(h){const s=uses(h);delete s['sunfarer:stack'];delete s['sunfarer:stack-turn'];delete s['sunfarer:move'];}
 // Świetliste Kodo: +1 Pancerza podczas jazdy na Wierzchowcu Krzyżowca.
 function kodo(h,c){if(!hasPerk(h,'Świetliste Kodo')||!WarcraftPaladin?.hasMount(h))return;
  const before=c.armorExact;c.armorExact+=1;c.armor=Math.floor(c.armorExact);
  c.warriorArmorSource=[c.warriorArmorSource,'Świetliste Kodo: +1 Pancerza na wierzchowcu (str. 75)'].filter(Boolean).join('; ');void before;}
 function apply(h,c){
  kodo(h,c);
  if(hasPerk(h,'Słoneczny Ruch')&&stacks(h)){c.stats.crit+=2*stacks(h);}
  if(sunOn(h)){
   if(hasPerk(h,'Słoneczny Wojownik')){
    for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))
     if(Number.isFinite(a.chance)){a.chance+=6;a.chanceSources=[...(a.chanceSources||[]),'Słoneczny Wojownik: +6 (str. 75)'];}
    for(const [id,v]of Object.entries(c.skillChances))
     if(!['parry','dodge'].includes(id)&&Number.isFinite(v.chance)){v.chance+=6;v.passiveSource='Słoneczny Wojownik (str. 75): +6';}
    c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;c.stats.crit+=3;
   }
   if(hasPerk(h,'Strażnik Dnia')){
    c.armorExact+=1;c.armor=Math.floor(c.armorExact);
    c.warriorArmorSource=[c.warriorArmorSource,'Strażnik Dnia: +1 Pancerza w świetle dnia (str. 75)'].filter(Boolean).join('; ');
   }
  }
 }
 function effective(a,h,c,value){
  if(!isKey(h))return value;let out=value;
  if(sunOn(h)&&hasPerk(h,'Strażnik Dnia')&&/Obrażenia:|Wartość leczenia/i.test(out))
   out+='\nStrażnik Dnia (str. 75): obrażenia tej zdolności rosną o +1/20 SPT — dopisz do ostatecznej wartości.';
  if(sunOn(h)&&hasPerk(h,'Słoneczny Wojownik')){
   const chance=out.match(/^Szansa:\s*([^\n]+)/m)?.[1];
   if(chance&&!/pewn/i.test(chance))out=out.replace(/^Szansa:\s*([^\n]+)/m,'Szansa: $1 + 6 (Słoneczny Wojownik, str. 75)');
  }
  return out;
 }
 const relevant=h=>isKey(h)&&(sunPerks(h)||movePerk(h));
 function decorate(h){
  const host=document.getElementById('timePassage');if(!host||!api||!relevant(h))return;
  let panel=document.getElementById('sloncowiercaControls');
  if(!panel){panel=document.createElement('section');panel.id='sloncowiercaControls';host.append(panel);}
  if(api.hero()!==h)return;
  let html='<h4>Słońcowierca (str. 75)</h4>';
  if(sunPerks(h))html+='<label><input type="checkbox" data-field="sunshine"'+(h.sunshine?' checked':'')+'> Słońce świeci — dzień, pod gołym niebem</label>'
   +'<p class="muted">'+[hasPerk(h,'Słoneczny Wojownik')?'Słoneczny Wojownik: +6 do szansy sukcesu akcji, +3% trafień krytycznych.':null,hasPerk(h,'Strażnik Dnia')?'Strażnik Dnia: +1 Pancerza, obrażenia zdolności +1/20 SPT.':null].filter(Boolean).join(' ')+'</p>';
  if(movePerk(h))html+='<p>Słoneczny Ruch: suma przemieszczenia w turze <b id="sunfarerMoveTotal">'+distanceToday(h)+' j.</b> (próg 6 j. — jeden stack +2% na turę). Stacki krytyka: <b id="sunfarerStacks">'+stacks(h)+'/4</b> (do +8%; reset końcem walki).</p>'
   +'<button type="button" data-slonce-move>Zgłoś ręcznie przemieszczenie (j.)</button>';
  panel.innerHTML=html;
  const button=panel.querySelector('[data-slonce-move]');
  if(button)button.onclick=()=>{
   const raw=prompt('Słoneczny Ruch (str. 75): ile j. przebyłeś w tej turze (Ruch/Szarża/Bieg/dodatkowy ruch)?','0');
   if(raw===null)return;const value=Math.max(0,Math.floor(Number(raw)||0));if(!value)return;
   const note=manual(api.hero(),value);if(note)alert(note);
   api.update();api.save();
  };
 }
 return {has:hasPerk,sunOn,stacks,distanceToday,track,move,manual,endCombat,apply,effective,decorate,init:callbacks=>{api=callbacks;}};
})();
