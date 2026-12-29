const {launch,localApp,U}=require('./standin');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await launch();
 try{
 const p=await browser.newPage({viewport:{width:390,height:844}});
 await localApp(p.context(),false);await p.goto(U);
 const results=await p.evaluate(async()=>{
   const phone=Collection.change({}, {look:'phone',get:1,on:1},1500);
   const bad=Collection.change(phone,{look:'bakery',get:1},1499);
   let c=Collection.change(phone,{look:'bakery',get:1},1500);
   if(bad||!c.bakery||Collection.spent(c)!==1500||Collection.change(c,{look:'bakery',sell:true},1500))throw Error('Wrong cost or resale');
   const screen=document.createElement('section');
   document.body.append(screen);
   const stop=KittyBakery.start(screen,()=>({c}),async changes=>{c=Collection.change(c,changes[0],1500);return !!c},()=>{});
   const tap=id=>{
     const b=screen.querySelector('[data-bake="'+id+'"]');
     if(!b||b.disabled)throw Error(id+' unavailable');
     b.click();
   };
   for(let n=0;n<12;n++){
     tap('order'+n);
     const label=screen.querySelector('.borderSlip b').textContent;
     const iced=screen.querySelector('.borderSlip small').textContent.split(' · ')[1].split(' ')[0];
     const pattern=[...screen.querySelectorAll('.bpattern>*')].map(el=>el.innerHTML);
     for(const flavour of label.split(' › '))tap('mix'+['Vanilla','Cocoa','Berry','Matcha'].indexOf(flavour));
     tap('oven');
     await new Promise(resolve=>{
       function check(){
         if(Math.abs(parseFloat(screen.querySelector('.bgauge i').style.left)-50)<10)resolve();
         else requestAnimationFrame(check);
       }
       check();
     });
     tap('stop');tap('ice'+['Cream','Choc','Pink','Mint'].indexOf(iced));
     const treats=[...screen.querySelectorAll('.btreats svg')].map(el=>el.innerHTML);
     pattern.forEach((icon,j)=>{if(icon!=='·'){tap('pick'+treats.indexOf(icon));tap('spot'+j)}});
     tap('serve');await Promise.resolve();await Promise.resolve();
     if(c.bakeryBook.stars[n]!==3)throw Error('Incorrect score for order '+n);
     tap('menu');
   }
   stop();return [KittyBakery.total(c),KittyBakery.rank(c),Collection.spent(c)];
 });
 assert.deepEqual(results,[36,'Royal pastry chef',1500]);
 console.log('All 12 recipes, 36 stars, final title and one-time charge passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
