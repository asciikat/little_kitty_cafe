const {launch,localApp,U,origin,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 await localApp(p.context(),false);
 const errors=[];
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
 p.setDefaultTimeout(6000);
 const tap=s=>p.tap(s);
 const confirm=()=>tap('#msgBtns button:nth-child(2)');
 const buy=async id=>{await tap('[data-get='+id+']');await confirm()};
 const check=async n=>assert.equal((await p.textContent('#cafeKp')).trim(),n.toLocaleString('en-US')+' kitty points');
 await p.clock.setFixedTime(new Date('2026-03-05T12:00Z'));
 await p.goto(U);
 await tap('#openParent');await p.fill('#sName','Test');await tap('#closeParent');
 await tap('#passportGo');await tap('#flightGo');await p.waitForSelector('[data-get=japan]');
 await tap('#upOv [data-close]');
 await tap('#adventureGo');await tap('[data-get=derpy]');
 assert.equal(await p.locator('#msgBtns button').count(),1);
 await p.evaluate(()=>{
   const {styles,change,spent,wearing}=Collection;
   for(const [id,,pts] of styles){
     const c=change({},{look:id,get:1,on:1},pts);
     if(!wearing(c)['buddy'+id]||spent(c)!==pts||change(c,{look:id,sell:true},pts))throw Error(id);
   }
   const k='pointquest.v1',s=JSON.parse(localStorage.getItem(k));
   if(!s)return;
   s.questWallet={total:7000};localStorage.setItem(k,JSON.stringify(s));
 });
 await p.reload();
 await tap('#modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
 await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
 await tap('#cafeGo');await buy('shades');await tap('#upOv [data-close]');
 await tap('#adventureGo');await buy('derpy');await check(6500);
 await buy('teddy');await check(4100);
 assert.ok(await p.isVisible('#kit.giant'));
 await tap('[data-mode=sell]');await tap('[data-sell=buddyteddy]');await confirm();await check(4460);
 assert.ok(await p.isVisible('#kit.giant'));
 await tap('#upOv [data-close]');await tap('#adventureGo');await tap('[data-filter=trip]');await buy('japan');
 await check(1260);await p.reload();await p.waitForSelector('#scene .jp-train');
 await tap('#kit');await p.waitForSelector('#scene .jp-burst');
 await tap('#outside');await tap('#adventureGo');await tap('[data-filter=trip]');await tap('[data-wear=japan]');
 await tap('#timeOfDay');await tap('#playGo');await tap('[data-play=dance]');
 await p.reload();await tap('#passportGo');
 assert.ok(await p.isVisible('#passport .stamped'));
 assert.match(await p.innerText('#passportPage'),/3 of 3 complete/);
 await tap('#passportClose');await tap('#outside');await tap('#passportGo');await tap('#flightGo');
 await p.waitForSelector('#scene .jp-train');
 await tap('#adventureGo');await tap('[data-filter=buddy]');await tap('[data-wear=buddysakura]');
 assert.ok(await p.isVisible('#kit .buddysakura'));
 await tap('[data-mode=sell]');assert.equal(await p.locator('[data-sell=buddysakura]').count(),0);
 await check(1260);assert.equal(await bal(p),'0');
 assert.ok(await p.evaluate(()=>Collection.wearing(JSON.parse(localStorage.getItem('pointquest.v1')).closet).shades));
 assert.deepEqual(errors,[]);console.log('Adventure test passed');
 }finally{await b.close()}
})()
