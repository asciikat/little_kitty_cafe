// The parent panel reads the current balances on each render. Only Save and Give
// change anything. A pending gift or split belongs to this open panel only.
function mountGifts({read,award,reverse,allocate,close,fmt}){
  const el=id=>document.getElementById('gift'+id);
  const panel=el('Panel'),parent=document.getElementById('parent');
  const types=[...panel.querySelectorAll('[data-to]')],amounts=[...panel.querySelectorAll('[data-n]')];
  el('Face').innerHTML=KittyArt.portrait();
  let to='',pick='',receipt=null,editing=false,lockedUntil=0;
  const amount=()=>{
    const n=pick==='other'?el('Custom').value.trim():pick;
    return /^[1-9][0-9]{0,5}$/.test(n)?Number(n):0;
  };
  function preview(){
    if(panel.hidden)return;
    const {name,kitty,paw,available}=read();
    el('Who').textContent=!editing&&name?'to '+name:'';
    el('Connection').hidden=available;
    if(editing){checkSplit();return}
    const n=amount(),ready=!!(to&&n);
    types.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.to===to)));
    amounts.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.n===pick)));
    el('CustomBox').hidden=pick!=='other';
    amounts[3].setAttribute('aria-expanded',String(pick==='other'));
    const invalid=pick==='other'&&el('Custom').value!==''&&!n;
    el('Invalid').hidden=!invalid;
    el('Custom').setAttribute('aria-invalid',String(invalid));
    el('Confirm').disabled=!ready||!available;
    el('Split').disabled=!available;
    el('Label').textContent=ready?'Give '+fmt(n)+(to==='both'?' to each':' '+to+' point'+(n===1?'':'s')):'Give points';
    for(const [kind,value] of [['kitty',kitty],['paw',paw]]){
      const change=ready&&(to===kind||to==='both');
      const out=el(kind==='kitty'?'Kitty':'Paw');
      out.innerHTML=change?'<span class="before">'+fmt(value)+'</span><span aria-hidden="true">→</span><strong class="next">'+fmt(value+n)+'</strong>':
        '<strong>'+fmt(value)+'</strong>'+(ready?'<span class="same">unchanged</span>':'');
      out.setAttribute('aria-label',kind+' points '+fmt(value)+(change?' to '+fmt(value+n):ready?' unchanged':''));
    }
    el('Give').hidden=el('Confirm').hidden=!!receipt;
    el('Success').hidden=el('Finish').hidden=!receipt;
    el('Done').disabled=Date.now()<lockedUntil;
    el('Undo').disabled=!available||el('Done').disabled;
  }
  function clear(){
    receipt=null;pick=to=el('Custom').value='';
    el('Restore').hidden=true;
    el('Problem').textContent='';
    editing=false;
    el('Sheet').hidden=el('Split').hidden=false;
    el('Editor').hidden=true;
    el('Heading').textContent='Give points';
    parent.scrollTop=0;
    preview();
  }
  function report(text){
    el('Restore').textContent=text;el('Restore').hidden=false;
  }
  function open(split=false){
    panel.hidden=false;
    parent.classList.add('giving','on');
    parent.setAttribute('aria-labelledby','giftTitle');
    clear();
    if(split)startSplit();
    el('Back').focus({preventScroll:true});
  }
  el('Back').onclick=close;
  types.forEach(b=>b.onclick=()=>{to=b.dataset.to;el('Restore').hidden=true;preview()});
  amounts.forEach(b=>b.onclick=()=>{
    pick=b.dataset.n;el('Restore').hidden=true;preview();
    if(pick==='other')el('Custom').focus();
  });
  el('Custom').oninput=preview;
  el('Custom').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  el('Confirm').onclick=()=>{
    const n=amount(),{name,available}=read();
    if(receipt||!available||!n||!to||editing||panel.hidden)return;
    const result=award(to,n);
    if(!result)return;
    receipt=result;
    const count=fmt(n),points=n===1?' point':' points';
    el('Receipt').textContent=(name||'She')+' got '+count+(to==='both'?' kitty'+points+' and '+count+' paw'+points+'.':
      ' '+to+points+'. Her '+(to==='kitty'?'paw':'kitty')+' points stayed the same.');
    to=pick=el('Custom').value='';
    lockedUntil=Date.now()+350;
    setTimeout(()=>{if(receipt===result)preview()},360);
    preview();parent.scrollTop=0;el('Thanks').focus({preventScroll:true});
  };
  el('Done').onclick=()=>{if(Date.now()>=lockedUntil)clear()};
  el('Undo').onclick=()=>{
    if(!receipt||Date.now()<lockedUntil)return;
    const error=reverse(receipt);
    if(error){el('Problem').textContent=error;return}
    clear();report('Gift undone.');
  };
  const {start,checkSplit}=mountSplit({read,fmt});
  function startSplit(){
    const {available}=read();
    if(!available)return;
    clear();editing=true;
    el('Heading').textContent='Split paw points';
    el('Sheet').hidden=el('Split').hidden=true;
    el('Editor').hidden=false;
    start();
    preview();
  }
  el('Split').onclick=startSplit;
  el('Cancel').onclick=clear;
  el('Save').onclick=()=>{
    if(!editing)return;
    const values=checkSplit();
    if(values&&allocate(values)){clear();report('Split saved. Your point totals stayed the same.')}
  };
  return {open,preview};
}

// Kids and grown-ups share the same form and limits, with separate save handlers.
function mountSplit({read,fmt}){
  const el=id=>document.getElementById('gift'+id);
  let original='';
  // These are replacement totals, so the same split saved twice is harmless.
  const signature=rows=>JSON.stringify(rows.map(r=>[r.id,r.cost,r.saved||0]));
  function start(){
    const {rows,primaryCount}=read();
    original=signature(rows);
    const fields=rows.map(r=>{
      const line=document.createElement('label'),title=document.createElement('span');
      title.textContent=r.icon+' '+r.name;
      const cost=document.createElement('small');cost.textContent=fmt(r.cost)+' points needed';
      title.append(cost);
      const field=document.createElement('input');
      field.type='text';field.inputMode='numeric';field.autocomplete='off';field.placeholder='0';
      field.value=r.saved?String(r.saved):'';field.dataset.reward=r.id;
      line.append(title,field);
      return line;
    });
    if(primaryCount && primaryCount<fields.length){
      const more=document.createElement('details'),summary=document.createElement('summary');
      summary.textContent='More rewards';
      more.append(summary,...fields.splice(primaryCount));
      fields.push(more);
    }
    el('Rows').replaceChildren(...fields);
    checkSplit();
  }
  function checkSplit(){
    const {rows,paw,available}=read();
    let error=signature(rows)!==original?'Rewards changed. Go back and open the split again.':'';
    let left=paw;
    const values=[];
    for(const [i,input] of [...el('Rows').querySelectorAll('input')].entries()){
      const v=input.value.trim()||'0',n=Number(v);
      if(!/^\d+$/.test(v)||!Number.isSafeInteger(n))error='Use whole points, starting at 0.';
      else if(!error&&n>rows[i].cost)error=rows[i].name+' only needs '+fmt(rows[i].cost)+' points.';
      values.push(n);left-=n;
    }
    if(!error&&left<0)error='That’s '+fmt(-left)+' points too many.';
    el('Remaining').textContent=error||fmt(left)+' of '+fmt(paw)+' paw points left to split';
    el('Remaining').classList.toggle('error',!!error);
    el('Save').disabled=!available||!!error||!rows.length;
    return el('Save').disabled?null:values;
  }
  el('Rows').oninput=checkSplit;
  return {start,checkSplit};
}
