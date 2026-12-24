// A fresh browser with no family backend. The published build can also be checked
// in an isolated browser, without accessing or changing any family records.
const {launch,localApp,U,log,bal}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
  const live=process.env.CHECK_PAGES==='1';
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,timezoneId:'Australia/Sydney',ignoreHTTPSErrors:!!process.env.PROXY_TLS});
  if(!live)await localApp(p.context(),false);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(15000);
  await p.clock.setFixedTime(new Date('2026-12-25T00:05:00+11:00'));
  await p.goto(live?'https://asciikat.github.io/little_kitty_cafe/':U);
  const tap=s=>p.tap(s);
  const check=async(paw,kitty)=>{
    assert.equal(await bal(p),paw.toLocaleString('en-US'));
    assert.equal((await p.textContent('#cafeKp')).trim(),kitty.toLocaleString('en-US')+' kitty points');
  };
  const pin=async first=>{
    await tap('#modeSwitch');await p.fill('#pin','4321');
    if(first)await p.fill('#pinAgain','4321');
    await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
  };
  await log(p,'[data-act=b1]',3);
  await log(p,'[data-act=b1]',3);
  await check(1000,1000);
  await pin(true);
  assert.equal(await p.locator('[data-buy]').count(),0);
  await tap('#christmasGo');
  // Exercise every door in a single Sydney Christmas morning.
  for(let n=1;n<=25;n++)await p.locator('[data-door="'+n+'"]').evaluate(b=>b.click());
  assert.equal(await p.locator('#doors :enabled').count(),0);
  await tap('#adventDone');await check(1000,1330);
  await tap('#roomGo');await tap('[data-get=painting]');await tap('#msgBtns button:nth-child(2)');
  await tap('#upOv [data-close]');await check(1000,1280);
  await pin(false);
  await tap('[data-buy=rb10]');await tap('#msgBtns button:nth-child(2)');
  await check(0,1280);
  await tap('#undoLast');await check(1000,1280);
  assert.match(await p.textContent('#aimName'),/Roblox/);
  const backup=await p.evaluate(()=>localStorage.getItem('pointquest.v1'));
  await tap('#openParent');await tap('#resetAll');await tap('#msgBtns button:nth-child(2)');await check(0,0);
  await p.fill('#bkIn',backup);await tap('#restore');await tap('#msgBtns button:nth-child(2)');
  // Restoring a complete goal can display the milestone celebration over Settings.
  if(await p.isVisible('#yayGo'))await tap('#yayGo');
  await tap('#closeParent');await p.reload();await check(1000,1280);
  assert.equal(await p.isVisible('#openParent'),false);
  await tap('#christmasGo');assert.equal(await p.locator('#doors :enabled').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Family flow passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
