const {launch,localApp,U,log,dismiss,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 await localApp(p.context(),false);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 p.setDefaultTimeout(6000);
 const tap=s=>p.tap(s);
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('pointquest.v1')));
 await p.goto(U);
 await log(p,'#acts button:first-child',1);
 await tap('#undoLast');assert.equal(await bal(p),'0');
 await tap('#redoLast');assert.equal(await bal(p),'100');
 await tap('#openParent');await tap('#addAct');const n=(await saved()).acts.length;
 await tap('#undoSettings');assert.equal((await saved()).acts.length,n-1);
 await tap('#closeParent');
 await tap('#modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
 await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
 assert.equal(await p.isVisible('#undoBar'),false);
 await tap('#roomGo');await tap('[data-get=painting]');await tap('#msgBtns button:nth-child(2)');
 assert.ok((await saved()).closet.painting.got);
 await tap('#undoCafe');assert.ok(!(await saved()).closet?.painting?.got);
 await tap('#upOv [data-close]');await tap('#redoLast');
 assert.ok((await saved()).closet.painting.got);
 await p.fill('#wName','Fish');await tap('#wGo');await dismiss(p);
 await tap('[data-wrm]');await tap('#undoLast');
 assert.equal((await saved()).ideas[0].name,'Fish');
 await tap('#undoLast');await tap('#undoLast');
 assert.equal(await p.isVisible('#undoLast'),false);
 assert.equal(await bal(p),'100');assert.deepEqual(errors,[]);
 console.log('Undo test passed');
 }finally{await b.close()}
})()
