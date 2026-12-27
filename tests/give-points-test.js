const assert=require('node:assert/strict');
const {launch,localApp,start,U}=require('./standin');

// Read the same two balances that a parent or a paired child sees.
async function balances(page,paw,kitty){
  await page.waitForFunction(([p,k])=>
    document.querySelector('#bal').textContent.trim()===String(p) &&
    document.querySelector('#cafeKp').textContent.trim()===k+' kitty points',
    [paw,kitty],{timeout:8000});
}
async function choose(page,wallet,amount){
  await page.click('#giftPanel [data-to="'+wallet+'"]');
  await page.click('#giftPanel [data-n="'+amount+'"]');
}
async function emptyAmount(page){
  assert.equal(await page.locator('#giftPanel [data-n][aria-pressed=true]').count(),0);
  assert.ok(await page.isDisabled('#giftConfirm'));
}
async function local(){
  const b=await launch();
  try{
    const p=await b.newPage({viewport:{width:360,height:800},hasTouch:true});
    p.setDefaultTimeout(8000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await localApp(p.context(),false);
    await p.goto(U);
    await p.tap('#givePoints');
    assert.equal(await p.innerText('#giftRate'),'1 paw point = $0.01');
    await p.tap('#giftBack');
    await p.tap('#openParent');
    assert.match(await p.innerText('#pointGuide'),/100 paw points = \$1/);
    await p.fill('#sRate','50');
    assert.match(await p.innerText('#parentRate'),/1 paw point = \$0.02/);
    await p.fill('#sRate','100');
    await p.tap('#settingsGift');
    await emptyAmount(p);
    await choose(p,'both',50);
    await p.tap('#giftPanel [data-n="50"]'); // A repeat tap is still just 50.
    await balances(p,0,0);
    for(const id of ['#giftKitty','#giftPaw'])assert.match(await p.innerText(id),/50/);
    await p.tap('#giftConfirm');
    await balances(p,50,50);
    assert.ok(await p.isVisible('#giftReceipt'));
    await p.tap('#giftDone');
    await emptyAmount(p);

    await choose(p,'kitty','other');
    for(const text of ['0','-5','1.5']){
      await p.fill('#giftCustom',text);
      assert.ok(await p.isDisabled('#giftConfirm'),text+' must not be a gift');
    }
    await p.fill('#giftCustom','300');
    await balances(p,50,50);
    assert.match(await p.innerText('#giftKitty'),/350/);
    assert.doesNotMatch(await p.innerText('#giftPaw'),/350/);
    await p.tap('#giftConfirm');
    await balances(p,50,350);
    await p.tap('#giftDone');
    await emptyAmount(p);
    assert.equal(await p.inputValue('#giftCustom'),'');
    assert.equal(await p.locator('#giftPanel [data-to=kitty][aria-pressed=true]').count(),0);
    await choose(p,'paw',100);
    await p.tap('#giftConfirm');
    await balances(p,150,350);
    await p.tap('#giftUndo');
    await balances(p,50,350);
    await p.reload();
    await balances(p,50,350);
    await p.tap('#givePoints');
    await choose(p,'paw','other');
    await p.fill('#giftCustom','300');
    await p.tap('#giftConfirm');
    await balances(p,350,350);
    await p.tap('#giftSplit');
    await p.fill('[data-reward=rb10]','300');
    await p.fill('[data-reward=ipad400]','51');
    assert.ok(await p.isDisabled('#giftSave'));
    await p.fill('[data-reward=ipad400]','30');
    assert.match(await p.innerText('#giftRemaining'),/20 of 350/);
    await p.tap('#giftSave');
    await p.tap('#giftBack');
    await p.reload();
    await balances(p,350,350);
    assert.match(await p.innerText('#pawPots'),/300 saved[\s\S]*30 saved/);
    assert.ok(await p.isDisabled('[data-buy=r2]'));
    await p.tap('#givePoints');
    await choose(p,'paw','other');
    await p.fill('#giftCustom','700');
    await p.tap('#giftConfirm');
    await p.tap('#giftBack');
    await p.tap('[data-buy=rb10]');
    await p.tap('#msgBtns button:nth-child(2)');
    await balances(p,50,350);
    assert.match(await p.innerText('#pawPots'),/30 saved/);
    assert.doesNotMatch(await p.innerText('#pawPots'),/300 saved/);
    assert.deepEqual(errors,[]);
    console.log('Local gifts, preview, input validation, reset and Undo passed');
  }finally{await b.close()}
}

async function family(){
  const {dev,done}=await start();
  try{
    const adult=async email=>{
      const p=await dev(email,U);
      p.setDefaultTimeout(8000);
      await p.click('#openParent');
      await p.click('#famSign');
      return p;
    };
    const dad=await adult('dad@example.com');
    await dad.click('#famStart');
    await dad.fill('#famEmail','mum@example.com');
    await dad.click('#famAdd');
    await dad.waitForSelector('#famList:has-text("mum@example.com")');
    await dad.click('#kidMake');
    await dad.waitForFunction(()=>document.querySelector('#kidLink').value);
    const kid=await dev(null,await dad.inputValue('#kidLink'),{width:820,height:1180});
    await balances(kid,0,0);
    assert.equal(await kid.isVisible('#giftPanel'),false);
    assert.equal(await kid.isVisible('#givePoints'),false);
    const mum=await adult('mum@example.com');
    await mum.waitForSelector('#famMembers');
    for(const p of [dad,mum]){
      await p.click('#closeParent');
      await p.click('#givePoints');
    }
    await choose(dad,'kitty',100);
    await dad.click('#giftConfirm');
    await balances(kid,0,100);
    await balances(mum,0,100);
    await choose(mum,'paw',25);
    await mum.click('#giftConfirm');
    await balances(dad,25,100);
    await balances(kid,25,100);
    // Undo Dad's earlier gift without removing Mum's newer entry.
    await dad.click('#giftUndo');
    await balances(mum,25,0);
    await balances(kid,25,0);
    await dad.click('#giftSplit');
    await dad.fill('[data-reward=rb10]','10');
    await dad.fill('[data-reward=ipad400]','5');
    await dad.click('#giftSave');
    for(const p of [kid,mum])await p.waitForFunction(()=>document.querySelector('#pawPots').textContent.includes('10 saved'),null,{timeout:8000});
    await balances(kid,25,0);
    await dad.click('#giftBack');
    await dad.click('#givePoints');
    await choose(dad,'paw','other');
    await dad.fill('#giftCustom','980');
    await dad.click('#giftConfirm');
    await dad.click('#giftBack');
    await dad.click('[data-buy=rb10]');
    await dad.click('#msgBtns button:nth-child(2)');
    await balances(dad,5,0);
    await dad.click('#tUndo');
    assert.match(await dad.innerText('#pawPots'),/10 saved/);
    await kid.waitForFunction(()=>document.querySelector('#bal').textContent.trim()==='1,005',null,{timeout:8000});
    if(await kid.isVisible('#yayGo'))await kid.click('#yayGo');
    kid.setDefaultTimeout(9000);
    await kid.click('#kidSplit');
    await kid.fill('[data-reward=rb10]','300');
    await kid.fill('[data-reward=ipad400]','706');
    assert.ok(await kid.isDisabled('#giftSave'));
    await kid.fill('[data-reward=ipad400]','30');
    assert.ok(!await kid.isVisible('#giftConfirm'));
    await kid.click('#giftSave');
    for(const p of [dad,mum,kid]){
      await p.waitForFunction(()=>document.querySelector('#pawPots').textContent.includes('300 saved'),null,{timeout:9000});
      assert.match(await p.innerText('#pawPots'),/30 saved/);
    }
    await kid.reload();
    await kid.waitForSelector('#kidSplit');
    assert.match(await kid.innerText('#pawPots'),/300 saved/);
    assert.equal(await kid.innerText('#bal'),'1,005');
    console.log('Shared balances and independent Undo passed');
  }finally{await done()}
}

local().then(family).catch(e=>{console.error(e);process.exitCode=1});
