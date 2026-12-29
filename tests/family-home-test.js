const {start,U,launch}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const {dev,done}=await start(process.env.WEBKIT?()=>require('playwright').webkit.launch():launch);
 try{
 const url=U+'?family=1';
 const p=await dev('dad@example.com',url);
 const shot=async id=>{if(process.env.SHOTS)await p.screenshot({path:'/tmp/fam'+id+'.png'})};
 const click=async sel=>{console.log(sel);await p.click(sel)};
 p.setDefaultTimeout(20000);
 await p.waitForSelector('#gateMain');await shot(0);
 await click('#gateMain');await click('#gateCreate');
 await p.waitForSelector('#familyGive');await shot(1);
 await click('#familyGive');await click('[data-to=both]');await click('[data-n="50"]');await click('#giftConfirm');await click('#giftDone');
 assert.equal(await p.innerText('#familyPaws'),'50');
 for(const [key,id] of [['activities','acts'],['rewards','shop'],['history','hist'],['full','phoneGo']]){
   await click('[data-family="'+key+'"]');await p.waitForSelector('#'+id);await click('[data-family=home]');
 }
 await click('[data-family=settings]');await shot(2);
 await click('[data-section=basicsPanel]');await p.fill('#sName','Sahara');await click('#closeParent');
 await click('[data-section=kidBox]');await shot(3);await click('#kidMake');await p.waitForFunction(()=>document.querySelector('#kidLink').value);
 const kid=await dev(null,await p.inputValue('#kidLink'),{width:820,height:1180});
 await kid.waitForSelector('#kidSplit');assert.equal(await kid.isVisible('#familyHome'),false);
 await p.waitForSelector('#kidStatus:has-text("Paired")');await click('#closeParent');
 await click('[data-section=famBox]');await p.fill('#famEmail','mum@example.com');await click('#famAdd');await p.waitForSelector('#famList:has-text("mum@example.com")');
 const mum=await dev('mum@example.com',await p.inputValue('#famLink'));
 mum.setDefaultTimeout(20000);await mum.click('#gateMain');await mum.waitForSelector('#familyGive');assert.equal(await mum.innerText('#familyPaws'),'50');
 await click('#closeParent');await click('#closeParent');if(process.env.SHOTS)await p.waitForTimeout(5000);await shot(4);
 await click('[data-family=ideas]');await p.waitForSelector('#wishBand');
 await click('[data-family=home]');await click('[data-family=settings]');await click('[data-section=famBox]');await click('#famSign');await p.waitForSelector('#gateMain');
 assert.equal(await p.isVisible('#familyDesk'),false);
 console.log('Family home passed');
 }finally{await done()}
})().catch(e=>{console.error(e);process.exitCode=1});
