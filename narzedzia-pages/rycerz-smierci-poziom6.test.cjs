'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 // część jednostkowa
 const unit=await page.evaluate(()=>{
  const hero=()=>{const h=WarcraftTest.validate(WarcraftTest.fresh());h.className='Paladyn';h.path='Rycerz Śmierci';h.level=6;
   h.pathBonuses={'Paladyn|Rycerz Śmierci':{choices:{},attributes:{}}};return h;};
  const h=hero(),c=WarcraftTest.calculate(h);
  const a=c.a,life=Math.max(2*a.STA/3+a.SPT/2,2*a.STA/3+a.STR/2),expected=Math.floor(life/5+6*life/20+10);
  const def=WarcraftPaths.definition(h,WarcraftPaths.perks(h).find(p=>p.name==='+3 SPT lub +3 STR'));
  // wybór SPT
  h.pathBonuses['Paladyn|Rycerz Śmierci'].attributes['p78-l6-1-2']=['SPT'];
  const c2=WarcraftTest.calculate(h);
  const delta=c2.a.SPT-c.a.SPT;
  // Spaczony Umysł: jednorazowe 33
  h.insanity=5;
  const changed=WarcraftDeathKnight.sync(h);
  const after=h.insanity;
  // redukcja (Racjonalizacja) — nie jest nadpisywana
  h.insanity=20;
  const changed2=WarcraftDeathKnight.sync(h);
  const after2=h.insanity;
  // flaga przeżywa walidację zapisu
  const v=WarcraftTest.validate(JSON.parse(JSON.stringify(h)));
  const preserved=WarcraftDeathKnight.sync(v)===false&&v.insanity===20;
  return {perks:WarcraftPaths.perks(h).map(p=>p.name),requests:WarcraftPosthumous.requests(h).map(r=>r.name),
   knight:WarcraftPosthumous.has(h,'knight'),hp:c.stats.hp,expected,note:(c.talentNotes.hp||''),
   attr:def.attributeChoices,delta,
   changed,after,changed2,after2,preserved,noteText:WarcraftDeathKnight.note(h)};
 });
 assert.ok(unit.perks.includes('Godzina Śmierci')&&unit.perks.includes('Spaczony Umysł')&&unit.perks.includes('+3 SPT lub +3 STR'));
 assert.deepEqual(unit.requests,['Godzina Śmierci'],'zmiana pośmiertna Godziny Śmierci zgłoszona');
 assert.equal(unit.knight,true,'Nieumarły Rycerz aktywny');
 assert.equal(unit.hp,unit.expected,'Życie wg korzystniejszego wzoru (2/3 STA + 1/2 SPT lub 1/2 STR)');
 assert.ok(/Nieumarły Rycerz/.test(unit.note)&&/−1/.test(unit.note),'notka o obniżonym leczeniu o 1');
 assert.deepEqual(unit.attr,[[{key:'SPT',amount:3},{key:'STR',amount:3}]],'wybór cechy +3 SPT lub +3 STR');
 assert.equal(unit.delta,3,'wybrana cecha +3 doliczona');
 assert.equal(unit.changed,true);assert.equal(unit.after,33,'Szaleństwo jednorazowo ustawione na 33');
 assert.equal(unit.changed2,false);assert.equal(unit.after2,20,'późniejsza redukcja nie nadpisywana');
 assert.equal(unit.preserved,true,'flaga przeżywa zapis i walidację');
 assert.ok(/Spaczony Umysł/.test(unit.noteText)&&/d100/.test(unit.noteText));
 // część UI: panel ścieżki + notka przy liczniku Szaleństwa
 await page.locator('[data-field=className]').selectOption('Paladyn');
 await page.evaluate(()=>{const d=document.querySelector('dialog[open]');if(d)d.querySelector('button:last-of-type')?.click();});
 await page.locator('#pathSelect').selectOption('Rycerz Śmierci');
 await page.locator('[data-field=level]').fill('6');
 await page.waitForTimeout(300);
 const ui=await page.evaluate(()=>{
  const h=WarcraftTest.hero?null:null;return {
   note:document.getElementById('insanityPathNote')?.textContent||'',
   insanity:document.getElementById('insanityCurrent')?.value,
   attrOptions:[...document.querySelectorAll('#pathBonuses select[data-path-attribute]')].map(s=>[...s.options].map(o=>o.textContent))};
 });
 assert.ok(/Spaczony Umysł/.test(ui.note)&&/33/.test(ui.note),'notka Spaczonego Umysłu widoczna przy Szaleństwie');
 assert.equal(ui.insanity,'33','licznik Szaleństwa pokazuje 33');
 assert.ok(ui.attrOptions.length>=1,'wybór cechy widoczny w panelu ścieżki');
 assert.deepEqual(errors,[]);
 console.log('PASS: Rycerz Śmierci — poziom 6: Godzina Śmierci (utrata zdolności rasowej do wyboru, Nieumarły Rycerz — korzystniejszy wzór Życia, leczenie od innych −1), Spaczony Umysł (jednorazowe 33 Szaleństwa, notka o podwójnym d100) i wybór +3 SPT lub +3 STR automatycznie');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
