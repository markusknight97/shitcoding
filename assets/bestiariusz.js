'use strict';
// Statblocki końcowego Bestiariusza 10.1.0. Bez skalowania do Cech bohatera.
const WarcraftBestiary=(()=>{
 const attrs=['WS','BS','STR','AGY','STA','PER','INT','SPT','CHA'];
 const tiers=['pospolitego','awanturniczego','rycerskiego','bohaterskiego','epickiego','legendarnego','boskiego'];
 const names=['Pospolity','Awanturniczy','Rycerski','Bohaterski','Epicki','Legendarny','Boski'];
 const pages=BOOK.pages.filter(p=>p.number>=557),text=pages.map(p=>p.text).join('\n');
 const starts=[...text.matchAll(/^([^\n]+)\nŻycie:/gm)],catalog=[];
 const slug=s=>WarcraftAbilities.norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const pageAt=index=>{let offset=0;for(const p of pages){if(index<offset+p.text.length+1)return p.number;offset+=p.text.length+1;}return pages.at(-1).number;};
 for(const m of starts){const before=text.slice(0,m.index),chapter=[...before.matchAll(/^ROZDZIAŁ [IVX]+: ([^\n]+)/gm)].at(-1)?.[1]||'',heading=[...before.matchAll(/^\d+\. [^\n]*poziomu (\S+)/gm)].at(-1)?.[1],circle=tiers.indexOf(heading)+1;
  const start=m.index+m[1].length+1,tail=text.slice(start),end=tail.match(/WS BS STR AGY STA PER INT SPT CHA\s*\n[^\n]+/);if(!end||!circle)throw Error('Niepełny statblock Bestiariusza: '+m[1]);
  let body=tail.slice(0,end.index+end[0].length).trim();const page=pageAt(m.index),category=page<564?'beast':page<570?'undead':page<572?'elemental':'construct';
  const rulesPage=category==='undead'?564:category==='elemental'?570:category==='construct'?572:null;
  const rules=rulesPage?BOOK.pages.find(p=>p.number===rulesPage).text.split(/Zdolności należne wszystkim [^:]+:/)[1]?.trim()||'':'';
  if(rules)body=body.replace('WS BS STR AGY STA PER INT SPT CHA','Zasady rodzaju istoty (str. '+rulesPage+'):\n'+rules+'\nWS BS STR AGY STA PER INT SPT CHA');
  catalog.push({id:'bestiary-'+slug(m[1]),name:m[1].trim(),text:body,page,bestiary:{category,chapter,circle,circleName:names[circle-1]}});
 }
 const line=(text,label)=>text.match(new RegExp('^'+label+':\\s*([^\\n]+)','im'))?.[1]||'';
 const numeric=(text,label)=>Number(line(text,label).match(/^\d+/)?.[0]||0);
 function profile(t){const s=t.text,stats={hp:numeric(s,'Życie'),energy:numeric(s,'Energia'),stamina:numeric(s,'Kondycja'),armor:numeric(s,'Pancerz'),resist:numeric(s,'Odporność na Magię'),crit:numeric(s,'Szansa na trafienie krytyczne'),chance:0,reactions:0,move:0,charge:0,run:0},skills={},notes=[];
  const movement=line(s,'Zasięg Ruchu'),moves=movement.split(/[|[]/)[0].trim().split('/');[stats.move,stats.charge,stats.run]=moves.map(v=>Number(v)||0);if(movement.includes('|'))notes.push('Ruchy zależne od środowiska: '+movement+'. Wartości główne dotyczą pierwszego wariantu.');
  const reactions=s.match(/^Reakcje Unik Parada Koncentracja\s*\n(\d+)x\s+([^\n]+)/m);if(reactions){stats.reactions=Number(reactions[1]);['dodge','parry','concentration'].forEach((key,i)=>{const v=reactions[2].split(/\s+/)[i];skills[key]=v==='-'?'—':Number(v.replace('%',''));});}
  const defenses=s.match(/^Wytrzymałość Spostrzegawczość Ukrycie Odwaga\s*\n([^\n]+)/m);if(defenses)['endurance','perception','stealth','courage'].forEach((key,i)=>{const v=defenses[1].trim().split(/\s+/)[i];skills[key]=v==='-'?'—':Number(v.replace('%',''));});
  // Przepisujemy dodatkowe szanse podane wprost, nie wyliczamy brakujących z rang NPC.
  for(const skill of WarcraftSkills.definitions){const label=skill.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+'),match=s.match(new RegExp(label+'\\s*\\([1-5]\\)\\s*\\[(\\d+)%\\]','i'));if(match&&!Object.hasOwn(skills,skill.id))skills[skill.id]=Number(match[1]);}
  const attacks=[...s.matchAll(/^Atak[i]? podstawowy\s*\([^)]*\)\s*:\s*([^\n]+)/gm)],shot=s.match(/^Strzał podstawowy\s*\([^)]*\)\s*:\s*([^\n]+)/m);
  const attackParts=raw=>({damage:raw.match(/^([\ddD+\s−-]+?)(?=\s+(?:obraże|obraze)|\s*\()/)?.[1]?.trim()||'',chance:Number(raw.match(/\((\d+)%/)?.[1]||0)});
  const primary=attackParts(attacks[0]?.[1]||''),ranged=attackParts(shot?.[1]||'');stats.chance=primary.chance;if(shot)stats.rangedChance=ranged.chance;
  for(const attack of attacks)notes.push(attack[0]);if(shot)notes.push(shot[0]);notes.push('Bonus Szarży: '+line(s,'Bonus Szarży')+'. Warunki, odporności i zdolności istoty rozlicz według statblocku.');if(t.bestiary.category==='beast'&&!line(s,'Kondycja'))notes.push('Statblock nie podaje puli Kondycji — jeśli jest potrzebna, uzupełnij ją z MG w edytorze istoty.');
  const row=s.match(/WS BS STR AGY STA PER INT SPT CHA\s*\n([^\n]+)/)[1].trim().split(/\s+/),attributes=Object.fromEntries(attrs.map((k,i)=>[k,Number(row[i])||0]));
  return {stats,attributes,skills,damage:primary.damage,rangedDamage:ranged.damage,notes};
 }
 const beasts=circle=>catalog.filter(t=>t.bestiary.category==='beast'&&t.bestiary.circle===circle);
 const label=t=>t.name+(t.bestiary?' — Bestiariusz, KW '+t.bestiary.circle+' ('+t.bestiary.circleName+')':'');
 return {catalog,profile,beasts,label};
})();
