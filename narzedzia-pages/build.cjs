'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const H=require('./files.cjs');
const {assetFile}=require('./sciezki.cjs');
const MAX_FILE=25*1024*1024,MAX_FILES=1000;
const DATA_SCRIPTS=new Set(['podrecznik.js','formatowanie.js','rasy.js','dane-sklepu.js','sciezki.js','dane-zasad.js','dane-zdolnosci.js','opisy.js']);
function nextVersion(app){const root=path.join(app,'Cloudflare-Pages');let major=0;if(fs.existsSync(root))for(const name of fs.readdirSync(root)){const match=name.match(/^v(\d+)\.\d+$/);if(match&&fs.statSync(path.join(root,name)).isDirectory())major=Math.max(major,Number(match[1]));}return 'v'+(major+1)+'.0';}
const digest=text=>crypto.createHash('sha256').update(text).digest('hex').slice(0,20);
function build(app,out){
 app=path.resolve(app);out=path.resolve(out);if(fs.existsSync(out))throw Error('Folder docelowy już istnieje. Nie nadpisujemy gotowych paczek.');const rel=path.relative(app,out);if(!rel||!rel.startsWith('..'+path.sep)&&!path.isAbsolute(rel)&&!H.inside(path.join(app,'Cloudflare-Pages'),out))throw Error('Wewnątrz aplikacji wybierz podfolder Cloudflare-Pages.');
 const updateLib=path.join(app,'narzedzia-aktualizacji','lib.cjs');if(fs.existsSync(updateLib)){const L=require(updateLib),errors=L.validate(L.snapshot(app));if(errors.length)throw Error('Nieprawidłowe dane zasad: '+errors.join('; '));}
 const rules=vm.runInNewContext(fs.readFileSync(assetFile(app,'wersja-zasad.js'),'utf8')+';RULE_RELEASE',{}, {timeout:1000});
 const appVersion=/^v\d+\.\d+$/.test(path.basename(out))?path.basename(out):nextVersion(app),id=appVersion+'-'+crypto.randomUUID().slice(0,8),site=path.join(out,'strona'),asset=path.join(site,'assets');fs.mkdirSync(asset,{recursive:true});
 let html=fs.readFileSync(path.join(app,'index.html'),'utf8');if(!html.includes('</body>')||!html.includes('<head>'))throw Error('Brak znaczników head/body w index.html.');
 const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^\"]+\.js)"[^>]*><\/script>/g)].map(m=>m[1]),styles=[...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^\"]+)"[^>]*>/g)].map(m=>m[1]);
 const sourceBase=/<base\s+href="assets\/"\s*\/?>/i.test(html)?'assets':'';
 const read=file=>{if(!/^[\w.-]+\.(?:js|css)$/.test(file))throw Error('Nieobsługiwana ścieżka skryptu / CSS: '+file);return fs.readFileSync(path.join(app,sourceBase,file),'utf8');};
 // Paczka używa własnych bezwzględnych adresów; base dotyczy wyłącznie źródeł.
  // Oznaczenie wersji roboczej pozostaje w źródłach, nigdy w paczce Pages.
  html=html.replace(/<div\b[^>]*\bid="localTestBanner"[^>]*>[\s\S]*?<\/div>\s*/gi,'');
  if(html.includes('APKA LOKALNA DO TESTÓW!')||html.includes('id="localTestBanner"'))throw Error('Nie usunięto oznaczenia lokalnej wersji testowej.');
  html=html.replace(/<base\s+href="assets\/"\s*\/?>/i,'');
 let data="'use strict';\n"+scripts.filter(f=>DATA_SCRIPTS.has(f)).map(f=>'// '+f+'\n'+read(f)).join('\n;\n');
 let logic="'use strict';\n"+scripts.filter(f=>!DATA_SCRIPTS.has(f)).map(f=>'// '+f+'\n'+read(f)).join('\n;\n')+'\n;\n'+fs.readFileSync(path.join(__dirname,'pages-update.js'),'utf8');
 let css=styles.map(f=>'/* '+f+' */\n'+read(f)).join('\n');const media=[];
 for(const entry of fs.readdirSync(app,{withFileTypes:true}))if(entry.isFile()&&H.mime[path.extname(entry.name).toLowerCase()]&&!/\.(js|css|html)$/i.test(entry.name))media.push({name:entry.name,file:path.join(app,entry.name)});
 const sourceAssets=path.join(app,'assets');if(fs.existsSync(sourceAssets))for(const name of H.listFiles(sourceAssets))if(!/\.(js|css|html)$/i.test(name))media.push({name:sourceBase?name:'assets/'+name,file:path.join(sourceAssets,name)});
 for(const item of media){if(![html,data,logic,css].some(text=>text.includes(item.name)))continue;const extension=path.extname(item.name).toLowerCase();if(!H.mime[extension]||/\.(js|css|html)$/i.test(extension))throw Error('Nieobsługiwany zasób: '+item.name);const bytes=fs.readFileSync(item.file),name='media-'+digest(bytes)+extension,url='/assets/'+name;for(const kind of ['html','data','logic','css']){if(kind==='html')html=html.split(item.name).join(url);if(kind==='data')data=data.split(item.name).join(url);if(kind==='logic')logic=logic.split(item.name).join(url);if(kind==='css')css=css.split(item.name).join(url);}if(!fs.existsSync(path.join(asset,name)))fs.writeFileSync(path.join(asset,name),bytes,{flag:'wx'});}
 // Generated data change rarely; keep them separate from the much smaller application logic.
 const outputs=[['dane',data,'js'],['aplikacja',logic,'js'],['styl',css,'css']],names={};for(const [kind,text,ext]of outputs){const name=kind+'-'+digest(text)+'.'+ext;names[kind]=name;fs.writeFileSync(path.join(asset,name),text,{flag:'wx'});}
 new vm.Script(data);new vm.Script(logic);
 let styleAdded=false,scriptAdded=false;html=html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/g,()=>styleAdded?'':(styleAdded=true,'<link rel="stylesheet" href="/assets/'+names.styl+'">'));
 html=html.replace(/<script\b[^>]*\bsrc="[^\"]+\.js"[^>]*><\/script>/g,()=>scriptAdded?'':(scriptAdded=true,'<script defer src="/assets/'+names.dane+'"></script>\n<script defer src="/assets/'+names.aplikacja+'" data-release="'+id+'"></script>'));
 html=html.replace(/<a\b[^>]*href="[^\"]*\.pdf(?:#[^\"]*)?"[^>]*>[\s\S]*?<\/a>/gi,'');
 if(!/<a\b[^>]*id="pdfPage"[^>]*>[\s\S]*?<\/a>/i.test(html))throw Error('Nie znaleziono odnośnika pdfPage — sprawdź zmianę szablonu.');
 html=html.replace(/<a\b[^>]*id="pdfPage"[^>]*>[\s\S]*?<\/a>/i,'<span id="pdfPage" hidden></span>');
 html=html.replace(/Zostaw aplikację w tym samym folderze nadrzędnym co PDF, aby działały odnośniki\./,'W tej wersji dostępny jest wbudowany czytnik; oryginalny plik PDF nie jest publikowany.');
 html=html.replace(/Nic nie jest wysyłane do internetu\./,'Karty postaci zapisują się lokalnie w przeglądarce; hosting dostarcza pliki aplikacji.');
 fs.writeFileSync(path.join(site,'index.html'),html,{flag:'wx'});
 fs.writeFileSync(path.join(site,'version.json'),JSON.stringify({release:id,appVersion,rulesEdition:rules.edition,builtAt:new Date().toISOString()},null,2)+'\n',{flag:'wx'});
 fs.writeFileSync(path.join(site,'404.html'),'<!doctype html><html lang="pl"><meta charset="utf-8"><title>Nie znaleziono strony</title><h1>Nie znaleziono strony</h1><p><a href="/">Otwórz kartę bohatera</a></p></html>',{flag:'wx'});
 fs.writeFileSync(path.join(site,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: DENY\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'\n/\n  Cache-Control: no-store\n/index.html\n  Cache-Control: no-store\n/version.json\n  Cache-Control: no-store\n/404.html\n  Cache-Control: no-store\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`,{flag:'wx'});
 // Keep only the preceding compact release's assets, deduplicated by their content hashes.
 const currentAssets=H.listFiles(asset).map(name=>'assets/'+name);
 const history=path.join(app,'Cloudflare-Pages'),previous=[];
 if(fs.existsSync(history))for(const name of fs.readdirSync(history)){const folder=path.join(history,name),meta=path.join(folder,'wydanie.json');if(path.resolve(folder)===out||!fs.existsSync(meta))continue;const old=JSON.parse(fs.readFileSync(meta,'utf8'));if(old.schemaVersion===2&&old.status==='ready'&&Array.isArray(old.currentAssets)&&fs.existsSync(path.join(folder,'WARCRAFT-PAGES.zip')))previous.push({folder,...old});}
 const retained=[];for(const old of previous.sort((a,b)=>Date.parse(b.builtAt)-Date.parse(a.builtAt)).slice(0,1)){const entries=require('./zip-check.cjs').readZip(path.join(old.folder,'WARCRAFT-PAGES.zip'));for(const name of old.currentAssets){if(!/^assets\/[a-z]+-[a-f0-9]{20}\.[a-z0-9]+$/.test(name)||!entries.has(name))throw Error('Nieprawidłowy zasób poprzedniego wydania: '+name);const dest=path.join(site,name);if(!fs.existsSync(dest)){fs.writeFileSync(dest,entries.get(name),{flag:'wx'});retained.push(name);}}}
 const files=H.listFiles(site);if(files.length>MAX_FILES)throw Error('Przekroczono limit 1000 plików Direct Upload.');for(const file of files){const full=path.join(site,file);if(/\.pdf$/i.test(file)||fs.statSync(full).size>MAX_FILE)throw Error('Plik PDF lub plik większy niż 25 MiB: '+file);}
 for(const match of html.matchAll(/(?:src|href)="([^\"]+\.(?:js|css))"/g))if(!match[1].startsWith('/assets/')||!fs.existsSync(path.join(site,match[1].slice(1))))throw Error('Brakuje zasobu: '+match[1]);
 const metadata={schemaVersion:2,id,appVersion,rulesEdition:rules.edition,builtAt:new Date().toISOString(),status:'prepared',currentAssets,retained,files:files.length,totalBytes:files.reduce((sum,f)=>sum+fs.statSync(path.join(site,f)).size,0)};fs.writeFileSync(path.join(out,'wydanie.json'),JSON.stringify(metadata,null,2)+'\n',{flag:'wx'});
 return {id,appVersion,out,site,files:metadata.files,totalBytes:metadata.totalBytes};
}
if(require.main===module){try{const [app,out]=process.argv.slice(2);if(!app||!out)throw Error('Użycie: node build.cjs "folder aplikacji" "nowy folder paczki"');console.log(JSON.stringify(build(app,out)).replace(/[^\x00-\x7f]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));}catch(e){console.error('BŁĄD: '+e.message);process.exitCode=1;}}
module.exports={build,nextVersion};
