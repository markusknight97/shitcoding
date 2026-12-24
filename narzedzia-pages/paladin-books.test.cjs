'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const T=WarcraftTest,A=WarcraftAbilities,E=WarcraftAbilityEffects,h=T.fresh();h.className='Paladyn';h.level=25;h.attrs.CHA.base=60;h.attrs.SPT.base=60;h.attrs.STA.base=60;h.abilityState=A.fresh();h.abilityState.extraBooks=['pal-protection@3','pal-retribution@3','pal-light@3'];
  const faith='pal-protection:2:niezachwiana-wiara',guard='pal-protection:3:ochrona-przed-falszywymi-bogami',passive='pal-protection:1:swiatlo-mnie-broni';
  const base=T.calculate(h);h.abilityState.purchases=[passive,faith,guard,'pal-protection:2:dar-krolow'];const c=T.calculate(h);
  WarcraftTime.onCast(A.byId[faith],h,c,{},'failure');const failure=T.calculate(h).armor===c.armor;
  WarcraftTime.onCast(A.byId[faith],h,c,{},'success');WarcraftTime.onCast(A.byId[guard],h,c,{},'success');const active=T.calculate(h),stable=JSON.stringify(active)===JSON.stringify(T.calculate(h));
  const saved=T.validate(JSON.parse(JSON.stringify(h))),persist=T.calculate(saved).armor===active.armor;
  WarcraftTime.nextTurn(h);const next=T.calculate(h);WarcraftTime.nextTurn(h);const expired=T.calculate(h);
  for(let i=0;i<10;i++)WarcraftTime.nextTurn(h);const armorExpired=T.calculate(h).armor===c.armor;
  h.abilityState.purchases.push('pal-retribution:3:prawdziwy-krzyzowiec','pal-retribution:1:egzorcysta','pal-light:3:uswiecone-modlitwy','pal-protection:3:uswiecony-grunt','pal-protection:2:konsekracja');h.abilityHistory={'pal-light:3:uswiecone-modlitwy':1,'pal-protection:3:uswiecony-grunt':20};
  const text=id=>E.effective(A.byId[id],h,T.calculate(h));const crusader=text('pal-retribution:1:cios-krzyzowca'),exorcist=text('pal-light:1:obdarowanie-wiara'),ground=text('pal-protection:2:konsekracja');h.level=24;const locked=text('pal-protection:2:konsekracja');
  return {resist:c.resist-base.resist,failure,armor:active.armor-c.armor,expectedArmor:Math.floor(c.a.CHA/20),resistance:active.resist-c.resist,expectedResistance:10+Math.floor(c.a.CHA/2),next:next.resist===active.resist,expired:expired.resist===c.resist,armorExpired,stable,persist,crusader,exorcist,ground,locked};
 });
 assert.equal(r.resist,1);for(const key of ['failure','next','expired','armorExpired','stable','persist'])assert.equal(r[key],true,key);assert.equal(r.armor,r.expectedArmor);assert.equal(r.resistance,r.expectedResistance);assert.match(r.crusader,/Czas rzucania: darmowe/);assert.match(r.crusader,/Szansa: pewne/);assert.match(r.exorcist,/Egzorcysta — obrażenia: 1d20\+2\+1\/10 CHA \+ 2/);assert.match(r.ground,/obszarowe \(5\)/);assert.match(r.locked,/obszarowe \(4\)/);
 console.log('PASS: Paladin resistance, timed armor/resistance, failure, expiry, persistence, stable calculation, Crusader, Exorcist and Ground advances');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
