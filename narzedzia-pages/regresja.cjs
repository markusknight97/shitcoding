'use strict';
// Sekwencyjnie, bez instalacji zależności i bez generowania paczek Pages.
const fs=require('node:fs'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const temp=path.join(root,'.tmp','testy');
fs.mkdirSync(temp,{recursive:true});
const browserEnv={};
const legacy='C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright/package.json';
if(!fs.existsSync(legacy)&&fs.existsSync(path.join(temp,'browser-tools','node_modules','playwright','package.json'))){
 browserEnv.NODE_OPTIONS=[process.env.NODE_OPTIONS,'--require=./narzedzia-pages/playwright-preload.cjs'].filter(Boolean).join(' ');
 browserEnv.PLAYWRIGHT_BROWSERS_PATH=process.env.PLAYWRIGHT_BROWSERS_PATH||path.join(temp,'browser-tools','browsers');
}
const names=process.argv.slice(2);
const tests=names.length?names.map(name=>name.endsWith('.test.cjs')?name:name+'.test.cjs'):fs.readdirSync(__dirname).filter(name=>name.endsWith('.test.cjs')&&!['packaging.test.cjs','zip-test.cjs'].includes(name)).sort();
// Testy z require.resolve('playwright',{paths:[deps]}) przyjmują --deps; gdy brak starszej lokalizacji, wskazujemy lokalny fallback.
const depsArgs=fs.existsSync(legacy)?[]:['--deps',path.join(temp,'browser-tools')];
let failed=0;
for(const name of tests){
 if(path.basename(name)!==name||!name.endsWith('.test.cjs')||!fs.existsSync(path.join(__dirname,name)))throw Error('Nieznany test: '+name);
 console.log('\nTEST: '+name);
 const result=spawnSync(process.execPath,[path.join(__dirname,name),...depsArgs],{cwd:root,stdio:'inherit',env:{...process.env,...browserEnv,TEMP:temp,TMP:temp,TMPDIR:temp},timeout:180000});
 if(result.error)console.error(result.error.message);
 if(result.status!==0)failed++;
}
console.log('\nWynik: '+(tests.length-failed)+'/'+tests.length+' testów zakończonych powodzeniem. Pliki tymczasowe: '+temp);
process.exitCode=failed?1:0;
