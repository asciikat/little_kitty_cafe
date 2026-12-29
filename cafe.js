// All UI-only choices (the shop tab, previews and animation frames) stay off the ledger.
window.mountCafe=function({name,kid,read,apply,dialog,pop,toast,celebrate}) {
  const $=id=>document.getElementById(id);
  const {byId,all,clothes,isClothes,wearing,owned,position}=Collection;
  const money=n=>Math.max(n,0).toLocaleString('en-US');
  const pawMark='<g fill="#ff90bb" stroke-width="2.6"><path d="M21 39Q21 35 27 30Q32 24 37 30Q43 35 43 39Q43 45 36 43Q32 41 28 43Q21 45 21 39Z"/><ellipse cx="20" cy="28" rx="3" ry="4"/><ellipse cx="28" cy="21" rx="3" ry="4"/><ellipse cx="37" cy="21" rx="3" ry="4"/><ellipse cx="45" cy="28" rx="3" ry="4"/></g>';
  const signs={
    suitcase:'<path d="M22 18V12Q22 7 27 7H37Q42 7 42 12V18M15 52V57M49 52V57"/><rect x="5" y="17" width="54" height="36" rx="7" fill="#ff96bf"/><path d="M15 18V52M49 18V52"/><path d="M32 22L36 30 45 31 38 38 40 47 32 43 24 47 26 38 19 31 28 30Z" fill="#ffed85" stroke-width="3"/>',
    book:'<g transform="rotate(9 32 32)"><rect x="11" y="6" width="42" height="52" rx="6" fill="#ae98ff"/><path d="M53 49H17Q6 53 17 58H53Z" fill="#fff7dc"/><path d="M18 7V48" stroke-width="2.5"/><g transform="translate(8 1) scale(.86)">'+pawMark+'</g></g>',
    pawTag:'<path d="M39 8L57 9 58 28 30 57Q26 61 22 57L6 41Q2 37 6 33Z" fill="#fff0aa"/><circle cx="48" cy="18" r="4" fill="#fff"/><g transform="translate(1 11) scale(.8)">'+pawMark+'</g>',
    lock:'<path d="M17 30V21A15 15 0 0 1 47 21V30" stroke-width="6"/><rect x="10" y="25" width="44" height="32" rx="8" fill="#ffdc81"/><path d="M32 50C9 36 28 29 32 37C36 29 55 36 32 50Z" fill="#ff79aa" stroke-width="3"/>',
    letter:'<rect x="5" y="14" width="54" height="38" rx="6" fill="#fff6dc"/><path d="M8 49L27 33M56 49L37 33M7 17L32 37 57 17" fill="#fff"/><path d="M32 45C3 27 25 16 32 27C39 16 61 27 32 45Z" fill="#ff77ab"/>',
    shop:'<path fill="#ffe6ba" d="M10 23h44v31H10z"/><path fill="#fff9e9" d="M16 31h13v11H16z"/><rect x="36" y="32" width="11" height="22" rx="2" fill="#ff91bb"/><path fill="#ff619e" d="M4 23l7-14h42l7 14q0 11-11 5-6 6-12 0-5 6-11 0-6 6-12 0Q4 34 4 23z"/><path fill="#fff8e8" d="M14 23l6-14h8l-2 14q0 10-12 5zM37 23L36 9h8l5 14v5q-6 6-12 0z"/><path fill="#ffacbc" d="M7 53h50v4H7z"/>',
    hanger:'<path fill="none" stroke-width="6" d="M24 14c2-12 19-8 16 1-1 5-8 6-8 11L6 43q-6 5 1 7h50q8-1 1-7L32 26"/><path fill="#ff64a0" d="M32 25Q12 8 16 33q0 10 16 0 18 12 16 0 4-24-16-8Z"/><circle cx="32" cy="29" r="6" fill="#ffe984"/>',
    gamepad:'<path fill="#cfb2ff" d="M16 13h32Q58 12 61 45q1 17-17-1H20Q2 62 3 45q3-33 13-32Z"/><path stroke-width="6" d="M14 28h13m-6.5-6v12"/><circle fill="#ff79ad" cx="46" cy="23" r="4"/><circle fill="#ffe389" cx="51" cy="33" r="4"/><circle fill="#84ebcb" cx="40" cy="33" r="4"/>',
    house:'<path fill="#fff0cf" d="M9 24h46v32H9z"/><path fill="#ff91b3" d="M4 26L28 6q4-4 8 0l24 20q4 9-5 8L32 15 9 34Q0 35 4 26Z"/><path fill="#b7a4ff" d="M23 56V43a9 9 0 0 1 18 0v13z"/><path fill="#ff83b0" stroke-width="2" d="M32 24Q24 18 25 25Q25 28 32 32Q41 27 39 23Q37 19 32 24Z"/>',
    bow:'<path fill="#ff65ae" d="M30 23Q1-4 5 34q-2 33 25 7h4q28 26 25-7 4-38-25-11z"/><path d="M15 28l11 5m23-5-11 5"/><circle fill="#ffdf76" cx="32" cy="32" r="10"/>',
    settings:'<path fill="#dac3ff" stroke-width="4" d="M26 6h12l2 7 5 3 8-2 6 10-6 6v5l6 5-6 10-8-2-5 3-2 7H26l-2-7-5-3-8 2-6-10 6-5v-5l-6-6 6-10 8 2 5-3z"/><circle cx="32" cy="32" r="10" fill="white"/>',
    moon:'<path fill="#e1bcff" d="M34 6a26 26 0 1 0 23 33Q25 43 34 6Z"/><path fill="#ffdb6b" d="M49 5l4 10 9 4-9 4-4 10-4-10-9-4 9-4Z"/>',
    sun:'<circle fill="#ffcd54" cx="32" cy="32" r="16"/><path stroke-width="5" d="M32 3v6m0 46v6M3 32h6m46 0h6M11 11l5 5m32 32 5 5m-42 0 5-5m32-32 5-5"/>',
    flower:'<path fill="#ff99c5" d="M22 19C20-1 45-1 43 19 61 10 69 34 50 37 67 52 44 65 33 49 23 67 1 52 15 38-5 34 2 10 22 19Z"/><circle fill="#ffe168" cx="32" cy="32" r="9"/>',
    heart:'<path fill="#ff77ad" d="M32 55Q4 36 4 22C4 4 24 3 32 17 40 3 60 4 60 22Q60 36 32 55Z"/>',
    paw:'<path fill="#ff8fb4" d="M11 43q5-19 21-19t21 19q2 17-21 11Q9 60 11 43Z"/><g fill="#ff8fb4"><ellipse cx="10" cy="22" rx="6" ry="8"/><ellipse cx="24" cy="12" rx="6" ry="8"/><ellipse cx="40" cy="12" rx="6" ry="8"/><ellipse cx="54" cy="22" rx="6" ry="8"/></g>'
  };
  const icon=id=>`<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#502137" fill="none" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round">${signs[id]}</svg>`;
  document.querySelectorAll('[data-picnic]').forEach(el=>el.innerHTML=icon(el.dataset.picnic));
  const advancedItem=l=>l.permanent||l.requires;
  const productIcon=l=>advancedItem(l)?Adventures.icon(l):isClothes(l)?KittyArt.icon(l.id):RoomArt.item(l.id,'icon');
  const phone=mountPhone({name,read,apply,icon,ask:()=>ask(byId('phone'))});
  const filterButton=(id,label,current)=>`<button data-filter="${id}" aria-pressed="${id===current}">${label}</button>`;
  let mode='room',filter='all',action='',actionTimer,move=null,night=false,garden=false;
  let entry=null,drag=null;
  try{night=localStorage.getItem('lkc.night')==='true'}catch{}
  const worldCss=({x,y,w,h,z})=>`left:${(x-w/2)/10.8}%;top:${(y-h)/5}%;width:${w/10.8}%;height:${h/5}%;z-index:${z}`;
  const verbs={bed:'Nap',fish:'Make faces',gift:'Open present',desk:'Play a game',lamp:'Change lighting',plush:'Dance',pillow:'Nap',lights:'Change lighting',blanket:'Nap'};
  function world(c,editor,previewTrip=mode==='advanced') {
    const w=wearing(c),outside=!editor && garden;
    const holiday=(w.japan||w.australia)&&(!editor||previewTrip);
    const scene=holiday?(w.australia?Christmas.scene:Adventures.japan)(night,!!action):outside?GardenArt('park'):RoomArt.background(night,w.castle?'castle':w.studio?'studio':'');
    const active=editor?'':action;
    let result=`<div class="backdrop">${scene}</div>`;
    for(const [id,p] of Object.entries(RoomArt.pieces)){
      if(holiday)break;
      if(outside&&id!=='fish')continue;
      if(id!=='bed'&&!w[id])continue;
      const moving=editor&&move?.id===id;
      const xy=moving?move:c[id];
      const fixed=id==='bed'||id==='blanket';
      const interactive=editor?!fixed:!!verbs[id];
      const label=id==='bed'?'Bed':byId(id).name;
      const coords={...p,x:xy?.x??p.x,y:xy?.y??p.y};
      if(outside)Object.assign(coords,{x:806,y:479});
      const tag=interactive?'button':'div';
      result+=`<${tag} class="prop ${moving?'moving':''}" data-piece="${id}" style="${worldCss(coords)}"
        ${interactive?`aria-label="${editor?'Move':verbs[id]} · ${label}"`:''}>${RoomArt.item(id,active)}</${tag}>`;
    }
    if(active==='game'&&w.desk&&!w.controller){
      for(const item of clothes)if(item.slot==='hand')delete w[item.id];
    }
    const tag=editor?'div':'button';
    result+=`<${tag} class="pet ${w.teddy?'giant':''}" ${editor?'':'id="kit" aria-label="Play with kitty"'}>${KittyArt.cat(w,active)}</${tag}>`;
    return result;
  }
  const activity=[
    ['happy','Pet kitty','heart'],['dance','Dance','flower'],['sleep','Nap','moon'],
    ['game','Play a game','controller'],['fish','Make faces','fish'],['sip','Sip boba','boba'],
    ['tablet','Use iPad','ipad'],['gift','Surprise!','gift']
  ];
  const unlocked=(id,key,w)=>!!signs[key] || !!w[key] || (id==='game'&&w.desk);
  function renderGames(c){
    const w=wearing(c);
    $('games').innerHTML=activity.map(([id,name,key])=>{
      const ready=unlocked(id,key,w);
      const item=byId(key);
      return `<button data-play="${id}" ${ready?'':`data-find="${key}"`}>
        <i>${item?productIcon(item):icon(key)}</i><b>${name}</b>
        ${ready?'':`<small>${owned(c,key)?'Equip':'Get'} ${item.name}</small>`}</button>`;
    }).join('');
  }
  function react(id){
    clearTimeout(actionTimer);
    const w=wearing(read().c);
    action=id|| (w.boba?'sip':w.controller?'game':w.ipad?'tablet':w.mic?'dance':'happy');
    
    const words={sleep:'Zzz…',happy:'Purrr!',game:'Level up!',dance:'♫  ♪  ♫',fish:'Bloop!',sip:'Yum!',tablet:'Tap tap!',gift:'Surprise!'};
    $('scene').innerHTML=world(read().c,false);
    $('reaction').hidden=false;
    $('reaction').textContent=words[action];
    actionTimer=setTimeout(()=>{
      action='';$('reaction').hidden=true;
      $('scene').innerHTML=world(read().c,false);
    },3200);
  }
  const advent=$('advent');
  $('koalaIcon').innerHTML=Adventures.icon(byId('buddykoala'));
  let calendarDay='';
  function drawChristmas({c,off}){
    const {year,days,title,available}=Christmas.season();
    const after=days>300&&available===25;
    calendarDay=new Date().toDateString();
    $('christmasGo').hidden=!!off;
    $('ozCountdown').textContent=after?'Open missed doors until 31 December':title;
    if(!advent.open)return;
    $('ozVisit').textContent=wearing(c).australia?'Back to bedroom':'Visit Sydney beach · Free';
    $('adventCount').textContent=after?'Christmas week':title;
    $('adventHint').textContent=available?'Open a door for kitty points. Catch up until 31 December.':'Doors open from 1 to 25 December. The beach is open all year!';
    let opened=0;
    $('doors').innerHTML=Array.from({length:25},(_,index)=>{
      const n=index+1,key=`advent${year}_${n}`,done=owned(c,key);
      if(done)opened++;
      const label=done?'Opened':n>available?'Locked':'Open';
      return `<button data-door="${n}" aria-label="${label} December ${n}" class="${done?'unwrapped':''}" ${done||n>available?'disabled':''}>${n}<small>${done?'+'+Christmas.reward(n):n===25?'🐨':n<=available?'🎁':'✦'}</small></button>`;
    }).join('');
    $('adventNews').textContent=opened+' / 25 opened · '+(owned(c,'buddykoala')?'Find your koala in Collectibles!':'A koala surprise awaits on Christmas Day.');
  }
  function updateDay(){
    if(new Date().toDateString()!==calendarDay)drawChristmas(read());
  }
  document.addEventListener('visibilitychange',updateDay);
  addEventListener('focus',updateDay);
  setInterval(updateDay,15000);
  function openCalendar(){
    $('ozPreview').innerHTML=Christmas.scene(night,false);
    advent.showModal();drawChristmas(read());advent.scrollTop=0;
  }
  $('christmasGo').onclick=openCalendar;
  $('adventDone').onclick=()=>advent.close();
  $('ozVisit').onclick=async()=>{
    const on=wearing(read().c).australia?0:1;
    garden=false;
    if(await apply([{look:'australia',get:1,on}])){
      advent.close();$('scene').scrollIntoView({block:'center'});
      if(on)react('happy');
    }
  };
  $('doors').onclick=async e=>{
    const b=e.target.closest('button[data-door]');
    if(!b||b.disabled)return;
    const n=Number(b.dataset.door),{year,available}=Christmas.season();
    if(n>available||calendarDay!==new Date().toDateString())return drawChristmas(read());
    b.disabled=true;
    if(!await apply([{look:`advent${year}_${n}`}])){
      drawChristmas(read());return;
    }
    $('adventNews').textContent='🎁 +'+Christmas.reward(n)+' kitty points! '+(n===25?'Your Christmas koala is in Collectibles.':'December '+n+' opened.');
    $('doors').querySelector('[data-door="'+n+'"]')?.animate?.([{transform:'scale(.7)'},{transform:'scale(1)'}],{duration:300});
  };
  const passport=$('passport');
  const sightHints=['Switch day or night with the sun or moon.','Tap kitty to launch fireworks.','Open Playtime and choose Dance.'];
  function showPassport(c){
    const stamped=owned(c,'japan'),away=!!wearing(c).japan;
    const count=Collection.sights.filter(id=>owned(c,id)).length;
    const date=stamped?new Date(c.japan.got).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'Awaiting travel';
    $('passportPage').innerHTML=`
      <div class="passArt">${Adventures.japan(false,false)}
        <div class="visa ${stamped?'stamped':''}">🐾 JAPAN<small>${date}</small></div>
      </div>
      <h3>Mount Fuji · Japan</h3>
      <p>${stamped?'Unlimited return trips · '+count+' of 3 complete':'Your first trip stamps this page. One ticket covers every visit.'}</p>
      <ul>${Collection.sights.map((id,i)=>`<li><span>${owned(c,id)?'✅':'○'}</span> ${sightHints[i]}</li>`).join('')}</ul>
      <div class="prize">${Adventures.icon(byId('buddysakura'))}<div><b>Sakura charm</b><br>${count===3?'Yours forever! Wear it in Collectibles.':'Complete all three in Japan to unlock it.'}</div></div>`;
    $('aussieStamp').textContent=owned(c,'australia')?'🐨 Australia · '+new Date(c.australia.got).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'🐨 Christmas in Australia · Free';
    $('flightGo').textContent=!stamped?'View ticket · '+money(byId('japan').pts)+' kitty points':away?'Explore Japan':'Return to Japan · Free';
  }
  $('passportGo').onclick=()=>{showPassport(read().c);passport.showModal()};
  $('aussieStamp').onclick=()=>{passport.close();openCalendar()};
  $('passportClose').onclick=()=>passport.close();
  $('flightGo').onclick=async()=>{
    const {c}=read();
    passport.close();
    if(!owned(c,'japan')){start('advanced');filter='trip';resetView();return}
    if(!wearing(c).japan)await apply([{look:'japan',on:1}]);
    $('scene').scrollIntoView({block:'center'});
  };
  async function discover(look){
    const {c}=read();
    if(!wearing(c).japan||owned(c,look))return;
    if(!await apply([{look}]))return;
    const count=Collection.sights.filter(id=>owned(c,id)||id===look).length;
    if(count===3){celebrate();toast('🌸 Sakura charm unlocked! Find it in Collectibles.')}
    else toast('Japan · '+count+' of 3 passport challenges complete!');
  }
  function switchLight(){
    night=!night;
    try{localStorage.setItem('lkc.night',String(night))}catch{}
    render();
  }
  $('scene').onclick=e=>{
    const p=e.target.closest('button');
    if(!p)return;
    const id=p.dataset.piece;
    if(p.id==='kit'&&wearing(read().c).phone&&!wearing(read().c).japan)return phone.open();
    if(p.id==='kit')discover('jpFireworks');
    if(id==='lamp'||id==='lights')switchLight();
    else react(({bed:'sleep',blanket:'sleep',pillow:'sleep',gift:'gift',fish:'fish',desk:'game',plush:'dance'})[id]);
  };
  $('outside').onclick=()=>{
    const w=wearing(read().c);
    if(w.japan||w.australia){garden=false;apply([{look:w.japan?'japan':'australia',on:0}]);return}
    garden=!garden;render()};
  $('timeOfDay').onclick=()=>{switchLight();discover('jpLights')};
  $('playGo').onclick=()=>{
    $('games').hidden=!$('games').hidden;
    $('playGo').setAttribute('aria-expanded',String(!$('games').hidden));
    if(!$('games').hidden)renderGames(read().c);
  };
  $('games').onclick=e=>{
    const el=e.target.closest('[data-play]');
    if(!el)return;
    if(el.dataset.find){
      const id=el.dataset.find;
      start(isClothes(byId(id))?'closet':'room',id);
    }else{if(el.dataset.play==='dance')discover('jpDance');react(el.dataset.play)}
  };
  function start(which,id){
    if(read().off)return;
    entry=document.activeElement;
    mode=which;filter='all';move=null;
    if(mode!=='closet')garden=false;
    pop();render();
    $('ups').scrollTop=0;
    if(id){
      const el=$('ups').querySelector('[data-look="'+id+'"]');
      el?.scrollIntoView({block:'center'});
      el?.classList.add('found');
    }
  }
  $('upOv').querySelector('[data-close]').addEventListener('click',()=>{
    if(move)apply([{look:move.id,x:move.x,y:move.y,on:1}]);
  });
  $('upOv').addEventListener('dismiss',()=>{
    move=drag=null;
    entry?.focus({preventScroll:true});
    $('mirror').innerHTML=$('ups').innerHTML='';
  });
  $('adventureGo').onclick=()=>start('advanced');
  $('pawGo').onclick=()=>start('sell');
  $('roomGo').onclick=()=>start('room');
  $('cafeGo').onclick=()=>start('closet');
  $('shopGo').onclick=$('cafeKp').onclick=()=>start('shop');

  const equipLabel=l=>l.slot==='room'?'Placed':l.slot==='home'?'Home':'On';
  function tile(l,c,w,left) {
    const id=l.id,have=owned(c,id),on=w[id];
    const price=`<span class="price">${icon('bow')}${money(l.pts)}</span>`;
    const cap=id==='australia'?(on?'Advent calendar':'Free · Advent calendar'):l.slot==='trip'&&have?(on?'Go home':'Fly to Japan'):have?(on?equipLabel(l):'Owned'):price;
    const card=`<i class="sample">${productIcon(l)}</i><span class="itemName">${l.name}</span><span class="tagline">${cap}</span>`;
    const info=mode==='advanced'&&!have&&left>0&&left<l.pts?`<small>${money(l.pts-left)} to go</small>`:'';
    const attrs=have?`data-wear="${id}" data-on="1" aria-pressed="${!!on&&(!l.options||on===1)}"`:`data-get="${id}"`;
    const extra=have&&l.options?`<button class="alt" data-wear="${id}" data-on="2" aria-pressed="${on===2}">${l.options[1]}</button>`:'';
    const rearrange=on&&l.slot==='room'&&filter==='owned'&&id!=='blanket'?
      `<button class="alt" data-position="${id}">Move</button>`:'';
    if(mode==='sell'){
      const offer=Collection.resale(l,c),special=offer>l.pts;
      return `<div class="tile ${special?'starOffer':''}" data-look="${id}">
      <button class="item" data-sell="${id}"><i class="sample">${productIcon(l)}</i>
      <span class="itemName">${l.name}</span><span class="tagline">Sell · +${money(offer)}</span>${special?'<small>⭐ Special offer</small>':''}</button></div>`;
    }
    return `<div class="tile ${advancedItem(l)?'special':''} ${on?'selected':''} ${!have&&left<l.pts?'costly':''}" data-look="${id}">
      <button class="item" ${attrs}>${card}${info}</button>${extra}${rearrange}</div>`;
  }

  function looks(c) {
    return [1,2,3].map(i=>{
      const outfit=c['preset'+i]?.outfit||{};
      const set=Object.fromEntries(clothes.filter(l=>owned(c,l.id)&&outfit[l.id]).map(l=>[l.id,outfit[l.id]]));
      const empty=!Object.keys(set).length;
      return `<div class="tile preset">
        <button class="item" data-apply="${i}" ${empty?'disabled':''}><i class="sample">${KittyArt.cat(set,'')}</i>
        <span class="itemName">Look ${i}</span><span class="tagline">${empty?'Empty':'Wear look'}</span></button>
        <button class="save-slot" data-save="${i}">${empty?'Save here':'Replace'}</button></div>`;
    }).join('');
  }
  function renderEditor({c,left}){
    const w=wearing(c),closet=mode==='closet',shop=mode==='shop',homes=mode==='home',sell=mode==='sell',advanced=mode==='advanced';
    if(move&&!w[move.id])move=null;
    const cats=[['shop','Café shop'],['closet','Dress up'],['room','Decorate'],['home','Houses'],['sell','Sell']];
    $('categories').innerHTML=cats.map(([id,label])=>`<button data-mode="${id}" aria-pressed="${mode===id}">${label}</button>`).join('');
    $('studio').classList.toggle('closet',closet||sell);
    $('upT').textContent={advanced:'Kitty upgrades & travel',shop:'Kitty Café',closet:'Kitty closet',room:'My bedroom',home:'House upgrades',sell:'Second Hand Paw Shop'}[mode];
    const mirror=$('mirror');
    mirror.className=closet||sell?'runway':'world editing';
    if(closet||sell){
      mirror.innerHTML=`<div class="backdrop">${GardenArt('closet')}</div><div class="platform"></div><div id="stage">${KittyArt.cat(w,'')}</div>`;
    }else if(!drag)mirror.innerHTML=world(c,true);
    if(sell)mirror.insertAdjacentHTML('beforeend','<div class="awning"></div><div class="counter">🐾 75% back · ⭐ 120% 🐾</div>');
    const buttons=$('editActions');
    if(advanced)buttons.innerHTML='<span>'+ (filter==='trip'?'Choose your holiday':w.japan?'Japan · Tap your kitty for fireworks!':'Keep your clothes. Each style comes with a collectible.')+'</span>';
    else if(shop)buttons.innerHTML='<button id="upgradeLink" data-mode="advanced">✨ Kitty upgrades &amp; travel</button>';
    else if(sell)buttons.innerHTML='<span>Starred items are worth extra on their first sale!</span>';
    else if(closet){
      const empty=!clothes.some(l=>w[l.id]);
      buttons.innerHTML=`<button id="clearLook" ${empty?'disabled':''}>Take all off</button><button id="saveLook" ${empty?'disabled':''}>Save look</button>`;
    }else buttons.innerHTML=move?moveButtons():`<span>${homes?'Choose a home. Your furniture comes too.':(all.some(l=>l.slot==='room'&&w[l.id]&&l.id!=='blanket')?'Drag a decoration or tap an item below.':'Tap any item to try it in your bedroom.')}</span>`;
    const filters=advanced?[['all','Styles'],['buddy','Collectibles'],['trip','Travel']]:sell?[['all','All'],['wear','Wear'],['hold','Hold'],['room','Room'],['home','Houses']]:closet?[['all','All'],['wear','Wear'],['hold','Hold'],['owned','My things'],['saved','Looks']]:
      shop?[['all','All'],['room','Room'],['wear','Wear'],['hold','Hold'],['owned','My things']]:
      homes?[['all','Homes'],['owned','My things']]:[['all','Room shop'],['owned','My things']];
    $('filters').innerHTML=filters.map(([id,label])=>filterButton(id,label,filter)).join('');
    let list=all.filter(l=>advanced?(!l.souvenir||owned(c,l.id))&&l.slot===(filter==='all'?'style':filter)&&(!l.requires||owned(c,l.requires)):sell?!l.permanent&&owned(c,l.id):advancedItem(l)?false:closet?isClothes(l):shop?l.slot!=='home':l.slot===mode);
    if(shop)list=[...list.filter(l=>l.slot==='room'),...list.filter(isClothes)].sort((a,b)=>(b.id==='phone')-(a.id==='phone'));
    if(sell)list.sort((a,b)=>Number(Collection.resale(b,c)>b.pts)-Number(Collection.resale(a,c)>a.pts));
    if(filter==='wear')list=list.filter(l=>isClothes(l)&&l.slot!=='hand');
    if(filter==='hold')list=list.filter(l=>l.slot==='hand');
    if(filter==='home')list=list.filter(l=>l.slot==='home');
    if(filter==='room')list=list.filter(l=>l.slot==='room');
    if(filter==='owned')list=list.filter(l=>owned(c,l.id));
    const box=$('ups');
    const before=document.activeElement;
    const focused=box.contains(before)?before.closest('[data-look]')?.dataset.look:null;
    const base=homes?`<div class="tile ${w.studio||w.castle?'':'selected'}"><button class="item" data-starter><i class="sample">${icon('house')}</i><span class="itemName">First room</span><span class="tagline">Free</span></button></div>`:'';
    box.classList.toggle('travelCards',advanced&&filter==='trip');
    box.innerHTML=filter==='saved'?looks(c):base+list.map(l=>tile(l,c,w,left)).join('');
    if(advanced&&filter==='trip'){
      box.querySelector('[data-look=australia] .sample').innerHTML='<div class="postcard">'+Christmas.scene(night,false)+'</div>';
      box.querySelector('[data-look=japan] .sample').innerHTML='<div class="postcard">'+Adventures.japan(night,false)+'</div>';
    }
    if(!box.childElementCount)box.innerHTML=advanced?'<div class="nothing">Unlock a style to meet its floating companion. <button data-filter="all">See styles</button></div>':sell?'<div class="nothing">Nothing to sell here yet. <button data-mode="shop">Visit Kitty Café</button></div>':'<div class="nothing">Your collection will appear here. <button data-filter="all">Browse items</button></div>';
    if(focused)box.querySelector('[data-look="'+focused+'"] '+(before.dataset.on==='2'?'.alt':'.item'))?.focus({preventScroll:true});
    $('tip').textContent=advanced?(filter==='trip'?'One ticket, unlimited visits. Tap Home to return.':filter==='buddy'?'Mix and match. Sold companions can be bought back here.':'Tap a style to preview it. Tap an active style to go back to Tabby.'):sell?'Selling removes the item from My things. Your paw points stay safe.':filter==='saved'?'Save an outfit, then tap it to wear it again.':
      filter==='owned'?'Tap a checked item to take it off. It stays in My things.':
      (kid?'Every point you earn':'Every point she earns')+' is also a kitty point. Paw points stay safe for prizes.';
  }
  const goalFor=c=>owned(c,c.savings?.target)?null:byId(c.savings?.target);
  function renderSavings({c,left,off}){
    $('kittySavings').hidden=!!off;
    if(off)return;
    const goal=goalFor(c),select=$('kittyGoal');
    const available=all.filter(l=>l.pts>0&&!owned(c,l.id)&&!l.souvenir&&(!l.requires||owned(c,l.requires))).sort((a,b)=>a.pts-b.pts);
    select.replaceChildren(new Option(goal?'Stop saving':'Pick something to save for…',''),
      ...available.map(l=>new Option(l.name+' · '+money(l.pts),l.id)));
    select.value=goal?.id||'';
    $('kittyMeter').hidden=$('kittyView').hidden=!goal;
    $('kittyHint').textContent=goal?
      money(left)+' / '+money(goal.pts)+' kitty points · '+(left>=goal.pts?'Ready to buy!':money(goal.pts-left)+' to go'):
      'Track a goal with your kitty points. You can still spend them.';
    if(goal){$('kittyMeter').max=goal.pts;$('kittyMeter').value=Math.max(0,left)}
  }
  $('kittyGoal').onchange=async e=>{
    const target=e.target.value;
    if(!await apply([{look:'savings',target}]))renderSavings(read());
  };
  $('kittyView').onclick=()=>{
    const goal=goalFor(read().c);
    if(goal?.slot==='game')phone.openShop();
    else if(goal)ask(goal);
  };
  function render(){
    renderSavings(read());
    const state=read();
    phone.refresh(state);
    for(const id of ['cafeKp','upKp']){
      $(id).innerHTML=icon('bow')+' '+money(state.left)+' kitty point'+(state.left===1?'':'s');
      $(id).hidden=!!state.off;
    }
    $('dock').hidden=$('cafeGo').hidden=!!state.off;
    const outfit=wearing(state.c),away=outfit.japan||outfit.australia;
    drawChristmas(state);
    if(passport.open)showPassport(state.c);
    const completed=Collection.sights.filter(id=>owned(state.c,id)).length;
    $('stampCount').hidden=!owned(state.c,'japan');
    $('stampCount').textContent=completed+'/3';
    $('outside').innerHTML=away?icon('house')+'Home':icon(garden?'house':'flower')+(garden?'Bedroom':'Garden');
    $('timeOfDay').hidden=garden&&!away;
    $('timeOfDay').innerHTML=icon(night?'sun':'moon');
    $('timeOfDay').setAttribute('aria-label',night?'Switch to day':'Switch to night');
    $('scene').innerHTML=world(state.c,false);
    if(!$('games').hidden)renderGames(state.c);
    if($('upOv').classList.contains('on'))renderEditor(state);
  }
  function resetView(){
    move=drag=null;
    renderEditor(read());
    $('ups').scrollTop=0;
  }
  function ask(l){
    const {c,left}=read();
    if(owned(c,l.id))return;
    const can=left>=l.pts,price=money(l.pts),cost=can?
      `This uses ${price} of ${kid?'your':'her'} ${money(left)} kitty points. ${kid?'Your':'Her'} paw points stay the same.`:
      `You need ${money(l.pts-left)} more kitty points. Log activities to earn them!`;
    const choices=can?[{t:'Not yet'},{t:'Get it',hot:1,fn:async()=>{
      const now=read();
      if(now.left<l.pts||owned(now.c,l.id))return;
      move=null;
      if(await apply([{look:l.id,on:1,get:1}])){
        if(l.id==='phone'){
          if($('upOv').classList.contains('on'))$('upOv').querySelector('[data-close]').click();
          phone.open();
        }
        if(l.slot==='trip'){if($('upOv').classList.contains('on'))$('upOv').querySelector('[data-close]').click();react('happy');$('scene').scrollIntoView({block:'center'})}
        celebrate();toast(l.name+' added to My things!');
      }
    }}]:[{t:'Keep looking',hot:1}];
    const preview=Collection.change(c,{look:l.id,on:1,get:1},Infinity);
    const goal=goalFor(c);
    const reminder=can&&goal&&goal.id!==l.id?
      ` You’re saving for ${goal.name}. You’ll have ${money(left-l.pts)} kitty points left after this.`:'';
    dialog('',l.name+' · '+price,l.description+' '+cost+reminder,choices);
    $('msgIc').innerHTML=isClothes(l)||l.slot==='style'||l.slot==='buddy'?
      `<div class="tryPet">${KittyArt.cat(wearing(preview),'')}</div>`:
      `<div class="world tryRoom">${world(preview,true,l.slot==='trip').replace('id="kit"','')}</div>`;
    $('msgIc').querySelectorAll('button').forEach(b=>b.tabIndex=-1);
  }
  function outfitChanges(c,o){
    const w=wearing(c);
    return clothes.filter(l=>owned(c,l.id) && (w[l.id]||0)!==(o[l.id]||0))
      .map(l=>({look:l.id,on:o[l.id]||0}));
  }
  $('upOv').addEventListener('click',async e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const {mode:tab,filter:f,get,wear,on,save,apply:load,sell,step}=b.dataset;
    const {c}=read(),w=wearing(c);
    if(tab){mode=tab;filter='all';resetView();return}
    if(f){filter=f;resetView();return}
    if(b.dataset.position){
      move=null;
      renderEditor(read());
      const piece=editor.querySelector('[data-piece="'+b.dataset.position+'"]');
      if(piece){selectPiece(piece);piece.focus({preventScroll:true})}
      return;
    }
    if((get||wear)==='australia'){
      $('upOv').querySelector('[data-close]').click();openCalendar();return;
    }
    if(get){ask(byId(get));return}
    if(sell){
      const l=byId(sell);
      if(!l||!owned(c,sell))return;
      const value=Collection.resale(l,c),offer=money(value),extra=value>l.pts;
      const difference=money(Math.abs(value-l.pts));
      dialog(extra?'⭐':'🐾','Sell '+l.name+'?',
        `${l.requires?'This collectible is worth':'You paid'} ${money(l.pts)} kitty points. The Paw Shop offers ${offer}. That’s ${difference} ${extra?'more':'less'}! ${extra?'This special offer works once. ':''}Buying it back costs ${money(l.pts)}.`,
        [{t:'Keep it'},{t:'Sell for '+offer,hot:1,fn:async()=>{
          if(await apply([{look:sell,sell:true}]))toast('Sold! +'+offer+' kitty points');
        }}]);
      return;
    }
    if(wear){
      move=null;
      await apply([{look:wear,on:w[wear]===+on?0:+on}]);
      if(wear==='japan'){$('upOv').querySelector('[data-close]').click();if(!w.japan)react('happy')}
      return;
    }
    if(b.hasAttribute('data-starter')){
      await apply(all.filter(l=>l.slot==='home'&&w[l.id]).map(l=>({look:l.id,on:0})));return;
    }
    if(b.id==='clearLook'){await apply(outfitChanges(c,{}));return}
    if(b.id==='saveLook'){filter='saved';resetView();return}
    if(save){
      if(!clothes.some(l=>w[l.id])){toast('Put something on before saving a look.');return}
      const write=async()=>{
        if(await apply([{look:'preset'+save,outfit:w}]))toast('Look '+save+' saved!');
      };
      if(c['preset'+save]?.outfit)dialog('🎀','Replace look '+save+'?','Keep this outfit in its place?',[{t:'Cancel'},{t:'Replace',hot:1,fn:write}]);
      else await write();
      return;
    }
    if(load){
      await apply(outfitChanges(c,c['preset'+load]?.outfit||{}));
      toast('Wearing look '+load);return;
    }
    if(!move)return;
    if(step){nudge(...step.split(',').map(Number));return}
    if(b.id==='placeHere'||b.id==='storePiece'||b.id==='resetPiece'){
      const {id,x,y}=move;
      const pos=b.id==='resetPiece'?RoomArt.pieces[id]:{x,y};
      const item={look:id,x:pos.x,y:pos.y,on:b.id==='storePiece'?0:1};
      move=null;
      await apply([item]);
      renderEditor(read());
    }else if(b.id==='stopMove'){move=null;renderEditor(read())}
  });

  // Drag in room coordinates so a layout made on a phone fits a desktop too.
  const editor=$('mirror');
  function moveButtons(){
    return `<div class="movebar"><button id="stopMove" aria-label="Cancel move">✕</button>
      <button id="resetPiece">Reset</button><button id="storePiece">Put away</button>
      <button id="placeHere">✓ Place here</button></div>`;
  }
  function selectPiece(p){
    const id=p.dataset.piece,base=RoomArt.pieces[id],stored=read().c[id];
    if(move?.id===id)return;
    editor.querySelector('.moving')?.classList.remove('moving');
    move={id,x:stored?.x??base.x,y:stored?.y??base.y};
    p.classList.add('moving');
    $('editActions').innerHTML=moveButtons();
  }
  function updatePosition(x,y){
    Object.assign(move,position(move.id,x,y));
    const p=editor.querySelector('.moving');
    p.style.cssText=worldCss({...RoomArt.pieces[move.id],...move});
  }
  function nudge(dx,dy){updatePosition(move.x+dx,move.y+dy)}
  let blankTap=false;
  editor.addEventListener('pointerdown',e=>{
    blankTap=e.target===editor;
    const p=e.target.closest('button[data-piece]');
    if(!p||drag||e.button!==0)return;
    if(move&&move.id!==p.dataset.piece)return;
    e.preventDefault();
    selectPiece(p);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:{...move}};
    editor.setPointerCapture(e.pointerId);
  });
  editor.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId||!move)return;
    const rect=editor.getBoundingClientRect();
    updatePosition(drag.start.x+(e.clientX-drag.x)*1080/rect.width,drag.start.y+(e.clientY-drag.y)*500/rect.height);
  });
  editor.addEventListener('lostpointercapture',()=>{drag=null});
  editor.addEventListener('click',e=>{
    const p=e.target.closest('button[data-piece]');
    if(p&&e.detail===0&&!move)selectPiece(p);
    if(move&&!p&&e.target===editor&&blankTap){
      const rect=editor.getBoundingClientRect();
      updatePosition((e.clientX-rect.left)*1080/rect.width,(e.clientY-rect.top)*500/rect.height+RoomArt.pieces[move.id].h/2);
    }
  });
  editor.addEventListener('keydown',e=>{
    const p=e.target.closest('button[data-piece]');
    const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowDown:[0,10],ArrowUp:[0,-10]}[e.key];
    if(!p||!delta||move&&move.id!==p.dataset.piece)return;
    e.preventDefault();selectPiece(p);nudge(...delta);
  });
  return render;
};
