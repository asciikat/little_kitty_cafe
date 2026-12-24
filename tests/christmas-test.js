const {launch,localApp,U,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,timezoneId:'Australia/Sydney'});
 await localApp(p.context(),false);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 p.setDefaultTimeout(6000);
 const tap=s=>p.tap(s);
 const day=async d=>{await p.clock.setFixedTime(new Date(d+'T00:05:00+11:00'));await p.evaluate(()=>window.dispatchEvent(new Event('focus')))};
 const check=async n=>assert.equal((await p.textContent('#cafeKp')).trim(),n+' kitty points');
 await day('2026-11-30');await p.goto(U);
 await tap('#modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
 await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
 await tap('#christmasGo');assert.equal(await p.locator('#doors :enabled').count(),0);
 await tap('#ozVisit');await p.waitForSelector('#scene .ozScene');await check(0);
 await day('2026-12-01');await tap('#passportGo');assert.match(await p.innerText('#aussieStamp'),/Nov 2026/);await tap('#aussieStamp');assert.equal(await p.locator('#doors :enabled').count(),1);
 await tap('[data-door="1"]');await check(10);await p.reload();await tap('#christmasGo');
 assert.ok(await p.isDisabled('[data-door="1"]'));
 await day('2026-12-24');assert.match(await p.innerText('#adventCount'),/1 sleep until/);
 assert.ok(await p.isDisabled('[data-door="25"]'));
 if(process.env.SHOTS)await p.screenshot({path:'/tmp/dec.png'});
 await day('2026-12-25');assert.match(await p.innerText('#adventCount'),/Merry/);
 await tap('[data-door="25"]');await check(60);
 await day('2026-12-31');await tap('[data-door="2"]');await check(70);
 await day('2027-01-01');assert.equal(await p.locator('#doors :enabled').count(),0);
 await day('2027-12-01');await tap('[data-door="1"]');await check(80);
 await tap('#adventDone');await tap('#outside');await p.waitForSelector('#scene [data-piece=bed]');
 await tap('#adventureGo');await tap('[data-filter=buddy]');await tap('[data-wear=buddykoala]');
 assert.ok(await p.isVisible('#kit .buddykoala'));assert.equal(await bal(p),'0');
 await tap('[data-filter=trip]');await tap('[data-wear=australia]');await tap('#ozVisit');
 await p.waitForSelector('#scene .ozScene');assert.deepEqual(errors,[]);
 console.log('Christmas passed');
 }finally{await b.close()}
})()
