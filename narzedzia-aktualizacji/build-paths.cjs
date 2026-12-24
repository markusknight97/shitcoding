'use strict';
// Deterministyczny katalog z lokalnego BOOK. Nie wykonuje tekstu zasad jako kodu.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {assetFile}=require('../narzedzia-pages/sciezki.cjs');
const root=path.resolve(__dirname,'..'),context={};vm.createContext(context);
for(const [file,symbol]of [['podrecznik.js','BOOK'],['sciezki.js','CLASS_PATHS']])vm.runInContext(fs.readFileSync(assetFile(root,file),'utf8')+';this.'+symbol+'='+symbol,context);
const clean=s=>s.replace(/\s+/g,' ').trim();
const paths=Object.entries(context.CLASS_PATHS).flatMap(([className,entries])=>entries.map(p=>({...p,className}))).sort((a,b)=>a.page-b.page);
const catalog={};
for(let i=0;i<paths.length;i++){
 const p=paths[i],next=paths[i+1],pages=context.BOOK.pages.filter(x=>x.number>=p.page&&x.number<(next?.page||182));
 let text=pages.map(x=>x.text).join('\n');const start=text.split('\n').findIndex(line=>clean(line)===p.name);text=text.split('\n').slice(Math.max(0,start)+1).join('\n').replace(/\nŚCIEŻKI[^\n]*$/,'');
 if(p.name==='Służebnik Legionu')text=text.replace('\nPrzewrotność Kil’jaedena','\nPoziom 16: Przewrotność Kil’jaedena');
 const headers=[...text.matchAll(/^Poziom[ \t]+(\d+)[ \t]*:?/gim)],milestones=[];
 for(let j=0;j<headers.length;j++){
  const header=headers[j],body=text.slice(header.index+header[0].length,headers[j+1]?.index??text.length),marker=/^/m.test(body)?'':'[•▪]',marks=[...body.matchAll(new RegExp('^'+marker+'\\s*','gm'))],intro=clean(body.slice(0,marks[0]?.index??body.length));
  const count=intro.match(/Wybierz\s+(\d+|jedno|jedną|jednego)/i),conditional=/Otrzymujesz 1 z poniższych/i.test(intro);
  const perks=marks.map((m,k)=>{const raw=body.slice(m.index+m[0].length,marks[k+1]?.index??body.length),text=clean(raw).replace(/\s*$/,''),split=text.match(/^(.{1,150}?)\s*[–—]\s*|^(.{1,150}?)\s+-\s+/),name=split?clean(split[1]||split[2]):text.length<=140?text:clean(raw.split('\n').filter(Boolean)[0]);return {id:'p'+p.page+'-l'+header[1]+'-'+j+'-'+k,name,text};});
  milestones.push({id:'l'+header[1]+'-'+j,level:Number(header[1]),intro,choose:count?(Number(count[1])||1):/Wybierz/i.test(intro)?1:0,conditional,perks});
 }
 const entry={...p,intro:clean(text.slice(0,headers[0]?.index??text.length)),milestones};
 if(p.name==='Przedsiębiorca'){const m=milestones.find(m=>m.level===9);m.choose=1;m.fixed=[m.perks[0].id];}
 if(p.name==='Służebnik Legionu'){entry.branches=['Potęga Archimonda','Przewrotność Kil’jaedena'];let branch=0;for(const m of milestones){if(m.level===16&&m.intro.includes('Przewrotność'))branch=1;if(m.level>=16){m.branch=entry.branches[branch];m.choose=0;}}}
 catalog[p.className+'|'+p.name]=entry;
}
const output="'use strict';\n// Wygenerowano z Warcraft v10.1.0 przez build-paths.cjs. Pełne opisy, bez wnioskowania o mechanice.\nconst PATH_DATA = "+JSON.stringify(catalog,null,1)+';\n';
fs.writeFileSync(path.join(root,'dane-sciezek.js'),output);
console.log(Object.keys(catalog).length+' ścieżek, '+Object.values(catalog).reduce((n,p)=>n+p.milestones.length,0)+' progów poziomów');
module.exports=catalog;
