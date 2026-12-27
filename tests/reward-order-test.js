const {launch,localApp,U,bal,dismiss}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const b=await launch();
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
  await localApp(p.context(),false);
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  p.setDefaultTimeout(10000);
  await p.goto(U);
  const tap=s=>p.tap(s);
  const check=async(paw,kitty)=>{
    assert.equal(await bal(p),paw.toLocaleString('en-US'));
    assert.equal((await p.textContent('#cafeKp')).trim(),kitty.toLocaleString('en-US')+' kitty points');
  };
  const award=async(type,n)=>{
    if(!await p.isVisible('#bonusWallet'))await tap('#pointAdvanced summary');
    await p.selectOption('#bonusWallet',type);await p.fill('#bPts',String(n));await tap('#bGo');await dismiss(p);
  };
  assert.match(await p.innerText('#upNext'),/iPad.*40,000/);
  await tap('#openParent');await award('kitty',75);await check(0,75);
  // Reopen a pre-queue save with a balance.
  await p.evaluate(()=>{
    const k='pointquest.v1',s=JSON.parse(localStorage.getItem(k));
    delete s.queue;
    s.rewards=s.rewards.filter(r=>r.id!=='ipad400');
    localStorage.setItem(k,JSON.stringify(s));
  });
  await p.reload();await check(0,75);
  assert.match(await p.innerText('#upNext'),/iPad.*40,000/);
  await tap('#openParent');
  await tap('#queueExisting');
  await tap('[data-index="2"][data-shift="0"]');
  assert.equal(await p.locator('#rewardOrder>div').count(),2);
  await award('paw',1010);await check(1010,75);
  await award('both',20);await check(1030,95);
  await award('kitty',-5);await check(1030,90);
  await p.fill('#newGoalName','Skates');await p.fill('#newGoalCost','5000');await tap('#newGoalForm button');
  await tap('[data-index="2"][data-shift="-1"]');
  assert.match(await p.innerText('#upNext'),/Skates/);
  await tap('[data-index="1"][data-shift="1"]');
  if(process.env.SHOTS)await p.locator('#pointPanel').screenshot({path:'/tmp/panel.png'});
  await tap('#closeParent');
  await tap('[data-buy=rb10]');await tap('#msgBtns button:nth-child(2)');await check(30,90);
  assert.equal(await p.innerText('#aimName'),'iPad');
  assert.match(await p.innerText('#upNext'),/Skates/);
  await tap('#undoLast');await check(1030,90);await dismiss(p);
  assert.match(await p.innerText('#aimName'),/Roblox/);
  await tap('#redoLast');await p.reload();await check(30,90);
  assert.equal(await p.innerText('#aimName'),'iPad');
  await tap('#modeSwitch');await p.fill('#pin','4321');await p.fill('#pinAgain','4321');
  await Promise.all([p.waitForEvent('load'),tap('#pinGo')]);
  assert.equal(await p.isVisible('#bGo'),false);
  assert.equal(await p.isVisible('#rewardOrder'),false);
  assert.match(await p.innerText('#upNext'),/Skates/);
  assert.match(await p.innerText('#hist'),/Kitty only/);
  assert.deepEqual(errors,[]);console.log('Reward order passed');
 }finally{await b.close()}
})()
