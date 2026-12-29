// A smaller entry point for the shared parent account. Actions stay in the
// existing forms, so the child view and the points ledger have one owner.
window.mountFamilyHome=function({read,give,fmt,money,snapshot}){
  const $=id=>document.getElementById(id);
  const host=document.createElement('section');
  host.id='familyHome';
  const row=(key,art,label,detail)=>`<button data-family="${key}"><i data-art="${art}"></i><span>${label}<small id="hint-${key}">${detail}</small></span><b aria-hidden="true">›</b></button>`;
  host.innerHTML=`
    <header><strong>Little Kitty Café</strong><span id="familySync" role="status"></span></header>
    <div id="familyGate">
      <div class="fCat"></div>
      <h1 id="gateTitle">Family café</h1>
      <p id="gateHelp" role="status"></p>
      <button id="gateMain"></button>
      <button class="ghost" id="gateCreate">Start a new family café</button>
      <button class="ghost" id="gateSwitch">Use another Google account</button>
    </div>
    <div id="familyDesk" hidden>
      <div class="fWelcome"><h1 id="familyTitle"></h1><div class="fCat"></div></div>
      <div class="fWallet"><div><span>🐾 Paw points</span><strong id="familyPaws"></strong><small id="familyValue"></small></div>
      <div><span>🐱 Kitty points</span><strong id="familyKitty"></strong><small>For the café</small></div></div>
      <button id="familyGive" data-family="give">Give points</button>
      <button id="familyView" data-family="preview">View kids’ screen</button>
      <div class="fList">
        ${row('activities','list','Log an activity','Bike ride, drawing and more')}
        ${row('rewards','gift','Rewards','View savings or give a prize')}
        ${row('history','clock','History','Check recent points')}
        ${row('ideas','letter','Ideas & wishes','Read her wish list')}
      </div>
      <div class="fFoot"><button data-family="settings">Family settings</button><button data-family="full">Full café</button></div>
    </div>
    <div id="familyReturn" hidden><button data-family="home">‹ Family home</button><button data-family="give">Give points</button></div>
    <div id="kidPreview" hidden><p role="status" id="previewStatus"></p></div>`;
  document.body.prepend(host);
  const face='<svg viewBox="0 0 400 263" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+KittyArt.portrait()+'</svg>';
  host.querySelectorAll('.fCat').forEach(el=>el.innerHTML=face);
  const icon=paths=>`<svg viewBox="0 0 40 40" aria-hidden="true" stroke="#51203b" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const art={
    list:icon('<rect x="7" y="6" width="26" height="30" rx="5" fill="#fff5cd"/><rect x="14" y="3" width="12" height="7" rx="3" fill="#ff91b4"/><path d="m12 17 2 2 4-5m-6 13 2 2 4-5M22 17h6m-6 10h6" fill="none"/>'),
    gift:RoomArt.item('gift','icon'),
    clock:icon('<circle cx="20" cy="20" r="16" fill="#d1b0ff"/><circle cx="20" cy="20" r="12" stroke="none" fill="#fffaf3"/><path d="M20 12v8l6 3" fill="none"/><circle cx="20" cy="20" r="1.5" fill="#ff9dac"/>'),
    letter:icon('<rect x="3" y="8" width="34" height="25" rx="4" fill="#ffe3ed"/><path d="M5 10l15 12 15-12" fill="none"/><path d="M20 28C5 18 16 12 20 17C24 12 35 18 20 28Z" fill="#ff75a5"/>')
  };
  host.querySelectorAll('[data-art]').forEach(el=>el.innerHTML=art[el.dataset.art]);
  $('familyGive').prepend($('givePoints').querySelector('svg').cloneNode(true));
  const panels={kidBox:'Her iPad & notes',famBox:'Grown-ups',activityPanel:'Activity settings',rwPanel:'Reward settings',pointGuide:'How points work',pointAdvanced:'Correct points',basicsPanel:'Name, rate & backup'};
  const menu=document.createElement('div');
  menu.id='familyMenu';
  menu.innerHTML=Object.entries(panels).map(([id,text])=>`<button data-section="${id}">${text} <span>›</span></button>`).join('');
  $('settingsGift').before(menu);
  const parent=$('parent');
  function section(id){
    parent.dataset.section=id||'menu';
    for(const key of Object.keys(panels))$(key).classList.toggle('familyHide',key!==id);
    menu.hidden=!!id;
    $('pT').textContent=id?panels[id]:'Family settings';
    $('pointAdvanced').open=id==='pointAdvanced';
    $('closeParent').textContent=id?'Back':'Done';
    parent.scrollTop=0;
  }
  menu.onclick=e=>{const b=e.target.closest('button');if(b)section(b.dataset.section)};
  $('giftDone').onclick=()=>$('giftBack').click();
  const oldClose=$('closeParent').onclick;
  $('closeParent').onclick=()=>parent.dataset.section!=='menu'?section():oldClose();
  $('kidBox').querySelector('h2').textContent='Connect her iPad';
  $('kidMake').textContent='Show QR code';
  $('kidBox').querySelector('.note').innerHTML='On her iPad, open <a href="?kid=ipad" target="_blank">the kids page</a> in Safari. Tap Share → Add to Home Screen. Open that icon, tap Photograph QR code and take a picture of this code within 5 minutes.';
  $('famBox').querySelector('h2').textContent='Manage grown-ups';
  $('famAdd').textContent='Allow access';
  $('famMembers').querySelector('.note').textContent='After allowing access, copy the invite link and send it to them. They sign in with the email you added.';
  const advanced=document.createElement('details');
  advanced.innerHTML='<summary>Backup & reset</summary>';
  const basics=$('basicsPanel');
  let item=basics.querySelector('h3').nextElementSibling;
  basics.querySelector('h3').remove();
  while(item){const next=item.nextElementSibling;advanced.append(item);item=next}
  basics.append(advanced);
  const oldOpen=$('openParent').onclick;
  $('openParent').onclick=()=>{section();advanced.open=false;oldOpen()};
  let current='home',requested=new URLSearchParams(location.search).has('give');
  let frame,shown;
  function clearPreview(){
    frame?.remove();frame=null;shown=null;
    $('kidPreview').hidden=true;
  }
  function updatePreview(){
    if(current!=='preview')return;
    const data=snapshot();
    $('kidPreview').hidden=false;
    $('previewStatus').textContent=!data?'Waiting for the kids’ screen…':
      data.device?'Kids’ screen · View only':'Preview · iPad not paired';
    if(!data){frame?.remove();frame=null;shown=null;return}
    if(!frame){
      frame=document.createElement('iframe');
      frame.title='Kids’ screen, view only';
      frame.src=location.pathname+'?kid=preview';
      frame.onload=()=>{if(frame?.contentWindow.displayKidCopy)updatePreview()};
      $('kidPreview').append(frame);
    }
    if(frame.contentWindow.displayKidCopy&&shown!==data){
      frame.contentWindow.displayKidCopy(JSON.parse(JSON.stringify(data)));
      shown=data;
    }
  }
  function navigate(key){
    if(key==='give')return give();
    if(key==='settings')return $('openParent').click();
    clearPreview();
    current=key;
    updatePreview();
    document.body.dataset.family=key;
    $('familyReturn').hidden=key==='home';
    $('familyDesk').hidden=['preview','full'].includes(key);
    for(const tab of host.querySelectorAll('.fList button'))tab.setAttribute('aria-pressed',String(tab.dataset.family===key));
    window.scrollTo(0,0);
  }
  host.onclick=e=>{
    const b=e.target.closest('[data-family]');
    if(b&&read().connected)navigate(b.dataset.family);
  };
  $('gateMain').onclick=()=>{
    const {state}=read();
    if(state==='off')$('famSign').click();
    else if(state==='none')$('famCheck').click();
    else location.reload();
  };
  $('gateCreate').onclick=()=>{$('gateCreate').disabled=true;$('famStart').click()};
  $('gateSwitch').onclick=()=>$('famSign').click();
  function refresh(){
    const {connected,state,name,paws,kitty,email,paired,ideas,pending,goal,activities}=read();
    $('familyGate').hidden=connected;
    if(!connected){
      if(parent.classList.contains('on')){parent.classList.remove('on','giving');$('giftPanel').hidden=true}
      clearPreview();current='home';document.body.dataset.family='home';
      $('familyDesk').hidden=$('familyReturn').hidden=true;
      $('familySync').textContent='';
      const invite=location.hash.startsWith('#cafe-');
      const info={
        off:['Family café','Sign in with the Google account your family uses for this café.','Sign in with Google'],
        none:['No café found',email+' isn’t on a family café yet. Ask the other grown-up to add this address, then check again.','Check again'],
        err:['Can’t connect','Check your internet connection and try again.','Try again'],
        fail:['Can’t sign in','Check your internet connection and try again.','Try again']
      }[state]||['Opening your café…','Please wait a moment.',''];
      $('gateTitle').textContent=info[0];$('gateHelp').textContent=info[1];
      $('gateMain').hidden=!info[2];$('gateMain').textContent=info[2];
      $('gateSwitch').hidden=state!=='none';
      $('gateCreate').hidden=state!=='none'||invite;
      $('gateCreate').disabled=$('famStart').disabled;
      return;
    }
    $('familyDesk').hidden=['preview','full'].includes(current);
    $('familyView').textContent=name?'View '+name+'’s screen':'View kids’ screen';
    updatePreview();
    $('familySync').textContent=$('cloud').textContent||'Connected';
    $('familySync').dataset.alert=!['Shared ✓','Connected'].includes($('familySync').textContent);
    $('familyTitle').textContent=name?name+'’s points':'Family points';
    $('familyPaws').textContent=fmt(paws);
    $('familyValue').textContent=money(paws)+' in rewards';
    $('familyKitty').textContent=fmt(kitty);
    $('hint-activities').textContent=activities||'Add activities in Family settings';
    $('hint-rewards').textContent=goal?'Saving for '+goal:'Choose or give a prize';
    $('hint-history').dataset.pending=!!pending;
    $('hint-history').textContent=pending?pending+' waiting for approval':'Check recent points';
    $('hint-ideas').textContent=ideas?ideas+' new':'Read her wish list';
    $('hint-ideas').closest('button').hidden=!paired;
    if(requested){requested=false;give()}
  }
  return refresh;
};
