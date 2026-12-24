const {launch,localApp,U}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 await localApp(p.context(),false);
 p.setDefaultTimeout(6000);
 await p.goto(U);
 const tap=id=>p.tap('#'+id+' svg');
 for(const width of [320,768,1180,390]){
   await p.setViewportSize({width,height:844});
   assert.equal(await p.locator('#modeBar svg').count(),5);
   assert.ok(await p.locator('#modeBar').evaluate(el=>el.scrollWidth<=el.clientWidth));
   if(process.env.SHOTS)await p.locator('.den').screenshot({path:'/tmp/nav'+width+'.png'});
 }
 await tap('adventureGo');await p.waitForSelector('[data-filter=trip]');await p.tap('#upOv [data-close]');
 await tap('passportGo');await p.tap('#passportClose');
 await tap('pawGo');await p.waitForSelector('.awning');await p.tap('#upOv [data-close]');
 await tap('modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
 await Promise.all([p.waitForEvent('load'),p.tap('#pinGo')]);
 assert.equal(await p.innerText('#modeLabel'),'Grown-ups');
 await tap('ideaLink');await p.waitForSelector('#wishForm');
 assert.ok(p.url().endsWith('#wishBand'));
 console.log('Shortcuts passed');
 }finally{await b.close()}
})()
