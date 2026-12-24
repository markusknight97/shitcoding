'use strict';
// Wspólne operacje plikowe wyłącznie dla pakowania i testów statycznego Pages.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(id)&&!id.includes('..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
function inside(root,file){const relative=path.relative(root,file);return !!relative&&relative!=='..'&&!relative.startsWith('..'+path.sep)&&!path.isAbsolute(relative);}
function listFiles(root){const files=[];function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isSymbolicLink())throw Error('Dowiązania nie są dozwolone: '+file);if(entry.isDirectory())walk(file);else if(entry.isFile())files.push(path.relative(root,file).split(path.sep).join('/'));else throw Error('Nieobsługiwany plik: '+file);}}walk(root);return files.sort();}
module.exports={sha,validId,mime,inside,listFiles};
