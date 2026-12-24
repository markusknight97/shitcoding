'use strict';
const catalog=require('./build-paths.cjs');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{assetFile}=require('../narzedzia-pages/sciezki.cjs'),c={};vm.createContext(c);vm.runInContext(fs.readFileSync(assetFile(path.resolve(__dirname,'..'),'dane-zdolnosci.js'),'utf8')+';this.data=ABILITY_DATA',c);
if(process.argv.includes('--gifts')){for(const a of c.data.abilities)if(/Odczarowanie|Oczyszczenie|^Gniew|Turlanie|Ognista Tarcza|Sadz|Dotyk|Podstawy obrony|Zasoby Rytualne|Forma Cieni/i.test(a.name))console.log(a.id+' | '+a.bookId+' | '+a.name);process.exit();}
for(const [key,p]of Object.entries(catalog))for(const m of p.milestones)for(const a of m.perks){
 const sentences=a.text.split(/\. (?=[A-ZĄĆĘŁŃÓŚŹŻ])/);
 for(const text of sentences)if(/(?:[Oo]trzymuj(?:esz|e) zdolno|[Rr]ozpoczyna.*zdolno|[Zz]yskujesz zdolno)/.test(text))console.log(key+' | '+m.level+' | '+a.name+' | '+text);
}
