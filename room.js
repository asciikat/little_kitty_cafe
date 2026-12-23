/* Bedroom artwork. All pieces have their own viewBox for use both in the
   room and in the shop. Coordinates in pieces are centre x, bottom y. */
(() => {
  'use strict';
  const pieces = {
    bed:      {x:145, y:455, w:264, h:222, z:3},
    painting: {x:104, y:211, w:132, h:117, z:2},
    pillow:   {x:114, y:340, w:83, h:82, z:5},
    rug:      {x:540, y:493, w:404, h:101, z:1},
    lights:   {x:540, y:74, w:1050, h:74, z:3},
    plush:    {x:210, y:332, w:85, h:96, z:7},
    fish:     {x:765, y:438, w:141, h:188, z:5},
    desk:     {x:953, y:432, w:242, h:219, z:4},
    shelf:    {x:274, y:208, w:172, h:115, z:2},
    lamp:     {x:320, y:419, w:108, h:183, z:2},
    blanket:  {x:163, y:440, w:228, h:114, z:4},
    gift:     {x:314, y:490, w:105, h:105, z:8}
  };

  const line='#572429', berry='#8f3868', rose='#ff6daa', ivory='#fff9f1', cocoa='#481e1a';
  const path=(d,f='none',s=line,w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const shape=(d,f)=>path(d,f,'none');
  const oval=(x,y,a,b,f,s='none',w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const dot=(x,y,r,f,s,w)=>oval(x,y,r,r,f,s,w);
  const rect=(x,y,w,h,r,f,s=line,sw=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const group=(x,y,content,scale=1,angle=0)=>`<g transform="translate(${x},${y}) rotate(${angle}) scale(${scale})">${content}</g>`;
  const star='M-6-11Q0-26 6-11Q7-9 10-9Q24-8 13 3Q11 5 12 7Q15 21 3 14Q0 12-3 14Q-15 21-12 7Q-11 5-13 3Q-24-8-10-9Q-7-9-6-11Z';
  const shine=(x,y,r,color='#fff')=>group(x,y,shape('M0-10Q1-2 9 0Q2 1 0 10Q-1 2-9 0Q-2-1 0-10Z',color),r/10);
  const paw=(x,y,size,f,angle=0)=>group(x,y,
    shape('M-8 6C-9 2-5-3 0-3S9 2 8 6Q7 10 2 9Q0 8-2 9Q-7 10-8 6',f)+
    [[-10,-3],[-4,-8],[4,-8],[10,-3]].map(([u,v])=>oval(u,v,2.8,3.5,f)).join(''),size,angle);
  const face=(x,y,s=1)=>group(x,y,
    dot(-14,-2,3.7,cocoa)+dot(14,-2,3.7,cocoa)+
    oval(-18,5,4,2.6,'#ff88a4')+oval(18,5,4,2.6,'#ff88a4')+
    oval(0,1,2.5,1.8,cocoa)+path('M-5 4Q-2 8 0 3Q2 8 5 4','none',cocoa,2.3),s);

  // Unique references allow icons, the live room and a preview to coexist.
  let sequence=0;
  function canvas(w,h,animate=true) {
    let defs='';
    const id=()=>'roomart-'+(++sequence);
    function gradient(stops,radial=false) {
      const ref=id(), type=radial?'radialGradient':'linearGradient';
      defs+=`<${type} id="${ref}" ${radial?'':'x2="0" y2="1"'}>`+
        stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')+`</${type}>`;
      return 'url(#'+ref+')';
    }
    function clip(outline,contents) {
      const ref=id();
      defs+=`<clipPath id="${ref}">${outline}</clipPath>`;
      return `<g clip-path="url(#${ref})">${contents}</g>`;
    }
    const motion=animate && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    function move(content,values,dur,type='translate',count='indefinite') {
      if(!motion) return content;
      const target=type==='opacity'?'animate':'animateTransform';
      return `<g><${target} attributeName="${target==='animate'?type:'transform'}" ${target==='animate'?'':'type="'+type+'"'} values="${values}" dur="${dur}s" repeatCount="${count}"/>${content}</g>`;
    }
    const svg=content=>`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 ${w} ${h}" width="100%" height="100%" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${content}</svg>`;
    return {gradient,clip,move,svg};
  }

  function background(night=false,home) {
    const loft=home==='studio', palace=home==='castle';
    const {gradient,clip,move,svg}=canvas(1080,500);
    const wall=gradient(loft ?
      (night?['#a68cd6','#d7a8ed','#d19add']:['#d1bcff','#e8d6ff','#e4bcee']): palace ?
      (night?['#6569ba','#897fd7','#bda4ef']:['#93d5fb','#d0ecff','#d3c8f9']):night?['#c39fe9','#eeb7ed','#ffc5de']:['#ffbedc','#ffd6eb','#ffbdd8']);
    const floor=gradient(palace?['#cab7f4','#fff0ff']:loft?['#ecacba','#ffe0cc']:night?['#eb98ba','#ffc1d9']:['#ffb3aa','#ffcfb8']);
    const sky=gradient(night?['#413783','#8756cd','#eaa1da']:['#7dccff','#b1eaff','#e5f7ff']);
    const trim=gradient(palace ? ['#fff4ba','#ffb654']:loft?['#ffefdf','#ffe4e2']:['#fff1ec','#ff8fbf']);
    let room=shape('M0 0H1080V500H0Z',wall);
    // A subtle repeating print leaves wall space visually quiet for decor.
    for(let x=18;x<1100;x+=82) {
      room+=shape(`M${x} 0h30v350h-30z`,'#fff5fb1f');
      for(let j=0;j<4;j++) {
        const y=42+88*j+((x-18)%164?42:0);
        room+=loft?group(x+15,y,shape('M0 10Q-17-3-10-8Q-4-13 0-5Q7-13 11-6Q15-1 0 10Z','#fff2f368'),.82):
          palace?shine(x+15,y,9,'#fffce5ac'):j%2?paw(x+15,y,.71,'#ffffff42',-15):shine(x+15,y,8,'#ffffff6e');
      }
    }
    room+=shape('M0 372H1080V500H0Z',floor);
    const seam=palace?'#ad9adc':night?'#c576a5':'#ed9189';
    room+=path('M0 391H1080M0 420H1080M0 457H1080M0 498H1080','none',seam,2.6);
    [[373,391,26,173],[391,420,124,185],[420,457,67,218],[457,499,195,260]].forEach(([y,y2,start,dist])=>{
      for(let x=start;x<1080;x+=dist) {
        const dx=(x-540)*(y2-y)/620;
        room+=path(`M${x} ${y} l${dx} ${y2-y}`,'none',seam,2.4);
      }
      room+=path('M0 '+(y+2.9)+'H1080','none','#fff4d850',2.5);
    });
    room+=rect(-6,348,1092,24,2,trim,night?'#b6659a':'#d77697',3)+
      path('M0 354H1080','none','#fff1f3',3)+shape('M0 374H1080V381H0Z','#b7365316');
    if(loft){
      // Two beams frame the sloped ceiling of the converted attic.
      for(const flip of [false,true]) {
        const rafters=path('M-5 135L340 -3H-5Z',gradient(['#ec88b5','#ffc2d9']),'#a55380',3)+
          path('M35-8L-8 23M130-5L-8 57M223-4L-6 97','none','#dc78a1',3)+
          path('M-8 124L308-5H368L-8 148Z',trim,'#985274',4)+
          path('M-8 131L333-9','none','#fffbef',4);
        room+=flip?'<g transform="translate(1080,0) scale(-1 1)">'+rafters+'</g>':rafters;
      }
      const bunting=['#ff8dc2','#e6ffbd','#fff697','#8eeadf','#ffa3cf'];
      for(let x=252;x<828;x+=144){
        room+=path(`M${x} 1q72 64 144 0`,'none','#743b75',3);
        for(let k=0;k<3;k++) room+=group(x+30+42*k,k===1?31:20,
          path('M-14-1L0 24L14-1Z',bunting[((x-252)/144+k)%5],'#7c487b',2.7),1,(1-k)*25);
      }
    }
    if(palace){
      for(let x=0;x<1080;x+=270){
        room+=group(x,0,
          path('M0 351V145Q0 78 135 17Q270 78 270 145V351','none','#a171ad',18)+
          path('M0 351V145Q0 78 135 17Q270 78 270 145V351','none','#ffe08a',12)+
          path('M0 351V145Q0 78 135 17Q270 78 270 145V351','none','#fff9ce',4)+
          group(135,24,path(star,trim,'#a96b35',2.5),1.18)+
          rect(-12,135,24,24,6,trim,'#b7795a',3)+rect(-10,324,20,24,4,trim,'#b7795a',3)+
          path('M12 340Q15 270 69 289Q126 216 180 280Q261 256 265 342Z','#fffcff82','#fffaffb3',5));
      }
    }
    let view=rect(-100,-100,200,200,0,sky,'none');
    if(night) {
      view+=path('M-23-72C-71-65-45-6-10-34C-34-36-39-58-23-72Z','#fff99c','#fff7be',3);
      [[26,-53,9],[53,-21,7],[-61,-16,6],[75,11,4],[-16,17,5],[17,-79,4]].forEach(([x,y,r],i)=>{
        view+=move(shine(x,y,r,'#fff39b'),i%2?'1;.45;1':'.4;1;.4',1.5+i*.25,'opacity');
      });
      if (!loft && !palace) [-109,-72,-35,2,39,76].forEach((x,i)=>{
        const y=[31,43,24,55,20,37][i];
        view+=rect(x,y,37,102,3,i%2?'#64479f':'#4f378c','#4f378c',2);
        for(let j=0;j<8;j++) if((i+j)%3) view+=rect(x+7+(j%2)*13,y+8+Math.floor(j/2)*16,7,9,1,'#fff183','none');
      });
    } else {
      const cloud=shape('M-27 0C-31 0-29-13-17-10C-11-30 12-25 14-13C30-16 35 0 28 0Z','#fffdfd');
      view+=move(group(-49,-22,cloud,1.1)+group(41,-39,cloud,.85),'0 0;8 0;0 0',12);
      view+=path('M-105 42Q-88 25-76 40Q-52 22-42 51Q-20 41-16 66Q0 68 0 86Q16 56 27 66Q33 43 45 49Q53 23 74 40Q85 26 102 34V104H-105Z','#c3e472','#669335',3.5);
      view+=shape('M-95 58Q-69 43-63 62Q-44 55-30 82Q0 74 23 90Q36 71 51 77Q61 39 100 56V110H-95Z','#a3cf50');
    }
    if(loft) {
      view+=path('M-110 75L-29-6L64 95H-101Z',night?'#6e4a9e':'#b198e3','#8661c3',2)+
        shape('M-62 29L-29-6L2 29L-13 23L-21 31L-31 22L-40 29L-48 22Z','#fff7f9')+
        path('M-90 29Q-55 42-46 90M90-51L47-25L80 73','none','#803953',8);
      for(const [x,y,r] of [[-74,40,24],[-46,65,25],[-22,83,23],[73,-44,24],[53,-17,27],[85,12,32],[63,42,26],[52,79,23]]) {
        view+=dot(x,y,r,'#fd80ad')+dot(x+9,y-9,r*.67,'#ffc1e1');
        for(let i=0;i<5;i++)view+=group(x-5,y-1,oval(0,5,3.5,5,'#fff4fe'),1,72*i);
        view+=dot(x-5,y-1,3,'#ed972e');
      }
      view+=move(oval(-21,-28,4,2,'#ff9ab9')+oval(27,-58,6,3,'#ffc2d1'),'0 0;-13 32;0 63;17 103',7);
    }
    if(palace) {
      view+=group(33,29,castleSilhouette(trim),.62)+
        path('M-95 70Q-79 43-59 49Q-53 28-28 47Q-16 42-2 60Q21 32 40 45Q65 25 70 46Q103 29 115 89V107H-124Z','#fff4fc','#f9d2ef',2.4);
    }
    view+=shape('M-72-92H-46L-100 34V-22ZM21-95H33L-56 88H-70Z','#fff9fc23');
    view+=path('M-6-99V-6H-99V6H-6V99H6V6H99V-6H6V-99Z',trim,berry,3.3);
    const windowArt=dot(0,5,102,'#b74e8b44')+dot(0,0,101,trim,berry,3.8)+
      clip(dot(0,0,88,'#fff'),view)+dot(0,0,88,'none',berry,3.3);
    return svg(room+group(757,149,windowArt)+(palace?
      group(757,45,path('M-32 13L-40-17L-15-6L0-27L15-6L40-17L31 13Z',trim,'#885046',3)+
        path('M0-12L7-2L0 6L-7-2Z','#f87ebc','#885046',2.2)):''));

  }

  function bed({gradient,move},action) {
    const frame=gradient(['#fff0df','#ffb399']);
    const duvet=gradient(['#ffdfd7','#ffa7a6']);
    let out=oval(130,204,125,12,'#bd436830')+
      path('M21 144V51Q92-2 172 51V144Z','#ff9dc2')+
      path('M29 54Q92 11 163 54','none','#ffd1dd',5)+
      rect(8,27,22,176,10,frame)+rect(162,27,22,163,10,frame)+
      dot(19,21,16,frame,line)+dot(173,21,16,frame,line)+
      dot(14,16,5,'#fff5e4')+dot(168,16,5,'#fff5e4')+
      path('M17 181L87 196H249V171H18Z',frame)+rect(77,183,28,35,12,frame)+rect(226,168,25,44,11,frame)+
      path('M45 123Q38 99 41 84Q29 58 55 65Q102 51 135 60Q151 55 150 70Q160 82 160 120Z','#fff8f9')+
      path('M44 74Q59 78 65 104L55 113Q54 96 44 74Z','#ffe0ef','none')+
      path('M9 168Q10 97 74 98L152 98L197 174L81 192Q8 194 9 168Z','#fff4f6')+
      shape('M12 148Q38 171 74 167L76 189Q1 187 12 148Z','#ffd8e0');
    const puff=path('M36 177Q38 102 124 99Q206 85 242 119Q263 140 259 176Q257 196 200 193Q149 194 82 196Q32 197 36 177Z',duvet)+
      shape('M39 178Q45 105 135 101Q204 91 232 116Q175 103 127 114Q58 127 59 192Q39 191 39 178Z','#fff0ed')+
      path('M67 128Q86 110 118 108','none','#fffaf5',4);
    out+=action==='sleep'?move(puff,'0 0;0 -3;0 0',1.7):puff;
    return out;
  }

  function blanket({gradient}) {
    const base=gradient(['#ff9acb','#ff72b0']);
    return path('M4 86Q14 20 81 13C162-2 222 14 224 78Q224 99 198 95Q179 106 155 99Q132 111 105 101Q75 116 47 103Q1 115 4 86Z',base)+
      shape('M7 87Q19 20 85 15Q183 0 209 39Q153 12 76 34Q24 44 27 102Q3 106 7 87Z','#ffc1de')+
      [[46,79,-20],[82,45,12],[119,78,-4],[149,43,19],[191,69,-13]].map(([x,y,a])=>paw(x,y,.96,'#fff7ef',a)).join('');
  }
  function pillow({gradient}) {
    const yellow=gradient(['#fff58a','#ffce3b']);
    return oval(41,69,28,8,'#92325729')+
      group(41.3,42,path(star,yellow,line,1.8)+path('M-4-9Q0-21 4-11','none','#fffbcb',1.4),2.11,-5)+
      face(41,46,.93);
  }
  function plush({gradient}) {
    const fur=gradient(['#ffe3ed','#ff9fc7']);
    return oval(42,87,38,7,'#9232572e')+oval(42,72,24,17,fur,line)+
      path('M26 28C24 19 24 16 19 19C12 35-1 24 6 13C15-2 32 0 38 24H47C50-2 73 1 79 11C88 25 71 34 65 18C61 14 60 20 60 28C98 55 65 71 43 68C8 72-10 47 26 28Z',fur)+
      path('M22 12Q27 11 30 20M56 20Q60 9 68 12','none','#fa80b4',3.5)+face(42,47,.99)+
      path('M42 71Q25 59 28 73Q27 83 42 76Q58 84 56 72Q58 60 42 71Z',rose,line,2.7)+
      dot(42,73,4,'#ffd970',line,2.4)+oval(19,79,14,12,fur,line,3.5)+oval(66,79,14,12,fur,line,3.5);
  }
  function painting({gradient}) {
    const frame=gradient(['#fff2d3','#ffc47f']);
    return path('M24 31L66 7L110 31')+dot(66,8,4,'#ffcf6e',line,3)+
      rect(5,29,124,86,10,'#b74e8b44','none')+rect(3,24,125,86,10,frame)+
      rect(12,32,107,69,6,'#fffef2','none')+rect(18,37,95,59,3,'#99e5d0','#4db29d',2.5)+
      shine(29,49,6)+shine(100,76,5)+
      path('M39 65Q38 32 53 50L59 55Q65 53 74 55Q92 33 93 64C110 100 18 101 39 65Z','#ffad5e',line,3)+
      shape('M58 57Q61 74 64 56H66Q70 74 72 56Z','#d37735')+oval(66,80,15,8.5,ivory)+face(66,74,1)+
      path('M26 72L39 75M28 84L39 80M94 74L103 70M94 80L103 83','none',line,2.8);
  }

  function rug({gradient}) {
    // Small scallops all along the outside edge of an elliptical rug.
    function scallop(rx,ry,n,f,s,sw) {
      const pt=(i,puff)=>[202+(rx+puff)*Math.cos(Math.PI*2*i/n),49+(ry+puff)*Math.sin(Math.PI*2*i/n)].map(x=>x.toFixed(1)).join(' ');
      let d='M'+pt(0,0);
      for(let i=0;i<n;i++)d+='Q'+pt(i+.5,8)+' '+pt(i+1,0);
      return path(d+'Z',f,s,sw);
    }
    return scallop(194,42,44,gradient(['#fff0ff','#ebb8ff']),line,4)+
      scallop(163,30,36,'#d999f2','#c276de',3)+oval(202,49,116,23,'#bf72d8')+
      shine(62,56,7)+shine(90,62,4)+shine(336,40,6)+shine(354,48,4);
  }
  function lights({gradient,move},action) {
    const icon=action==='icon';
    const glow=gradient(['#fffac8','#fff690aa','#ffdb6500'],true);
    let out='';
    for(let i=0;i<(icon?1:6);i++) {
      let str=path('M0 1Q87 57 175 1','none',line,3);
      for(let j=0;j<3;j++){
        const x=32+j*55,y=j===1?53:39;
        str+=path(`M${x} ${y-22}v10`,'none',line,3)+
          move(oval(x,y,34,Math.min(33,74-y),glow),(j+i)%2?'1;.35;1':'.35;1;.35',2.6,'opacity')+
          group(x,y,path(star,'#fff994','#d8780e',3.4)+dot(-2,-6,3,'#fffde3'),1,j===0?-8:6);
      }
      out+=group(i*175,0,str);
    }
    return out;
  }
  function shelf({gradient}) {
    let out=rect(8,44,145,21,6,'#c05e8f44','none')+
      rect(3,41,146,17,6,gradient(['#fff1e7','#ff9fc4']))+
      rect(14,12,15,29,4,'#ffc397',line,3.6)+rect(29,3,15,38,4,'#f0aae0',line,3.6)+
      rect(44,9,14,32,4,'#94d8ff',line,3.6)+rect(58,17,12,24,4,'#ffa6c6',line,3.6)+
      path('M18 20H25M34 33H40M48 14H53','none','#fff5e7',3)+
      path('M84 21Q78 32 93 41H109Q121 33 118 21Z','#fff1ed',line,3.4)+
      path('M91 21Q106 11 123 17Q160 28 144 49Q130 64 147 91','none','#6f5126',4);
    for(const [x,y,r] of [[96,12,-56],[116,13,53],[135,17,42],[134,37,-50],[154,33,-44],[145,50,59],[149,68,-49],[155,88,-29],[144,100,19]]) {
      out+=group(x,y,path('M0 12C-21-4-4-19 6-8Q14 2 0 12Z','#b5dc4c',line,3.4)+path('M0 9V-1','none','#80b737',2),1,r);
    }
    return out;
  }
  function nightstand(w,h) {
    return oval(w/2,h-6,w*.48,6,'#98325e33')+rect(12,h-24,17,19,6,'#ffcfac')+
      rect(w-29,h-24,17,19,6,'#ffcfac')+rect(8,h-70,w-16,50,6,'#ffcee1')+
      rect(24,h-64,w-48,33,5,'#ffa9cf',berry,2.8)+
      rect(3,h-85,w-6,19,6,'#ffcede')+path('M10 '+(h-80)+'H'+(w-12),'none','#fff5ef',3)+
      group(w/2,h-49,path('M-8 5Q-17-3-7-6Q-4-5-4-4Q0-16 5-4Q16-8 10 3L8 5Q10 13 0 11Q-10 13-8 5Z','#fff49f',berry,2.7));
  }
  function lamp({gradient,move},action) {
    const light=gradient(['#fff8b5','#ffc35d']);
    return nightstand(108,183)+
      (action==='sleep'?'':move(dot(54,54,54,gradient(['#ffffa1cc','#ffda6e00'],true)),'1;.6;1',2.9,'opacity'))+
      oval(54,96,22,7,light,line)+rect(47,52,14,42,5,light,line)+
      path('M35 20Q54 14 73 20L92 62C95 72 77 74 71 70Q56 77 37 70Q21 75 16 65Z',action==='sleep'?'#e6a3ce':'#fff5ac')+
      path('M45 25L35 64M63 25L72 64','none',action==='sleep'?'#cd7ca7':'#ffd872',3)+
      oval(54,20,19,4,'#ffe69c',action==='sleep'?berry:'#e8a03a',2.8);
  }
  function fish({gradient,move},action) {
    const active=action==='fish';
    const glass=gradient(['#e4fcff','#fff8f6']);
    const water=gradient(['#a6edff','#4cc9ff']);
    const orange=gradient(['#ffd54c','#ff8a1a']);
    const body=path('M7 0Q-2-10 10-18Q25-28 22-11Z',orange,line,3)+
      path('M6 7Q6 21 19 17Q24 15 14 10Z',orange,line,3)+
      path('M1-11Q18-20 27-7C45-26 51-9 39-2C48 5 40 20 26 6Q-1 22-11 4Q-15-8 1-11Z',orange,line,3)+
      dot(-6,-6,7.4,ivory,line,2.3)+dot(7,-3,7.4,ivory,line,2.3)+
      dot(active?-9:-8,-7,3,cocoa)+dot(active?10:5,active?0:-4,3,cocoa)+
      dot(-3,6,3.5,'#ce5342',line,2)+path('M16 4Q25-3 18-6','none','#e96b0c',2);
    const bubbles=[0,1,2].map(i=>move(
      dot(48+i*5,61-i*8,3.6+i*.4,'#edfaff','#51b6f9',2),
      `0 0;2 -${25-i*8};-1 -${30-i*8};0 0`,active?.58+i*.1:2.2+i*.27)).join('');
    return nightstand(141,188)+
      path('M31 16Q24 5 42 5H99Q116 5 110 16C156 42 132 105 98 106H46C5 105-10 43 31 16Z',glass)+
      path('M22 33Q34 26 48 33T77 33T103 33Q113 37 120 33C142 60 121 98 95 99H44C19 96 6 54 22 33Z',water,'#65cef4',2.3)+
      path('M34 12Q71 16 106 12','none','#714777',3)+
      path('M39 94Q17 58 30 63Q34 64 37 74C38 43 53 56 45 77Q55 58 58 76Q58 82 43 93Z','#b4e353','#40822c',2.4)+
      path('M43 97Q45 85 55 92Q62 81 70 91Q80 84 86 91Q95 81 102 95Q92 100 43 97Z','#ff92c6','#bf589f',2.5)+
      bubbles+move(group(79,59,body,1.03),active?'0 0;-11 -7;2 3;-8 1;0 0':'0 0;-5 -3;2 2;0 0',active?.8:3.7)+
      path('M20 49Q23 32 36 26','none','#fff',5)+
      dot(20,57,2.4,'#fff')+shine(109,25,7);
  }

  function desk({gradient,move},action) {
    const screen=gradient(['#65398e','#bc89e2']);
    const cherry=gradient(['#ffcee8','#ff81b9']);
    const lilac=gradient(['#fff3ff','#e9abeb']);
    const active=action==='game';
    const heart=path('M-24-14H-19V-19H-5V-14H5V-19H19V-14H24V0H19V5H14V10H9V15H4V20H-4V15H-9V10H-14V5H-19V0H-24Z','#ff6bb2','#fff8f8',3.5);
    const headphones=group(198,47,
      rect(-5,4,10,52,5,'#ffdbf5')+rect(-20,46,40,10,4,'#fff1eb')+
      path('M-24-15Q-35-48-7-29H7Q35-48 24-15Z','#ffc2dd')+
      path('M-29 2C-31-42 32-42 29 2V12H17V-4C17-29-17-29-17-4V12H-29Z',cherry)+
      rect(-33,-6,18,35,8,'#ffa6d0')+oval(23,11,15,19,'#ffe2fa',line)+paw(23,12,.8,'#f571b3'));
    const frame=oval(125,201,108,12,'#b840712e')+rect(13,112,18,88,5,lilac)+
      rect(161,111,70,89,7,lilac)+rect(174,127,44,29,4,'#fbd7ff','#9754b2',3)+
      rect(174,156,44,29,4,'#fbd7ff','#9754b2',3)+rect(188,137,16,6,3,'#9754b2','none')+rect(188,166,16,6,3,'#9754b2','none')+
      rect(54,68,75,41,5,lilac)+rect(3,99,236,21,7,lilac)+
      rect(22,9,136,78,8,'#ffe8f8')+rect(32,18,116,60,4,screen,'#8a529f',2.5)+
      shape('M36 20H68L37 70Z','#ffffff29')+
      (action==='sleep'?shine(89,47,13,'#fffbe6'):group(90,48,move(heart,active?'1;.75;1':'1;.93;1',active?.42:2.6,'scale')))+
      rect(42,94,93,12,6,'#fff1eb')+path('M53 100h8m6 0h8m6 0h8m6 0h8m6 0h8','none','#ff8cc9',3.6)+
      oval(151,100,14,7,cherry,line)+headphones;
    const chair=group(69,144,oval(0,66,55,5,'#b840712e')+
      [-40,0,40].map(x=>dot(x,63,7,'#bb7bc7',line,3.2)).join('')+
      path('M-7 21V42Q-36 44-45 54Q-48 64-36 59Q-25 53-6 54Q-2 61 6 54Q24 53 36 59Q50 64 44 53Q34 43 7 42V21Z',ivory,line,3.6)+
      rect(38,-7,26,28,7,'#ee8bbb')+rect(47,-13,29,13,6,cherry)+
      path('M-36-41C-38-86 25-96 35-55C40-40 57-43 43-14Q36-5 39 14Q40 38-7 31Q-52 37-43-13Q-55-33-36-41Z',cherry)+
      path('M-29-36C-31-70 17-84 27-48Q31-32 38-28Q24-6 29 13H-32Q-28-14-38-26Z','#ffe5f2','#fff8fa',4)+
      paw(-1,-30,1.46,'#ff83bd')+rect(-36,9,71,22,10,cherry,berry,3));
    return frame+chair;
  }
  function gift({gradient,move},action) {
    const pink=gradient(['#ffafcb','#ff579a']);
    const lid=rect(6,29,93,21,6,pink)+rect(44,29,17,20,1,'#69e6da',line,3)+
      path('M52 23Q29-11 20 14Q17 29 53 28Q91 32 85 13Q78-10 52 23Z','#68ecd9')+
      dot(53,21,9,'#57d2cf',line,3);
    const duck=path('M50 17Q51 1 65 4Q81 5 76 19Q87 16 84 25Q77 38 58 33Q46 32 50 17Z','#ffe64c',line,3)+
      dot(57,13,2.2,line)+path('M51 14Q39 12 43 20Q46 24 54 19Z','#ff923f',line,2.6);
    return oval(53,96,46,8,'#b840712e')+
      rect(13,33,79,63,7,pink)+rect(43,42,19,54,3,'#69e6da',line,3)+
      (action==='gift'?
        move(path('M66 37L54 31L68 25L62 17','none',line,3)+duck,'0 30;0 -2;0 7;0 0',.58,'translate',1)+
        group(-2,19,move(group(0,0,lid,.48,-19),'0 0;-2 4;0 0',.44))+
        shine(19,10,11,'#fff073')+shine(91,41,9,'#fff073'):lid);
  }
  function castleSilhouette(trim) {
    function tower(x,y,color){
      return group(x,y,rect(-17,0,34,60,4,'#ffedf8','#80345c',3.4)+
        path('M-22 0L0-37L22 0Z',color,'#80345c',3.4)+
        dot(0,-37,4,'#ffe58c','#80345c',2.8)+
        rect(-6,10,12,19,6,'#99d6ff','#80345c',3.2));
    }
    return tower(0,-33,'#ed7ab9')+tower(-38,-10,'#aa78ee')+tower(38,-10,'#aa78ee')+
      path('M-27 51V3H-16V12H-6V3H6V12H16V3H27V51Z',trim,'#80345c',3.4)+
      path('M-12 51V33C-12 16 12 16 12 33V51Z','#fda3d0','#80345c',3.4);
  }
  function castle({gradient}){
    return group(90,87,castleSilhouette(gradient(['#fff8b1','#ffc479'])),1.08)+
      path('M11 140C2 126 14 112 29 117Q46 96 62 120Q79 107 91 126Q103 101 119 117Q142 96 151 120C179 111 181 144 157 147Q131 162 111 146Q84 162 68 146Q43 160 31 145Z','#f5eeff','#884d8d',4)+
      shine(22,31,13,'#ffb72d')+shine(149,43,9,'#ffbc22');
  }
  function studio({gradient}) {
    const pink=gradient(['#ffcddf','#f88ab5']);
    const back=path('M32 142V66L90 17L147 66V142Z','#fff0cd')+
      rect(118,23,17,41,4,'#f5adbb')+
      path('M15 70L90 6L164 70L152 81L90 30L27 81Z',pink)+
      dot(89,62,15,'#99dbff',line,3.7)+path('M89 48V75M76 62H101','none',line,3)+
      rect(71,84,36,59,17,pink)+dot(97,116,3,ivory)+rect(39,90,22,27,5,'#95e7f0')+rect(116,90,22,27,5,'#95e7f0')+
      rect(20,139,138,12,5,'#b7e077');
    const bloom=path('M-7 12V69H5V12Z','#c38264')+
      path('M-15-13C-15-35 14-35 16-15C46-12 30 16 19 11C14 36-17 27-15 16C-47 10-29-21-15-13Z',pink)+
      dot(0,1,7,'#ffed88',line,3)+shine(-10,-11,6);
    return back+group(30,92,bloom,.78)+group(150,92,bloom,.78);
  }
  function garden() {
    return path('M8 118L80 20Q90 9 99 20L173 118Z','#bba6f1')+
      path('M58 50L80 20Q90 9 99 20L122 50L104 44L91 56L77 44Z',ivory,line,3)+
      oval(90,123,84,29,'#99de95',line)+
      rect(24,73,9,52,4,'#b77170')+
      path('M18 40C19 17 48 15 50 39C69 32 76 62 61 66C63 89 30 81 24 76C1 83-4 49 18 40Z','#ffa2cb')+
      shine(28,48,8)+shine(46,63,7)+
      path('M43 121Q94 60 150 121V133Q94 79 43 133Z','#ff7d93')+
      path('M44 119V99M69 100V78M95 91V72M122 96V76M150 122V101M39 101Q95 43 155 101','none',line,4);
  }

  const artists={castle,studio,garden,bed,painting,pillow,rug,lights,plush,fish,desk,shelf,lamp,blanket,gift};
  function item(id,action) {
    const art=artists[id];
    if (!Object.prototype.hasOwnProperty.call(artists,id)) return '';
    const icon=action==='icon';
    const {w,h}=pieces[id]||{w:180,h:160};
    const context=canvas(icon&&id==='lights'?175:w,h,!icon);
    return context.svg(art(context,action));
  }
  window.RoomArt={background,item,pieces};
})();
