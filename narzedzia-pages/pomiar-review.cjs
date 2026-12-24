'use strict';
// Lokalny pomiar A/B. Nie modyfikuje aplikacji, prawdziwych zapisów ani wydania.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os');
const {createHash}=require('node:crypto'),zlib=require('node:zlib');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const root=path.resolve(__dirname,'..'),temp=path.join(root,'.tmp/testy');
fs.mkdirSync(temp,{recursive:true});for(const key of ['TEMP','TMP','TMPDIR'])process.env[key]=temp;
const after=new Map(),before=new Map(),provenance={};
for(const name of fs.readdirSync(path.join(root,'assets')))if(fs.statSync(path.join(root,'assets',name)).isFile())after.set('assets/'+name,fs.readFileSync(path.join(root,'assets',name)));
after.set('index.html',fs.readFileSync(path.join(root,'index.html')));
for(const [name,body]of after)before.set(name,body);
function archived(folder,names){for(const name of names){const file='.tmp/'+folder+'/'+name;before.set('assets/'+name,fs.readFileSync(path.join(root,file)));provenance['assets/'+name]={kind:'archive',file};}}
archived('review-ekwipunku-przed',['ekwipunek.js','bagaz.js','handel.js','zdolnosci.js','druid.js']);
archived('review-sciezek-przed',['rycerz.js','gladiator.js','berserker.js','bronie.js','mechanika-sciezek.js','efekty-zdolnosci.js']);
archived('review-pule-przed',['pule-ksiag.js','talenty.js','limity-dzienne.js']);
archived('review-towarzysze-przed',['towarzysze.js']);
function edit(name,from,to){
 const key=name==='index.html'?name:'assets/'+name,source=before.get(key).toString('utf8');
 const next=source.replace(from,to);if(next===source)throw Error('Nie można odtworzyć '+name);
 before.set(key,Buffer.from(next));provenance[key]={...provenance[key],kind:'reconstructed'};
}
edit('zdolnosci.js',/^[ \t]*\/\/ Katalog jest już po korektach[\s\S]*?(?=^[ \t]*function validate\(raw\))/m,
 "  function startingGroups(h){return (starts[h.className]||[]).map(names=>names.map(name=>data.abilities.find(a=>a.className===h.className&&norm(a.name)===norm(name))).filter(Boolean));}\n");
provenance['assets/druid.js'].kind='reconstructed'; // Kopia z poprzedniej partii odtworzyła usunięty odczyt state.
edit('rasy.js','WarcraftBerserker.gain(h,c,amount);','const before=Number(h.current.energy)||0;WarcraftBerserker.gain(h,c,amount);');
for(const file of ['czarnoksieznik.js','kaplan-mnich-ksiegi.js'])edit(file,'const A=WarcraftAbilities;','const A=WarcraftAbilities,E=WarcraftAbilityEffects;');
edit('czarnoksieznik-decyzje.js','function shieldAdd(',"const shieldTrackActive=h=>{const v=get(h,'warlock:shield');return !!v&&timeActive(h,'warlock:shield');};\n function shieldAdd(");
edit('czarnoksieznik-decyzje.js','async function randomResults(a,h,c,result){','async function randomResults(a,h,c,result){\n   const options=[];');
edit('kleryk-kuzni.js','const t=chargeTargets(h).find(t=>t.key===key&&t.name===name);if(!t)return false;','const t=chargeTargets(h).find(t=>t.key===key&&t.name===name),target=t;if(!t)return false;');
edit('panteon-konstelar.js','const talent=id=>',"const n=v=>Number.isFinite(v)?Math.max(0,Math.min(1000000,Math.floor(v))):0;\n const talent=id=>");
edit('rasy-zgloszenia.js',"values=document.createElement('div'),input=old.querySelector", "values=document.createElement('div'),maximum=document.createElement('b'),input=old.querySelector");
edit('wojownik-zdolnosci.js','const slot=choice.slots?.[0];','const w=weapons(h),slot=choice.slots?.[0];');
edit('uplyw-czasu.js',/(const elapsed=[^\n]+):0;/,"$1:0,healing=activeEffects(h).some(e=>e.key.endsWith('dzika-regeneracja'))||h.castingTurns?.uses?.['state:wild-renewal'];");
edit('index.html',/^.*<script defer src="wojownik-sciezki-wspolne.js"><\/script>\r?\n/m,'');
before.delete('assets/wojownik-sciezki-wspolne.js');provenance['assets/wojownik-sciezki-wspolne.js']={kind:'added'};
const sha=body=>createHash('sha256').update(body).digest('hex');
function metrics(files,names){
 const bodies=names.filter(n=>files.has(n)).map(n=>files.get(n)),bytes=bodies.reduce((s,b)=>s+b.length,0);
 return {files:bodies.length,bytes,lines:bodies.reduce((s,b)=>s+(b.length?b.toString('utf8').split(/\r?\n/).length-(b.at(-1)===10?1:0):0),0),gzipBytes:bodies.reduce((s,b)=>s+zlib.gzipSync(b,{level:9}).length,0)};
}
const loaded=[...after.get('index.html').toString().matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>'assets/'+m[1]);
const changed=[...new Set([...before.keys(),...after.keys()])].filter(n=>!before.get(n)?.equals(after.get(n)));
const generated=/^assets\/(?:dane-|podrecznik\.js$|formatowanie\.js$|sciezki\.js$|opisy\.js$)/;
const logic=loaded.filter(n=>!generated.test(n));
const report={date:new Date().toISOString(),environment:{node:process.version,os:os.type()+' '+os.release(),cpu:os.cpus()[0]?.model,logicalCpus:os.cpus().length},baseline:{scope:'Stan przed pierwszą partią review, nie przed implementacją ścieżek; złożony z kopii etapów i jawnej rekonstrukcji drobnych usunięć.',provenance},size:{loadedJS:{before:metrics(before,loaded),after:metrics(after,loaded)},logicJS:{before:metrics(before,logic),after:metrics(after,logic)},entryAndAssets:{before:metrics(before,[...before.keys()]),after:metrics(after,[...after.keys()])},changed:{before:metrics(before,changed),after:metrics(after,changed)},files:changed.map(name=>({name,kind:provenance[name]?.kind,before:metrics(before,[name]),after:metrics(after,[name]),beforeHash:before.has(name)?sha(before.get(name)):null,afterHash:after.has(name)?sha(after.get(name)):null}))}};
const output=path.join(root,'.tmp/pomiar-review/wyniki.json');fs.mkdirSync(path.dirname(output),{recursive:true});
function save(){fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');}
if(process.argv.includes('--sizes-only')){save();console.log(JSON.stringify(report.size,null,2));process.exit(0);}
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1'),parts=decodeURIComponent(url.pathname).split('/').filter(Boolean),mode=parts.shift();
 const name=parts.join('/')||'index.html',files=mode==='before'?before:mode==='after'?after:null,body=files?.get(name);
 if(!body){res.writeHead(404).end();return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(name).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});res.end(body);
});
const samples=7;
const median=values=>[...values].sort((a,b)=>a-b)[Math.floor(values.length/2)];
function summary(values){return {samples:values,medianMs:median(values),minMs:Math.min(...values),maxMs:Math.max(...values)};}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 report.environment.chromium=browser.version();report.method={samples,warmupRounds:2,startupWarmupRounds:1,order:'A/B i B/A naprzemiennie',startup:'Nowy kontekst przeglądarki bez zapisu i cache; lokalny HTTP, ten sam proces Chromium i serwer RAM.',timings:'Czas performance.now w stronie; mediana 7 pomiarów; UI obejmuje synchroniczny handler, zapis i wymuszenie layoutu, nie czas do wyświetlenia klatki.'};
 const contexts={},pages={},errors=[];const url=mode=>'http://127.0.0.1:'+server.address().port+'/'+mode+'/';
 try{
  const start={before:[],after:[]};
  for(let round=-1;round<samples;round++)for(const mode of round%2===0?['before','after']:['after','before']){
   const ctx=await browser.newContext(),page=await ctx.newPage();page.on('pageerror',e=>errors.push(mode+': '+e.message));
   await page.goto(url(mode));await page.waitForFunction(()=>!!window.WarcraftTest);
   const ms=await page.evaluate(()=>performance.getEntriesByType('navigation')[0].loadEventEnd);
   if(round>=0)start[mode].push(ms);await ctx.close();
  }
  report.startup={before:summary(start.before),after:summary(start.after)};
  for(const mode of ['before','after']){
   const ctx=contexts[mode]=await browser.newContext(),page=pages[mode]=await ctx.newPage();page.on('pageerror',e=>errors.push(mode+': '+e.message));
   await page.goto(url(mode));await page.waitForFunction(()=>!!window.WarcraftTest);
   await page.evaluate(()=>{
    const T=WarcraftTest,A=WarcraftAbilities,C=WarcraftCompanions;
    const specs=[['Wojownik','Rycerz'],['Wojownik','Gladiator'],['Wojownik','Berserker'],['Paladyn','Kleryk Kuźni'],['Łowca','Komandos'],['Mag','Dziedzic Tytanów'],['Szaman','Zaklinacz Bojowy'],['Czarnoksiężnik','Spaczony Mag']];
    const heroes=specs.map(([className,path],i)=>{
     const h=T.fresh();Object.assign(h,{id:'benchmark-'+i,className,path,level:25,startingEquipmentClass:className});
     h.abilityState=A.fresh();h.abilityState.extraBooks=A.data.books.filter(b=>b.className===className).map(b=>b.id+'@3');
     h.abilityState.purchases=A.data.abilities.filter(a=>a.className===className&&a.cost>0).slice(0,12).map(a=>a.id);
     h.hands.main.catalogId='sword1';h.hands.off.catalogId='shield';h.current.hp=10;h.current.energy=5;
     h.talents={[className]:Object.fromEntries(WarcraftTalents.levels.map(l=>[l,WarcraftTalents.options(h,l)[0]?.id]))};
     const choices={};for(const m of WarcraftPaths.entry(h)?.milestones||[])if(m.choose)choices[m.id]=m.perks.slice(0,m.choose).map(p=>p.id);
     h.pathBonuses={[className+'|'+path]:{choices,attributes:{}}};WarcraftKnight.sync(h);return h;
    });
    const calculated=heroes.map(h=>T.calculate(h));
    const inventory=Array.from({length:500},(_,i)=>({id:'bag-'+i,name:'Przedmiot '+i,type:i%2?'weapon':'equipment',slot:i%2?'other':'torso',weight:1,armor:{type:'plate',bonuses:{STR:2}},weapon:{catalogId:'sword1',damageBonus:1}}));
    const creatures=C.catalog.map((t,i)=>({id:'summon-'+i,template:t.id,remaining:10,current:{hp:2},edits:{STR:2},source:'manual-statblock',...(t.id==='possessed-vessel'?{demonTemplate:'creature-zalosny-imp',vessel:{name:'Naczynie',stats:{hp:15,chance:65},currentHp:9,damage:'1d8'}}:{})}));
    const records=C.validate(creatures);
    const operations={
     calculate:()=>heroes.map(h=>{const c=T.calculate(h);return {a:c.a,stats:c.stats,attacks:c.attacks};}),
     abilityState:()=>heroes.map((h,i)=>{const s=A.state(h,calculated[i]);return {owned:[...s.owned],spent:s.spent,spentBasic:s.spentBasic};}),
     inventory500:()=>WarcraftInventory.validate(inventory),
     profiles98:()=>records.map(r=>C.profile(heroes[4],calculated[4],r)),
     perks:()=>heroes.map(h=>WarcraftPaths.perks(h)),
    };
    window.__reviewMeasure={heroes,inventory,run(name,loops){let result;const start=performance.now();for(let i=0;i<loops;i++)result=operations[name]();return {ms:performance.now()-start,result};}};
   });
  }
  report.scenarios={};
  for(const [name,loops]of Object.entries({calculate:4,abilityState:4,inventory500:5,profiles98:1,perks:100})){
   const values={before:[],after:[]},fingerprints={};
   for(let round=-2;round<samples;round++)for(const mode of round%2===0?['before','after']:['after','before']){
    const data=await pages[mode].evaluate(({name,loops})=>window.__reviewMeasure.run(name,loops),{name,loops});
    fingerprints[mode]=sha(Buffer.from(JSON.stringify(data.result)));if(round>=0)values[mode].push(data.ms/loops);
   }
   if(fingerprints.before!==fingerprints.after)throw Error('Różne wyniki scenariusza '+name);
   report.scenarios[name]={unit:name==='calculate'||name==='abilityState'||name==='perks'?'zestaw 8 postaci':name==='inventory500'?'walidacja 500 przedmiotów':'98 profili',loops,before:summary(values.before),after:summary(values.after),resultHash:fingerprints.before};
   console.log(name+': '+median(values.before).toFixed(3)+' -> '+median(values.after).toFixed(3)+' ms');save();
  }
  for(const mode of ['before','after']){
   await pages[mode].evaluate(()=>{
    const key='warcraft-rpg-10.1-local-v1',s=JSON.parse(localStorage.getItem(key)),h=window.__reviewMeasure.heroes[2];
    h.inventory=WarcraftInventory.validate(window.__reviewMeasure.inventory.slice(0,100));s.heroes=[h];s.selected=h.id;localStorage.setItem(key,JSON.stringify(s));
   });
   await pages[mode].reload();await pages[mode].waitForFunction(()=>!!window.WarcraftTest);
  }
  const ui={before:[],after:[]};
  for(let round=-2;round<samples;round++)for(const mode of round%2===0?['before','after']:['after','before']){
   const ms=await pages[mode].evaluate(()=>{
    document.querySelector('[data-character-tab=overview]').click();
    const input=document.querySelector('[data-attr="STR"][data-part="other"]'),start=performance.now();
    for(let i=0;i<4;i++){input.value=String(i%2);input.dispatchEvent(new Event('input',{bubbles:true}));void document.getElementById('derived').offsetHeight;}
    return (performance.now()-start)/4;
   });if(round>=0)ui[mode].push(ms);
  }
  report.scenarios.uiEdit={unit:'jedna edycja STR: Berserker poziom 25, 100 przedmiotów; handler + zapis + layout',before:summary(ui.before),after:summary(ui.after)};
  const uiHashes={};
  for(const mode of ['before','after'])uiHashes[mode]=sha(Buffer.from(await pages[mode].evaluate(()=>{
   const s=JSON.parse(localStorage.getItem('warcraft-rpg-10.1-local-v1')),h=s.heroes.find(h=>h.id===s.selected);
   return JSON.stringify({hero:h,derived:document.getElementById('derived').textContent});
  })));
  if(uiHashes.before!==uiHashes.after)throw Error('Różne wyniki końcowej edycji UI');
  report.scenarios.uiEdit.resultHash=uiHashes.before;
  for(const item of [report.startup,...Object.values(report.scenarios)]){item.timeReductionPercent=(1-item.after.medianMs/item.before.medianMs)*100;item.speedup=item.before.medianMs/item.after.medianMs;}
  report.errors=errors;if(errors.length)throw Error(errors.join('\n'));save();console.log('Zapisano '+output);
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{report.error=e.stack;save();console.error(e);process.exitCode=1;});
