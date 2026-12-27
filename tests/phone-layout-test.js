// PLAYWRIGHT_WEBKIT=1 exercises WebKit's intrinsic dialog sizing on a tablet.
const {start,U,launch}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
  const tablet={width:820,height:1180};
  const {docs,dev,bcast,done}=await start(process.env.PLAYWRIGHT_WEBKIT?()=>require('playwright').webkit.launch():launch);
  try{
    const key='testphone123';
    docs.kidviews[key]={device:'test-device',kid:'Test',closet:{phone:{got:1,m:1,on:1}},kp:1000,bal:25,rewards:[],rate:100};
    const kid=await dev(null,U+'?kid='+key,tablet);
    kid.setDefaultTimeout(15000);
    const check=async()=>{
      const bounds=await kid.locator('#kittyPhone').boundingBox();
      console.log(bounds);
      const {width,height}=kid.viewportSize();
      assert.ok(bounds&&bounds.width>250&&bounds.height>450&&bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<=width&&bounds.y+bounds.height<=height);
      await kid.waitForSelector('#kittyPhone [data-app=games]');
    };
    await kid.click('#phoneGo');
    await check();
    await kid.click('[data-app=style]');
    docs.kidviews[key].bal=30;
    bcast('kidviews',key);
    await kid.waitForFunction(()=>document.querySelector('#bal').textContent==='30');
    await kid.waitForSelector('[data-app=save]');
    await kid.click('.heartKey');
    await kid.setViewportSize({width:1180,height:820});
    await kid.waitForFunction(()=>innerWidth>innerHeight);
    await check();
    await kid.click('.closePhone');
    await kid.click('#phoneGo');
    await check();
    await kid.click('[data-app=games]');
    await kid.click('[data-app=play]');
    await kid.click('.jump');
    await kid.click('#kittyPhone [aria-label=Pause]');
    await kid.click('.closePhone');
    await kid.click('#phoneGo');
    await check();
    console.log('Phone opens, survives sync and rotation, closes and reopens');
  }finally{await done()}
})().catch(e=>{console.error(e);process.exitCode=1});
