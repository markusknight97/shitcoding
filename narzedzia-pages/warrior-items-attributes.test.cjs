'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();try{
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const result=await page.evaluate(()=>{
  const T=WarcraftTest,F=WarcraftWarriorFurther,W=WarcraftWeapons,E=WarcraftEquipment,keys=E.attributes;let checks=0;
  const equal=(actual,expected,message)=>{if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error(message+': '+JSON.stringify({actual,expected}));checks++;};
  const vector=values=>Object.fromEntries(keys.map(k=>[k,values[k]||0]));
  const clone=h=>JSON.parse(JSON.stringify(h));
  const fresh=(path,level,spec)=>{const h=T.fresh();h.className='Wojownik';h.path=path;h.level=level;h.startingEquipmentClass='Wojownik';h.hands=W.fresh();h.armorPieces=E.fresh();if(spec)h.talents={'Wojownik':{10:'Wojownik:10:'+spec}};F.sync(h,T.calculate(h));return h;};
  const delta=(h,base)=>{const c=T.calculate(h);return Object.fromEntries(keys.map(k=>[k,c.a[k]-base.a[k]]));};
  const noItems=h=>{const copy=clone(h);copy.hands=W.fresh();copy.armorPieces=E.fresh();return T.calculate(copy);};
  const rows=[];
  for(let level=1;level<=25;level++){
   const step=1+Math.floor(level/5);
   for(const spec of [undefined,1,2,3]){
    const h=fresh('Pogromca',level,spec),base=noItems(h),arms=spec===2&&level>=10;
    const expected=vector({STR:step+(arms?1:0),STA:step+(arms?1:0),PER:arms?step+1:0,AGY:arms?step+1:0});
    equal(delta(h,base),vector({}),'harpoon bag only '+level+'/'+spec);
    const item=clone(h.inventory[0].weapon);
    for(const slot of ['main','off']){h.hands=W.fresh();h.hands[slot]=clone(item);equal(delta(h,base),expected,'harpoon '+slot+' '+level+'/'+spec);}
    h.hands.main={...W.freshItem(),catalogId:'sword2'};
    equal(delta(h,noItems(h)),vector({}),'harpoon locked off-hand '+level+'/'+spec);
    h.hands=W.fresh();h.hands.main=clone(item);if(arms){h.hands.main.grip=2;equal(delta(h,base),expected,'two-handed arms harpoon '+level);}
    const loaded=T.validate(clone(h));equal(delta(loaded,noItems(loaded)),expected,'harpoon reload '+level+'/'+spec);
    h.hands=W.fresh();equal(delta(h,base),vector({}),'harpoon removed '+level+'/'+spec);
   }
   const h=fresh('Karczemny Awanturnik',level),base=noItems(h),expected=vector({STR:2,STA:step,CHA:step});
   equal(delta(h,base),vector({}),'mug bag only '+level);
   const item=clone(h.inventory[0].weapon);
   for(const slot of ['main','off']){h.hands=W.fresh();h.hands[slot]=clone(item);equal(delta(h,base),expected,'mug weapon '+slot+' '+level);}
   h.hands.main={...W.freshItem(),catalogId:'sword2'};equal(delta(h,base),vector({}),'mug locked off-hand '+level);
   h.hands=W.fresh();F.convertMug(h);equal(delta(h,base),vector({}),'mug talisman bag only '+level);
   if(!WarcraftInventory.equip(h,h.inventory[0].id))throw Error('cannot equip mug talisman');
   equal(delta(h,base),expected,'mug talisman '+level);
   h.hands.main=clone(item);equal(delta(h,base),expected,'mug duplicates do not double bonuses '+level);
   const loaded=T.validate(clone(h));equal(delta(loaded,noItems(loaded)),expected,'mug reload '+level);
   h.hands=W.fresh();h.armorPieces=E.fresh();equal(delta(h,base),vector({}),'mug removed '+level);
   if([1,5,10,15,20,25].includes(level))rows.push({level,harpoon:{STR:step,STA:step},armsHarpoon:level>=10?{STR:step+1,STA:step+1,PER:step+1,AGY:step+1}:null,mug:{STR:2,STA:step,CHA:step}});
  }
  return {checks,rows};
 });
 assert.deepEqual(errors,[]);console.log(JSON.stringify(result.rows));console.log('PASS: '+result.checks+' exact attribute vectors, levels 1–25, both hands, locked off-hand, Arms, mug talisman, bag/removal, duplicate prevention and reload');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
