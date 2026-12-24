'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {assetFile}=require('../narzedzia-pages/sciezki.cjs');
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
const normalize=text=>text.normalize('NFC').replace(/\s+/g,' ').trim();
const zlib=require('node:zlib');
const readJSON=file=>JSON.parse((file.endsWith('.gz')?zlib.gunzipSync(fs.readFileSync(file)):fs.readFileSync(file)).toString('utf8'));
function writeJSON(file,value){const text=JSON.stringify(value,null,2)+'\n';fs.writeFileSync(file,file.endsWith('.gz')?zlib.gzipSync(text):text,{flag:'wx'});}
const dataFiles=['podrecznik.js','wersja-zasad.js','balans.js','rasy.js','sciezki.js','dane-zasad.js','dane-zdolnosci.js','dane-sklepu.js'];
function snapshot(app){
 const source=dataFiles.map(file=>fs.readFileSync(assetFile(app,file),'utf8')).join('\n');
 const data=vm.runInNewContext(source+';({release:RULE_RELEASE,balance:WARCRAFT_BALANCE,rules:RULE_DATA,abilities:ABILITY_DATA,shop:SHOP_ITEMS,races:RACE_DETAILS,paths:CLASS_PATHS,reader:BOOK.pages.map(p=>({number:p.number,title:p.title,text:p.text}))})',{}, {timeout:10000});
 const names=fs.readdirSync(app).filter(file=>/\.(js|html|css|svg)$/.test(file));
 if(fs.existsSync(path.join(app,'assets')))for(const file of fs.readdirSync(path.join(app,'assets')))if(/\.(js|html|css|svg)$/.test(file))names.push('assets/'+file);
 const files=Object.fromEntries(names.sort().map(file=>[file,hash(fs.readFileSync(path.join(app,file)))]));
 return JSON.parse(JSON.stringify({schemaVersion:1,createdAt:new Date().toISOString(),files,...data}));
}
function validate(data){
 const errors=[],ids=new Set(),books=new Set(data.abilities.books.map(b=>b.id));
 for(const a of data.abilities.abilities){if(!a.id||ids.has(a.id))errors.push('Powtórzone / puste ID: '+a.id);ids.add(a.id);if(!books.has(a.bookId))errors.push('Brak księgi: '+a.id);if(![1,2,3].includes(a.circle)||!Number.isFinite(a.cost)||a.cost<0)errors.push('Nieprawidłowy krąg / koszt: '+a.id);if(!a.name||!a.text)errors.push('Brak nazwy / opisu: '+a.id);}
 for(const [old,target]of Object.entries(data.release.abilityAliases)){let id=old;const seen=new Set();while(data.release.abilityAliases[id]){if(seen.has(id)){errors.push('Cykl aliasów: '+old);break;}seen.add(id);id=data.release.abilityAliases[id];}if(!ids.has(id))errors.push('Nieznany cel aliasu: '+target);if(ids.has(old)&&old!==target)errors.push('Alias nadpisuje istniejącą zdolność: '+old);}
 const shopIds=new Set();for(const item of data.shop){if(shopIds.has(item.id))errors.push('Powtórzone ID sklepu: '+item.id);shopIds.add(item.id);if(!Number.isSafeInteger(item.price)||item.price<0||!Number.isFinite(item.weight)||item.weight<0||!item.effects)errors.push('Błędny przedmiot: '+item.name);}
 for(const group of ['basic','battle','advanced']){const costs=data.balance.skillCosts[group],levels=data.balance.skillLevels[group],count=group==='basic'?5:3;if(costs.length!==count||levels.length!==count||costs.some(n=>!Number.isInteger(n)||n<0)||levels.some(n=>!Number.isInteger(n)||n<1))errors.push('Błędne koszty / poziomy: '+group);}
 if(data.balance.magic.rankBonuses.length!==4||data.balance.magic.rankBonuses.some(n=>!Number.isFinite(n)))errors.push('Błędne premie SM');
 for(const cls of Object.keys(data.rules.classes))if(!['INT','STA','CHA'].includes(data.balance.magic.secondary[cls]))errors.push('Brak wzoru BUM: '+cls);
 if(data.reader.some(p=>data.release.excludedReaderPages.includes(p.number)))errors.push('Czytnik zawiera stronę wykluczoną');
 return errors;
}
function entityDiff(before,after,key='id'){
 const left=new Map(before.map(x=>[x[key],x])),right=new Map(after.map(x=>[x[key],x]));
 return {added:[...right].filter(([id])=>!left.has(id)).map(([,v])=>v),removed:[...left].filter(([id])=>!right.has(id)).map(([,v])=>v),changed:[...right].filter(([id,v])=>left.has(id)&&JSON.stringify(left.get(id))!==JSON.stringify(v)).map(([id,v])=>({key:id,before:left.get(id),after:v,fields:[...new Set([...Object.keys(left.get(id)),...Object.keys(v)])].filter(k=>JSON.stringify(left.get(id)[k])!==JSON.stringify(v[k]))}))};
}
function compareSnapshots(before,after){
 const entries=object=>Object.entries(object).map(([id,value])=>({id,value}));
 const abilities=entityDiff(before.abilities.abilities,after.abilities.abilities);
 const aliasSuggestions=abilities.removed.flatMap(old=>abilities.added.filter(a=>a.bookId===old.bookId&&a.circle===old.circle&&normalize(a.name).toLowerCase()===normalize(old.name).toLowerCase()).map(a=>({from:old.id,to:a.id,reason:'Ta sama nazwa, Księga i Krąg. Sprawdź ręcznie — nie zastosowano.'})));
 return {schemaVersion:1,from:before.release.edition,to:after.release.edition,abilities,books:entityDiff(before.abilities.books,after.abilities.books),shop:entityDiff(before.shop,after.shop,'name'),balance:JSON.stringify(before.balance)===JSON.stringify(after.balance)?null:{before:before.balance,after:after.balance},rulesChanged:JSON.stringify(before.rules)!==JSON.stringify(after.rules),racesChanged:JSON.stringify(before.races)!==JSON.stringify(after.races),pathsChanged:JSON.stringify(before.paths)!==JSON.stringify(after.paths),classChanges:entityDiff(entries(before.rules.classes),entries(after.rules.classes)),racialRuleChanges:entityDiff(entries(before.rules.races),entries(after.rules.races)),racialStructureChanges:entityDiff(entries(before.races),entries(after.races)),pathChanges:entityDiff(entries(before.paths),entries(after.paths)),skillDefinitions:entityDiff(before.rules.definitions,after.rules.definitions),aliasSuggestions,changedFiles:Object.keys({...before.files,...after.files}).filter(f=>before.files[f]!==after.files[f]),validation:validate(after)};
}
function comparePages(before,after){
 const used=new Set(),matched=[],oldRemaining=[];
 for(const old of before){const text=normalize(old.text),next=after.find(p=>!used.has(p.number)&&normalize(p.text)===text);if(next){used.add(next.number);matched.push({before:old.number,after:next.number,status:old.number===next.number?'unchanged':'moved'});}else oldRemaining.push(old);}
 const remaining=after.filter(p=>!used.has(p.number)),changes=[];
 const words=text=>new Set(normalize(text).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]),tokens=new Map(remaining.map(p=>[p.number,words(p.text)]));
 for(const old of oldRemaining){const a=words(old.text);let best=null,score=0;for(const next of remaining){if(used.has(next.number))continue;const b=tokens.get(next.number);let shared=0;for(const w of a)if(b.has(w))shared++;const similarity=shared/Math.max(1,a.size+b.size-shared);if(similarity>score){score=similarity;best=next;}}
  if(best&&score>=.45){used.add(best.number);changes.push({status:'changed',before:old.number,after:best.number,similarity:Number(score.toFixed(3)),beforeText:old.text,afterText:best.text,review:'Dopasowanie heurystyczne — sprawdź strony w PDF.'});}else changes.push({status:'removed-or-unmatched',before:old.number,beforeText:old.text});}
 for(const next of after)if(!used.has(next.number))changes.push({status:'added-or-unmatched',after:next.number,afterText:next.text});
 return {unchanged:matched.filter(p=>p.status==='unchanged').length,moved:matched.filter(p=>p.status==='moved'),changes};
}
async function extractPDF(file,dependencyRoot){
 const {pathToFileURL}=require('node:url');
 const entry=dependencyRoot?require.resolve('pdfjs-dist/legacy/build/pdf.mjs',{paths:[dependencyRoot]}):require.resolve('pdfjs-dist/legacy/build/pdf.mjs');
 const pdf=await import(pathToFileURL(entry).href),bytes=fs.readFileSync(file),doc=await pdf.getDocument({data:new Uint8Array(bytes),verbosity:0}).promise;
 try{const pages=[];for(let number=1;number<=doc.numPages;number++){const page=await doc.getPage(number),content=await page.getTextContent(),rows=[];for(const item of content.items){if(!item.str)continue;let row=rows.find(r=>Math.abs(r.y-item.transform[5])<1.8);if(!row){row={y:item.transform[5],items:[]};rows.push(row);}row.items.push(item);}const text=rows.sort((a,b)=>b.y-a.y).map(row=>row.items.sort((a,b)=>a.transform[4]-b.transform[4]).map(i=>i.str).join(' ').replace(/\s+/g,' ').trim()).join('\n');pages.push({number,text,sha256:hash(normalize(text))});}return {schemaVersion:1,filename:path.basename(file),sha256:hash(bytes),pageCount:doc.numPages,pages};}finally{await doc.destroy();}
}
module.exports={hash,normalize,readJSON,writeJSON,snapshot,validate,compareSnapshots,comparePages,extractPDF};
