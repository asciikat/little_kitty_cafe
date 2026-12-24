const {launch,localApp,U,log,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:375,height:812},hasTouch:true});
 await localApp(p.context(),false);
 p.setDefaultTimeout(6000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 const tap=s=>p.tap(s);
 const confirm=()=>tap('#msgBtns button:nth-child(2)');
 const check=async n=>assert.equal((await p.innerText('#upKp')).trim(),n+' kitty points');
 await p.clock.setFixedTime(new Date('2026-03-05T12:00Z'));
 await p.goto(U);
 await log(p,'#acts button:first-child',2);
 await tap('#modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
 await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
 await p.selectOption('#kittyGoal','japan');
 await tap('#pawGo');await check(250);
 assert.equal(await p.locator('[data-sell]').count(),0);
 const buy=async()=>{await tap('[data-mode=room]');await tap('[data-get=blanket]');assert.match(await p.innerText('#msgB'),/saving for Japan/);await confirm();await tap('[data-mode=sell]')};
 const sell=async()=>{await tap('[data-sell=blanket]');await confirm()};
 await buy();await check(125);
 await tap('[data-sell=blanket]');await tap('#msgBtns button:first-child');await check(125);
 await sell();await check(218.75);
 assert.equal(await p.locator('[data-sell]').count(),0);
 await tap('#undoCafe');await check(125);
 await sell();await buy();await check(93.75);await sell();await check(187.5);
 await p.reload();assert.equal(await p.inputValue('#kittyGoal'),'japan');
 await p.selectOption('#kittyGoal','shades');await tap('#kittyView');await confirm();
 assert.equal(await p.inputValue('#kittyGoal'),'');
 await p.reload();await tap('#pawGo');await check(87.5);
 await tap('[data-sell=shades]');assert.match(await p.innerText('#msgB'),/20 more/);await confirm();await check(207.5);
 await tap('#undoCafe');await check(87.5);await tap('[data-sell=shades]');await confirm();
 await tap('[data-mode=closet]');await tap('[data-get=shades]');await confirm();
 await tap('[data-mode=sell]');await tap('[data-sell=shades]');assert.match(await p.innerText('#msgB'),/25 less/);
 await confirm();await check(182.5);
 assert.equal(await bal(p),'250');assert.deepEqual(errors,[]);
 console.log('Resale passed');
 }finally{await b.close()}
})()
