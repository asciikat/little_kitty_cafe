// Sydney at Christmas, drawn in the same 1080 × 500 space as the bedroom.
window.Christmas=(()=>{
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const line='#52213e';
 const path=(d,c,w=4)=>`<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${w}"/>`;
 const dot=(x,y,r,c,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${line}" stroke-width="${w}"/>`;
 const at=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
 const smile=dot(-14,0,3,line)+dot(14,0,3,line)+dot(-20,7,4,'#ff99a8')+dot(20,7,4,'#ff99a8')+path('M-5 4Q0 12 5 4','none',2);
 const star=path('M0-38 11-13 39-10 19 9 24 37 0 23-24 37-19 9-39-10-11-13Z','#ffdb59')+smile;
 const koala=repeat(2,i=>at(i?30:-30,-6,1,dot(0,0,17,'#b6bdd8',3)+dot(0,0,10,'#ffb7bf')))+
   path('M-32 7Q-34-24 0-22Q34-24 32 7C32 39-32 39-32 7','#c9cfe4',3)+at(0,4,1,smile)+
   '<ellipse cy="6" rx="5" ry="7" fill="#52213e"/>'+path('M-26-15Q-25-48 2-43Q18-42 31-28L16-30 23-13Z','#ff5369',3)+
   path('M-27-10Q-35-16-27-22Q-5-28 22-18Q28-14 22-7Q-1-15-27-10','#fff',3)+dot(32,-27,7,'white',3);
 const box=c=>path('M-37-50H37V0H-37Z',c)+path('M-42-62H42V-44H-42Z',c)+path('M-6-62H6V0H-6Z','#fff1a1',3)+path('M0-62Q-51-65-25-85Q-8-86 0-62Q8-86 25-85Q51-65 0-62','#ffe26b');
 function scene(night,party){
   const sky=night?'#39346d':'#91e5ff',sea=night?'#4766ae':'#55d9df';
   const tree=path('M-17 0V-118H17V0Z','#b96557')+path('M0-290L-77-188H-52L-103-122H-70L-131-45Q0-15 131-45L70-122H103L52-188H77Z','#52c79c',6)+
     path('M-60-182Q-11-136 63-173M-91-112Q-22-45 89-113','none',5)+
     repeat(11,i=>at((i<4?-51:-83)+(i<4?i*34:(i-4)*28),i<4?-167+Math.sin(i)*17:-102+Math.sin((i-4)/2)*33,1,
      `<g class="ozGlow" style="animation-delay:-${i*.36}s">${dot(0,0,12,['#ff6e90','#ffe47b','#d3b5ff'][i%3],4)+dot(-4,-4,3,'white')}</g>`))+at(0,-282,1.1,star);
   const lantern=path('M0 0v18','none')+path('M-14 18Q-35 50-14 75H14Q35 50 14 18Z','#ff6986')+path('M-14 19H14M-14 75H14M0 75V90','none',6)+at(0,45,.78,smile);
   return `<svg class="ozScene" viewBox="0 0 1080 500" stroke-linecap="round" stroke-linejoin="round">
    <rect width="1080" height="500" fill="${sky}"/>
    ${dot(349,125,55,night?'#fff6d5':'#ffe877')+at(349,130,1.55,smile)}
    ${repeat(16,i=>at(40+i*67,70+(i*47)%98,.24,'<g class="ozGlow" style="animation-delay:-'+i*.29+'s">'+path('M0-30Q4 0 24 0Q3 3 0 32Q-4 0-24 0Q-4 0 0-30','white',0)+'</g>'))}
    <path d="M0 226Q123 161 222 224T515 221T812 212T1080 210V303H0" fill="${night?'#595080':'#9bb3e0'}"/>
    <g stroke="#54446a" fill="none"><path d="M35 256Q150 46 273 256M35 256Q150 87 273 256M0 248H300" stroke-width="9"/>${repeat(9,i=>`<path d="M${54+i*25} 248V${157+Math.pow(i-4,2)*4}" stroke-width="4"/>`)}</g>
    ${path('M615 266Q611 207 561 178Q640 178 685 252Q684 210 632 147Q700 161 724 240Q754 194 829 188Q771 214 770 266Z','#fff9ed',4)}
    ${path('M618 267Q629 220 650 214L674 266M681 266Q698 206 729 199L750 265','#d8d4f0',3)}
    <rect y="261" width="1080" height="180" fill="${sea}"/>
    ${repeat(24,i=>`<path d="M${i*197%1080} ${274+i*39%89}h35" stroke="#fff" opacity=".6" stroke-width="5"/>`)}
    <g class="ozWaves"><path d="M-50 355Q60 309 183 355T429 355T675 355T921 355T1167 355V530H-50" stroke="#fffaf3" stroke-width="20" fill="${night?'#c395a1':'#ffe4ac'}"/></g>
    ${repeat(26,i=>dot(i*137%1080,407+i*17%92,3+i%3,'#cf7e6855'))}
    ${path('M0 0Q250 135 540 4Q800 136 1080 0','none',5)}
    ${repeat(8,i=>at([60,175,300,438,632,766,891,1020][i],[26,57,61,43,42,65,58,26][i],.66,'<g class="jp-lamp">'+lantern+'</g>'))}
    ${at(910,412,1,tree)+at(827,438,.98,box('#ff7e9e'))+at(970,453,1.2,box('#a98def'))}
    <g transform="translate(258 398) rotate(17)">${path('M-33 0Q-68-142 0-228Q68-142 33 0Z','#ff80ab',5)+path('M-8 0V-214L0-228 8-214V0','#fff7dd',3)+at(0,-121,.8,star)}</g>
    ${at(123,385,2.22,dot(0,13,29,'#9da9cc',3)+dot(0,17,20,'#fff9f3')+at(0,-25,1,koala)+dot(-22,7,8,'#bac1da',3)+dot(22,7,8,'#bac1da',3)+dot(-17,36,10,'#bac1da',3)+dot(17,36,10,'#bac1da',3))}
    ${party?repeat(12,i=>at(i*91,0,.8,'<g class="jp-petal" style="animation-delay:-'+i*.26+'s;animation-duration:3s">'+at(0,0,.45,star)+'</g>')):''}
   </svg>`;
 }
 function season(now=new Date()){
   const year=now.getFullYear(),month=now.getMonth(),day=now.getDate();
   const target=year+Number(month===11&&day>25);
   const days=(Date.UTC(target,11,25)-Date.UTC(year,month,day))/86400000;
   return {year,days,available:month===11?Math.min(day,25):0,
     title:days===0?'Merry Christmas!':days===1?'1 sleep until Christmas':days+' sleeps until Christmas'};
 }
 const reward=day=>day===25?50:day%5===0?20:10;
 return {scene,season,koala,reward};
})();
