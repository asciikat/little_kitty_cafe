const {launch,localApp,U,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,timezoneId:'Australia/Sydney'});
 await localApp(p.context(),false);
 const day=async n=>{await p.clock.setFixedTime(new Date('2026-03-'+n+'T05:00:00Z'));await p.evaluate(()=>window.dispatchEvent(new Event('focus')))};
 await day(13);
 p.setDefaultTimeout(5000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 const tap=s=>p.tap(s);
 const kp=async n=>assert.equal((await p.innerText('#cafeKp')).trim(),n+' kitty points');
 await p.goto(U);
 assert.equal(await p.locator('[data-quest]').count(),7);
 await tap('#questEdit');await p.fill('#questRows input[type=number] >> nth=0','100');
 await tap('#questAdd');await p.fill('#questRows div:last-child input:first-child','Feed cat');
 await tap('#questSave');
 await tap('#modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
 await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
 assert.equal(await p.isVisible('#questEdit'),false);
 await tap('[data-quest=bag]');await kp(100);await tap('#undoLast');await kp(0);
 await tap('#redoLast');await p.reload();await kp(100);
 assert.ok(await p.isDisabled('[data-quest=bag]'));
 for(let i=0;i<7;i++)await p.locator('[data-quest]:enabled').first().tap();
 await kp(300);await tap('#undoLast');await kp(230);await tap('#redoLast');await kp(300);
 await day(14);assert.equal(await p.locator('[data-quest]').count(),0);
 await day(15);assert.equal(await p.locator('[data-quest]').count(),0);
 await day(16);assert.equal(await p.locator('[data-quest]:enabled').count(),8);
 await tap('[data-quest=bag]');await kp(400);
 await tap('#roomGo');await tap('[data-get=painting]');await tap('#msgBtns button:nth-child(2)');
 await p.reload();await kp(350);assert.equal(await bal(p),'0');
 assert.deepEqual(errors,[]);console.log('Quests passed');
 }finally{await b.close()}
})()
