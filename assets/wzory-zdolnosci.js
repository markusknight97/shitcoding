'use strict';
// Parser wyłącznie arytmetyki. Nie wykonuje tekstu podręcznika jako kodu.
const WarcraftAbilityFormulas=(()=>{
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const quote=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 // Podręcznik pisze umiejętności także z „i” zamiast „&” (np. „Odgrywanie i Występy”, str. 68); alias oblicza to samo co nazwa kanoniczna.
 const skillNames=WarcraftSkills.definitions.filter(d=>d.group!=='advanced').map(d=>d.name),skillAliases=skillNames.map(n=>/&/.test(n)?n.replace(/\s*&\s*/g,' i '):null).filter(Boolean);
 const names=['STA','SPT','STR','INT','AGY','PER','CHA','WS','BS','UM','BUM','MBB','MBS','SM','Pancerz','Odwaga','poziomu','poziom',...skillNames,...skillAliases].sort((a,b)=>b.length-a.length);
 const variable='(?:'+names.map(quote).join('|')+')(?![\\p{L}\\p{N}_])';
 const atom='(?:\\d*d\\d+|\\d+(?:[.,]\\d+)?|'+variable+')';
 const token='(?:'+atom+'|[+\\-−–*/×()]|\\bx\\b)';
 const segments=new RegExp('(?<![\\p{L}\\p{N}_])'+token+'(?:[ \\t]*'+token+')*','giu');
 const varRes=names.map(v=>new RegExp('(?:^|[^\\p{L}\\p{N}])'+quote(v)+'(?:$|[^\\p{L}\\p{N}])','u'));
  let context=()=>null;
  const certainChance=text=>String(text).replace(/(Szansa:[ \t]*)(pewn(?:e|a|y|ą))(?![\p{L}])(?:[ \t]*[+−-][ \t]*[^\n;\])]+)?/giu,(_,label,chance)=>label+chance);
 function values(h,c){const v={...c.a,UM:c.um,BUM:c.bum,MBB:c.skillState.skills.mbb.rank*10,MBS:c.skillState.skills.mbs.rank*10,SM:WARCRAFT_BALANCE.magic.rankBonuses[c.skillState.skills.magic.rank]+h.sm,Pancerz:c.armorExact,Odwaga:c.stats.courage,poziom:h.level,poziomu:h.level};for(const d of WarcraftSkills.definitions)if(d.group!=='advanced'){const chance=c.skillChances[d.id]?.chance;v[d.name]=chance;if(/&/.test(d.name))v[d.name.replace(/\s*&\s*/g,' i ')]=chance;}return new Map(Object.entries(v).map(([k,v])=>[k.toLocaleLowerCase('pl'),v]));}
 function evaluate(source,h,c){
   const vars=values(h,c),tokens=[],used=new Map();let offset=0;
  const lexer=new RegExp(token,'iyu');
  while(offset<source.length){if(/\s/.test(source[offset])){offset++;continue;}lexer.lastIndex=offset;const m=lexer.exec(source);if(!m)throw Error('Nieznana część wzoru');offset=lexer.lastIndex;const raw=m[0],lower=raw.toLocaleLowerCase('pl');
   if(vars.has(lower)){const value=vars.get(lower);if(!Number.isFinite(value))throw Error('Brak wartości');tokens.push({kind:'value',value});used.set(raw,value);}
   else if(/^\d*d\d+$/i.test(raw)){const [count,sides]=lower.split('d');tokens.push({kind:'dice',count:Number(count||1),sides:Number(sides)});}
   else if(/^\d/.test(raw))tokens.push({kind:'value',value:Number(raw.replace(',','.'))});
   else tokens.push({kind:raw.replace(/[−–]/g,'-').replace(/[×x]/g,'*')});
  }
  let position=0;const scalar=n=>({constant:n,dice:new Map()});
  function add(a,b,sign){const out={constant:a.constant+sign*b.constant,dice:new Map(a.dice)};for(const [side,count]of b.dice)out.dice.set(side,(out.dice.get(side)||0)+sign*count);return out;}
  function scale(a,n){return {constant:a.constant*n,dice:new Map([...a.dice].map(([s,v])=>[s,v*n]))};}
  function primary(){const t=tokens[position++];if(!t)throw Error('Niepełny wzór');if(t.kind==='+')return primary();if(t.kind==='-')return scale(primary(),-1);if(t.kind==='('){const v=expression();if(tokens[position++]?.kind!==')')throw Error('Nawias');return v;}if(t.kind==='value')return scalar(t.value);if(t.kind==='dice')return {constant:0,dice:new Map([[t.sides,t.count]])};throw Error('Nieprawidłowy składnik');}
  function product(){let a=primary();while(position<tokens.length){const next=tokens[position].kind,implicit=['value','dice','('].includes(next);if(!implicit&&next!=='*'&&next!=='/')break;if(implicit&&a.dice.size&&next==='value')throw Error('Niejednoznaczny zapis po kości');if(!implicit)position++;const b=primary();if(next==='/'&&!implicit){if(b.dice.size||b.constant===0)throw Error('Nieznany dzielnik');a=scale(a,1/b.constant);}else{if(a.dice.size&&b.dice.size)throw Error('Iloczyn rzutów');a=a.dice.size?scale(a,b.constant):scale(b,a.constant);}}return a;}
  function expression(){let a=product();while(['+','-'].includes(tokens[position]?.kind)){const sign=tokens[position++].kind==='+'?1:-1;a=add(a,product(),sign);}return a;}
   const result=expression();if(position!==tokens.length||!Number.isFinite(result.constant))throw Error('Nieobsługiwany wzór');
  for(const count of result.dice.values())if(!Number.isFinite(count)||count<0)throw Error('Nieprawidłowa liczba kości');
  return {...result,used};
 }
  function render(text,h,c){text=certainChance(text);if(!h||!c){const current=context();if(current){h=current.h;c=current.c;}}if(!h||!c)return esc(text);
   // Przywróć surowe szanse umiejętności przed obliczeniem wzoru zdolności:
   // globalną karę odejmujemy raz, według rodzaju tej zdolności, nie jej składnika.
   const globalPenalty=c.globalChancePenalty??c.globalActionPenalty??0;
   c={...c,stats:{...c.stats,courage:c.stats.courage+(c.globalReactionPenalty||0)},skillChances:Object.fromEntries(Object.entries(c.skillChances).map(([id,s])=>[id,{...s,chance:Number.isFinite(s.chance)?s.chance+(['parry','dodge'].includes(id)?c.globalReactionPenalty||0:c.globalActionPenalty||0):s.chance}]))};
   if(globalPenalty)text=String(text).replace(/(Szansa:[ \t]*)([^\n]+)/gi,(line,label,value)=>/pewn/i.test(value)?line:label+'('+value+') '+(globalPenalty<0?'+':'-')+' '+Math.abs(globalPenalty));
  // Cudzysłowy podręcznika nie są częścią obliczeń: „Odgrywanie i Występy”+10 (str. 68) oraz „Szansa: „Odgrywanie i Występy””.
  const unquote=pattern=>String(text).replace(pattern,'$1'),before='Szansa\\s*:\\s*',V=names.map(quote).join('|');
  text=unquote(new RegExp('[„"]\\s*('+V+')\\s*[”"]\\s*(?=[+\\-−–]\\s*\\d)','g'));
  text=unquote(new RegExp('(?<='+before+')[„"]\\s*('+V+')\\s*[”"]','giu'));
  return String(text).split('\n').map(line=>{
   if(/Wymagania|wymaga(?:ny|na|ne|sz|ją)|>=|>\/=|≥/iu.test(line))return esc(line);
   let html='',last=0;segments.lastIndex=0;
   for(const match of line.matchAll(segments)){let original=match[0],prefix='',suffix='';
    // Zewnętrzne nawiasy i znaki interpunkcyjne nie są częścią działania.
    while(original.startsWith(')')){prefix+=')';original=original.slice(1).trimStart();}
    while(original.endsWith('(')){suffix='('+suffix;original=original.slice(0,-1).trimEnd();}
    while((original.match(/\)/g)||[]).length>(original.match(/\(/g)||[]).length&&original.endsWith(')')){suffix=')'+suffix;original=original.slice(0,-1).trimEnd();}
    const before=line.slice(0,match.index),after=line.slice(match.index+match[0].length),hasOperation=/[+\-−–*/×x]/.test(original),chance=/Szansa\s*:\s*$/i.test(before);
    html+=esc(line.slice(last,match.index));last=match.index+match[0].length;
    if(!hasOperation&&!chance||/^\s*(?:celu|wroga|przeciwnika|ofiary|rzucającego|towarzysza|potwora|bestii|kompana|sukcesu|sukcesów|umiejętności)\b/iu.test(after)||/\blub\b/i.test(line)&&/[()]/.test(match[0])){html+=esc(match[0]);continue;}
     // Samotna liczba/ułamek poza kontekstem szansy (bez zmiennej i bez kości) nie jest wzorem do obliczenia.
     if(!chance&&!/\bd\d+/i.test(original)&&!varRes.some(re=>re.test(original))){html+=esc(match[0]);continue;}
     try{const schisma=chance?(c.schismaPenalty||0):0,penalty=chance?((c.actionPenalty||0)+schisma):0,undo=penalty+(chance&&c.mageHypothermiaApplied?(c.mageHypothermiaPenalty||0):0),context=undo?{...c,stats:{...c.stats,courage:c.stats.courage+undo},skillChances:Object.fromEntries(Object.entries(c.skillChances).map(([id,s])=>[id,{...s,chance:Number.isFinite(s.chance)?s.chance+undo:s.chance}]))}:c,result=chance&&/^[-+]?\d+(?:[.,]\d+)?$/.test(original)?{constant:Number(original.replace(',','.')),dice:new Map(),used:new Map()}:evaluate(original,h,context);result.constant-=penalty;const rounded=Math.floor(result.constant+1e-9),tooltip=original+' · '+[...result.used].map(([k,v])=>k+' = '+v).join(', ')+(c.actionPenalty?' · Obłęd: −'+c.actionPenalty:'')+(schisma?' · Schizma (str. 298): −'+schisma+' za wykonane wcześniej akcje (tylko zdolności z ksiąg; nie dotyczy darmowych oraz przedmiotów, ścieżki i rasy)':'')+' · wynik zaokrąglony w dół',highlight=n=>`<strong class="ability-formula-result" tabindex="0" title="${esc(tooltip)}" data-formula="${esc(original)}">${esc(n)}</strong>`;
     const dice=[...result.dice].filter(([,count])=>count>0).map(([side,count])=>{const n=Math.floor(count+1e-9),computedCount=new RegExp('\\)\\s*d'+side+'\\b','i').test(original);return (Number.isInteger(count)&&!computedCount?String(n):highlight(n))+'d'+side;});
     let calculated=dice.join(' + ');if(!dice.length)calculated=highlight(rounded);else if(rounded!==0)calculated+=(rounded<0?' − ':' + ')+highlight(Math.abs(rounded));else calculated+=' + '+highlight(0);
     html+=esc(prefix)+calculated+esc(suffix);
    }catch(e){html+=esc(match[0]);}
   }
   return html+esc(line.slice(last));
  }).join('\n');
 }
 return {evaluate,render,certainChance,setContext:provider=>{context=provider;}};
})();
