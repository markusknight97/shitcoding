'use strict';
// Postęp tylko z jawnych zdarzeń; render i przeliczenia nigdy go nie zwiększają.
const WarcraftTalentTasks=(()=>{
 const ids=new Set(Object.values(WarcraftTalents.catalogs).flatMap(g=>Object.values(g).flat()).filter(t=>/Zadanie\s*\(/.test(t.text)).map(t=>t.id));
 const safe=v=>Number.isFinite(v)?Math.max(0,Math.min(1000000,Math.floor(v))):0;
 function validate(raw){const out={};for(const id of ids)if(raw?.[id]&&typeof raw[id]==='object')out[id]={done:raw[id].done===true,count:safe(raw[id].count)};return out;}
 function state(h,t){const saved=h.talentTasks?.[t.id],owned=new Set([...(h.abilityState?.purchases||[]),...(h.restrictedPU?.purchases||[]).map(p=>p.ability)]);let automatic=false,progress='';
  if(t.id==='Łotr:5:2'){automatic=(saved?.count||0)>=10;progress=Math.min(10,saved?.count||0)+' / 10 wypitych mikstur alchemicznych';}
  if(t.id==='Czarnoksiężnik:5:1'){const required=['warlock-demons:1:przywolanie-impow','warlock-demons:2:demoniczna-sila','warlock-demons:2:imp-lozja'];automatic=required.every(id=>owned.has(id));progress=required.filter(id=>owned.has(id)).length+' / 3 wykupionych zdolności';}
  return {done:saved?.done===true||automatic,manual:saved?.done===true,automatic,progress};
 }
 function done(h,id){const t=Object.values(WarcraftTalents.catalogs).flatMap(g=>Object.values(g).flat()).find(t=>t.id===id);return !!t&&state(h,t).done;}
 function markup(h,t){if(!ids.has(t.id))return '';const s=state(h,t);return '<div class="talent-task"><label><input type="checkbox" data-talent-task="'+t.id+'"'+(s.manual?' checked':'')+'> Zadanie ukończone — potwierdzenie ręczne</label><small class="'+(s.done?'ability-effect-change':'muted')+'">'+(s.progress?s.progress+' · ':'')+(s.automatic?'Ukończone automatycznie':s.done?'Nagroda odblokowana':'Nagroda jeszcze niedostępna')+'</small></div>';}
 function potion(item){return item?.type==='consumable'&&(item.alchemyPotion===true||/Masa jednej mikstury: 0,25 j\./.test(item.effects||'')&&/^(?:Mniejsza |Większa )?Mikstura (?:Lecz|Lecze|Energii)/i.test(item.name));}
 function drink(h,id){const item=h.inventory?.find(i=>i.id===id);if(!potion(item)||!(item.quantity>0))return {ok:false,note:'Brak mikstury do wypicia.'};
  const reward=WarcraftTalents.selected(h,5)?.id==='Łotr:5:2'&&done(h,'Łotr:5:2');item.quantity--;
  if(WarcraftTalents.selected(h,5)?.id==='Łotr:5:2'){h.talentTasks||={};const t=h.talentTasks['Łotr:5:2']||={done:false,count:0};t.count=Math.min(10,t.count+1);}
  return {ok:true,note:'Wypito „'+item.name+'” (−1 szt.). '+(reward?'Częsty Konsument: przywrócone Życie i Energia +50%. ':'')+'Efekt i wynik rzutu mikstury wpisz ręcznie; parametry alchemika nie są parametrami pijącego.'};
 }
 function restriction(a,h){if(a.sourceTag!=='Talent')return '';const t=WarcraftTalents.levels.map(l=>WarcraftTalents.selected(h,l)).find(t=>t?.name===a.name);return t&&ids.has(t.id)&&!state(h,t).done?'Najpierw ukończ zadanie talentu „'+t.name+'”.':'';}
 return {validate,state,done,markup,potion,drink,restriction};
})();
