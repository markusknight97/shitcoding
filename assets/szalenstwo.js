'use strict';
const WarcraftInsanity=(()=>{
  function state(h,c){const bonuses=[],immunities=[],add=(name,amount,page)=>bonuses.push({name,amount,page}),soldier=h.className==='Wojownik'&&h.path==='Żołnierz Upadłych',undeadChoice=WarcraftPosthumous.has(h,'soldier'),boundaryChoice=soldier&&WarcraftPaths.chosen(h,19,'Granica Poczytalności',h.insanityBoundaryChoice),avatarChoice=soldier&&WarcraftPaths.chosen(h,22,'Awatar Potępienia',h.insanityAvatarChoice),undead=WarcraftPosthumous.mind(h);
   if(undead)add('Przegniły Umysł',25,h.race==='Vrykule'?46:undeadChoice?67:33);
  if(h.race==='Aqir')add('Dzieci Pustki',25,38);
  if(h.className==='Druid'&&h.path==='Kaznodzieja Xaviusa'&&h.level>=22)add('Szczyt zła',25,136);
  if(h.insanityMutation)add('Zdegenerowany Umysł',50,506);
   if(avatarChoice&&h.insanityAvatarBonus)add('Awatar Potępienia — zgromadzony bonus',Math.max(0,Math.min(25,Math.floor(h.insanityAvatarBonus))),67);
  const owned=WarcraftAbilities.state(h,c).owned;
  for(const id of owned){const a=WarcraftAbilities.byId[id];if(!a?.kind.includes('pasywna'))continue;for(const part of WarcraftAbilityEffects.parts(a.text)){if(!WarcraftAbilityEffects.status(h,id,part.advance).active)continue;const text=part.text.replace(/\s+/g,' ');for(const match of text.matchAll(/(?:podnosi|zwiększa)\s+(?:wartość\s+)?(?:Próg|Progu) Obłędu(?:\s*\[PO\])?\s+o\s+(\d+)/gi))add(a.name,Number(match[1]),a.page);}if(a.name==='Granica Poczytalności')immunities.push({name:a.name,page:a.page});}
  for(const level of WarcraftTalents.levels){const t=WarcraftTalents.selected(h,level);if(!t)continue;for(const m of t.text.matchAll(/(?:podnosi|zwiększa)\s+(?:wartość\s+)?(?:Próg|Progu) Obłędu\s+o\s+(\d+)/gi))add(t.name,Number(m[1]),t.page);}
  const exceptions=[['Kapłan','Kultysta Przedwiecznych Bogów',16,102],['Druid','Druid Koszmaru',18,132],['Szaman','Mroczny Szaman',13,140],['Czarnoksiężnik','Czarownik Pustki',14,157]];
  for(const [className,path,level,page]of exceptions)if(h.className===className&&h.path===path&&h.level>=level)immunities.push({name:path+' — '+(path==='Mroczny Szaman'?'Dziwna Poczytalność':'Skraj Poczytalności'),page});
   if(boundaryChoice)immunities.push({name:'Granica Poczytalności — Żołnierz Upadłych',page:67});
   if(h.insanityThresholdBonus)add(h.insanityThresholdSource||'Inne bonusy do Progu Obłędu',h.insanityThresholdBonus,null);
   if(h.summaryEdits?.threshold)add('Ręczna korekta na karcie',h.summaryEdits.threshold,null);
  const threshold=Math.max(1,Math.floor(100+bonuses.reduce((s,b)=>s+b.amount,0))),current=Math.max(0,Math.floor(h.insanity||0)),excess=Math.max(0,current-threshold),active=current>=threshold&&!immunities.length;
   return {threshold,current,excess,active,penalty:active?5+excess:0,bonuses,immunities,soldier,undeadChoice,boundaryChoice,avatarChoice};
 }
 function apply(c,state){const penalty=state.penalty;if(!penalty){c.insanityState=state;c.actionPenalty=0;c.effectiveUm=c.um;return c;}
  for(const attack of new Set([c.attacks.basic,...c.attacks.melee,...c.attacks.ranged]))if(Number.isFinite(attack.chance)){attack.chance-=penalty;attack.formula+=' − '+penalty+' Obłęd';}
  c.stats.melee=c.attacks.basic.chance;c.stats.ranged=c.attacks.ranged[0]?.chance??null;c.stats.courage-=penalty;
  for(const chance of Object.values(c.skillChances))if(Number.isFinite(chance.chance))chance.chance-=penalty;
  if(c.handTotals.block>0){c.handTotals.blockBase=c.handTotals.block;c.handTotals.block-=penalty;}
  c.insanityState=state;c.actionPenalty=penalty;c.effectiveUm=c.um-penalty;return c;
 }
 return {state,apply};
})();
