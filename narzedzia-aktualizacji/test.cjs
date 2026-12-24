'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const L=require('./lib.cjs'),app=path.resolve(__dirname,'..'),base=L.snapshot(app);
const {assetFile}=require('../narzedzia-pages/sciezki.cjs');
test('Bieżący katalog i konfiguracja przechodzą walidację',()=>assert.deepEqual(L.validate(base),[]));
test('Porównanie tych samych danych nie zgłasza zmian',()=>{const d=L.compareSnapshots(base,base);assert.equal(d.abilities.changed.length,0);assert.equal(d.balance,null);assert.equal(d.changedFiles.length,0);});
test('Raport rozpoznaje koszt i balans, a nie tylko zmianę pliku',()=>{const next=structuredClone(base),a=next.abilities.abilities.find(a=>a.cost>0);a.cost+=1;next.balance.pu.starting+=1;const d=L.compareSnapshots(base,next);assert.equal(d.abilities.changed.length,1);assert.deepEqual(d.abilities.changed[0].fields,['cost']);assert.ok(d.balance);});
test('Raport proponuje alias, ale nie nadaje go automatycznie',()=>{const next=structuredClone(base),a=next.abilities.abilities[0],old=a.id;a.id+='-nowa-nazwa';const d=L.compareSnapshots(base,next);assert.equal(d.aliasSuggestions[0].from,old);assert.equal(Object.keys(next.release.abilityAliases).length,0);});
test('Walidacja blokuje kolizje ID, złą Księgę i cykle aliasów',()=>{const next=structuredClone(base);next.abilities.abilities[1].id=next.abilities.abilities[0].id;next.abilities.abilities[0].bookId='nie-istnieje';next.release.abilityAliases={a:'b',b:'a'};const errors=L.validate(next);assert.ok(errors.some(e=>e.includes('Powtórzone')));assert.ok(errors.some(e=>e.includes('Brak księgi')));assert.ok(errors.some(e=>e.includes('Cykl')));});
test('Wstawienie strony PDF nie jest zmianą wszystkich dalszych stron',()=>{const old=[{number:1,text:'Pierwsza strona'},{number:2,text:'Druga strona'}],next=[{number:1,text:'Nowy wstęp'},{number:2,text:'Pierwsza strona'},{number:3,text:'Druga strona'}],d=L.comparePages(old,next);assert.equal(d.moved.length,2);assert.equal(d.changes.length,1);assert.equal(d.changes[0].status,'added-or-unmatched');});
test('Raport zachowuje obie wartości zmienionych zasad',()=>{const d=L.comparePages([{number:1,text:'Ognisty pocisk zadaje obrażenia 10 celom w odległości 20 jednostek.'}],[{number:1,text:'Ognisty pocisk zadaje obrażenia 12 celom w odległości 25 jednostek.'}]);assert.equal(d.changes[0].status,'changed');assert.match(d.changes[0].beforeText,/10/);assert.match(d.changes[0].afterText,/12/);});
test('Stare ID migracją przechodzi na nowe; wycofane zakupy są archiwizowane',()=>{
 const files=['wersja-zasad.js','balans.js','podrecznik.js','rasy.js','ekwipunek.js','bronie.js','sciezki.js','dane-zasad.js','umiejetnosci.js','dane-zdolnosci.js','zdolnosci.js'];
 const runtime=vm.runInNewContext(files.map(f=>fs.readFileSync(assetFile(app,f),'utf8')).join('\n')+';({A:WarcraftAbilities,R:RULE_RELEASE})',{}, {timeout:10000});
 const id=base.abilities.abilities.find(a=>a.cost>0).id;runtime.R.abilityAliases['stare-id']=id;
 const state=JSON.parse(JSON.stringify(runtime.A.validate({purchases:['stare-id','wycofane-id']})));assert.deepEqual(state.purchases,[id]);assert.deepEqual(state.archivedPurchases,['wycofane-id']);assert.deepEqual(JSON.parse(JSON.stringify(runtime.A.validate(state))).archivedPurchases,['wycofane-id']);
});
