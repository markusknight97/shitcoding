'use strict';
// Podgląd deweloperski: tylko 127.0.0.1, bez wdrożeń, zapory i autostartu.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm'),{spawn}=require('node:child_process');
const H=require('./files.cjs'),{checkZip}=require('./zip-check.cjs');
const {assetFile}=require('./sciezki.cjs');
function latestPackage(app){
 const root=path.join(app,'Cloudflare-Pages'),candidates=[];
 if(fs.existsSync(root))for(const name of fs.readdirSync(root)){
  const match=name.match(/^v(\d+)\.(\d+)$/);if(!match)continue;const folder=path.join(root,name),file=path.join(folder,'WARCRAFT-PAGES.zip'),meta=path.join(folder,'wydanie.json');
  if(!fs.existsSync(file)||!fs.existsSync(meta))continue;
  try{const data=JSON.parse(fs.readFileSync(meta,'utf8'));if(data.status==='ready')candidates.push({file,major:Number(match[1]),minor:Number(match[2])});}catch(e){/* Nie otwieramy paczki w trakcie budowania. */}
 }
 const selected=candidates.sort((a,b)=>b.major-a.major||b.minor-a.minor)[0];if(!selected)throw Error('Brak gotowej paczki. Najpierw uruchom ZBUDUJ CLOUDFLARE PAGES.cmd.');return selected.file;
}
function createPreview({app=path.resolve(__dirname,'..'),mode='source',packageFile=null}={}){
 app=fs.realpathSync(app);if(!['source','package'].includes(mode))throw Error('Nieprawidłowy tryb podglądu');
 let loaded=null,pdf=null;
 if(mode==='source'){
  const rules=vm.runInNewContext(fs.readFileSync(assetFile(app,'wersja-zasad.js'),'utf8')+';RULE_RELEASE',{}, {timeout:1000});
  if(path.basename(rules.sourceFile)===rules.sourceFile){const local=path.join(app,rules.sourceFile),file=fs.existsSync(local)?local:path.resolve(app,'..',rules.sourceFile);if(fs.existsSync(file))pdf={name:rules.sourceFile,file};}
 }
 function packageFiles(){const file=packageFile?path.resolve(packageFile):latestPackage(app),stat=fs.statSync(file),identity=file+'|'+stat.size+'|'+stat.mtimeMs;if(loaded?.identity!==identity)loaded={identity,files:checkZip(file)};return loaded.files;}
 if(mode==='package')packageFiles();
 const server=http.createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");res.setHeader('Cache-Control','no-store');
  function send(status,text){const body=Buffer.from(text);res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Content-Length':body.length});res.end(req.method==='HEAD'?undefined:body);}
  let hostname;try{hostname=new URL('http://'+req.headers.host).hostname;}catch(e){send(403,'Niedozwolony adres.');return;}if(!['127.0.0.1','localhost'].includes(hostname)){send(403,'Podgląd działa tylko lokalnie.');return;}
  if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');send(405,'Podgląd nie przyjmuje zapisów ani uploadów.');return;}
  let name;try{name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1)||'index.html';}catch(e){send(400,'Nieprawidłowy adres.');return;}
  if(name.includes('\\')||name.includes('\0')||name.includes(':')||name.split('/').some(s=>s==='..'||s==='.')){send(400,'Nieprawidłowa ścieżka.');return;}
  if(name==='favicon.ico'){res.writeHead(204).end();return;}
  try{
   let body,type=H.mime[path.extname(name).toLowerCase()];
   if(mode==='package'){
    // _headers jest interpretowane przez hosting, nie jest publicznym plikiem strony.
    if(name==='_headers'||name==='_redirects'||name==='_worker.js'){send(404,'Nie znaleziono.');return;}
    const files=packageFiles();body=files.get(name);if(!body){send(404,'Nie znaleziono.');return;}if(name.endsWith('.json'))type='application/json; charset=utf-8';if(name.startsWith('assets/'))res.setHeader('Cache-Control','public, max-age=31536000, immutable');
   }else if(pdf&&name===pdf.name){
    const size=fs.statSync(pdf.file).size;let start=0,end=size-1,status=200;const range=req.headers.range;
    if(range){const match=range.match(/^bytes=(\d*)-(\d*)$/);if(!match||!match[1]&&!match[2]){res.setHeader('Content-Range','bytes */'+size);send(416,'Nieprawidłowy zakres.');return;}if(match[1]){start=Number(match[1]);if(match[2])end=Math.min(end,Number(match[2]));}else start=Math.max(0,size-Number(match[2]));if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=size){res.setHeader('Content-Range','bytes */'+size);send(416,'Nieprawidłowy zakres.');return;}status=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);}
    res.writeHead(status,{'Content-Type':'application/pdf','Accept-Ranges':'bytes','Content-Length':size?end-start+1:0});if(req.method==='HEAD'||size===0){res.end();return;}const stream=fs.createReadStream(pdf.file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);return;
   }else{
    if(!type||name.includes('/')&&!name.startsWith('assets/')){send(404,'Nie znaleziono.');return;}const file=path.resolve(app,name);if(!H.inside(app,file)||!fs.existsSync(file)||!fs.statSync(file).isFile()||!H.inside(app,fs.realpathSync(file))){send(404,'Nie znaleziono.');return;}body=fs.readFileSync(file);
   }
   if(name==='index.html')body=Buffer.from(body.toString('utf8').replace('<title>','<title>[TEST LOKALNY — '+(mode==='source'?'KOD':'ZIP')+'] '));
   res.writeHead(200,{'Content-Type':type||'application/octet-stream','Content-Length':body.length});res.end(req.method==='HEAD'?undefined:body);
  }catch(e){console.error('Błąd podglądu:',e.message);if(!res.headersSent)send(503,'Nie można odczytać plików podglądu. Sprawdź okno programu.');else res.destroy();}
 });
 server.headersTimeout=15000;server.requestTimeout=30000;server.keepAliveTimeout=5000;return server;
}
if(require.main===module){try{
 if(Number(process.versions.node.split('.')[0])<22)throw Error('Potrzebny Node.js 22 lub nowszy.');
 const args=process.argv.slice(2),index=args.indexOf('--package'),mode=index>=0?'package':'source',specific=index>=0&&args[index+1]&&!args[index+1].startsWith('--')?args[index+1]:null,portIndex=args.indexOf('--port'),port=portIndex>=0?Number(args[portIndex+1]):mode==='package'?8789:8788;
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Nieprawidłowy port.');const server=createPreview({mode,packageFile:specific});server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Ten port jest zajęty. Zamknij wcześniejszy podgląd lub wybierz inny port przez --port.':e.message);process.exitCode=1;});
 server.listen(port,'127.0.0.1',()=>{const url='http://127.0.0.1:'+port+'/';console.log(mode==='source'?'TEST KODU ŹRÓDŁOWEGO — zapisz zmiany i odśwież stronę.':'TEST GOTOWEJ PACZKI — odczyt ZIP-a bez rozpakowywania.');console.log(url);console.log('Tylko ten komputer. Bez wdrożenia i bez dostępu z internetu.');console.log('Zapisy testowe są osobne dla tego adresu i dla strony Cloudflare.');console.log('Zakończ Ctrl+C lub zamknij to okno.');if(!args.includes('--no-open')&&process.platform==='win32'){const browser=spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{detached:true,stdio:'ignore',windowsHide:true});browser.on('error',()=>console.log('Otwórz podany adres ręcznie.'));browser.unref();}});
}catch(e){console.error('BŁĄD: '+e.message);process.exitCode=1;}}
module.exports={latestPackage,createPreview};
