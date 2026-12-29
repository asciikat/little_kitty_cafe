// The cake is a short recipe, e.g. 01:2:0x1x0. No images or pointer paths are saved.
window.KittyBakery=(()=>{
  const sponge=['Vanilla','Cocoa','Berry','Matcha'],icing=['Cream','Choc','Pink','Mint'];
  const crumb=['#ffda81','#b97656','#ffa1b7','#bee177'],cream=['#fff9de','#975646','#ff82b3','#89e7c9'];
  const treats=['Berry','Star','Paw','Flower','Melon','Boba'];
  const sweets=[
    '<path fill="#ff557d" d="M-14 -3Q-15 -14 0 -11Q17 -15 14 -2Q1 27 -10 8Z"/><path fill="#8edd84" d="M-12 -14L-3 -12L0 -17L4 -12L12 -14L8 -7L0 -10L-7 -6Z"/><path stroke="#fff6ab" d="M-6 -2v2M4 -3v2M0 5v1"/>',
    '<path fill="#ffd959" d="M0 -16L5 -6L16 -4L8 4L10 15L0 10L-10 15L-8 4L-16 -4L-5 -6Z"/><path stroke="white" d="M0 -10L-3 -3"/>',
    '<g fill="#ffa4d3"><path d="M-11 6Q0 -11 11 6Q16 17 0 13Q-17 17 -11 6Z"/><circle cx="-12" cy="-4" r="4"/><circle cx="12" cy="-4" r="4"/><circle cx="-5" cy="-12" r="4"/><circle cx="5" cy="-12" r="4"/></g>',
    '<path fill="#e5b0ff" d="M-7 -7C-8 -21 8 -21 7 -7C21 -10 21 6 10 5C16 18 1 19 0 11C-3 20 -16 15 -10 5C-22 5 -19 -10 -7 -7Z"/><circle r="5" fill="#ffdc61"/>',
    '<path fill="#a8e88a" d="M-15 -8H15Q14 14 0 14Q-14 14 -15 -8Z"/><path fill="#ff7993" d="M-12 -8H12Q10 9 0 9Q-10 9 -12 -8Z"/><path d="M0 1v1M-5 -4v1M5 -4v1"/>',
    '<circle r="14" fill="#784156"/><ellipse cx="-5" cy="-6" rx="5" ry="4" fill="white" stroke="none"/>'
  ];
  const recipes=[
    ['Strawberry hello','0:2:xx0xx'],['Moon pudding','1:0:x1x1x'],['Paw party','2:2:x020x'],
    ['Matcha garden','30:3:3x3x3'],['Boba break','01:1:5x0x5'],['Melon picnic','23:0:x414x'],
    ['Sakura sky','02:2:31013'],['Night market','13:3:15151'],['Panda paws','101:0:52525'],
    ['Rainbow café','320:2:43034'],['Galaxy swirl','213:1:13231'],['Royal tea party','031:3:01234']
  ];
  const svg=(box,body)=>`<svg viewBox="${box}" aria-hidden="true" fill="none" stroke="#56213b" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  const sweet=i=>svg('-20 -20 40 40',sweets[i]);
  const spots=[[38,0],[81,-8],[124,-10],[167,-8],[210,0]];
  function cake(code,guide=false){
    const [layers,frost,tops]=code.split(':'),y=108-layers.length*24;
    let body='<ellipse cx="124" cy="140" rx="120" ry="21" fill="#9ee2de"/><ellipse cx="124" cy="135" rx="120" ry="20" fill="#fffefa"/>';
    if(layers){
      [...layers].forEach((n,i)=>{
        const b=126-i*24;
        body+=`<path fill="${crumb[n]}" d="M22 ${b-42}h204v42c0 28-204 28-204 0Z"/><path stroke="#fff2de" stroke-width="5" d="M25 ${b-38}c15 24 183 24 198 0"/>`;
      });
      body+=`<g transform="translate(124 ${y})"><path fill="${cream[frost]||crumb[layers.at(-1)]}" d="M-102 0C-102-32 102-32 102 0Q108 27 86 20Q76 45 64 25Q53 18 49 30Q38 52 26 30Q10 20 0 32Q-18 47-31 29Q-43 18-51 31Q-59 43-73 24Q-105 30-102 0Z"/><ellipse rx="102" ry="21" fill="${cream[frost]||crumb[layers.at(-1)]}"/></g>`;
      spots.forEach(([x,dy],i)=>{body+=`<g transform="translate(${x} ${y+dy})">${sweets[tops[i]]||(guide?'<circle r="17" fill="#ffffffaa" stroke-dasharray="3 5"/>':'')}</g>`});
      body+='<path stroke-width="5" d="M100 126v4m48-4v4M116 130q4 6 8 0q4 6 8 0"/><path stroke="#ff7099" stroke-width="6" d="M86 132h6m64 0h6"/>';
    }
    if(!layers)body='<g transform="translate(53 27) scale(.355)">'+KittyArt.portrait()+'</g><g fill="#fffdfa"><path d="M99 43L96 28C72 26 80 3 103 12C111 -2 140 -2 145 12C168 3 176 27 152 28L149 43Z"/><path d="M99 35H149M112 19L114 29M136 19L134 29"/></g>'+body;
    return svg('0 0 248 166',body);
  }
  const badge=cake('02:2:0x1x0');
  const total=c=>(c.bakeryBook?.stars||[]).reduce((a,b)=>a+b,0);
  function rank(c){
    const n=total(c);
    return n===36?'Royal pastry chef':n>=24?'Master baker':n>=12?'Cake artist':n>=3?'Star baker':'Baker in training';
  }
  function start(screen,read,apply,leave){
    const root=document.createElement('div');
    root.className='bake';screen.replaceChildren(root);
    let level,target,title,layers,frost,tops,brush,hot,raf,dead=false,busy=false,position=0;
    const book=()=>read().c.bakeryBook||{};
    const score=()=>book().stars||[];
    const code=()=>layers+':'+frost+':'+tops.join('');
    const button=(id,text,cls='')=>`<button data-bake="${id}" class="${cls}">${text}</button>`;
    function page(heading,content,back='menu'){
      cancelAnimationFrame(raf);
      root.dataset.theme=total(read().c)>=24?'gold':total(read().c)>=12?'mint':'pink';
      root.innerHTML=`<div class="bhead">${button(back,'‹')}<strong>${heading}</strong><span>★ ${total(read().c)}</span></div>${content}`;
      root.scrollTop=0;
    }
    function menu(){
      const stars=score(),next=recipes.findIndex((_,i)=>!(stars[i]>=2));
      page('Kitty Bakery',`<div class="bhero">${book().design?cake(book().design):badge}<div>${next<0?'Master baker!':'Order '+(next+1)}<small>${next<0?'Try a surprise cake':recipes[next][0]}</small></div></div>
      <div class="blevels">${recipes.map((r,i)=>`<button data-bake="order${i}" ${i>0&&!(stars[i-1]>=2)?'disabled':''} class="${next===i?'next':''}">${i+1}<small>${'★'.repeat(stars[i]||0)+'☆'.repeat(3-(stars[i]||0))}</small></button>`).join('')}</div>
      <p>Earn 2 stars to open the next order.</p>
      <div class="bpair">${button('free','Free bake')}${button('shuffle','Surprise!')}</div>`,'leave');
    }
    function begin(n){
      level=n;
      const roll=max=>Math.floor(Math.random()*max);
      [title,target]=n>=0?recipes[n]:n===-1?['Free bake','']:['Surprise!',`${roll(4)}${roll(4)}${roll(4)}:${roll(4)}:${Array.from({length:5},()=>roll(6)).join('')}`];
      layers='';tops=Array(5).fill('x');brush=0;hot=false;frost='x';mix();
    }
    function order(){
      if(!target)return '<p>Make your own special cake!</p>';
      const [l,f,t]=target.split(':');
      return `<div class="borderSlip">${cake(target)}<div><b>${[...l].map(n=>sponge[n]).join(' › ')}</b><small>Bottom to top · ${icing[f]} icing</small><div class="bpattern">${[...t].map(n=>n==='x'?'<i>·</i>':sweet(n)).join('')}</div></div></div>`;
    }
    const palette=(names,colours,prefix)=>'<div class="bpalette">'+names.map((n,i)=>button(prefix+i,`<i style="background:${colours[i]}"></i>${n}`)).join('')+'</div>';
    function mix(){
      const max=target?target.split(':')[0].length:3;
      page(title,order()+'<div class="bcake">'+cake(code())+'</div><p>'+(layers.length===max?'Ready for the oven!':'Tap a flavour for layer '+(layers.length+1))+'</p>'+palette(sponge,crumb,'mix')+
        '<div class="bpair">'+button('undo','Undo')+button('oven','Bake!','go')+'</div>');
      root.querySelector('[data-bake=oven]').disabled=!layers||(target&&layers.length!==max);
      root.querySelector('[data-bake=undo]').disabled=!layers;
      root.querySelectorAll('.bpalette button').forEach(b=>b.disabled=layers.length>=max);
    }
    function oven(){
      const hard=level===-2||level>=8;
      const zone=level<4&&!hard?22:hard?12:17;
      page('Oven time','<p>Stop the pointer in the mint strip!</p><div class="oven">'+cake(code())+'</div><div class="bgauge"><span style="width:'+zone*2+'%"></span><i></i></div>'+button('stop','Take it out','go'));
      const arrow=root.querySelector('.bgauge i');
      const start=performance.now();
      function tick(t){
        position=Math.abs(((t-start)/(hard?13:19))%200-100);
        arrow.style.left=position+'%';
        hot=Math.abs(position-50)<=zone;
        raf=requestAnimationFrame(tick);
      }
      tick(start);
    }
    function ice(){
      page('Icing time',order()+'<div class="bcake">'+cake(code())+'</div><p>'+(hot?'★ Perfect bake!':'A little uneven. Still tasty!')+'</p>'+palette(icing,cream,'ice')+button('oven','Bake again'));
    }
    function decorate(){
      const y=108-layers.length*24;
      const slots=spots.map(([x,dy],i)=>`<button aria-label="Spot ${i+1}" data-bake="spot${i}" style="left:${x/2.48}%;top:${(y+dy)/1.66}%"></button>`).join('');
      page('Decorate',order()+'<div class="bcake">'+cake(code(),true)+slots+'</div><p>Pick a treat, then tap a spot.</p><div class="btreats">'+treats.map((n,i)=>`<button aria-label="${n}" data-bake="pick${i}" aria-pressed="${i===brush}">${sweet(i)}</button>`).join('')+'</div><div class="bpair">'+button('ice','Icing')+button('serve',target?'Serve!':'Show cake','go')+'</div>');
    }
    async function serve(){
      if(busy)return;
      const [l,f,t]=target.split(':');
      const checks=[layers===l&&frost===f,hot,tops.join('')===t];
      const points=checks.filter(Boolean).length;
      const stars=Array.from({length:12},(_,i)=>Math.max(score()[i]||0,i===level?points:0));
      const change={look:'bakeryBook',stars};
      if(level===-1)change.design=code();
      const previous=rank(read().c);
      busy=true;
      root.querySelector('[data-bake=serve]').disabled=true;
      const ok=level===-2||await apply([change]);
      busy=false;
      if(dead)return;
      if(!ok){
        root.querySelector('p:last-of-type').textContent='Couldn’t save. Try again.';
        root.querySelector('[data-bake=serve]').disabled=false;
        return;
      }
      const heading=target?(points===3?'Purrfect!':points===2?'Great bake!':'Keep practising'):'Showpiece!';
      page(previous!==rank(read().c)?rank(read().c)+'!':heading,'<div class="bcake">'+cake(code())+'</div>'+
        (target?'<div class="bscore">'+'★'.repeat(points)+'☆'.repeat(3-points)+'</div><div class="breport">'+['Layers & icing','Oven timing','Toppings'].map((label,i)=>'<div>'+(checks[i]?'✓ ':'○ ')+label+'</div>').join('')+'</div>':'<p>Your cake is on display in Kitty Bakery.</p>')+
        (level>=0&&points>=2&&level<11?button('order'+(level+1),'Next order','go'):level===11&&points>=2?'<p>You finished all 12 orders!</p>':'')+
        '<div class="bpair">'+button('again',target?'Try again':'New cake')+button('menu','Bakery')+'</div>');
    }
    root.onclick=e=>{
      const b=e.target.closest('[data-bake]');
      if(!b||busy||b.disabled)return;
      const id=b.dataset.bake,n=Number(id.slice(-1));
      if(id==='leave')leave();
      else if(id==='menu')menu();
      else if(id.startsWith('order'))begin(+id.slice(5));
      else if(id==='free'||id==='shuffle')begin(id==='free'?-1:-2);
      else if(id==='again'){layers='';frost='x';tops.fill('x');mix()}
      else if(id.startsWith('mix')){layers+=n;mix()}
      else if(id==='undo'){layers=layers.slice(0,-1);mix()}
      else if(id==='oven')oven();
      else if(id==='stop'||id==='ice')ice();
      else if(id.startsWith('ice')){frost=String(n);decorate()}
      else if(id.startsWith('pick')){brush=n;decorate()}
      else if(id.startsWith('spot')){tops[n]=tops[n]===String(brush)?'x':String(brush);decorate()}
      else if(id==='serve')serve();
    };
    menu();
    return ()=>{dead=true;cancelAnimationFrame(raf);root.onclick=null};
  }
  return {badge,start,total,rank};
})();
