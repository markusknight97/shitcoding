'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const result=await page.evaluate(()=>{
   const E=WarcraftEquipment,W=WarcraftWeapons,I=WarcraftInventory;
   const values=[undefined,null,false,0,'text',[],{},
    {name:'x'.repeat(230),effects:'y'.repeat(10020),type:'none',catalogId:'none'},
    {name:'Stary amulet',type:'plate',catalogId:'sword2',equipped:false,grip:2,weight:-4,die:0,divisor:0,bonuses:{STR:-1.3,INT:Infinity}},
    {name:'Tarcza',type:'accessory',catalogId:'shield',rarity:'relic',equipped:true,weight:2.7,hitBonus:3.5,armorBonus:-0.5,resistBonus:Infinity,damageAttr:'INT',divisor:4,die:120,statBonuses:{hp:5,energy:-2,bogus:3},forgeMechanical:true,nagaBelt:true,soulId:'soul-1'},
    {type:'__proto__',catalogId:'__proto__',rarity:'constructor',weight:NaN,damageAttr:'no',bonuses:{STR:1000001}},
    {forgeGifts:[],forgeCharges:{},type:'cloth',catalogId:'customMelee'}];
   const snapshots=[];
   for(const source of values){
    snapshots.push(E.validate(Object.fromEntries(Object.keys(E.slots).map(slot=>[slot,source]))));
    snapshots.push(W.validate({main:source,off:source}));
    for(const slot of Object.keys(E.slots))snapshots.push(I.validate([{id:'test',name:' Test ',slot,armor:source,weapon:source}]));
   }
   const food=SHOP_ITEMS.filter(i=>i.category==='Artykuły spożywcze');
   for(const entry of food)snapshots.push(I.validate([{name:'3 × '+entry.name,effects:'Suplement Przedmiotów, str. '+entry.page+'.',weight:6}]));
   const tech=SHOP_ITEMS.filter(i=>i.originalName);
   for(const entry of tech)for(const prefix of ['','PROJEKT: ']){
    const item={name:'2 × '+entry.originalName,effects:prefix+entry.originalName+'\nKsięga Technologii, str. '+entry.page+'.'};
    snapshots.push([WarcraftTrade.itemName(item),WarcraftTrade.itemEffects(item)]);
   }
   let checks=0;const check=(value,message)=>{if(!value)throw Error(message);checks++;};
   const beforeE=E.fresh,beforeW=W.fresh;
   E.fresh=()=>{throw Error('Inventory must not construct all armor slots');};
   W.fresh=()=>{throw Error('Inventory must not construct both hands');};
   try{
    const records=I.validate(Array.from({length:500},(_,i)=>({id:'i'+i,name:'Przedmiot '+i,slot:'torso',armor:{type:'plate',bonuses:{STR:2}},weapon:{catalogId:'sword1'}})));
    check(records.length===500,'full inventory survives validation');
    records[0].armor.bonuses.STR=99;check(records[1].armor.bonuses.STR===2,'armor bonuses are not shared');
    records[0].weapon.bonuses.STR=99;check(records[1].weapon.bonuses.STR===0,'weapon bonuses are not shared');
    const a=I.fresh(),b=I.fresh();a.weapon.bonuses.STR=5;a.armor.bonuses.STR=5;
    check(b.weapon.bonuses.STR===0&&b.armor.bonuses.STR===0,'fresh records own nested profiles');
   }finally{E.fresh=beforeE;W.fresh=beforeW;}
   return {snapshots,checks};
  });
  assert.deepEqual(errors,[]);
  const digest=createHash('sha256').update(JSON.stringify(result.snapshots)).digest('hex');
  assert.equal(digest,'09d6f309fe698d45b1308397babfe586e1e10cc94b1b58aa19d350e6f0c471bf','Equipment/catalog output differs from pre-review baseline');
  console.log('PASS: '+result.snapshots.length+' pre-review equipment and catalog snapshots + '+result.checks+' allocation/isolation checks');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
