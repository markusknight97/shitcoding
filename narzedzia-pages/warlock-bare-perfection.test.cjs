'use strict';
const assert=require('node:assert/strict');
const deps=process.argv.includes('--deps')?process.argv[process.argv.indexOf('--deps')+1]:'C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules';
const {chromium}=require(require.resolve('playwright',{paths:[deps]}));
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const r=await page.evaluate(()=>{
  const state=hero=>{const c=WarcraftTest.calculate(hero);return {a:c.a,armorExact:c.armorExact};};
  const goła=(key,milestone,perk,level)=>{const h=WarcraftTest.validate(WarcraftTest.fresh());const [cls,path]=key.split('|');h.className=cls;h.path=path;h.level=level||8;h.pathBonuses={[key]:{choices:{[milestone]:[perk]}}};return h;};
  const baseOf=hero=>{const copy=WarcraftTest.validate(JSON.parse(JSON.stringify(hero)));delete copy.pathBonuses;return state(copy);};
  const variant=(hero,torso)=>{const copy=WarcraftTest.validate(JSON.parse(JSON.stringify(hero)));copy.armorPieces.torso={...WarcraftEquipment.fresh().torso,...torso};return state(copy);};
  // Łowca Demonów (str. 151, +0,5 Pancerza)
  const hunter=goła('Czarnoksiężnik|Łowca Demonów','l8-2','p151-l8-2-0');
  // Mnich|Droga Ostrza (str. 118, +1 Pancerza)
  const monk=goła('Mnich|Droga Ostrza','l11-2','p118-l11-2-0',12);
  return {
   hunter:{base:baseOf(hunter),bare:state(hunter),worn:variant(hunter,{type:'light',name:'Kurtka'}),customUntyped:variant(hunter,{type:'none',name:'Wisiorek Łowcy'}),customTyped:variant(hunter,{type:'cloth',name:'Naszyjnik Tkaninowy'})},
   monk:{base:baseOf(monk),bare:state(monk),worn:variant(monk,{type:'light',name:'Kurtka'}),customUntyped:variant(monk,{type:'none',name:'Wisiorek Mnicha'}),customTyped:variant(monk,{type:'cloth',name:'Naszyjnik Tkaninowy'})}
  };
 });
 const attrs=['WS','BS','STR','AGY','STA','PER','INT','SPT','CHA'],hunterExpected=2+Math.floor(8/5),monkExpected=2+Math.floor(12/5);
 for(const k of attrs)assert.equal(r.hunter.bare.a[k],r.hunter.base.a[k]+hunterExpected,'hunter bare attr '+k);
 assert.equal(r.hunter.bare.armorExact,r.hunter.base.armorExact+0.5,'hunter bare armor');
 for(const k of attrs)assert.equal(r.hunter.worn.a[k],r.hunter.base.a[k],'hunter worn torso disables attrs '+k);
 assert.equal(r.hunter.worn.armorExact,r.hunter.base.armorExact+1.25,'hunter worn torso disables armor');
 for(const k of attrs)assert.equal(r.hunter.customUntyped.a[k],r.hunter.base.a[k]+hunterExpected,'hunter custom untyped torso keeps attrs '+k);
 assert.equal(r.hunter.customUntyped.armorExact,r.hunter.base.armorExact+0.5,'hunter custom untyped torso keeps armor');
 for(const k of attrs)assert.equal(r.hunter.customTyped.a[k],r.hunter.base.a[k],'hunter typed custom torso disables attrs '+k);
 assert.equal(r.hunter.customTyped.armorExact,r.hunter.base.armorExact+0.75,'hunter typed custom torso disables armor');
 for(const k of attrs)assert.equal(r.monk.bare.a[k],r.monk.base.a[k]+monkExpected,'monk bare attr '+k);
 assert.equal(r.monk.bare.armorExact,r.monk.base.armorExact+1,'monk bare armor');
 for(const k of attrs)assert.equal(r.monk.worn.a[k],r.monk.base.a[k],'monk worn torso disables attrs '+k);
 assert.equal(r.monk.worn.armorExact,r.monk.base.armorExact+1.25,'monk worn torso disables armor');
 for(const k of attrs)assert.equal(r.monk.customUntyped.a[k],r.monk.base.a[k]+monkExpected,'monk custom untyped torso keeps attrs '+k);
 assert.equal(r.monk.customUntyped.armorExact,r.monk.base.armorExact+1,'monk custom untyped torso keeps armor');
 for(const k of attrs)assert.equal(r.monk.customTyped.a[k],r.monk.base.a[k],'monk typed custom torso disables attrs '+k);
 assert.equal(r.monk.customTyped.armorExact,r.monk.base.armorExact+0.75,'monk typed custom torso disables armor');
 assert.deepEqual(errors,[]);
 console.log('PASS: Goła Doskonałość — Łowca Demonów (str. 151, +0,5) i Mnich|Droga Ostrza (str. 118, +1): atrybuty i pancerz przy pustym tułowiu; custom bez rodzaju pancerza pozostaje „goły”, element z rodzajem wyłącza premię');
}catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}})();
