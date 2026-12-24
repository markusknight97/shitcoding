'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {build,nextVersion}=require('./build.cjs'),H=require('./files.cjs');
function temp(t){const preferred=path.join(os.tmpdir(),'opencode'),dir=fs.mkdtempSync(path.join(fs.existsSync(preferred)?preferred:os.tmpdir(),'warcraft-compact-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir;}
test('Wersje v1.0, v2.0 i v3.0 są numerowane bez nadpisywania',t=>{const app=temp(t);fs.mkdirSync(path.join(app,'Cloudflare-Pages','v1.0'),{recursive:true});fs.mkdirSync(path.join(app,'Cloudflare-Pages','v2.0'));fs.mkdirSync(path.join(app,'Cloudflare-Pages','inne'));assert.equal(nextVersion(app),'v3.0');});
test('Zmiana logiki nie powiela identycznych zasobów poprzedniej paczki',t=>{
 const root=path.resolve(__dirname,'..'),archive=path.join(root,'Cloudflare-Pages','v2.0');
 if(!fs.existsSync(path.join(archive,'WARCRAFT-PAGES.zip'))){t.skip('Brak punktu odniesienia v2.0');return;}
 const dir=temp(t),app=path.join(dir,'app');fs.mkdirSync(app);
 for(const entry of fs.readdirSync(root,{withFileTypes:true}))if(entry.isFile())fs.copyFileSync(path.join(root,entry.name),path.join(app,entry.name));
 if(fs.existsSync(path.join(root,'assets')))fs.cpSync(path.join(root,'assets'),path.join(app,'assets'),{recursive:true});
 fs.cpSync(archive,path.join(app,'Cloudflare-Pages','v2.0'),{recursive:true});
 fs.appendFileSync(require('./sciezki.cjs').assetFile(app,'app.js'),'\n// Kontrolowana zmiana logiki w kopii testowej.\n');
 const result=build(app,path.join(app,'Cloudflare-Pages','v3.0')),metadata=JSON.parse(fs.readFileSync(path.join(result.out,'wydanie.json'),'utf8')),before=JSON.parse(fs.readFileSync(path.join(archive,'wydanie.json'),'utf8'));
 assert.equal(metadata.appVersion,'v3.0');assert.deepEqual([...metadata.retained].sort(),before.currentAssets.filter(name=>!metadata.currentAssets.includes(name)).sort());assert.ok(metadata.retained.some(name=>name.startsWith('assets/aplikacja-')));
 const files=H.listFiles(result.site).filter(f=>f.startsWith('assets/')),hashes=files.map(file=>H.sha(path.join(result.site,file)));assert.equal(new Set(hashes).size,files.length);assert.equal(metadata.files,metadata.currentAssets.length+metadata.retained.length+4);
});
