'use strict';
(()=>{
 const box=document.createElement('aside');box.id='ruleTooltip';box.className='rule-tooltip';box.setAttribute('role','tooltip');box.hidden=true;document.body.append(box);
 let timer=null,pending=null,visibleAnchor=null,pinned=false;
 const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function cancel(){clearTimeout(timer);timer=null;pending=null;}
 function hide(){cancel();box.hidden=true;visibleAnchor=null;pinned=false;box.classList.remove('is-pinned');box.setAttribute('role','tooltip');box.removeAttribute('aria-label');}
 function pin(anchor){if(pinned&&visibleAnchor===anchor){hide();return;}hide();show(anchor);if(box.hidden)return;pinned=true;box.classList.add('is-pinned');box.setAttribute('role','dialog');box.setAttribute('aria-label','Przypięty opis: '+anchor.textContent.trim());const close=document.createElement('button');close.type='button';close.className='tooltip-close';close.textContent='Zamknij ×';close.addEventListener('click',()=>{const source=visibleAnchor;hide();if(source?.isConnected)source.focus({preventScroll:true});cancel();});box.prepend(close);position(anchor);close.focus({preventScroll:true});}
 function position(anchor){const r=anchor.getBoundingClientRect();box.style.left=Math.max(10,Math.min(r.left,innerWidth-box.offsetWidth-10))+'px';box.style.top=Math.max(10,r.bottom+8+box.offsetHeight>innerHeight?r.top-box.offsetHeight-8:r.bottom+8)+'px';}
  function show(anchor){
   if(anchor.dataset.ruleKind==='feast'){box.innerHTML='<h3>Tabela Świątecznych Uczt</h3><div class="feast-tooltip-table"><table><thead><tr><th>Święto / data</th><th>Efekt</th></tr></thead><tbody>'+WarcraftTalents.feastRows().map(r=>`<tr><td><b>${esc(r.name)}</b><br>${esc(r.date)}</td><td>${esc(r.text)}</td></tr>`).join('')+'</tbody></table></div><small>Podręcznik, str. 556 · Kapłan Uczty, poziom 16</small>';box.classList.add('feast-tooltip');box.hidden=false;visibleAnchor=anchor;position(anchor);return;}
   box.classList.remove('feast-tooltip');
   if(anchor.dataset.ruleKind==='source-ability'){const a=WarcraftAbilityEffects.known(anchor.dataset.ruleKey);if(!a)return;box.innerHTML=`<h3>${esc(a.name)}</h3>${WarcraftAbilityEffects.describe(a)}<small>${esc(a.sourceTag)} · ${esc(a.sourceDetail)} · Podręcznik, str. ${a.page}</small>`;box.hidden=false;visibleAnchor=anchor;position(anchor);return;}
   if(anchor.dataset.ruleKind==='path-ability'){const a=WarcraftPathBonuses.byId[anchor.dataset.ruleKey];if(!a)return;box.innerHTML=`<h3>${esc(a.name)}</h3>${WarcraftAbilityEffects.describe(a)}<small>Podręcznik, str. ${a.page} · Kapłan Uczty · Poziom 10 · Bez kosztu PU</small>`;box.hidden=false;visibleAnchor=anchor;position(anchor);return;}
   if(anchor.dataset.ruleKind==='ability'){const a=WarcraftAbilities.byId[anchor.dataset.ruleKey];if(!a)return;box.innerHTML=`<h3>${esc(a.name)}</h3>${WarcraftAbilityEffects.describe(a)}<small>Podręcznik, str. ${a.page} · ${esc((WarcraftAbilities.bookById[a.bookId]?.name||''))} · Krąg ${a.circle} · ${a.cost} PU</small>`;box.hidden=false;visibleAnchor=anchor;position(anchor);return;}
  const kind=anchor.dataset.ruleKind,key=anchor.dataset.ruleKey,entry=RULE_DESCRIPTIONS[kind==='skill'?'skills':'attributes'][key];if(!entry)return;
  box.innerHTML=`<h3>${esc(entry.name)}</h3><p>${esc(entry.description)}</p>${entry.levels.map(level=>{
   const def=kind==='skill'?WarcraftSkills.byId[key]:null,extra=def?` · ${WarcraftSkills.cost(def,level.rank)} PU · poziom postaci ${WarcraftSkills.required(def,level.rank)}+`:'';
    const detail=def?.group==='advanced'?`Łączna premia: +${def.id==='magic'?WARCRAFT_BALANCE.magic.rankBonuses[level.rank]+' UM':level.rank*10}. Koszt zakupu: ${WarcraftSkills.cost(def,level.rank)} PU.`:level.text;
    return `<section><h4>${kind==='skill'?'Ranga':'Rozwinięcie'} ${level.rank}${esc(extra)}</h4><p>${esc(detail)}</p></section>`;
  }).join('')}${entry.notes?`<section><h4>Dodatkowe zasady</h4><p>${esc(entry.notes)}</p></section>`:''}<small>${kind==='skill'?'Podręcznik, str. '+entry.page:'Definicja: str. 4; rozwój Cech: str. 18.'}</small>`;
  box.hidden=false;visibleAnchor=anchor;position(anchor);
 }
 function schedule(anchor){if(pinned||visibleAnchor===anchor&&!box.hidden)return;hide();pending=anchor;timer=setTimeout(()=>{if(pending===anchor&&anchor.isConnected&&anchor.getClientRects().length){pending=null;show(anchor);}},1000);}
 document.addEventListener('pointerover',e=>{const anchor=e.target.closest('[data-rule-kind]');if(anchor&&!anchor.contains(e.relatedTarget))schedule(anchor);});
 document.addEventListener('pointerout',e=>{const anchor=e.target.closest('[data-rule-kind]');if(!pinned&&anchor&&!anchor.contains(e.relatedTarget)){cancel();if(!box.contains(e.relatedTarget))hide();}});
 document.addEventListener('focusin',e=>{if(pinned)return;const anchor=e.target.closest('[data-rule-kind]');if(anchor)schedule(anchor);else hide();});
 document.addEventListener('pointerdown',e=>{const anchor=e.target.closest('[data-rule-kind]');if(anchor&&e.pointerType==='touch')schedule(anchor);});
 document.addEventListener('pointercancel',()=>{if(!pinned)hide();});
 document.addEventListener('pointerup',e=>{if(e.pointerType==='touch'&&box.hidden)cancel();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(pinned){const source=visibleAnchor;hide();source?.focus({preventScroll:true});cancel();}else hide();}const anchor=e.target.closest('[data-rule-kind]');if(anchor&&['Enter',' '].includes(e.key)&&!e.target.matches('button,input,select,a')){e.preventDefault();pin(anchor);}});
 document.addEventListener('click',e=>{const anchor=e.target.closest('[data-rule-kind]');if(anchor){e.preventDefault();pin(anchor);}if(e.target.closest('[data-character-tab],[data-tab]'))hide();});
 document.addEventListener('pointerdown',e=>{if(!pinned&&!e.target.closest('[data-rule-kind]')&&!box.contains(e.target))hide();});
 box.addEventListener('pointerleave',()=>{if(!pinned)hide();});
 window.addEventListener('resize',()=>{if(pinned&&visibleAnchor?.isConnected)position(visibleAnchor);else hide();});
 window.addEventListener('scroll',e=>{if(box.contains(e.target))return;if(pinned&&visibleAnchor?.isConnected){position(visibleAnchor);return;}if(pending&&(document.activeElement===pending||pending.matches(':hover')))return;if(visibleAnchor&&document.activeElement===visibleAnchor&&!box.hidden)position(visibleAnchor);else hide();},true);
 window.WarcraftHints={hide};
})();
