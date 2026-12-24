'use strict';
// Ręczne poprawki są osobną warstwą: nie zastępują zapisanych premii gracza.
const WarcraftSummaryEdits=(()=>{
 const numeric=new Set(['armor','resist','protection','reactions','critical','death','block','gp','shield','threshold','actionPenalty','reactionPenalty','candleMaximum']);
 const attackKey=(a,kind)=>{let slot=a.slot;if(a.transformed){let hash=0;for(const ch of a.name)hash=(hash*31+ch.charCodeAt(0))>>>0;slot+='-'+hash;}return 'attack:'+(a.mode||'melee')+':'+slot+':'+kind;};
 const validKey=k=>numeric.has(k)||k==='turns'||/^stat:(hp|energy|stamina|preparation|fate|crit|xpRate|speed|move|charge|run|range|throwRange|load|courage)$/.test(k)||/^attack:(melee|ranged):[a-zA-Z0-9_-]{1,100}:(chance|damage)$/.test(k)||/^extra:[a-zA-Z0-9_-]{1,100}$/.test(k);
 const damageValid=s=>typeof s==='string'&&s.length<=100&&/^\s*(?:\d{1,6}d\d{1,6}|\d{1,6})(?:\s*[+−-]\s*(?:\d{1,6}d\d{1,6}|\d{1,6}))*\s*$/i.test(s);
 function validate(raw){const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;for(const [key,value]of Object.entries(raw).slice(0,200)){if(!validKey(key))continue;if(key.endsWith(':damage')){if(damageValid(value))out[key]=value.trim();}else if(typeof value==='number'&&Number.isFinite(value)&&Math.abs(value)<=1000000&&value!==0)out[key]=value;}return out;}
 const bonus=(h,key)=>typeof h.summaryEdits?.[key]==='number'?h.summaryEdits[key]:0;
 function apply(h,c){
  c.armorExact=Math.max(0,c.armorExact+bonus(h,'armor'));c.armor=Math.floor(c.armorExact);
  c.resist=Math.max(0,Math.floor(c.resist+bonus(h,'resist')));c.protection=Math.max(0,c.protection+bonus(h,'protection'));
  c.death+=Math.floor(bonus(h,'death'));c.critical=Math.max(0,150+bonus(h,'critical'));
  c.reactionState.total=Math.max(0,Math.floor(c.reactionState.total+bonus(h,'reactions')));c.stats.reactions=c.reactionState.total;
  if(bonus(h,'reactions'))c.reactionState.sources.push('Ręczna korekta: '+bonus(h,'reactions'));
  if(bonus(h,'block'))c.handTotals.block=Math.max(0,c.handTotals.block+bonus(h,'block'));
  for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged])){
   const chance=bonus(h,attackKey(a,'chance'));if(Number.isFinite(a.chance)&&chance){a.chance+=chance;a.formula+=' · ręczna korekta '+chance;}
   const damage=h.summaryEdits?.[attackKey(a,'damage')];if(damageValid(damage)){a.damage=damage;a.damageFormula='Ręcznie ustawione obrażenia';a.manualDamage=true;}
  }
  c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;
   // Zapis pozostaje karą (zgodność starszych kart); interfejs pokazuje modyfikator.
   const action=bonus(h,'actionPenalty'),reaction=bonus(h,'reactionPenalty');
  c.globalActionPenalty=action;c.globalReactionPenalty=reaction;
   for(const a of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))if(Number.isFinite(a.chance)){a.chance-=action;if(action)a.formula+=' · globalny modyfikator akcji '+(action<0?'+':'−')+Math.abs(action);}
  for(const [key,s]of Object.entries(c.skillChances))if(Number.isFinite(s.chance))s.chance-=['parry','dodge'].includes(key)?reaction:action;
   c.stats.courage-=reaction;
  c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;
  return c;
 }
 let api,dialog,form,input,title,hint,reset,editing,descriptors=new Map();
 function init(context){
  api=context;dialog=document.createElement('dialog');dialog.id='summaryEditDialog';dialog.setAttribute('aria-labelledby','summaryEditTitle');
  dialog.innerHTML='<form id="summaryEditForm"><h2 id="summaryEditTitle"></h2><p id="summaryEditHint" class="muted"></p><label>Nowa wartość<input id="summaryEditValue" required></label><div class="dialog-actions"><button id="summaryEditCancel" type="button">Anuluj</button><button id="summaryEditReset" type="button">Usuń korektę</button><button type="submit" class="primary">Zapisz</button></div></form>';
   document.body.append(dialog);form=dialog.querySelector('form');input=dialog.querySelector('input');title=dialog.querySelector('h2');hint=dialog.querySelector('p');reset=document.getElementById('summaryEditReset');
    const penalties=document.createElement('div');penalties.className='card';penalties.id='globalChancePenalties';penalties.innerHTML='<h3>Globalne modyfikatory szans</h3><p class="muted">Wartość ujemna daje karę, dodatnia daje bonus (punkty procentowe). 0 wyłącza modyfikator. Nie zmienia kosztów, obrażeń ani limitów; pewne powodzenie pozostaje pewne.</p><div class="fields"><label>Modyfikator akcji<input type="number" min="-1000000" max="1000000" step="1" data-global-penalty="actionPenalty"></label><label>Modyfikator reakcji<input type="number" min="-1000000" max="1000000" step="1" data-global-penalty="reactionPenalty"></label></div>';
   document.getElementById('derived').parentElement.append(penalties);
    penalties.addEventListener('change',e=>{const key=e.target.dataset.globalPenalty;if(!key)return;const value=Number(e.target.value);if(!Number.isInteger(value)||Math.abs(value)>1000000)return;const h=api.hero();h.summaryEdits||={};if(value)h.summaryEdits[key]=-value;else delete h.summaryEdits[key];api.refresh();api.save();});
  document.getElementById('summaryEditCancel').onclick=()=>dialog.close();
  document.addEventListener('click',e=>{const button=e.target.closest('[data-summary-edit]');if(!button)return;const d=descriptors.get(button.dataset.summaryEdit);if(!d)return;editing={hero:api.hero().id,d};title.textContent='Edytuj: '+d.label;hint.textContent=d.damage?'Podaj obrażenia, np. 2d6 + 3. Zmieniasz wynik dla tego ataku; karta nie wykonuje rzutu.':d.resource?'Zmieniasz maksimum, nie bieżące punkty. Zwiększenie maksimum nie odnawia zasobu.':'Podaj docelowy wynik. Różnica zostanie zapisana jako ręczna korekta ponad obecne obliczenia.';input.type=d.damage?'text':'number';input.step=d.integer?'1':'any';input.value=d.value;input.setCustomValidity('');if(d.min!==undefined)input.min=d.min;else input.removeAttribute('min');input.max='1000000';reset.hidden=!d.reset;dialog.showModal();input.focus();input.select();});
  form.onsubmit=e=>{e.preventDefault();if(!editing||editing.hero!==api.hero().id){dialog.close();return;}const d=editing.d;if(d.damage&&!damageValid(input.value)){input.setCustomValidity('Podaj liczbę lub sumę kości i liczb, np. 2d6 + 3.');input.reportValidity();return;}if(!form.reportValidity())return;d.set(d.damage?input.value.trim():Number(input.value));dialog.close();api.refresh();api.save();};
  input.oninput=()=>input.setCustomValidity('');reset.onclick=()=>{if(editing?.hero===api.hero().id){editing.d.reset();dialog.close();api.refresh();api.save();}};
 }
 function decorate(h,c,stats){
  if(!api)return;descriptors=new Map();document.querySelectorAll('.summary-edit-button').forEach(b=>b.remove());document.querySelectorAll('.summary-manual-value').forEach(e=>{e.classList.remove('summary-manual-value');e.title=e.title.replace(/(?: · )?Ręcznie zmieniona wartość$/,'');});
   document.querySelectorAll('[data-global-penalty]').forEach(input=>{input.value=-bonus(h,input.dataset.globalPenalty);});
  const add=(key,label,value,anchor,output,set,changed,options={})=>{if(!anchor||value===null||value===undefined)return;const d={label,value,set,...options};descriptors.set(key,d);const b=document.createElement('button');b.type='button';b.className='summary-edit-button';b.dataset.summaryEdit=key;b.textContent='✎';b.title=b.ariaLabel='Edytuj: '+label;b.setAttribute('aria-haspopup','dialog');anchor.append(b);if(changed&&output){output.classList.add('summary-manual-value');output.title=(output.title?output.title+' · ':'')+'Ręcznie zmieniona wartość';}};
  const special=(key,label,value,anchor,output,options={})=>add(key,label,value,anchor,output,v=>{h.summaryEdits||={};const next=bonus(h,key)+v-value;if(next)h.summaryEdits[key]=next;else delete h.summaryEdits[key];},!!bonus(h,key),{reset:()=>{if(h.summaryEdits)delete h.summaryEdits[key];},...options});
  const stat=(key,label,value,anchor,output,resource=false)=>{special('stat:'+key,label,value,anchor,output,{resource,min:resource?0:undefined,integer:true});if(h.bonuses[key]&&output)output.classList.add('summary-manual-value');};
  for(const key of ['hp','energy','stamina','preparation','fate']){const field=document.getElementById('current-'+key),r=field?.closest('.resource');stat(key,stats[key][0],c.stats[key],r?.querySelector('.resource-top>label'),key==='fate'?document.getElementById('max-fate'):document.getElementById('max-'+key),true);}
   const stability=document.getElementById('kobold-stability');if(stability){const maximum=stability.parentElement.querySelector('input[aria-label="Maksimum: Stabilność"]');add('candleMaximum','Stabilność — maksimum',Number(maximum.value),stability.closest('.resource').querySelector('.resource-top>label'),maximum,v=>{maximum.value=v;maximum.onchange();},!!bonus(h,'candleMaximum'),{resource:true,min:0,integer:true,reset:()=>{maximum.value=10;maximum.onchange();}});}
   const gp=document.getElementById('stardustCurrent');if(gp)special('gp','Gwiezdny Pył — maksimum',WarcraftStardust.maximum(h),gp.closest('.resource').querySelector('.resource-top>label'),gp.nextElementSibling,{resource:true,min:0,integer:true});
  for(const r of h.extraResources||[]){const field=document.getElementById('extra-current-'+r.id),output=document.getElementById('extra-max-'+r.id),key='extra:'+r.id;if(!(r.maximum>0)&&!r.formula)continue;add(key,r.name+' — maksimum',r.maximum,field?.closest('.resource').querySelector('.resource-top>label'),output,v=>{h.summaryEdits||={};const correction=bonus(h,key)+v-r.maximum;if(correction)h.summaryEdits[key]=correction;else delete h.summaryEdits[key];if(!r.formula)r.maximum=v;r.current=Math.min(r.current,v);},!!bonus(h,key),{resource:true,min:0,integer:true,reset:()=>{if(!r.formula)r.maximum=Math.max(0,r.maximum-bonus(h,key));if(h.summaryEdits)delete h.summaryEdits[key];r.current=Math.min(r.current,r.maximum);}});}
  for(const [key,label,id,value]of [['armor','Pancerz','armorTotal',c.armorExact],['resist','Odporność na Magię','resistTotal',c.resist],['protection','Ochrona','protectionTotal',c.protection]]){const output=document.getElementById(id);special(key,label,value,output?.previousElementSibling,output,{min:0,integer:key!=='armor'});if((key==='armor'&&h.armor||key==='resist'&&h.resist||key==='protection'&&h.protection)&&output)output.classList.add('summary-manual-value');}
  const shield=document.getElementById('shieldTotal');add('shield','Osłona',h.shield,shield?.previousElementSibling,shield,v=>{h.shield=v;const field=document.querySelector('[data-field="shield"]');if(field)field.value=v;h.summaryEdits||={};h.summaryEdits.shield=1;},h.shield>0,{min:0,integer:true});
  const po=document.getElementById('insanityThreshold');special('threshold','Próg Obłędu',c.insanityState.threshold,document.querySelector('label[for="insanityCurrent"]'),po,{min:1,integer:true});if(h.insanityThresholdBonus)po?.classList.add('summary-manual-value');
  const rows=[...document.querySelectorAll('#derived>.stat')];
  for(const row of rows){const label=row.querySelector('.stat-top>span')?.textContent,anchor=row.querySelector('.summary-move-controls'),output=row.querySelector('.stat-top>b');if(!label)continue;
   const key=Object.keys(stats).find(k=>stats[k][0]===label);if(key&&!['melee','ranged'].includes(key)){stat(key,label,c.stats[key],anchor,output);continue;}
   if(label==='Obrażenia krytyczne'){special('critical',label,c.critical,anchor,output,{min:0});continue;}if(label==='Próg śmierci'){special('death',label,c.death,anchor,output,{integer:true});continue;}if(label==='Blok tarczą'){special('block',label,c.handTotals.block,anchor,output,{min:0});continue;}
   const damage=label.startsWith('Obrażenia ');let attack;if(label==='Atak podstawowy'||label==='Obrażenia ataku podstawowego')attack=c.attacks.basic;else if(label==='Strzał podstawowy'||label==='Obrażenia strzału')attack=c.attacks.ranged[0];else attack=[...c.attacks.melee,...c.attacks.ranged].find(a=>label.endsWith(' · '+a.name));if(!attack)continue;
   const attackEdit=attackKey(attack,damage?'damage':'chance');if(damage)add(attackEdit,label,attack.damage,anchor,output,v=>{h.summaryEdits||={};h.summaryEdits[attackEdit]=v;},!!h.summaryEdits?.[attackEdit],{damage:true,reset:()=>{if(h.summaryEdits)delete h.summaryEdits[attackEdit];}});else special(attackEdit,label,attack.chance,anchor,output,{integer:true});
  }
  const turnOut=document.getElementById('turnBudgetMax');if(turnOut)special('turns','Ilość tur w turze',WarcraftTurnBudget.state(h).maxHalves/2,turnOut.closest('.stat')?.querySelector('.summary-move-controls')||turnOut.closest('.stat-top')||turnOut.parentElement,turnOut,{min:0});
   const reactions=document.getElementById('reactionTotal');special('reactions','Dostępne Reakcje',c.reactionState.total,document.querySelector('#availableReactions .summary-move-controls')||document.querySelector('#availableReactions .stat-top>span'),reactions,{min:0,integer:true});
   document.querySelectorAll('#racialResources > label').forEach(old=>{
    const input=old.querySelector('input[type=number]');if(!input)return;
    const card=document.createElement('div'),top=document.createElement('div'),label=document.createElement('label'),values=document.createElement('div'),maximum=document.createElement('b');
    card.className='resource';for(const [key,value]of Object.entries(old.dataset))card.dataset[key]=value;
    top.className='resource-top';label.textContent=old.firstChild.textContent.trim();input.setAttribute('aria-label','Bieżące: '+label.textContent);maximum.textContent=input.max;
    values.append(input,document.createTextNode(' / '),maximum);top.append(label,values);card.append(top);old.replaceWith(card);
   });
   // Keep existing field IDs and update hooks, but expose maximum editing only through pencils.
   document.querySelectorAll('#max-fate,input[id^="extra-max-"],#kobold-stability + input,.resource-top input[aria-label="Maksimum: Stabilność"]').forEach(field=>{
    field.hidden=true;field.tabIndex=-1;
    let value=field.nextElementSibling;if(!value?.classList.contains('resource-maximum-value')){value=document.createElement('b');value.className='resource-maximum-value';field.after(value);}
    value.textContent=field.value;value.classList.toggle('summary-manual-value',field.classList.contains('summary-manual-value'));
   });
 }
 return {validate,bonus,apply,init,decorate};
})();
