'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const saved=await page.evaluate(()=>localStorage.getItem('warcraft-rpg-10.1-local-v1'));
 await page.locator('#menuToggle').click();await page.locator('.sidebar [data-tab="help"]').click();assert.equal(await page.locator('#help').isVisible(),true);
 const text=await page.locator('#help').innerText();for(const expected of ['Twoje postacie','Podsumowanie','Cechy','Umiejętności','Ekwipunek','Zdolności','Podręcznik','Ołówki, korekty i kolory','Upływ czasu','Przedmiot Używalny','masa × ilość','noszony pancerz nie','Dodaj bez opłaty','Leczenie i nakładanie Osłon wpisujesz ręcznie','nie odnawia zasobów'])assert.ok(text.includes(expected),expected);
 for(const obsolete of ['BEZ KODOWANIA. BEZ SERWERA.','Czwarta zakładka zawiera','PU ograniczone do określonej Księgi nadal rozliczaj ręcznie','W „Ekwipunku i pieniądzach”'])assert.equal(text.includes(obsolete),false,obsolete);
 assert.equal(await page.locator('#help .eyebrow').count(),0);assert.equal(await page.evaluate(()=>localStorage.getItem('warcraft-rpg-10.1-local-v1')),saved);
 assert.deepEqual((await page.locator('#help h2').allTextContents()).slice(0,5),['Jak uruchomić?','Automatyczny zapis na Twoim urządzeniu','Opcjonalna kopia zapasowa','Zmiana komputera, telefonu lub przeglądarki','Pierwsza postać']);assert.equal(text.includes('Otwórz otrzymany adres strony karty'),false);assert.equal(text.includes('nie musisz pobierać paczki'),false);
 for(const expected of ['Cloudflare','nie oznacza przechowywania Twoich postaci w chmurze','Automatyczny zapis na Twoim urządzeniu','Zmiana komputera, telefonu lub przeglądarki','wyeksportuj każdą osobno','kopie nie synchronizują się same','Import dodaje nową kopię'])assert.ok(text.includes(expected),expected);
 for(const obsolete of ['Kliknij dwukrotnie plik','Internet nie jest potrzebny','Zostaw aplikację w tym samym folderze'])assert.equal(text.includes(obsolete),false,obsolete);
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 console.log('PASS: current help, no obsolete slogan/instructions, menu access, unchanged player data and mobile');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
