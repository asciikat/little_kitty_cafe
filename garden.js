(()=>{
const INK='#4a1f4f',PEACH='#ffd6e8',CRUST='#d98a3d',GOLD='#ffc94d';
const OUT=`stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`,THIN=OUT.replace('"5"','"3.5"');
const blossom=(x,y,s,c='#ff8bbd')=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cy="-7" rx="5" ry="7" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="3.4" fill="${GOLD}"/></g>`;
window.GardenArt=function(id){
  const bloom=(x,y,s,c='#ffa8cf',d='#ff8bbd')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 34Q-158 6-124-26-124-70-76-66-48-108 0-86 46-110 78-70 128-72 126-26 158 4 122 36 86 62 44 44 4 68-40 46-84 62-120 34Z" fill="${d}"/><path d="M-112 18Q-148-6-116-32-114-70-72-66-46-102 0-84 44-104 74-68 116-68 114-30 138-6 108 14 70 34 36 18 0 38-38 18-76 34-112 18Z" fill="${c}"/>${[[-80,-30],[-30,-58],[30,-52],[82,-28],[0,-10],[-50,6],[52,2],[104,6],[-104,8]].map(([a,b],i)=>blossom(a,b,i%2?.8:1.05,i%3?'#fff':'#ffe3f0')).join('')}</g>`;
  const trunk=(x,w)=>`<path d="M${x-w} 474Q${x-w*.4} 380 ${x-w*.7} 300L${x-w*2.4} 220M${x} 330L${x+w*2.6} 226" fill="none" stroke="#6b3a55" stroke-width="${w}" stroke-linecap="round"/><path d="M${x-w*1.4} 478Q${x-w*.7} 380 ${x-w} 290L${x+w*.6} 290Q${x+w*.3} 390 ${x+w*1.3} 478Z" fill="#7d4663"/>`;
  const rails='M684 372V336M742 338V300M806 326V288M870 336V300M926 368V334',light=(c,w1,w2,d)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w1}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w2}" stroke-linecap="round"/>`;
  // the cafe itself: a counter window under a striped awning, with cat ears on the roof
  const shop=`<g transform="translate(222 236)"><path d="M10 52L18 4Q22-4 31 2L66 34ZM168 52L160 4Q156-4 147 2L112 34Z" fill="#ff8bc2" ${OUT}/><path d="M25 32l3-14 14 13zM153 32l-3-14-14 13z" fill="#ffe3f0"/>
    <rect x="10" y="60" width="158" height="164" fill="#fff0dc" ${OUT}/><path d="M-6 66Q-4 30 30 28H148Q182 30 184 66Z" fill="#ff8bc2" ${OUT}/>
    <rect x="24" y="36" width="130" height="28" rx="9" fill="#fff5fa" ${THIN}/><text x="89" y="57" text-anchor="middle" font-family="Mochiy Pop One,sans-serif" font-size="19" fill="${INK}">ねこカフェ</text>
    <rect x="24" y="104" width="130" height="58" rx="5" fill="#ffd98a" ${OUT}/><path d="M40 158v-15q0-5 5-5h16q5 0 5 5v15zM66 143q12-2 10 8-2 6-10 5" fill="#fff5fa" ${THIN}/><path d="M49 130q-5-6 0-11M59 130q-5-6 0-11" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M92 158l5-22h36l5 22z" fill="#ff9cc8" ${THIN}/><path d="M95 143q9 8 20 0 10 8 20 0l-3-13q-17-12-34 0z" fill="#fff5fa" ${THIN}/><circle cx="115" cy="122" r="6" fill="#ff4f6e" ${THIN}/>
    <path d="M14 160H164V174H14Z" fill="#c98752" ${OUT}/><path d="M34 188h110M34 204h110" stroke="#eccfa8" stroke-width="5" stroke-linecap="round"/>
    ${[0,1,2,3,4,5].map(i=>`<path d="M${-6+i*31.700} 68H${25.700+i*31.700}V88Q${9.800+i*31.700} 106 ${-6+i*31.700} 88Z" fill="${i%2?'#fff5fa':'#ff5fa8'}" ${THIN}/>`).join('')}</g>`;
  return `<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a4ff"/><stop offset=".62" stop-color="#ffd3e6"/></linearGradient><linearGradient id="pond${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3ea"/><stop offset="1" stop-color="#9fc4ff"/></linearGradient></defs>
  <rect x="-1400" width="4000" height="520" fill="url(#sky${id})"/><circle cx="800" cy="112" r="50" fill="#fff5fa" opacity=".85"/>
  <path d="M330 330Q500 250 556 134 600 118 646 134 706 250 880 330Z" fill="#a99be8"/><path d="M526 190Q548 156 556 134 600 118 646 134 656 158 676 190L650 178 628 204 602 180 574 204 552 178Z" fill="#fff"/>
  <path d="M-1400 330Q-700 260 0 340 160 276 340 322 520 278 720 324 940 270 1200 334 1900 260 2600 330V520H-1400Z" fill="#c9b2f2"/><path d="M-1400 380Q-600 330 0 372 260 330 520 362 820 332 1200 376 1800 330 2600 380V520H-1400Z" fill="#9fd8b4"/>
  <path d="M600 392Q780 356 1010 388 1130 410 1010 442 800 474 640 442 520 416 600 392Z" fill="url(#pond${id})" stroke="#7fc09a" stroke-width="6"/><path d="M700 412h70M860 428h90M640 424h34" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  ${light('#ff5c7a',28,18,'M664 412Q800 306 948 408')}${light('#ff5c7a',13,6,rails)}${light('#ff8095',14,7,'M676 340Q806 240 934 338')}
  ${trunk(-190,24)}${trunk(1400,26)}${bloom(-190,170,1.45)}${bloom(-390,150,1.1,'#ffc0dc','#ffa3cb')}${bloom(1400,176,1.45)}${bloom(1610,140,1.1,'#ffc0dc','#ffa3cb')}
  ${trunk(150,26)}${trunk(1080,24)}${bloom(96,186,1.35)}${bloom(290,104,.95,'#ffc0dc','#ffa3cb')}${bloom(1100,176,1.35)}${bloom(950,96,.8,'#ffc0dc','#ffa3cb')}
  <path d="M-1400 476Q-600 430 0 462 300 430 620 458 900 440 1200 466 1800 430 2600 476V520H-1400Z" fill="#84c79d"/>${shop}
  <g transform="translate(1010 392)"><path d="M-34 84h68M-14 84V44H14V84" fill="#cfc6d8" ${OUT}/><rect x="-24" y="8" width="48" height="36" rx="5" fill="#cfc6d8" ${OUT}/><rect x="-11" y="15" width="22" height="22" rx="3" fill="${GOLD}"/><path d="M-44 8Q-18-2 0-22 18-2 44 8Z" fill="#b9aec6" ${OUT}/></g>
  <path d="M386 500L440 452H738L790 500Z" fill="#fff5fa" ${OUT}/><path d="M432 500l38-48M526 500l18-48M618 500l-4-48M700 500l-22-48M412 477h352" stroke="#ff9cc8" stroke-width="6"/>
  
  <g transform="translate(712 452)"><ellipse cy="26" rx="46" ry="11" fill="#cdb4ff" ${OUT}/>${[-20,14].map((x,i)=>`<g transform="rotate(${i?14:-8})"><path d="M${x} 24V-42" stroke="#a8763e" stroke-width="5" stroke-linecap="round"/>${[['#ff9cc8',-28],['#fff',-6],['#a9dc9d',15]].map(([c,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}" ${THIN}/>`).join('')}</g>`).join('')}</g>
  ${[[60,330,20],[250,226,70],[430,240,10],[470,96,40],[706,190,30],[790,460,60],[880,214,15],[960,300,80],[1150,350,0],[640,60,120],[850,484,10],[180,490,80],[-120,360,40],[1320,400,20]].map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${i%2?1.3:1})"><path class="petal" style="animation-delay:-${i*1.300}s" d="M0 9C-9 2-7-8-2-9L0-6 2-9C7-8 9 2 0 9Z" fill="${i%3?'#ff8bbd':'#fff'}"/></g>`).join('')}</svg>`;
}
})();
