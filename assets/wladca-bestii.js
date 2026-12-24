'use strict';
// Ścieżka Władcy Bestii (Łowca, str. 82).
// Automatyzacja obejmuje wyłącznie stałe reguły: premie Cech i umiejętności poziomu 1
// (mechanika-sciezek.js), „Jeździectwo (1) i (2)” z dostępem do Księgi Manewrów
// Jeździeckich I–II, ruchy Towarzyszy +1/+1/+2, dodatkową reakcję i +5 do reakcji
// Zwierzęcego Towarzysza, liczbowe części „Dobrego wykarmienia”, +5% krytyka w pierwszych
// trzech turach walki oraz dzienny licznik „Wezwania Władcy”.
// Warunkowe efekty i samo przywołanie dodatkowych towarzyszy rozlicza gracz przy stole.
const WarcraftWladcaBestii=(()=>{
 const pathKey='Łowca|Władca Bestii';
 const counterKey='wladca:wezwanie',maxUses=2;
 const base=h=>!!h&&h.className==='Łowca'&&h.path==='Władca Bestii';
 const has=(h,name)=>base(h)&&WarcraftPaths.has(h,name);
 const used=h=>base(h)?Math.max(0,Math.min(maxUses,Number(h.dailyUses?.[counterKey])||0)):0;
 const remaining=h=>maxUses-used(h);
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const round=h=>{const saved=WarcraftCooking.saved(h);return saved.combat?Math.max(1,Number(saved.round)||1):0;};
 const firstThree=h=>{const value=round(h);return value>=1&&value<=3;};
 function apply(h,c){
  if(!base(h)||!has(h,'Szybcy i krytyczni')||!firstThree(h))return c;
  c.stats.crit=(Number(c.stats.crit)||0)+5;
  c.talentNotes||={};
  c.talentNotes.crit=[c.talentNotes.crit,'Szybcy i krytyczni (str. 82): +5% w pierwszych 3 turach walki'].filter(Boolean).join('; ');
  return c;
 }
 // Stałe premie do statystyk istoty. Wywoływane przed ręcznymi korektami edytora.
 function applyPetStats(h,c,pet){
  if(!base(h)||!pet?.stats)return;
  const stats=pet.stats,notes=pet.notes||(pet.notes=[]);
  if(has(h,'Adept jeździectwa')&&(stats.move||stats.charge||stats.run)){
   if(stats.move)stats.move=(Number(stats.move)||0)+1;
   if(stats.charge)stats.charge=(Number(stats.charge)||0)+1;
   if(stats.run)stats.run=(Number(stats.run)||0)+2;
   notes.push('Adept jeździectwa (str. 82): zasięgi ruchu Towarzysza +1/+1/+2.');
  }
  if(!pet.pet)return;
  if(has(h,'Zwierzęce Zmysły')){
   stats.reactions=(Number(stats.reactions)||0)+1;
   notes.push('Zwierzęce Zmysły (str. 82): +1 reakcja i +5 do szans akcji reakcji (Unik, Parada, Wytrzymałość).');
  }
  if(has(h,'Dobrze wykarmiony')){
   if(pet.type==='defensive'){
    stats.hp=(Number(stats.hp)||0)+4;
    notes.push('Dobrze wykarmiony (defensywny, str. 82): +4 Życia (zamiast +2). Rozmiar duży i Ryk za 0,5 tury rozlicz ręcznie.');
   }else if(pet.type==='offensive')notes.push('Dobrze wykarmiony (ofensywny, str. 82): Szarża +1 obrażeń i +7 szansy, odejście bez Ataków Okazji — rozlicz przy akcji.');
   else if(pet.type==='cunning')notes.push('Dobrze wykarmiony (przebiegły, str. 82): strzał podstawowy nakłada spowolnienie (1,1), brak kary w zwarciu, +2 zasięgu — rozlicz przy strzale.');
  }
  if(has(h,'Szybcy i krytyczni')&&firstThree(h)){
   stats.crit=(Number(stats.crit)||0)+5;
   notes.push('Szybcy i krytyczni (str. 82): +5% krytyka w pierwszych 3 turach walki.');
  }
 }
 // Premia do szans reakcji. Wywoływana przed ręcznymi korektami umiejętności.
 function applyPetSkills(h,c,pet){
  if(!base(h)||!pet?.pet||!has(h,'Zwierzęce Zmysły'))return;
  for(const id of ['dodge','parry','endurance'])if(Number.isFinite(pet.skillChances?.[id]))pet.skillChances[id]+=5;
 }
 // „Wezwanie Władcy” (str. 82): dwa użycia dziennie; samo przywołanie jest ręczne.
 function charge(h,c,action){
  if(!base(h)||!has(h,'Wezwanie Władcy'))return '';
  h.dailyUses=WarcraftDailyLimits.validate(h.dailyUses);
  const current=used(h);
  if(action==='use'){
   if(current>=maxUses)return 'Wezwanie Władcy: wykorzystano już 2 użycia dzisiaj. Odnowienie nastąpi po nowym dniu.';
   h.dailyUses[counterKey]=current+1;
   return 'Wezwanie Władcy: użyto ('+(current+1)+'/'+maxUses+'). Na końcu następnej tury przywołaj ręcznie dwóch towarzyszy typów nieposiadanych, 10 j. od Łowcy, z Życiem mniejszym o 3 i bez pasywów ścieżki, księgi ani talentów; nie częściej niż raz na godzinę.';
  }
  if(action==='restore'){
   if(current<=0)return 'Wezwanie Władcy: wszystkie 2 użycia są już dostępne.';
   if(current===1)delete h.dailyUses[counterKey];else h.dailyUses[counterKey]=current-1;
   return 'Wezwanie Władcy: przywrócono 1 użycie (pozostało '+(maxUses-current+1)+'/'+maxUses+').';
  }
  return '';
 }
 function automatic(h,a){
  if(!base(h)||!a)return [];
  const out=[];
  if(a.id==='p82-l3-1-0')out.push('+5 do akcji ofensywnych przeciw celom zranionym w tej turze przez Towarzysza — warunkowe');
  if(a.id==='p82-l3-1-1')out.push('Jeździectwo (1) i (2); Księga Manewrów Jeździeckich I–II; ruchy Towarzyszy +1/+1/+2','brak kary -30 po ataku jeźdźca i wierzchowca w tej samej turze — rozliczaj na stole');
  if(a.id==='p82-l7-2-0')out.push('Zwierzęcy Towarzysz: +1 reakcja; +5 do Uniku, Parady i Wytrzymałości');
  if(a.id==='p82-l7-2-1')out.push('defensywny: +4 Życia; ofensywny/przebiegły: efekty akcji według typu — rozliczaj przy stole');
  if(a.id==='p82-l12-3-0')out.push('leczenie w walce: 1d6+1/20 CHA Życia, 0,5 tury, 3 Energii — rozliczaj ręcznie; Wylizanie Ran poza walką');
  if(a.id==='p82-l12-3-1')out.push('+2 obrażeń ataku i strzału podstawowego przeciw spowolnionym, spętanym, ogłuszonym lub przestraszonym — warunkowe');
  if(a.id==='p82-l16-4-0')out.push('przekierowanie Ataku, Strzału lub Pocisku na Towarzysza — rozliczaj ręcznie');
  if(a.id==='p82-l16-4-1')out.push('raz na godzinę: Życie Towarzysza ustawione na 1d6 zamiast poniżej 1 — rozliczaj ręcznie');
  if(a.id==='p82-l22-5-0')out.push('+5% krytyka w pierwszych 3 turach walki — automatycznie');
  if(a.id==='p82-l22-5-1')out.push('2 użycia dziennie — licznik w panelu; na końcu następnej tury przywołaj dwóch towarzyszy ręcznie, bez pasywów ścieżki, księgi i talentów');
  return out;
 }
 function markup(h){
  if(!base(h))return '';
  const names=['Koordynacja','Adept jeździectwa','Zwierzęce Zmysły','Dobrze wykarmiony','Dotyk Przyjaciela','Taktyka Walki Zaczepnej','Padnij!','Nie padaj!','Szybcy i krytyczni','Wezwanie Władcy'];
  if(!names.some(name=>has(h,name)))return '';
  const notes=[];
  if(has(h,'Koordynacja'))notes.push('Koordynacja: +5 do akcji ofensywnych przeciw celom, które Towarzysz zranił już w tej turze — rozliczaj przy celu.');
  if(has(h,'Adept jeździectwa'))notes.push('Adept jeździectwa: ruchy Towarzyszy +1/+1/+2; ataki jeźdźca i wierzchowca w tej samej turze nie dają kary -30 (str. 498) — rozliczaj na stole.');
  if(has(h,'Dobrze wykarmiony'))notes.push('Dobrze wykarmiony: ofensywny — Szarża +1 obrażeń i +7 szansy, odejście bez Ataków Okazji; defensywny — +4 Życia, rozmiar duży, Ryk 0,5 tury; przebiegły — spowolnienie (1,1), brak kary w zwarciu, +2 zasięgu strzału. Wybierz wariant typu towarzysza.');
  if(has(h,'Dotyk Przyjaciela'))notes.push('Dotyk Przyjaciela: w walce i w zwarciu 0,5 tury oraz 3 Energii przywraca Towarzyszowi 1d6+1/20 CHA Życia; „Wylizanie Ran” działa poza walką — rozliczaj ręcznie.');
  if(has(h,'Taktyka Walki Zaczepnej'))notes.push('Taktyka Walki Zaczepnej: +2 obrażeń ataku i strzału podstawowego przeciw celom pod spowolnieniem, spętaniem, ogłuszeniem lub strachem — warunkowe.');
  if(has(h,'Padnij!'))notes.push('Padnij!: Towarzysz w odległości do 3 j. może zużyć reakcję i przyjąć obrażenia przed redukcją pancerza — rozliczaj na stole.');
  if(has(h,'Nie padaj!'))notes.push('Nie padaj!: raz na godzinę Życie Towarzysza spadające poniżej 1 (ale bez śmierci) można ustawić na 1d6 — rozliczaj ręcznie.');
  let out='<section class="path-milestone" id="wladcaChoices"><h4>Władca Bestii · rozliczenia</h4>';
  if(has(h,'Wezwanie Władcy')){
   out+='<div class="cooldown-event-controls"><label>Wezwanie Władcy — użycia <b id="wladcaStatus">'+remaining(h)+'</b>/'+maxUses+' <small class="muted">2 na dzień · nie częściej niż raz na godzinę · przywołanie ręczne na końcu następnej tury</small></label><button type="button" data-wladca-charge="use">Użyj Wezwania</button><button type="button" data-wladca-charge="restore">Cofnij 1 użycie</button></div>';
  }
  if(has(h,'Szybcy i krytyczni')){
   const value=round(h),active=firstThree(h);
   out+='<small class="formula">Szybcy i krytyczni: '+(active?'aktywne w turze '+value+'/3':'poza pierwszymi 3 turami walki')+' — +5% krytyka bohatera i Zwierzęcego Towarzysza.</small>';
  }
  if(notes.length)out+='<small class="muted">'+esc(notes.join(' '))+'</small>';
  out+='<small id="wladcaNote" class="formula"></small></section>';
  return out;
 }
 const signature=h=>base(h)?[used(h),round(h)].join('/'):'';
 return {key:pathKey,ids:{wezwanie:'p82-l22-5-1',szybcy:'p82-l22-5-0',adept:'p82-l3-1-1',zmysly:'p82-l7-2-0',karmienie:'p82-l7-2-1'},maxUses,used,remaining,round,apply,applyPetStats,applyPetSkills,charge,automatic,markup,signature,validate:()=>({})};
})();
