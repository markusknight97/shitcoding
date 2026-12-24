'use strict';
// Dobiera testy regresji do zmienionych plików: moduły, klasy/ścieżki, zależności.
// Użycie:
//   node narzedzia-pages/testy-zaleznosci.cjs                     - podsumowanie
//   node narzedzia-pages/testy-zaleznosci.cjs --mapa              - testy i ich pliki źródłowe
//   node narzedzia-pages/testy-zaleznosci.cjs --dla <pliki...>    - dobór testów
//   node narzedzia-pages/testy-zaleznosci.cjs --auto [minuty]     - pliki zmienione ostatnio
//   node narzedzia-pages/testy-zaleznosci.cjs --uruchom <pliki...> - dobór i uruchomienie
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),assets=path.join(root,'assets');
const CLASSES=['Wojownik','Paladyn','Kapłan','Łowca','Mnich','Druid','Łotr','Szaman','Czarnoksiężnik','Mag','Majster'];
// Wspólny rdzeń: zmiana tutaj może zmienić zachowanie każdej klasy i każdego ekranu.
const CORE=new Set([
  'app.js','uklad.js','ui-qol.js','start.js','podrecznik.js','formatowanie.js','opisy.js','edycja-podsumowania.js','pomoc.js',
  'zdolnosci.js','efekty-zdolnosci.js','zdolnosci-pochodzenia.js','rzucanie-zdolnosci.js','wzory-zdolnosci.js','mechanika-sciezek.js',
  'uplyw-czasu.js','tury-w-turze.js','talenty.js','pule-ksieg.js','umiejetnosci.js','umiejetnosci-efekty.js','korekty-danych-zdolnosci.js',
  'ekwipunek.js','bronie.js','bagaz.js','handel.js','balans.js','bonusy-sciezek.js','zasoby-wzory.js','towarzysze.js',
  'dane-zasad.js','dane-zdolnosci.js','dane-sciezek.js','dane-sklepu.js','dane-wytworow.js'
]);
// Pliki spajające aplikację: odwołują się do prawie każdego modułu, więc nie
// mogą rozlewać doboru testów na cały projekt (to robi już lista CORE).
const WIRING=new Set(['app.js','uklad.js','ui-qol.js','start.js','podrecznik.js','formatowanie.js','opisy.js']);
// Silnik współdzielony: woła moduły klas dla każdej zdolności, więc statyczna
// zależność prowadziłaby do prawie całej regresji. Zmiany API tych plików i tak
// wymagają pełnego przebiegu — patrz dokumentacja/audyty/zaleznosci-testow.md.
const ENGINE=new Set(['zdolnosci.js','efekty-zdolnosci.js','zdolnosci-pochodzenia.js','rzucanie-zdolnosci.js','mechanika-sciezek.js','uplyw-czasu.js','tury-w-turze.js','talenty.js','pule-ksieg.js','wzory-zdolnosci.js','korekty-danych-zdolnosci.js']);
// Pary polsko-angielskie używane w nazwach testów.
const ALIASES=[['paladyn','paladin'],['wojownik','warrior'],['czarnoksieznik','warlock'],['kaplan','priest'],['lowca','hunter'],
  ['lotr','rogue'],['szaman','shaman'],['mnich','monk'],['rycerz','knight'],['kowal','smith'],['zolnierz','soldier'],['tytan','titan'],
  ['smoczy','dragon'],['astromancja','astromancy'],['kuchnia','cooking'],['ekwipunek','equipment'],['umiejetnosci','skills'],
  ['zdolnosci','abilities'],['towarzysze','companions'],['bestiariusz','bestiary'],['zwoje','scrolls'],['oblok','cloud'],
  ['mag','mage'],['kleryk','cleric'],['kuzni','forge'],['upadlych','fallen'],['dziedzic','heir'],['tytanow','titan'],['czempion','champion']];
const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').toLowerCase();
const tokens=v=>norm(v).split(/[^a-z0-9]+/).filter(Boolean);

function readAssets(){
  const files=fs.readdirSync(assets).filter(n=>n.endsWith('.js')).sort(),define=new Map(),fileModules=new Map(),fileUses=new Map(),fileClasses=new Map(),filePaths=new Map();
  const literal=(text,re)=>new Set([...text.matchAll(re)].map(m=>m[1]));
  for(const file of files){
    const text=fs.readFileSync(path.join(assets,file),'utf8'),own=new Set();
    for(const m of text.matchAll(/(?:const|let|var)\s+(Warcraft[A-Za-z0-9]+)\s*=/g))own.add(m[1]);
    for(const m of text.matchAll(/window\.(Warcraft[A-Za-z0-9]+)\s*=/g))own.add(m[1]);
    for(const name of own)if(!define.has(name))define.set(name,file);
    fileModules.set(file,own);
    fileUses.set(file,new Set([...text.matchAll(/\b(Warcraft[A-Za-z0-9]+)\b/g)].map(m=>m[1])));
    fileClasses.set(file,new Set([...literal(text,/className\s*===?\s*'([^']+)'/g),...literal(text,/className\s*!==?\s*'([^']+)'/g)].filter(v=>CLASSES.includes(v))));
    filePaths.set(file,new Set([...literal(text,/\bpath\s*===?\s*'([^']+)'/g),...literal(text,/\bpath\s*!==?\s*'([^']+)'/g)]));
  }
  const dependents=new Map(files.map(file=>[file,new Set()]));
  for(const file of files)for(const name of fileUses.get(file)){const source=define.get(name);if(source&&source!==file)dependents.get(source).add(file);}
  return {files,define,fileModules,fileUses,fileClasses,filePaths,dependents};
}
function readTests(define){
  const names=fs.readdirSync(__dirname).filter(n=>n.endsWith('.test.cjs')&&!['packaging.test.cjs','zip-test.cjs'].includes(n)).sort();
  return names.map(file=>{
    const text=fs.readFileSync(path.join(__dirname,file),'utf8'),name=file.replace(/\.test\.cjs$/,'');
    const modules=new Set([...text.matchAll(/\b(Warcraft[A-Za-z0-9]+)\b/g)].map(m=>m[1]).filter(v=>define.has(v)));
    const classes=new Set([...text.matchAll(/className\s*[:=]\s*'([^']+)'/g)].map(m=>m[1]).filter(v=>CLASSES.includes(v)));
    const paths=new Set([...text.matchAll(/\bpath\s*[:=]\s*'([^']+)'/g),...text.matchAll(/\bpath\s*\(\s*'([^']+)'/g)].map(m=>m[1]));
    return {name,file,modules,classes,paths,tokens:new Set(tokens(name))};
  });
}
const data=readAssets(),tests=readTests(data.define);
const testNames=new Set(tests.map(t=>t.name));
// Ścieżki bywają sprawdzane przez WarcraftPaths.has(h,'Nazwa'), a nie przez
// h.path==='Nazwa'. Uzupełniamy wykrywanie o literały znane z testów.
for(const file of data.files){
  const text=fs.readFileSync(path.join(assets,file),'utf8');
  for(const name of new Set(tests.flatMap(t=>[...t.paths])))if(text.includes("'"+name+"'")||text.includes('|'+name+"'")||text.includes("'"+name+'|'))data.filePaths.get(file).add(name);
}

function select(changed,wide=false){
  const reasons=new Map(),add=(test,why)=>{if(!reasons.has(test))reasons.set(test,new Set());reasons.get(test).add(why);};
  const all=()=>tests.forEach(t=>add(t.name,'wspólny rdzeń'));
  const files=changed.map(v=>path.basename(v));
  if(files.some(f=>f==='index.html'||/\.(css|html)$/.test(f)))all();
  const core=files.filter(f=>CORE.has(f));
  if(core.length)all();
  if(reasons.size)return finish(reasons);
  for(const file of files){
    const modules=data.fileModules.get(file)||new Set(),classes=data.fileClasses.get(file)||new Set(),paths=data.filePaths.get(file)||new Set();
    const fileTokens=new Set(tokens(file.replace(/\.js$/,'')));
    const aliased=new Set([...fileTokens,...ALIASES.filter(([a])=>fileTokens.has(a)).map(([,b])=>b),...ALIASES.filter(([,b])=>fileTokens.has(b)).map(([a])=>a)]);
    // Plik ścieżki (np. dziedzic-tytanow.js) bywa też strażnikiem klasy; wtedy
    // wybieramy testy ścieżki, a nie całej klasy — inaczej dobór puchnie.
    const named=[...classes].filter(c=>{const k=tokens(c);return k.every(t=>aliased.has(t))||k.some(t=>fileTokens.has(t));});
    const useClasses=paths.size&&!named.length?new Set():classes;
    for(const test of tests){
      if([...test.modules].some(m=>modules.has(m)))add(test.name,'moduł '+[...modules].filter(m=>test.modules.has(m)).join('/'));
      if([...test.classes].some(c=>useClasses.has(c)))add(test.name,'klasa '+[...useClasses].filter(c=>test.classes.has(c)).join('/'));
      if([...test.paths].some(p=>paths.has(p)))add(test.name,'ścieżka '+[...paths].filter(p=>test.paths.has(p)).join('/'));
      if([...fileTokens].some(t=>t.length>=4&&test.tokens.has(t))||[...aliased].some(t=>test.tokens.has(t)))add(test.name,'nazwa pliku');
    }
    if(!wide)continue;
    for(const dependent of data.dependents.get(file)||[]){
      if(WIRING.has(dependent)||ENGINE.has(dependent))continue;
      const dependentModules=data.fileModules.get(dependent)||new Set();
      for(const test of tests)if([...test.modules].some(m=>dependentModules.has(m)))add(test.name,'zależność '+dependent);
    }
  }
  return finish(reasons);
}
function finish(reasons){
  const smoke=['startup','struktura','character-progress','all-paths'];
  for(const name of smoke)if(testNames.has(name)){if(!reasons.has(name))reasons.set(name,new Set());reasons.get(name).add('test dymny');}
  return [...reasons].sort((a,b)=>a[0].localeCompare(b[0],'pl')).map(([name,why])=>({name,why:[...why].sort()}));
}
function show(list,changed){
  if(changed?.length)console.log('Zmienione pliki: '+changed.map(v=>path.basename(v)).join(', '));
  if(!list.length){console.log('Brak testów do uruchomienia.');return;}
  const full=list.length===tests.length;
  console.log((full?'Pełna regresja':'Dobrane testy')+': '+list.length+'/'+tests.length);
  for(const {name,why} of list)console.log('  '+name.padEnd(34)+why.join('; '));
  if(!full)console.log('\nPełna regresja: node narzedzia-pages/regresja.cjs');
}
function auto(minutes){
  const limit=Date.now()-minutes*60000;
  return fs.readdirSync(assets).filter(n=>/\.(js|css)$/.test(n)).map(n=>path.join(assets,n)).filter(p=>fs.statSync(p).mtimeMs>=limit)
    .concat(fs.existsSync(path.join(root,'index.html'))&&fs.statSync(path.join(root,'index.html')).mtimeMs>=limit?[path.join(root,'index.html')]:[]);
}

const args=process.argv.slice(2),mode=args[0];
if(mode==='--mapa'){
  for(const test of tests)console.log(test.name.padEnd(34)+[...test.modules].sort().map(m=>data.define.get(m)).filter((v,i,a)=>a.indexOf(v)===i).sort().join(', '));
}else if(mode==='--klasy'){
  for(const c of CLASSES){const list=tests.filter(t=>t.classes.has(c));console.log(c.padEnd(16)+String(list.length).padStart(3)+'  '+(list.map(t=>t.name).join(', ')||'-'));}
  const byPath=new Map();
  for(const test of tests)for(const p of test.paths){if(!byPath.has(p))byPath.set(p,[]);byPath.get(p).push(test.name);}
  console.log('\nŚcieżki (min. 2 testy):');
  for(const [p,list]of [...byPath].sort((a,b)=>b[1].length-a[1].length))if(list.length>=2)console.log(p.padEnd(30)+String(list.length).padStart(3)+'  '+list.join(', '));
}else if(mode==='--dla'||mode==='--uruchom'){
  const changed=args.slice(1).filter(v=>!v.startsWith('--')),wide=args.includes('--szeroko');
  if(!changed.length){console.log('Podaj pliki, np. assets/paladyn.js');process.exitCode=1;return;}
  const list=select(changed,wide);
  show(list,changed);
  if(mode==='--uruchom'){
    console.log('\nUruchamiam...');
    const result=spawnSync(process.execPath,[path.join(__dirname,'regresja.cjs'),...list.map(t=>t.name)],{cwd:root,stdio:'inherit'});
    process.exitCode=result.status??1;
  }else if(!wide){
    const wideList=select(changed,true);
    if(wideList.length>list.length)console.log('\nZestaw rozszerzony (zależności pośrednie): '+wideList.length+' testów. Użyj --szeroko, gdy zmieniasz API modułów współdzielonych.');
    const related=new Set();
    for(const file of changed.map(v=>path.basename(v)))for(const dep of data.dependents.get(file)||[])if(!WIRING.has(dep)&&!ENGINE.has(dep))related.add(dep);
    if(related.size)console.log('Plik jest używany także przez: '+[...related].sort().join(', ')+'.');
  }
}else if(mode==='--auto'){
  const changed=auto(Number(args[1])||60);
  if(!changed.length){console.log('Brak plików zmienionych w podanym czasie.');return;}
  show(select(changed),changed);
}else{
  console.log('Testy: '+tests.length+'\nPliki rdzenia: '+CORE.size+'\n');
  console.log('Przykłady:');
  console.log('  node narzedzia-pages/testy-zaleznosci.cjs --dla assets/paladyn.js');
  console.log('  node narzedzia-pages/testy-zaleznosci.cjs --auto 120');
  console.log('  node narzedzia-pages/testy-zaleznosci.cjs --uruchom assets/obronca.js');
}
