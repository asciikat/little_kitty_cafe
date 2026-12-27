const {launch,localApp,U,log,dismiss,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 await localApp(p.context(),false);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 p.setDefaultTimeout(9000);
 const tap=s=>p.tap(s);
 const reload=async()=>Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
 await p.goto(U);
 await log(p,'#acts button:first-child',1);
 const before=await bal(p);
 console.log('balance',before);
 await tap('#modeSwitch');
 await p.fill('#pin','4321');await p.fill('#pinAgain','4321');await reload();
 await p.reload();
 for(const s of ['#openParent','#acts','#kSelf','[data-buy]','[data-aim]','[data-rm]'])assert.equal(await p.isVisible(s),false,s);
 await tap('#kidSplit');
 await p.fill('[data-reward=rb10]','70');
 await p.fill('[data-reward=ipad400]','31');
 assert.ok(await p.isDisabled('#giftSave'));
 await p.fill('[data-reward=ipad400]','30');
 await tap('#giftSave');
 await p.reload();
 assert.match(await p.innerText('#pawPots'),/70 saved[\s\S]*30 saved/);
 assert.equal(await bal(p),before);
 await tap('#roomGo');await tap('[data-get=painting]');await tap('#msgBtns button:nth-child(2)');
 await p.reload();
 assert.equal(await bal(p),before);
 assert.ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('pointquest.v1')).closet.painting.got));
 for(const k of ['cafe','gift']){
 await p.selectOption('#wishKind',k);
 await p.fill('#wName',k==='gift'?'Roblox card':'Bubble bowl');
 await p.fill('#wWhy','<b>test</b>');
 await tap('#wGo');await dismiss(p);
 }
 await tap('#modeSwitch');await p.fill('#pin','1234');await tap('#pinGo');
 await p.waitForSelector('#pinError:has-text("Incorrect")');
 await p.fill('#pin','4321');await reload();
 await p.waitForSelector('#openParent');
 assert.equal(await p.locator('.wish').count(),2);
 assert.equal(await p.locator('[data-wshop]').count(),1);
 assert.equal(await p.locator('.wish .why b').count(),0);
 await tap('[data-wseen]');
 await Promise.all([p.waitForEvent('load'),tap('#modeSwitch')]);
 assert.equal(await p.isVisible('#openParent'),false);
 assert.match(await p.innerText('#wishes'),/saw this/);
 assert.equal(await bal(p),before);assert.deepEqual(errors,[]);
 console.log('Kids mode passed');
 }finally{await b.close()}
})()
