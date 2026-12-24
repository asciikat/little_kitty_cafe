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
  const lookup=new Map(all.map(l=>[l.id,l]));
  const isClothes=l=>l.slot!=='room' && l.slot!=='home';
  const clothes=all.filter(isClothes);
  const byId=id=>lookup.get(id);
  const owned=(c,id)=>!!(c && c[id] && c[id].got);
  // The unrefunded half stays spent across sales and repeat purchases.
  const resale=l=>l.pts/2;
  const spent=c=>all.reduce((sum,l)=>sum+(owned(c,l.id)?l.pts:0)+(c?.[l.id]?.used||0),0);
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
  function change(c,{look,on,get,t,x,y,outfit,sell},earned) {
    const old=c?.[look]||{};
    const m=Math.max(Math.min(Date.now(),+t||Date.now()),(old.m||0)+1);
    if(typeof look==='string' && /^preset[123]$/.test(look)) {
      const items={};
      for(const l of clothes) {
        const n=outfit?.[l.id];
        if(owned(c,l.id) && (n===1 || (n===2&&l.options)))items[l.id]=n;
      }
      return {...c,[look]:{m,outfit:items}};
    }
    const l=byId(look);
    if(!l)return null;
    if(sell===true){
      if(!old.got)return null;
      return {...c,[look]:{got:0,on:0,m,used:(old.used||0)+l.pts-resale(l)}};
    }
    if(!old.got && (!get || earned-spent(c)<l.pts))return null;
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
    return next;
  }
  return {all,byId,clothes,isClothes,resale,spent,wearing,change,owned,position};
})();
