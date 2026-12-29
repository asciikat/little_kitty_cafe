// The phone uses the same closet and family claim queue as outfits.
window.mountPhone=function({name,read,apply,icon,ask}){
  const launch=document.getElementById('phoneGo');
  const box=document.createElement('dialog');
  box.id='kittyPhone';
  box.setAttribute('aria-label','Kitty Phone');
  box.innerHTML=`<div class="ear"></div><div class="ear r"></div><div class="shell">
    <button class="closePhone" aria-label="Close phone">×</button>
    <div class="screen"></div><button class="heartKey" aria-label="Phone home">${icon('heart')}</button>
    <div class="charm"></div></div>`;
  document.body.append(box);
  const screen=box.querySelector('.screen');
  const cases=['#ff87ba','#a2f2d8','#c5a5ff'],walls=['#c3adff','#86dffd','#ffafba'];
  const charms=[KittyArt.icon('boba'),icon('flower'),icon('heart')];
  const trophy='<svg viewBox="0 0 64 64" stroke="#572038" stroke-width="3.5" stroke-linejoin="round"><path fill="#ffcf54" d="M16 13H4Q4 33 22 33H42Q60 33 60 13H48M15 6H49Q49 36 36 39V49H46V57H18V49H28V39Q15 36 15 6Z"/><path fill="#fff5b2" d="M32 12l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/></svg>';
  const stats=()=>({skin:0,wall:0,charm:0,best:0,won:false,...read().c.phoneStats});
  const outfit=()=>({...Collection.wearing(read().c),phone:0,ipad:0,mic:0,boba:0,controller:0});
  let stop=()=>{},busy=false,lastOwned;
  function paint(s){
    box.style.setProperty('--shell',cases[s.skin]);
    box.style.setProperty('--sky',walls[s.wall]);
    box.querySelector('.charm').innerHTML=charms[s.charm];
  }
  function refresh({c,off}){
    const own=!!c.phone?.got;
    launch.hidden=!!off;
    const skin=c.phoneStats?.skin||0;
    document.documentElement.style.setProperty('--phone-case',cases[skin]);
    if(own!==lastOwned){
      launch.innerHTML=KittyArt.icon('phone')+(own?'Open Kitty Phone':'Kitty Phone')+'<small>'+(own?'Play':'1,000 kitty points')+'</small>';
      lastOwned=own;
    }
    if(!own&&box.open)box.close();
  }
  const title=text=>'<div class="title">'+text+'</div>';
  const button=(id,label)=>'<button class="primary" data-app="'+id+'">'+label+'</button>';
  function home(){
    stop();
    paint(stats());
    const apps=[['games','Games',icon('gamepad'),'#ffa4cb'],['shop','Shop',icon('shop'),'#a7f6d6'],['trophies','Trophies',trophy,'#ffe083'],['style','Style',icon('hanger'),'#d9bfff']];
    screen.innerHTML='<div class="peek">'+KittyArt.cat(outfit())+'</div>'+title('')+'<div class="apps">'+apps.map(([id,label,img,color])=>`<button data-app="${id}"><i style="--tile:${color}">${img}</i>${label}</button>`).join('')+'</div>';
    screen.querySelector('.title').textContent=(name()?.trim()||'Kitty')+'’s Phone';
  }
  function open(){
    if(!read().c.phone?.got)return ask();
    if(box.open)return;
    home();
    box.showModal();
    document.documentElement.classList.add('phone-open');
  }
  const bakery=()=>!!read().c.bakery?.got;
  const price=Collection.byId('bakery').pts;
  function library(shop=false){
    const {left}=read();
    const owner=bakery();
    const boba='<div class="shelfGame">'+KittyArt.icon('boba')+'<div>Boba Kitty Run<small>Included · Best '+stats().best+'</small></div></div>';
    const cake='<div class="shelfGame">'+KittyBakery.badge+'<div>Kitty Bakery<small>'+(owner?'Owned · '+KittyBakery.total(read().c)+' / 36 stars':price+' kitty points')+'</small></div></div>';
    page(shop?'Game shop':'My games','<div class="shelf">'+cake+button(owner?'bake':'offer',owner?'Play Bakery':'See bakery')+boba+button('play','Play Boba')+'<small>'+Math.max(0,left).toLocaleString()+' kitty points left</small></div>');
  }
  function offer(){
    if(bakery())return library();
    const left=Math.max(0,read().left);
    page('Kitty Bakery','<div class="card">'+KittyBakery.badge+'Bake 12 orders, collect stars and design your own cakes!</div>'+
      (left>=price?'Spend '+price+' of your '+left+' kitty points? Paw points stay safe.'+button('buyBake','Buy for '+price):'Save '+(price-left)+' more kitty points.')+button('games','Back'));
  }
  function bake(){
    if(!bakery())return offer();
    stop();
    stop=KittyBakery.start(screen,read,apply,()=>{stop();library()});
  }
  function page(label,body){
    screen.innerHTML='<div class="page">'+title(label)+body+'</div>';
  }
  let draft;
  function style(){
    paint(draft);
    const choices=(key,label,list)=>label+'<div class="choices">'+list.map((color,i)=>
      `<button aria-label="${label} ${i+1}" aria-pressed="${draft[key]===i}" data-key="${key}" data-option="${i}" ${key==='charm'?'':'style="background:'+color+'"'}>${key==='charm'?color:draft[key]===i?'✓':''}</button>`).join('')+'</div>';
    page('Make it yours',choices('skin','Case',cases)+choices('wall','Wallpaper',walls)+choices('charm','Charm',charms)+button('save','Save style'));
  }
  async function save(values){
    if(busy)return false;
    busy=true;
    try{return await apply([{look:'phoneStats',...values}])}
    finally{busy=false}
  }
  async function finish(count,won){
    stop();
    const s=stats(),best=Math.max(s.best,count);
    page(won?'Golden cup!':'Splash!',`<div class="card result">${won?trophy:KittyArt.cat(outfit(),'fish')}<b>${count} / 36 pearls</b><br>Best · ${best}</div>`+button('play','Play again')+button('home','Home'));
    if((best>s.best||won&&!s.won)&&!await save({best,won:won||s.won})){
      const card=screen.querySelector('.result');
      if(card)card.append(' · Score not saved');
    }
  }
  screen.onclick=async e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(busy&&b.dataset.app==='save')return;
    if(b.dataset.key){draft[b.dataset.key]=+b.dataset.option;style();return}
    const s=stats();
    switch(b.dataset.app){
      case 'home':home();break;
      case 'style':draft=s;style();break;
      case 'save':
        if(await save({skin:draft.skin,wall:draft.wall,charm:draft.charm})){if(box.open)home()}
        else b.textContent='Try again';
        break;
      case 'shop':library(true);break;
      case 'offer':offer();break;
      case 'bake':bake();break;
      case 'buyBake':{
        if(busy||bakery()||read().left<price)return offer();
        busy=true;b.disabled=true;b.textContent='Opening…';
        try{
          const ok=await apply([{look:'bakery',get:1,on:0}]);
          if(box.open&&b.isConnected){
            if(ok&&bakery())bake();
            else{b.disabled=false;b.textContent='Check shop';b.dataset.app='shop'}
          }
        }finally{busy=false}
        break;
      }
      case 'trophies':
        page('My trophies','<div class="card">'+trophy+'Boba · '+s.best+' / 36 pearls</div>'+[[s.best>0,'First pearl'],[s.best>=18,'Pearl collector'],[s.won,'Golden cup']].map(([yes,label])=>'<div class="card">'+(yes?'★ ':'☆ ')+label+'</div>').join('')+(bakery()?'<div class="card">Kitty Bakery · '+KittyBakery.total(read().c)+' / 36 stars<br>'+KittyBakery.rank(read().c)+'</div>':''));break;
      case 'games':library();break;
      case 'play':stop=runBoba(screen,KittyArt.cat(outfit()),finish);break;
    }
  };
  launch.onclick=open;
  box.querySelector('.heartKey').onclick=home;
  box.querySelector('.closePhone').onclick=()=>box.close();
  box.onclose=()=>{
    if(box.open)return;
    document.documentElement.classList.remove('phone-open');
    stop();
  };
  return {refresh,open,openShop(){open();if(box.open)offer()}};
};

// World coordinates are independent of the device's pixel ratio and refresh rate.
function runBoba(screen,cat,finish){
  const count=12,spacing=182;
  const cups=Array.from({length:count+1},(_,i)=>({x:i*spacing,y:340+[0,0,-18,8,0,-26,-10,15,-14,4,-24,8,-12][i]}));
  const pearls=[];
  const course=cups.map(({x,y},i)=>{
    const color=i===count?'#ffca3d':['#ffc5db','#b3f4d3','#e3c5ff','#ffd3ae'][i%4];
    if(i<count)for(let j=0;j<3;j++)pearls.push({x:x+57+j*36,y:y-135-(j===1?20:0)});
    return `<g transform="translate(${x} ${y})" stroke="#56213b" stroke-width="4" stroke-linejoin="round">
      <path fill="${color}" d="M-50 8L-37 152Q0 169 37 152L50 8Z"/>
      <path fill="#ffffff77" stroke="none" d="M-41 18L-32 118H-23L-30 18Z"/>
      <path fill="#ff9cbd" d="M23 1L31 -34L43 -31L35 2Z"/>
      <rect x="-59" y="0" width="118" height="19" rx="9" fill="${i===count?'#fff18b':'#fff1fa'}"/>
      <path d="M-47 6H45" stroke="${color}" stroke-linecap="round" stroke-width="7"/>
      <g fill="#532036" stroke="none"><circle cx="-18" cy="53" r="5"/><circle cx="18" cy="53" r="5"/>
      <ellipse cx="-26" cy="65" rx="8" ry="5" fill="#f8879d"/><ellipse cx="26" cy="65" rx="8" ry="5" fill="#f8879d"/>
      ${[-24,0,24,-12,12].map((a,k)=>`<circle cx="${a}" cy="${k<3?133:112}" r="10"/>`).join('')}</g>
      <path d="M-6 60Q0 71 6 60" fill="none" stroke-linecap="round"/>
      ${i===count?'<path fill="#ffe55a" d="M-35 -19L-43 -59L-16 -42L0 -74L16 -42L43 -59L35 -19Z"/>':''}</g>`;
  }).join('');
  screen.innerHTML=`<div class="game"><svg viewBox="0 0 360 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="bobaSky" x2="0%" y2="100%"><stop stop-color="#82dbff"/><stop offset=".63" stop-color="#fff2f6"/></linearGradient></defs>
    <rect width="360" height="540" fill="url(#bobaSky)"/>
    ${[[30,116],[225,84],[286,217]].map(([a,b])=>`<g transform="translate(${a} ${b})"><path d="M0 0C-28 0 -23 -33 0 -27C5 -58 49 -54 46 -26C79 -39 78 0 54 0Z" fill="white" stroke="#ceb1ed" stroke-width="3"/><path d="M11 -19v3m11 1q4 5 8 0m9 -4v3" fill="none" stroke="#63324b" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
    <path fill="#d8c5ff" stroke="#bca2e0" stroke-width="4" d="M-10 380Q105 150 250 380Q355 160 400 338V540H0Z"/>
    <path fill="#ffbadd" d="M-10 330Q62 218 198 385Q297 233 390 322V540H0Z"/>
    <g class="course">${course}${pearls.map(({x,y})=>`<g class="pearl" transform="translate(${x} ${y})"><circle r="11" fill="#602735" stroke="#411626" stroke-width="3"/><circle cx="-3" cy="-4" r="3" fill="#fff"/></g>`).join('')}</g>
    <g class="jumper"><svg x="-48" y="-94" width="96" height="96" viewBox="0 0 400 400">${cat.replace(/<svg[^>]*>|<\/svg>/g,'')}</svg></g>
    <path d="M-8 464Q9 415 38 435Q70 390 118 437Q159 412 198 437Q247 380 287 438Q336 411 372 444V554H-8Z" stroke="#629c80" stroke-width="5" fill="#a6edb5"/>
    </svg><div class="hud"><span>Boba Kitty Run</span><span class="score">● 0</span><button aria-label="Pause" disabled></button></div>
    <div class="hint">Tap to start!</div><button class="primary jump">Jump!</button></div>`;
  const game=screen.firstChild,track=game.querySelector('.course'),pet=game.querySelector('.jumper');
  const dots=game.querySelectorAll('.pearl'),score=game.querySelector('.score'),hint=game.querySelector('.hint');
  const pause=game.querySelector('.hud button'),button=game.querySelector('.jump');
  let jumpSpeed=124,x=0,y=cups[0].y,vy=0,i=0,total=0,raf=0,last=0,air=false,started=false,paused=false,ended=false;
  function draw(){
    track.setAttribute('transform','translate('+(88-x)+' 0)');
    pet.setAttribute('transform','translate(88 '+y+') rotate('+(air?Math.max(-15,Math.min(12,vy/30)):0)+')');
    if(started&&!paused){
      const ready=!air&&x>=cups[i].x-6;
      const label=ready?'Jump now!':(i+1)+' / '+count+' jumps';
      if(hint.textContent===label)return;
      hint.textContent=label;
      button.style.background=ready?'#ffec79':'#a7f6d6';
    }
  }
  function step(t){
    const dt=Math.min(.035,(t-last)/1000);
    last=t;
    x+=dt*(air?jumpSpeed:124);
    if(air){
      const prev=y;
      y+=vy*dt+300*dt*dt;vy+=600*dt;
      for(let k=i*3;k<i*3+3;k++){
        const p=pearls[k];
        if(!p.hit&&Math.abs(x-p.x)<28&&Math.abs(y-44-p.y)<53){
          p.hit=true;dots[k].style.display='none';score.textContent='● '+(++total);
        }
      }
      const next=cups[i+1];
      if(prev<=next.y&&y>=next.y&&Math.abs(next.x-x)<=61){
        i++;air=false;y=next.y;
        if(i===count)return finish(total,true);
      }
      if(y>535)return finish(total,false);
    }else if(x>cups[i].x+66)return finish(total,false);
    draw();raf=requestAnimationFrame(step);
  }
  function jump(){
    if(ended||paused||air)return;
    // A tap just after landing should still reach the next lid.
    const speed=Math.max(124,(cups[i+1].x-x-38)/1.12);
    jumpSpeed=speed;
    if(!started){started=true;pause.disabled=false;last=performance.now();raf=requestAnimationFrame(step)}
    air=true;vy=-360;draw();
  }
  function toggle(){
    if(!started||ended)return;
    paused=!paused;
    pause.setAttribute('aria-label',paused?'Resume':'Pause');
    if(paused){cancelAnimationFrame(raf);hint.textContent='Paused';button.textContent='Resume'}
    else{button.textContent='Jump!';last=performance.now();raf=requestAnimationFrame(step)}
  }
  const key=e=>{
    if((e.code==='Space'||e.code==='ArrowUp')&&!e.repeat){e.preventDefault();paused?toggle():jump()}
  };
  const hide=()=>{if(document.hidden&&!paused)toggle()};
  game.onclick=e=>{if(e.target===pause||paused)toggle();else jump()};
  document.addEventListener('keydown',key);
  document.addEventListener('visibilitychange',hide);
  draw();
  return ()=>{ended=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',hide)};
}
