'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright');
const {createPreview}=require('./preview.cjs');
(async()=>{
 const server=createPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const result=await page.evaluate(()=>{
   const h=WarcraftTest.fresh(),c=WarcraftTest.calculate(h),D=WarcraftDailyLimits;
   const parsed=['Raz dziennie. Można użyć 3 razy na dobę.','3 razy dziennie. 0 razy na dobę.','Efekt trwa przez 24 godziny.','Raz na cel na dzień.','Dwa razy dziennie. Raz na sojusznika na dzień.'].map(text=>D.limit({id:'review',name:'test',kind:'aktywna',text},h,c));
   const hooks=[[WarcraftFeastBlessing,'newDay'],[WarcraftMageDecisions,'newDay'],[WarcraftTitanHeir,'newDay'],[WarcraftTitanPantheon,'newDay'],[WarcraftClassBooks,'newDay'],[WarcraftCooking,'rest'],[WarcraftForge,'dawn']];
   const originals=hooks.map(([object,key])=>object[key]),calls=[];
   h.dailyUses={demo:2};h.castingTurns={turn:7,uses:{demo:{turn:7,count:1},'cooldown:demo':{turn:7,count:5},'reduction:demo':{turn:7,count:1},unrelated:{turn:7,count:2}}};
   try{
    hooks.forEach(([object,key],i)=>{object[key]=hero=>{
     calls.push([i,hero.dailyUses.demo??null]);
     if(i===0){hero.dailyUses.added=1;hero.castingTurns.uses['cooldown:added']={turn:7,count:5};}
     return i===6?['test +1']:undefined;
    };});
    const note=D.newDay(h);
    return {parsed,calls,note,uses:h.castingTurns.uses,turn:h.castingTurns.turn,daily:h.dailyUses};
   }finally{hooks.forEach(([object,key],i)=>{object[key]=originals[i];});}
  });
  assert.deepEqual(result.parsed,[3,0,null,null,2]);
  assert.deepEqual(result.calls,[[0,2],[1,2],[2,2],[3,2],[4,null],[5,null],[6,null]]);
  assert.deepEqual(result.uses,{unrelated:{turn:7,count:2}});assert.deepEqual(result.daily,{});assert.equal(result.turn,7);
  assert.equal(result.note,'Nowy dzień: odnowiono dzienne limity użyć (dzień / doba / 24 godziny / noc); zakończono dzienne efekty posiłków. O świcie wzmocnienia odnowiły ładunki: test +1');
  assert.deepEqual(errors,[]);console.log('PASS: last applicable daily limit, target-only exclusions, exact reset hook order, cleanup and unchanged report');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
