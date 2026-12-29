// A purchase is one permanent closet record. Visibility and position can change for free.
// Only ids and choices travel from the child device. Prices and eligibility are always
// resolved again here by the adult client when it processes the child's pending claims.
window.Collection = (() => {
  const all = [];
  function add(slot,id,name,pts,description,options) {
    all.push({slot,id,name,pts,description,options});
  }
  add('head','headset','Headset',250,'Paw-print headphones with a tiny mic.');
  add('face','shades','Shades',100,'A little superstar energy.');
  add('top','jacket','Varsity jacket',150,'Mint green with strawberry sleeves.');
  add('hand','controller','Controller',300,'Unlock a victory jump in Playtime.');
  add('hand','phone','Kitty Phone',1000,'Includes Boba Kitty Run! Tap your phone to play, collect trophies and style your case.');
  add('hand','ipad','Strawberry iPad',500,'Tap the screen with tiny paws.');
  add('head','bunny','Bunny hat',180,'Two extra ears for the cosiest days.');
  add('hand','boba','Boba tea',120,'Sip a strawberry treat in Playtime.');
  add('bottom','skirt','Bow skirt',140,'Mix and match it with a jacket.');
  add('hair','hair','Pop ponytails',225,'A pair of purple ponytails.');
  add('outfit','dress','Stage dress',350,'A little sparkle for the big stage.');
  add('hand','mic','Heart mic',250,'Sing along to the kitty dance.');
  add('head','beanie','Snow beanie',125,'A bobble hat for cold mornings.');
  add('neck','scarf','Stripy scarf',90,'Wrap up warm.');
  add('coat','silver','Silver fur',300,'Try a silver tabby coat.');
  add('friend','penguin','Pip the penguin',300,'A chilly little friend.');
  add('head','tiara','Moon tiara',450,'A rare crown of golden stars.');
  add('back','wings','Fairy wings',600,'Rare wings for moonlit adventures.');
  add('outfit','gown','Moon gown',500,'Wear the night sky.');
  add('eyes','eyes','Sparkly eyes',200,'Shiny anime eyes with stars.');
  add('paws','loaf','Loaf mode',200,'Bread paws or the whole loaf.',['Bread paws','Full loaf']);
  add('head','toast','Toast',200,'A buttery hat or a toast costume.',['Toast hat','Full toast']);
  add('outfit','yukata','Firework yukata',500,'Ready for the summer festival.');

  add('room','painting','Kitty painting',50,'Hang a portrait anywhere on the wall.');
  add('room','pillow','Star pillow',100,'A sunny star to cuddle.');
  add('room','rug','Fluffy rug',150,'The softest spot in the room.');
  add('room','lights','Star lights',200,'Hang a string of twinkling lights.');
  add('room','plush','Bunny plush',250,'A bedtime snuggle buddy.');
  add('room','fish','Bubbles',350,'A goofy goldfish on a stand. Tap to make faces together!');
  add('room','desk','Gaming desk',800,'A pink gaming setup with a paw-print chair.');
  add('room','shelf','Book shelf',180,'Keep favourite stories within reach.');
  add('room','lamp','Bedside lamp',150,'Tap the lamp to switch day and night.');
  add('room','blanket','Paw blanket',125,'A soft pink cover for the bed.');
  add('room','gift','Surprise box',200,'Tap to see what pops out!');
  add('home','studio','Blossom loft',1000,'Move your bedroom to a loft with a blossom view.');
  add('home','castle','Cloud palace',2000,'Bring your own furniture to a castle in the clouds.');
  const styles=[
    ['derpy','Derpy',400,'Sunny egg','#ffe588','#f88e28','#ffa947'],
    ['skater','Skater',600,'Mini skateboard','#b6f3a3','#218565','#75ce9d'],
    ['surf','Surfer',800,'Sea star','#93eff3','#087cad','#4bc9df'],
    ['emo','Emo',1000,'Bat heart','#ae9acb','#362642','#796294'],
    ['rock','Rock',1250,'Lightning guitar','#ff9aab','#822041','#d64b6b'],
    ['royal','Princess',1500,'Crystal wand','#ffcee9','#cc5095','#f796ca'],
    ['spirit','Spirit Hunter',1800,'Spirit flame','#c4d6ff','#404679','#7986d9'],
    ['teddy','Giant Plush',2400,'Honey bear','#edba86','#925135','#c58152']
  ];
  for(const [id,name,pts,gift] of styles){
    const bonus='buddy'+id;
    all.push({slot:'style',id,name:name+' Kitty',pts,bonus,permanent:true,
      description:'Keep this style forever. Includes '+gift+' to wear or sell separately.'});
    all.push({slot:'buddy',id:bonus,name:gift,pts:Math.floor(pts/10)*2,requires:id,
      description:'A floating companion for any kitty. Tap again to put it away.'});
  }
  all.push({id:'japan',slot:'trip',name:'Japan holiday',pts:3200,permanent:true,
    description:'A permanent return ticket. Visit Mount Fuji, watch the train and tap kitty for fireworks. Switch back home anytime.'});
  all.push({id:'australia',slot:'trip',name:'Christmas in Australia',pts:0,permanent:true});
  all.push({id:'buddykoala',slot:'buddy',name:'Christmas koala',pts:0,permanent:true,souvenir:true});
  const adventTotal=c=>Object.entries(c||{}).reduce((sum,[key,value])=>{
    const door=/^advent[0-9]{4}_(\d+)$/.exec(key);
    return door&&value?.got&&+door[1]>=1&&+door[1]<=25?sum+Christmas.reward(+door[1]):sum;
  },0);
  const sights=['jpLights','jpFireworks','jpDance'];
  all.push({id:'buddysakura',slot:'buddy',name:'Sakura charm',pts:0,permanent:true,souvenir:true});
  all.push({id:'bakery',slot:'game',name:'Kitty Bakery',pts:500,permanent:true,requires:'phone'});
  const lookup=new Map(all.map(l=>[l.id,l]));
  const isClothes=l=>!['game','room','home','style','buddy','trip'].includes(l.slot);
  const clothes=all.filter(isClothes);
  const byId=id=>lookup.get(id);
  const owned=(c,id)=>!!(c && c[id] && c[id].got);
  // Stable surprise for about one in five first-time items. No re-roll on refresh or Undo.
  function resale(l,c){
    const record=c?.[l.id];
    if(l.permanent)return 0;
    if(record?.got && record.used==null){
      let seed=Math.floor(record.got/86400000);
      for(const ch of l.id)seed=Math.imul(seed^ch.charCodeAt(0),16777619);
      seed=Math.imul(seed^(seed>>>16),0x45d9f3b);
      if(((seed^(seed>>>16))>>>0)%5===0)return l.pts*120/100;
    }
    return l.pts*75/100;
  }
  const spent=c=>all.reduce((sum,l)=>sum+(owned(c,l.id)?l.pts-(l.bonus?byId(l.bonus).pts:0):0)+(c?.[l.id]?.used||0),0);
  const conflicts=(a,b)=>a!==b && (
    (a.slot===b.slot && a.slot!=='room') ||
    (a.slot==='outfit' && ['top','bottom'].includes(b.slot)) ||
    (b.slot==='outfit' && ['top','bottom'].includes(a.slot))
  );
  function wearing(c) {
    const w={},items=all.filter(l=>owned(c,l.id)&&c[l.id].on).sort((a,b)=>c[a.id].m-c[b.id].m);
    for(const l of items) {
      for(const item of items) if(w[item.id] && conflicts(item,l)) delete w[item.id];
      w[l.id]=c[l.id].on;
    }
    if(w.loaf===2 && w.toast===2) w[c.loaf.m>c.toast.m?'toast':'loaf']=1;
    return w;
  }
  function position(id,x,y) {
    const p=RoomArt.pieces[id];
    const clamp=(value,min,max)=>Math.min(max,Math.max(min,Math.round(value)));
    const wall=['painting','shelf','lights'].includes(id);
    const floor=['desk','rug','lamp','fish','gift'].includes(id);
    return {x:clamp(x,p.w/2,1080-p.w/2),y:clamp(y,floor?Math.max(382,p.h):p.h,wall?372:500)};
  }
  // Filter out unknown items, invalid adjustments and any attempt to save purchases as a preset.
  function change(c,{look,on,get,t,x,y,outfit,sell,target,best,won,skin,wall,charm,stars,design},earned) {
    const old=c?.[look]||{};
    const m=Math.max(Math.min(Date.now(),+t||Date.now()),(old.m||0)+1);
    if(typeof look==='string'&&look.startsWith('advent')){
      const {year,available}=Christmas.season();
      const day=Number(look.split('_')[1]);
      if(old.got||!Number.isInteger(day)||day<1||day>available||look!==`advent${year}_${day}`)return null;
      const next={...c,[look]:{got:m,m}};
      if(day===25&&!owned(next,'buddykoala'))next.buddykoala={got:m,m,on:0};
      return next;
    }
    if(look==='bakeryBook'){
      if(!owned(c,'bakery')||!owned(c,'phone')||!Array.isArray(stars))return null;
      const scores=Array.from({length:12},(_,i)=>Math.max(old.stars?.[i]||0,[1,2,3].includes(stars[i])?stars[i]:0));
      const book={m,stars:scores};
      const cake=typeof design==='string'&&/^[0-3]{1,3}:[0-3]:[0-5x]{5}$/.test(design)?design:old.design;
      if(cake)book.design=cake;
      return {...c,bakeryBook:book};
    }
    if(look==='phoneStats'){
      if(!owned(c,'phone'))return null;
      const pick=(value,prior)=>[0,1,2].includes(value)?value:prior||0;
      const score=Number.isInteger(best)&&best>=0&&best<=36?best:0;
      return {...c,phoneStats:{m,best:Math.max(score,old.best||0),won:!!old.won||won===true,
        skin:pick(skin,old.skin),wall:pick(wall,old.wall),charm:pick(charm,old.charm)}};
    }
    if(look==='savings'){
      const item=byId(target);
      if(target!==''&&(!item||item.souvenir||owned(c,target)||(item.requires&&!owned(c,item.requires))))return null;
      return {...c,savings:{target,m}};
    }
    if(typeof look==='string' && /^preset[123]$/.test(look)) {
      const items={};
      for(const l of clothes) {
        const n=outfit?.[l.id];
        if(owned(c,l.id) && (n===1 || (n===2&&l.options)))items[l.id]=n;
      }
      return {...c,[look]:{m,outfit:items}};
    }
    if(sights.includes(look)){
      if(!wearing(c).japan||old.got)return null;
      const next={...c,[look]:{got:m,m}};
      if(sights.every(id=>owned(next,id))&&!owned(next,'buddysakura'))
        next.buddysakura={got:m,m,on:0};
      return next;
    }
    const l=byId(look);
    if(l?.slot==='game'&&(old.got||on))return null;
    if(l?.souvenir&&!old.got)return null;
    if(!l)return null;
    if(sell===true){
      if(!old.got||l.permanent)return null;
      return {...c,[look]:{got:0,on:0,m,used:(old.used||0)+l.pts-resale(l,c)}};
    }
    if(l.requires&&!owned(c,l.requires))return null;
    if(!old.got && (!get || (l.pts>0&&earned-spent(c)<l.pts)))return null;
    const n=Math.max(0,Math.min(l.options?2:1,Math.round(+on||0)));
    const pos=l.slot==='room'&&Number.isFinite(x)&&Number.isFinite(y)?position(look,x,y):{};
    if(old.got && (wearing(c)[look]||0)===n && (old.on||0)===n &&
        (pos.x==null || (pos.x===old.x && pos.y===old.y)))return null;
    const next={...c};
    if(n) {
      for(const other of all)if(conflicts(l,other)&&next[other.id]?.on) {
        const prev=next[other.id];
        next[other.id]={...prev,m:Math.max(m,prev.m+1),on:0};
      }
    }
    next[look]={...old,...pos,got:old.got||m,on:n,m};
    if(!old.got&&c?.savings?.target===look)next.savings={target:'',m};
    if(l.bonus&&!old.got){
      // Bundle cost is split between the permanent style and its resale item.
      return change(next,{look:l.bonus,get:1,on:1,t:m},earned);
    }
    return next;
  }
  return {adventTotal,sights,styles,all,byId,clothes,isClothes,resale,spent,wearing,change,owned,position};
})();
