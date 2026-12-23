// Regression checks for the bedroom and dress-up shop, including a child on another device.
// Uses the local Playwright origin and in-memory Firebase from standin.js.
const {start,check,U,W,log,bal}=require('./standin.js');
const state=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('pointquest.v1')));
const kittyPoints=async p=>Number((await p.textContent('#upKp')).replace(/[^0-9]/g,''));
const painting='#upOv [data-piece=painting]';
const toggle=id=>'#upOv [data-wear='+id+']';
const close=p=>p.click('#upOv [data-close]');
const buy=async(p,id)=>{
  await p.click('#upOv [data-get='+id+']');
  await p.click('#msgBtns button:nth-child(2)');
  await p.waitForSelector(toggle(id));
};
async function dragPainting(p,delta){
  const piece=p.locator(painting);
  await piece.scrollIntoViewIfNeeded();
  const {x,y,width,height}=await piece.boundingBox();
  await p.mouse.move(x+width/2,y+height/2);
  await p.mouse.down();
  await p.mouse.move(x+width/2+delta,y+height/2+8,{steps:8});
  await p.mouse.up();
  await p.click('#placeHere');
}
async function waitFor(predicate){
  for(let i=0;i<100;i++){if(await predicate())return true;await W(100)}
  return false;
}

(async()=>{
  const {dev,docs,done}=await start();
  try{
    const parent=await dev('parent@example.org',U,{width:820,height:1180});
    // Exercise the same rules that process child requests, without writing a save.
    const rules=await parent.evaluate(()=>{
      const {change,wearing,spent}=Collection;
      const buy=(c,look)=>change(c,{look,get:1,on:1},4000);
      const outfit=buy(buy(buy({},'shades'),'headset'),'controller');
      const tablet=buy(outfit,'ipad'),w=wearing(tablet);
      const preset=change(tablet,{look:'preset1',outfit:{ipad:1,tiara:1,painting:1}},4000);
      const clipped=change({}, {look:'painting',get:1,on:1,x:-1e6,y:1e6},50).painting;
      const home=buy(buy(buy({},'painting'),'studio'),'castle');
      return {
        clash:w.ipad===1&&!w.controller&&w.shades===1&&w.headset===1&&!!tablet.controller.got,
        preset:Object.keys(preset.preset1.outfit).join()==='ipad'&&spent(preset)===spent(tablet),
        bounds:clipped.x>=RoomArt.pieces.painting.w/2&&clipped.y<=500,
        affordability:!change({}, {look:'painting',get:1,on:1,pts:0},49)&&
          !change({}, {look:'desk',on:1},4000),
        upgraded:!!home.studio.got&&!wearing(home).studio&&wearing(home).castle&&wearing(home).painting
      };
    });
    check('Changing handheld toys keeps the previous toy and unrelated wearables',rules.clash);
    check('A saved outfit can only reference owned clothing and costs nothing',rules.preset);
    check('Out-of-range furniture positions stay in the room',rules.bounds);
    check('Requests cannot choose prices or equip an unpurchased item',rules.affordability);
    check('Switching homes keeps earlier homes and decorations',rules.upgraded);
    await log(parent,'[data-act=b1]',3);
    await log(parent,'[data-act=b1]',3);
    const before=(await state(parent)).log;
    await parent.click('#roomGo');
    check('Two long rides earn a full week of paw points and 1,000 kitty points',
      await bal(parent)==='1,000'&&await kittyPoints(parent)===1000);
    await parent.click('#upOv [data-get=painting]');
    await parent.click('#msgBtns button:first-child');
    check('Cancelled purchase leaves the room and the balance alone',
      !(await state(parent)).closet.painting&&await kittyPoints(parent)===1000);
    await buy(parent,'painting');
    check('Buying the painting places it once and costs 50 kitty points',
      await parent.isVisible(painting)&&await kittyPoints(parent)===950);
    await dragPainting(parent,65);
    const moved=(await state(parent)).closet.painting;
    check('The painting saves its custom position',
      Number.isFinite(moved.x)&&Number.isFinite(moved.y)&&moved.on===1);
    await parent.click(toggle('painting'));
    check('Storing the painting keeps ownership and costs nothing',
      !await parent.isVisible(painting)&&(await state(parent)).closet.painting.got===moved.got&&
      await kittyPoints(parent)===950);
    await parent.click(toggle('painting'));
    await close(parent);
    await parent.reload();
    await parent.click('#roomGo');
    const placed=(await state(parent)).closet.painting;
    check('Restoring and reloading preserve its placement and price',
      await parent.isVisible(painting)&&placed.x===moved.x&&placed.y===moved.y&&
      await kittyPoints(parent)===950);
    await close(parent);

    await parent.click('#cafeGo');
    await buy(parent,'headset');
    await buy(parent,'controller');
    let closet=(await state(parent)).closet;
    check('A headset and a controller can be used together with room decorations',
      closet.headset.on===1&&closet.controller.on===1&&closet.painting.on===1&&
      await kittyPoints(parent)===400);
    await parent.click(toggle('headset'));
    closet=(await state(parent)).closet;
    check('Removing a headset leaves the controller in place',
      !closet.headset.on&&closet.controller.on===1&&await kittyPoints(parent)===400);
    await parent.click(toggle('headset'));
    await parent.click('#saveLook');
    await parent.click('[data-save="1"]');
    await parent.click('#clearLook');
    closet=(await state(parent)).closet;
    check('Take all off keeps a saved outfit and the decorated room',
      !closet.headset.on&&!closet.controller.on&&closet.painting.on===1&&
      closet.preset1.outfit.headset===1&&closet.preset1.outfit.controller===1);
    await parent.click('[data-apply="1"]');
    closet=(await state(parent)).closet;
    check('Restoring the outfit re-equips both items for free',
      closet.headset.on===1&&closet.controller.on===1&&await kittyPoints(parent)===400);
    await close(parent);

    await parent.click('#playGo');
    await parent.click('[data-play=game]');
    check('Equipping the controller unlocks a playable reaction',
      await parent.isVisible('#reaction')&&await parent.isVisible('#kit .tabby-game'));
    await parent.click('#playGo');
    await parent.click('#timeOfDay');
    await parent.reload();
    check('The night setting and accessories survive a reload',
      await parent.getAttribute('#timeOfDay','aria-label')==='Switch to day'&&
      (await state(parent)).closet.headset.on===1);

    await parent.click('#openParent');
    await parent.click('#famSign');
    await parent.click('#famStart');
    await parent.click('#kidMake');
    await parent.waitForFunction(()=>document.querySelector('#kidLink').value.includes('?kid='));
    const key=(await parent.inputValue('#kidLink')).split('kid=')[1];
    const cafe=()=>docs.cafes[docs.kidviews[key].cafe].state;
    await parent.click('#closeParent');
    const child=await dev(null,U+'?kid='+key,{width:390,height:844});
    await child.click('#cafeGo');
    check('Child starts with the same closet balance on a phone',await kittyPoints(child)===400);
    await buy(child,'shades');
    check('Sunglasses are purchased with kitty points only',
      await kittyPoints(child)===300&&await bal(child)==='1,000');
    check('Child purchase reaches the parent and clears its pending request',
      await waitFor(()=>cafe().closet.shades?.on===1&&!docs.kidviews[key].claims.length));
    await close(child);
    await child.click('#roomGo');
    await dragPainting(child,36);
    check('The child can rearrange furniture across devices',
      await waitFor(()=>Number.isFinite(cafe().closet.painting.x)&&
        cafe().closet.painting.x!==moved.x&&!docs.kidviews[key].claims.length));
    await close(child);
    await child.reload();
    await child.click('#roomGo');
    check('All purchases survive reopening with the correct child balance',
      await child.isVisible(painting)&&await kittyPoints(child)===300);
    check('Every item and move left real rewards and activity records untouched',
      await bal(child)==='1,000'&&await bal(parent)==='1,000'&&
      JSON.stringify((await state(parent)).log)===JSON.stringify(before));
  }catch(e){
    check('Bedroom interactions ran to completion',false,e.stack);
  }finally{
    await done();
  }
})();
