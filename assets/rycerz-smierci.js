'use strict';
// Rycerz Śmierci Paladyna, 10.1.0 str. 78. Poziomy 6, 16 i 22.
const WarcraftDeathKnight=(()=>{
 const pathKey='Paladyn|Rycerz Śmierci',T=WarcraftWarriorPathTools,S=T.counters('rycerz');
 const runeNames=['Runa Popielnego Lodowca','Runa Upadłego Krzyżowca','Runa Antymagiczna'];
 const base=h=>h.className==='Paladyn'&&h.path==='Rycerz Śmierci';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const clock=h=>h.combatEvents?.clock||0;
 // Zapis bezpośredni do pathBonuses; WarcraftPaths.validatePath utrwala poniższe pola.
 const store=h=>{h.pathBonuses||={};return h.pathBonuses[pathKey]||(h.pathBonuses[pathKey]={choices:{},attributes:{}});};
 const rune=a=>!!a&&a.sourceTag==='Ścieżka'&&a.page===78&&runeNames.includes(a.name);
 const crusaderId='pal-retribution:1:cios-krzyzowca';
 function validate(raw){
  const out={};
  if(raw?.madnessSet===true)out.madnessSet=true;
  out.runeUses=(Array.isArray(raw?.runeUses)?raw.runeUses:[]).slice(-1000).filter(v=>runeNames.includes(v?.name)&&Number.isInteger(v.at)&&v.at>=0&&v.at<=10000000).map(v=>({name:v.name,at:v.at}));
  return out;
 }
 // Spaczony Umysł (poziom 6): jednorazowo ustawia Szaleństwo na 33, jeśli jest niższe;
 // późniejsze obniżenia (np. Racjonalizacja) nie są nadpisywane. Notka o podwójnym rzucie.
 function sync(h){
  if(!has(h,'Spaczony Umysł'))return false;
  const saved=store(h);
  if(saved.madnessSet)return false;
  saved.madnessSet=true;
  if((h.insanity||0)<33)h.insanity=33;
  return true;
 }
 function note(h){
  if(has(h,'Spaczony Umysł'))return 'Spaczony Umysł (poziom 6): Szaleństwo ustawione na 33. Każdy test na Szaleństwo rzucaj dodatkową kością d100 i wybierz korzystniejszy wynik.';
  return '';
 }
 // Limity godzinowe run: 1/20 STA, 1/15 STR albo 1/15 SPT — co najmniej 1 użycie.
 const runeAttr={'Runa Popielnego Lodowca':['STA',20],'Runa Upadłego Krzyżowca':['STR',15],'Runa Antymagiczna':['SPT',15]};
 function limit(h,c,name){const [attr,divisor]=runeAttr[name]||['STA',20];return Math.max(1,Math.floor((Number(c?.a?.[attr])||0)/divisor));}
 function spent(h,name){return (h.pathBonuses?.[pathKey]?.runeUses||[]).filter(v=>v.name===name&&v.at<=clock(h)&&clock(h)-v.at<600).length;}
 function record(h,name){const saved=store(h);saved.runeUses=(saved.runeUses||[]).filter(v=>clock(h)-v.at<600);saved.runeUses.push({name,at:clock(h)});}
 function configure(a,h){
  if(!base(h)||a.sourceTag!=='Ścieżka'||a.page!==78)return;
  if(runeNames.includes(a.name)){
   a.kind='aktywna';
   a.types=['aktywna',a.name==='Runa Antymagiczna'?'reakcja':'Inne'];
   a.casting='darmowe';
   a.castCost=a.name==='Runa Popielnego Lodowca'?'1 Energii':'brak';
   return;
  }
  if(a.name==='Ostateczna Moc'||a.name==='Obieg Mocy'){
   a.kind='pasywna';
   a.types=['pasywna'];
   a.casting='nie dotyczy';
   delete a.castCost;
  }
 }
 function restriction(a,h,c){
  if(!base(h)||!rune(a))return '';
  if(!has(h,a.name))return 'Ta runa nie jest wybrana.';
  const maximum=limit(h,c,a.name);
  if(spent(h,a.name)>=maximum)return 'Wykorzystano godzinny limit '+a.name+' ('+maximum+' na godzinę).';
  if(a.name==='Runa Upadłego Krzyżowca'){
   const cast=S.entry(h,'crusader-cast');
   if(!cast||cast.turn!==T.turn(h))return 'Runa Upadłego Krzyżowca wymaga udanego Ciosu Krzyżowca w tej turze.';
   if(S.entry(h,'rune-damage'))return 'Runa Upadłego Krzyżowca: bonus już czeka na następny atak podstawowy (efekt nie kumuluje się).';
  }
  return '';
 }
 function effective(a,h,c,text){
  if(!base(h))return text;
  if(rune(a)){
   const maximum=limit(h,c,a.name),used=spent(h,a.name),cost=a.castCost||(a.name==='Runa Popielnego Lodowca'?'1 Energii':'brak'),[attr,divisor]=runeAttr[a.name];
   let extra='';
   if(a.name==='Runa Upadłego Krzyżowca'&&S.entry(h,'rune-damage'))extra='\nEfekt oczekuje: następny atak podstawowy otrzyma +1 obrażeń z bonusu Ciosu Krzyżowca.';
   if(a.name==='Runa Antymagiczna')extra='\nUżyj, gdy istota w zasięgu do 10 j. rzuci zdolność „natychmiastową” lub „pocisk”; zmień jej cel na siebie. Przy zdolności obszarowej stajesz się centrum obszaru.';
   text+='\nCzas rzucania: darmowe\nKoszt: '+cost+'\nSzansa: pewne\nLimit: '+used+'/'+maximum+' użyć w ostatniej godzinie (1/'+divisor+' '+attr+').'+extra;
  }
  // Ostateczna Moc (poziom 22): +1 obrażeń zdolności ofensywnych typu pocisk/natychmiastowe.
  if(has(h,'Ostateczna Moc')&&a.types?.some(t=>['pocisk','natychmiastowe'].includes(WarcraftAbilities.norm(t)))&&/^Obrażenia:/m.test(text)){
   text=text.replace(/^(Obrażenia:[^\n]*)/m,'$1 + 1')+'\nOstateczna Moc (str. 78): +1 obrażeń zdolności typu „pocisk” lub „natychmiastowe”.';
  }
  return text;
 }
 function onCast(a,h,c,p,outcome){
  if(!base(h))return;
  if(a.id===crusaderId&&outcome==='success'&&has(h,'Runa Upadłego Krzyżowca')){
   S.put(h,'crusader-cast',1);
   if(!S.entry(h,'rune-damage'))p.note=[p.note,'Runa Upadłego Krzyżowca: możesz teraz użyć runy, by dodać +1 do bonusu obrażeń tego Ciosu Krzyżowca.'].filter(Boolean).join(' ');
  }
  if(outcome!=='success'||!rune(a))return;
  record(h,a.name);
  if(a.name==='Runa Popielnego Lodowca'){
   const current=S.entry(h,'rune-reactions'),count=current&&current.turn===T.turn(h)?current.count:0;
   S.put(h,'rune-reactions',count+1);
   p.note=[p.note,'Runa Popielnego Lodowca (str. 78): +1 nadliczbowa akcja reakcji w tej turze.'].filter(Boolean).join(' ');
  }else if(a.name==='Runa Upadłego Krzyżowca'){
   S.put(h,'rune-damage',1);S.put(h,'rune-resist',1);
   p.note=[p.note,'Runa Upadłego Krzyżowca (str. 78): +1 obrażeń następnego ataku podstawowego z Ciosu Krzyżowca i +1 Odporności na Magię do początku następnej tury.'].filter(Boolean).join(' ');
  }else if(a.name==='Runa Antymagiczna'){
   p.note=[p.note,'Runa Antymagiczna (str. 78): cel zdolności wroga zmieniony na ciebie; przy obszarowej jesteś centrum obszaru. Obrażenia i warunki rozlicz na sobie.'].filter(Boolean).join(' ');
  }
 }
 function boost(attack,amount,source){
  if(!attack)return;
  if(attack.damageParts){
   attack.baseDamageParts||={...attack.damageParts};
   attack.damageParts={...attack.damageParts,flat:attack.damageParts.flat+amount,modifier:attack.damageParts.modifier+amount};
   attack.damage=(attack.damageParts.die?'1d'+attack.damageParts.die:'0')+(attack.damageParts.modifier<0?' − '+Math.abs(attack.damageParts.modifier):' + '+attack.damageParts.modifier);
  }else attack.damage+=' + '+amount;
  attack.damageFormula+=' + '+amount+' ('+source+')';
  attack.damageSources=[...(attack.damageSources||[]),source];
 }
 function apply(h,c){
  if(!base(h))return c;
  if(S.live(h,'rune-resist')){
   c.resist++;
   c.paladinResistSource=[c.paladinResistSource,'Runa Upadłego Krzyżowca: +1 Odporności na Magię do początku następnej tury (str. 78)'].filter(Boolean).join('; ');
  }
  if(S.entry(h,'rune-damage'))boost(c.attacks.basic,1,'Runa Upadłego Krzyżowca');
  if(has(h,'Obieg Mocy'))boost(c.attacks.basic,1,'Obieg Mocy');
  return c;
 }
 // Zużycie bonusu runy następuje dopiero przy deklaracji ataku podstawowego.
 function basic(h,c){
  if(!base(h)||!S.entry(h,'rune-damage'))return '';
  S.drop(h,'rune-damage');
  return 'Runa Upadłego Krzyżowca: wykorzystano +1 obrażeń następnego ataku podstawowego.';
 }
 function extraReactions(h){
  if(!base(h)||!has(h,'Runa Popielnego Lodowca'))return 0;
  const entry=S.entry(h,'rune-reactions');
  return entry&&entry.turn===T.turn(h)?entry.count:0;
 }
 function fullRunicStart(h){return base(h)&&has(h,'Ostateczna Moc');}
 // Obieg Mocy (poziom 22): obrażenia z ręki wroga dają 1 Moc Runiczną, maks. 2 na turę.
 function onDamage(h,c,result,source){
  if(!base(h)||!has(h,'Obieg Mocy')||source!=='enemy'||!(result?.total>0))return '';
  const resource=WarcraftFallenSoldier.resource(h);
  if(!resource)return '';
  const current=S.entry(h,'obieg'),used=current&&current.turn===T.turn(h)?current.count:0;
  if(used>=2)return '';
  if(!confirm('Obieg Mocy (str. 78): czy te obrażenia pochodziły z ataku wręcz wroga? OK — +1 Mocy Runicznej (maks. 2 razy na turę).'))return '';
  S.put(h,'obieg',used+1);
  const before=resource.current;
  resource.current=Math.min(resource.maximum,before+1);
  return resource.current>before?'Obieg Mocy: +'+(resource.current-before)+' Mocy Runicznej ('+(used+1)+'/2 w tej turze).':'';
 }
 function finishCombat(h){
  if(!base(h))return {};
  for(const name of ['crusader-cast','rune-damage','rune-resist','rune-reactions','obieg'])S.drop(h,name);
  return {};
 }
 return {has,validate,sync,note,configure,restriction,effective,onCast,apply,basic,extraReactions,fullRunicStart,onDamage,finishCombat,limit,spent};
})();
