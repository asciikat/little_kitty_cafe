const {start,U}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const {dev,done}=await start();
 try{
 const p=await dev('dad@example.com',U);
 p.setDefaultTimeout(8000);
 await p.click('#openParent');await p.click('#famSign');await p.click('#famStart');await p.click('#closeParent');
 await p.click('#givePoints');await p.click('[data-to=kitty]');await p.click('[data-n=other]');await p.fill('#giftCustom','1000');await p.click('#giftConfirm');await p.click('#giftBack');
 await p.click('#openParent');await p.click('#kidMake');await p.waitForFunction(()=>document.querySelector('#kidLink').value);
 const kid=await dev(null,await p.inputValue('#kidLink'),{width:390,height:844});kid.setDefaultTimeout(8000);
 const tap=sel=>kid.click(sel);
 const app=id=>tap('[data-app='+id+']');
 const shot=async n=>{if(process.env.SHOTS)await kid.screenshot({path:'/tmp/phone'+n+'.png'})};
 await tap('#shopGo');await tap('[data-get=phone]');await shot(0);await tap('#msgBtns button:nth-child(2)');
 await kid.waitForSelector('#kittyPhone');await shot(1);
 assert.equal(await kid.textContent('#bal'),'0');
 assert.equal((await kid.textContent('#cafeKp')).trim(),'0 kitty points');
 await app('style');await tap('[data-key=skin][data-option="1"]');await app('save');
 await app('games');await shot(2);await app('play');await shot(3);await tap('.jump');
 await kid.waitForTimeout(450);await tap('#kittyPhone .hud button');await shot(4);await tap('.jump');
 await kid.waitForSelector('[data-app=play]');await shot(5);await app('play');
 await kid.evaluate(()=>{
   window.jumpTimer=setInterval(()=>{
     const hint=document.querySelector('#kittyPhone .hint');
     if(!hint){clearInterval(window.jumpTimer);return}
     if(hint.textContent.includes('Tap to start')||hint.textContent.includes('Jump now'))document.querySelector('#kittyPhone .jump').click();
   },32);
 });
 await kid.waitForSelector('#kittyPhone .title:has-text("Golden cup")',{timeout:120000});
 await shot(6);
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('pointquest.v1')).closet?.phoneStats?.won,null,{timeout:10000});
 await kid.reload();await tap('#phoneGo');await app('trophies');await shot(7);
 assert.match(await kid.innerText('#kittyPhone'),/★ Golden cup/);
 assert.equal(await kid.locator('#kittyPhone').evaluate(el=>el.style.getPropertyValue('--shell')),'#a2f2d8');
 await tap('.closePhone');await shot(8);
 console.log('Phone purchase, pause, win, sync and reload passed');
 }finally{await done()}
})().catch(e=>{console.error(e);process.exitCode=1});
