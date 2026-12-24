'use strict';
// Warcraft RPG 10.1.0, str. 64–65 i Suplement Kowala, str. 533.
// Pierwszy etap: grant przedmiotu i osobna pula; bez zgadywania rozliczeń rzemiosła.
const WarcraftWarSmith=(()=>{
 const {active,has}=WarcraftWarriorPathTools.path('Kowal Wojenny');
 const key='Wojownik|Kowal Wojenny',resourceId='smith-preparation';
 const resource=h=>h.extraResources?.find(r=>r.id===resourceId);
 const spent=h=>Math.max(0,Math.min(1000000,Math.floor(Number(h.pathBonuses?.[key]?.smithSpent)||0)));
 function setSpent(h,value){if(!active(h)||!Number.isInteger(value)||value<0||value>1000000)return false;h.pathBonuses||={};h.pathBonuses[key]||={choices:{},attributes:{}};h.pathBonuses[key].smithSpent=value;return true;}
 function addSpent(h,value){return setSpent(h,Math.min(1000000,spent(h)+value));}
 const milestones=[[10,1,1],[25,2,1],[60,2,2],[150,3,2]];
 function rewards(h){return active(h)?milestones.reduce((out,[limit,str,sta])=>{if(spent(h)>=limit){out.STR+=str;out.STA+=sta;out.xp++;}return out;},{STR:0,STA:0,xp:0}):{STR:0,STA:0,xp:0};}
 function markup(h){return active(h)?'<section class="path-milestone"><h4>Rzemiosło kształtujące ciało i umysł</h4><label>Przygotowanie wydane na rzemiosło (łącznie z historią)<input data-smith-progress type="number" min="0" max="1000000" step="1" value="'+spent(h)+'"></label><small>Ostrzenie i Kucie na miarę dopisują swój podstawowy koszt automatycznie. Dawne wydatki i inne prace Kowalstwa uzupełnij ręcznie. Nagrody progów 10 / 25 / 60 / 150 są sumowane i przeliczane, nie wpisywane do ręcznych Cech.</small><p>Razem: +'+rewards(h).STR+' STR, +'+rewards(h).STA+' STA, +'+rewards(h).xp+'% współczynnika doświadczenia.</p></section>':'';}
 const maximum=(h,c)=>Math.max(0,Math.min(1000000,Math.floor(c.a.STR/15+c.a.STA/20)*(h.level>=17?2:1)+(h.summaryEdits?.['extra:'+resourceId]||0)));
 function sync(h,c){
  if(!active(h))return false;
  h.pathBonuses||={};h.pathBonuses[key]||={choices:{},attributes:{}};const saved=h.pathBonuses[key];
  if(!saved.smithTools&&h.inventory.length<500){
   if(!h.inventory.some(it=>it.name==='Narzędzia Kowala')&&!Object.values(h.armorPieces).some(it=>it.name==='Narzędzia Kowala')){
    const item=WarcraftInventory.fresh();item.id='smith-tools-'+Date.now();item.name='Narzędzia Kowala';item.effects='Narzędzia wymagane przez efekty Kowala Wojennego (Warcraft RPG 10.1.0, str. 64). Podręcznik nie podaje tutaj masy — uzupełnij ją zgodnie z ustaleniem z MG.';h.inventory.push(item);
   }
   saved.smithTools=true;
  }
  if(!has(h,'Siła Przygotowania'))return false;
  h.extraResources||=[];let r=resource(h);const max=maximum(h,c);
  if(!r){if(h.extraResources.length>=30)return false;h.extraResources.push({id:resourceId,name:'Przygotowanie Kowala',current:max,maximum:max});return true;}
  // Zmiana maksimum nie odnawia puli z deficytem; odczyt/render nie jest odpoczynkiem.
  if(max>r.maximum&&r.current===r.maximum)r.current=max;r.maximum=max;r.current=Math.min(r.current,max);delete r.formula;return false;
 }
 function effective(a,h,c,text){if(!active(h)||a.sourceTag!=='Ścieżka')return text;if(a.name==='Kowal')text+='\n\n'+BOOK.pages.find(p=>p.number===533).text;if(a.name==='Siła Przygotowania')text+='\nOsobna pula: '+maximum(h,c)+' Punktów Przygotowania wyłącznie na efekty tej ścieżki. Nie zasila zwykłego Przygotowania.';return text;}
 function decorate(h){WarcraftSmithWork.decorate(h);const r=resource(h);if(!r)return;const input=document.getElementById('extra-current-'+resourceId),hint=document.getElementById('extra-formula-'+resourceId);if(!input||!hint)return;const enabled=has(h,'Siła Przygotowania');input.disabled=!enabled;hint.textContent=enabled?'Siła Przygotowania: ⌊STR/15 + STA/20⌋'+(h.level>=17?' × 2':'')+'; tylko efekty tej ścieżki. Praca przy przedmiotach zużywa najpierw tę pulę, potem zwykłe Przygotowanie. Odnowienie rozlicz ręcznie.':'Przygotowanie Kowala — nieaktywne bez Siły Przygotowania; zachowano punkty.';hint.classList.toggle('ability-effect-change',enabled);for(const b of input.closest('.resource').querySelectorAll('[data-edit-resource],[data-delete-resource]'))b.hidden=enabled;}
 return {active,has,resource,maximum,sync,effective,decorate,spent,setSpent,addSpent,rewards,markup};
})();
