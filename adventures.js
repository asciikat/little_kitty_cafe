// Hand-drawn style details, floating collectibles and Japan holiday scenery.
window.Adventures=(()=>{
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const path=(d,c,w=4)=>`<path d="${d}" fill="${c}" stroke="#47213b" stroke-width="${w}"/>`;
 const circle=(x,y,r,c,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#47213b" stroke-width="${w}"/>`;
 const star=(c='#ffdf52')=>path('M0-39 12-14 39-10 19 10 24 38 0 24-24 38-19 10-39-10-12-14Z',c);
 const eyes=circle(-8,0,3,'#39213d')+circle(8,0,3,'#39213d')+path('M-4 5 Q0 12 4 5','none',2);
 const gems={
  koala:Christmas.koala,
  sakura:repeat(5,i=>`<g transform="rotate(${72*i})">${path('M0 5Q-34-19-11-41L0-34 11-41Q34-19 0 5','#ff96c8',3)}</g>`)+circle(0,0,16,'#ffed94',3)+eyes,
  derpy:path('M-37-5Q-27-38-5-25Q17-39 29-16C60 12 23 39 4 30Q-47 41-37-5','#fff')+circle(0,0,20,'#ffbd33',3)+eyes,
  skater:`<g transform="rotate(-22)">${circle(-22,13,9,'#ff8aba',4)+circle(22,13,9,'#ff8aba',4)+path('M-46-13Q-34-4-27-6H27Q36-4 46-13Q47 7 28 8H-28Q-47 7-46-13','#82f3cb')}</g>`,
  surf:star('#ff986c')+eyes,
  emo:path('M0 0Q-20-29-47-22L-37-3-44 11Q-22 6-18 24L0 8 18 24Q22 6 44 11L37-3 47-22Q20-29 0 0','#503668')+path('M0 26C-50-9-14-31 0-12C14-31 50-9 0 26','#f36fac'),
  rock:path('M-33 34-28 1-14 8 23-30 21-39 40-43 42-24 33-22-4 16 4 31Z','#ff4464')+circle(-15,17,6,'#ffef91',3),
  royal:path('M-29 40 9-16 16-9-22 44Z','#ffb8ea')+`<g transform="translate(12 -14) scale(.72)">${star('#ffdc63')}</g>`+circle(12,-14,8,'#ed80dc',2),
  spirit:path('M-31 4Q-21 0-26-20Q-9-17-10-42Q12-37 14-12L27-24C57 49-42 57-31 4','#6275ef')+path('M-17 14Q-5 5-1-18Q36 26 1 30Q-15 30-17 14','#8effec',2),
  teddy:circle(-24,-21,13,'#da9861',4)+circle(24,-21,13,'#da9861',4)+circle(0,3,31,'#f4c28e',4)+circle(0,10,12,'#fff2ce')+eyes
 };
 function buddy(id){return gems[id.slice(5)]||''}
 function icon(l){
   if(l.slot==='style')return KittyArt.cat({[l.id]:1,[l.bonus]:1});
   if(l.slot==='trip')return `<svg viewBox="0 0 120 110"><g transform="rotate(-12 60 55)">${path('M5 22H115V88H5Z','#fff3dc')+circle(52,48,20,'#ff6084')+path('M13 79 42 41H57L85 79','#94aafa')+path('M30 56 42 41H57L67 55 56 51 49 58 41 52','#fff',2)}<path d="M95 22V88" stroke="#572938" stroke-width="3" stroke-dasharray="6"/></g></svg>`;
   return `<svg viewBox="-52 -52 104 104" stroke-linejoin="round">${buddy(l.id)}</svg>`;
 }
 function details(on){
   const style=Collection.styles.find(([id])=>on[id])?.[0];
   const marks={
    derpy:circle(203,85,6,'#fff')+circle(219,76,4,'#fff'),
    skater:repeat(5,i=>path(`M${137+i*23} 48h23v19h-23z`,i%2?'#fff':'#233645',0)),
    surf:path('M140 73Q175 10 219 53Q239 76 209 85Q223 49 190 70Q167 86 140 73','#fff',2),
    emo:path('M87 87Q155 5 256 45L218 75 236 74Q191 121 118 125L151 91 87 108Z','#392944')+path('M130 90Q180 41 227 49L173 77 183 75Z','#ef55ab',0),
    rock:path('M187 41 219 41 202 67 222 67 174 109 188 77 172 77Z','#ffea62'),
    royal:path('M170 63 200 42 230 63 200 94Z','#fff5a5')+circle(200,65,11,'#ff8acb',2),
    spirit:path('M211 40Q172 67 221 85Q167 100 173 58Q179 40 211 40','#acfde0')+circle(216,64,7,'#fff'),
    teddy:'<path d="M200 40V137M105 201Q190 253 296 201" stroke="#87503b" stroke-width="4" stroke-dasharray="7 8"/>'+path('M100 87l32-12 8 24-32 12z','#ffadc1',3)+path('M110 92l20-5m-12-6 5 20','none',3)
   };
   return marks[style]||'';
 }
 function companion(on){
   const key=Object.keys(on).find(k=>k.startsWith('buddy')&&on[k]);
   return key?`<g transform="translate(350 298)"><g class="paw-float ${key}">${buddy(key)}</g></g>`:'';
 }
 function japan(night,burst){
   const bloom=night?'#d6649a':'#ff9fc6';
   const blossom=(x,y)=>`<g transform="translate(${x} ${y})">${repeat(5,i=>`<g transform="rotate(${72*i})">${circle(0,10,9,'#ffdae4')}</g>`)+circle(0,0,5,'#ffbd69')}</g>`;
   const tree=`<path d="M40 398Q90 233 41 96L100 151 202 87Q86 253 126 396" fill="#66364d"/>
   ${repeat(17,i=>circle(i*67%286,10+i*49%97,65-i%5*5,bloom))}
   ${repeat(11,i=>blossom(11+i*79%299,20+i*43%95))}`;
   const sparks=repeat(4,i=>`<g transform="translate(${300+i*154} ${86+i%2*62})"><g class="jp-burst" style="animation-delay:${i*.47}s">${repeat(16,j=>`<path transform="rotate(${22.5*j})" d="M0 26V52 M0 64V70" stroke="${['#ffde64','#ff6faf','#92fbe8','#fff'][i]}" stroke-width="6"/>`)}</g></g>`);
   return `<svg viewBox="0 0 1080 500" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">
    <rect width="1080" height="500" fill="${night?'#362963':'#91deff'}"/>
    ${circle(690,99,57,night?'#fff5cb':'#ff7583')}
    <g class="jp-clouds" fill="#fff" opacity=".78"><rect x="176" y="117" width="242" height="19" rx="10"/><rect x="282" y="99" width="86" height="32" rx="15"/><rect x="679" y="162" width="158" height="13" rx="7"/></g>
    <g transform="translate(-133 0)">
    ${path('M63 327Q291 261 394 92L472 92Q573 244 849 327',night?'#655498':'#8896e1',0)}
    ${path('M324 183L394 92H472L541 181 482 150 462 176 422 144 391 175 379 156','#fff9fe',0)}
    </g><path d="M0 307Q119 218 303 294T640 292T1080 264V400H0" fill="${night?'#394970':'#61baae'}"/>
    <path d="M0 302H1080V411H0" fill="${night?'#515295':'#69cff1'}"/>
    ${repeat(24,i=>`<path d="M${i*173%1060} ${318+i*33%78}h40" stroke="#fff" stroke-width="5" opacity=".44"/>`)}
    <g class="jp-train"><path d="M0 272H289Q313 272 343 302H0Z" fill="#fff8f5" stroke="#493355" stroke-width="3"/>${repeat(15,i=>`<rect x="${i*20}" y="278" width="14" height="11" rx="3" fill="${night?'#ffd279':'#5395be'}"/>`)}<path d="M0 295H330" stroke="#ed5983" stroke-width="4"/></g>
    <path d="M0 305H1080" stroke="#513251" stroke-width="8"/>
    <g transform="translate(755 232)" stroke="#5b293b" stroke-width="4"><path d="M-47 115V-27H-28V115M28 115V-27H47V115" fill="#f45253"/><path d="M-68-29H68V-12H-68ZM-59 3H59V13H-59Z" fill="#fe674d"/><path d="M-81-42Q0-30 81-42L72-26H-72Z" fill="#462b43"/></g>
    <rect y="385" width="1080" height="115" fill="${night?'#af6583':'#ffcbac'}"/>
    ${repeat(3,i=>`<path d="M0 ${386+i*39}H1080" stroke="#b45c6d" stroke-width="4"/>`)}
    ${tree}<g transform="translate(1080) scale(-1 1)">${tree}</g>
    ${repeat(2,i=>`<g transform="translate(${i?912:162} 113)"><g class="jp-lamp"><path d="M0 0V74" stroke="#562038" stroke-width="6"/><rect x="-36" y="66" width="72" height="97" rx="33" fill="#ff5350" stroke="#622038" stroke-width="6"/><path d="M-16 66H16M-16 163H16" stroke="#502238" stroke-width="14"/>${circle(0,119,12,'#ffefac')+circle(-15,102,5,'#ffefac')+circle(0,98,5,'#ffefac')+circle(15,102,5,'#ffefac')}</g></g>`)}
    ${repeat(18,i=>`<g transform="translate(${i*137%1080} 0)"><g class="jp-petal" style="animation-delay:-${i*.83}s;animation-duration:${5+i%4}s"><ellipse rx="10" ry="5" fill="#ffdeea" stroke="#ff9dbc" stroke-width="2"/></g></g>`)}
    ${burst||night?sparks:''}
   </svg>`;
 }
 return {icon,details,companion,japan};
})();
