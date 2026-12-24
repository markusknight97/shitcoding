'use strict';
// Czytamy rzeczywiste nazwy ZIP, bez rozpakowywania/normalizowania przez Windows.
const fs=require('node:fs'),zlib=require('node:zlib');
function readZip(file){
 const data=fs.readFileSync(file);let end=-1;
 for(let i=data.length-22;i>=Math.max(0,data.length-65557);i--)if(data.readUInt32LE(i)===0x06054b50&&i+22+data.readUInt16LE(i+20)===data.length){end=i;break;}
 if(end<0)throw Error('Nieprawidłowy ZIP');
 if(data.readUInt16LE(end+4)||data.readUInt16LE(end+6))throw Error('ZIP wieloczęściowy nie jest obsługiwany');
 const count=data.readUInt16LE(end+10);if(count>1000)throw Error('Przekroczono 1000 plików');let offset=data.readUInt32LE(end+16),total=0;const files=new Map(),names=new Set();
 for(let n=0;n<count;n++){
  if(offset+46>data.length||data.readUInt32LE(offset)!==0x02014b50)throw Error('Nieprawidłowy katalog ZIP');
  const flags=data.readUInt16LE(offset+8),method=data.readUInt16LE(offset+10),compressed=data.readUInt32LE(offset+20),size=data.readUInt32LE(offset+24),nameLength=data.readUInt16LE(offset+28),extra=data.readUInt16LE(offset+30),comment=data.readUInt16LE(offset+32),local=data.readUInt32LE(offset+42);
  const name=data.subarray(offset+46,offset+46+nameLength).toString('utf8');offset+=46+nameLength+extra+comment;
  if(name.includes('\\')||name.startsWith('/')||name.includes(':')||name.includes('\0')||name.split('/').some(p=>p==='..'||p==='.'))throw Error('Nieprawidłowa ścieżka ZIP (wymagane /): '+name);
  if(name.endsWith('/'))continue;
  if(names.has(name.toLowerCase()))throw Error('Powtórzona nazwa: '+name);names.add(name.toLowerCase());
  if(flags&1||size>25*1024*1024||!['0','8'].includes(String(method)))throw Error('Niedozwolona kompresja, szyfrowanie lub rozmiar: '+name);
  if(local+30>data.length||data.readUInt32LE(local)!==0x04034b50)throw Error('Błędny nagłówek pliku');const start=local+30+data.readUInt16LE(local+26)+data.readUInt16LE(local+28);if(start+compressed>data.length)throw Error('Urwany ZIP');
  const bytes=data.subarray(start,start+compressed),body=method===0?Buffer.from(bytes):zlib.inflateRawSync(bytes,{maxOutputLength:25*1024*1024});if(body.length!==size)throw Error('Niezgodny rozmiar: '+name);total+=body.length;if(total>200*1024*1024)throw Error('ZIP przekracza 200 MiB');files.set(name,body);
 }
 return files;
}
function checkZip(file){
 const files=readZip(file);for(const name of ['index.html','_headers','version.json'])if(!files.has(name))throw Error('Brak pliku w głównym katalogu ZIP: '+name);
 const html=files.get('index.html').toString('utf8'),base=html.match(/<base\s+href="(\/assets\/[^\"]+\/)"/i)?.[1];
 for(const match of html.matchAll(/(?:src|href)="([^\"]+\.(?:js|css))"/g)){const name=match[1].startsWith('/')?match[1].slice(1):(base||'/').slice(1)+match[1];if(!files.has(name))throw Error('Brak zasobu pod dokładnym adresem WWW: /'+name);}
 const version=JSON.parse(files.get('version.json').toString('utf8'));if(base?base!=='/assets/'+version.release+'/':!html.includes('data-release="'+version.release+'"'))throw Error('Nieprawidłowa wersja zasobów');
 if([...files.keys()].some(f=>/\.pdf$/i.test(f)))throw Error('ZIP Pages nie może zawierać PDF-a');
 return files;
}
if(require.main===module){try{const file=process.argv[2],files=checkZip(file),flag=process.argv.indexOf('--metadata');if(flag>=0){const metadataFile=process.argv[flag+1],metadata=JSON.parse(fs.readFileSync(metadataFile,'utf8')),version=JSON.parse(files.get('version.json').toString('utf8'));if(metadata.id!==version.release)throw Error('Niezgodne metadane');metadata.status='ready';metadata.zipBytes=fs.statSync(file).size;fs.writeFileSync(metadataFile,JSON.stringify(metadata,null,2)+'\n');}console.log('OK: ZIP WWW, '+files.size+' plików; ścieżki /, style i skrypty zgodne.');}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={readZip,checkZip};
