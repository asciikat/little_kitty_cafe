const {start,U,launch}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const {dev,done,docs,bcast}=await start(process.env.WEBKIT?()=>require('playwright').webkit.launch():launch);
 try{
 const key='testbakery123';
 docs.kidviews[key]={device:'test-device',kid:'Test',closet:{phone:{got:1,m:1,on:1}},kp:1499,bal:350,rewards:[],rate:100};
 const p=await dev(null,U+'?kid='+key,{width:820,height:1180});p.setDefaultTimeout(10000);
 const app=id=>p.click('[data-app='+id+']'),tap=id=>p.click('[data-bake='+id+']');
 async function shot(i){
   if(process.env.SHOTS)await p.locator('#kittyPhone').screenshot({path:'/tmp/bake'+i+'.png'});
   console.log(i,await p.locator('.bake,.screen .page').evaluate(e=>[e.clientHeight,e.scrollHeight]));
 }
 await p.click('#phoneGo');await app('shop');await shot(0);await app('offer');
 assert.equal(await p.locator('[data-app=buyBake]').count(),0);
 docs.kidviews[key].kp=1500;bcast('kidviews',key);await p.waitForFunction(()=>document.querySelector('#cafeKp').textContent.includes('500'));
 await app('games');await app('offer');await shot(1);await app('buyBake');await p.waitForSelector('.bake');await shot(2);
 assert.equal((await p.innerText('#cafeKp')).trim(),'0 kitty points');
 assert.equal(await p.innerText('#bal'),'350');
 await tap('order0');await shot(3);await tap('mix0');await tap('oven');await shot(4);await tap('stop');await shot(5);await tap('ice2');await shot(6);await tap('spot2');await shot(7);await tap('serve');await p.waitForSelector('.bscore');await shot(8);
 await tap('menu');await tap('order1');await tap('menu');await tap('free');
 for(const id of ['mix1','mix2','mix3','oven','stop','ice3','spot0','pick2','spot2','pick1','spot4'])await tap(id);
 await shot(9);await tap('serve');await p.waitForSelector('[data-bake=again]');await p.reload();await p.click('#phoneGo');await app('games');await app('bake');await shot(10);
 assert.ok(await p.isEnabled('[data-bake=order1]'));
 assert.equal(docs.kidviews[key].claims.filter(x=>x.look==='bakery').length,1);
 assert.equal(docs.kidviews[key].claims.find(x=>x.look==='bakeryBook').design,'123:3:0x2x1');
 await tap('shuffle');await shot(11);
 }finally{await done()}
})().catch(e=>{console.error(e);process.exitCode=1});
