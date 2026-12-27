// Little Kitty Café • the tabby and her wardrobe
// The character and every item share the same 400 × 400 drawing space.
// The closet uses just the viewBox around each individual piece.
(() => {
  'use strict';
  const ink = '#481e13', white = '#fffdfc', pink = '#ffa0ba', rose = '#ff639f';
  const gold = '#ffe367', mint = '#96efc8', lilac = '#d1b6fa', purple = '#a47adf';
  const p = (d, fill = 'none', width = 0, stroke = ink) =>
    `<path d="${d}" fill="${fill}" stroke="${width ? stroke : 'none'}" stroke-width="${width}"/>`;
  const dot = (x, y, r, color = ink, width = 0, ry = r) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${color}" stroke="${width ? ink : 'none'}" stroke-width="${width}"/>`;
  const rect = (x, y, w, h, rx, color, sw = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" stroke="${sw ? ink : 'none'}" stroke-width="${sw}"/>`;
  const group = (t, shapes) => `<g transform="${t}">${shapes}</g>`;
  const move = (x, y, shapes, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`, shapes);
  const anim = (name, shapes) => `<g class="tabby-${name}">${shapes}</g>`;
  const pair = shapes => shapes + group('translate(400 0) scale(-1 1)', shapes);
  const glint = (x, y, scale, color = white) =>
    move(x, y, p('M0-16Q2-2 13 0Q2 3 0 16Q-2 3-13 0Q-2-2 0-16Z',color),scale);
  const star = (x, y, scale = 1, fill = gold) => move(x,y,
    p('M-7-13Q0-29 7-13L10-8 18-7Q30-5 17 7L14 10 15 17Q17 27 6 21L0 18-8 22Q-18 26-15 13L-14 9-21 2Q-28-7-14-8L-10-8Z',fill,4.7)
    + dot(-4,-7,2.6,white), scale);
  const bow = (x,y,scale=1) => move(x,y,
    p('M0-8Q-37-37-38-9Q-42 33 0 9Q42 33 38-9Q37-37 0-8Z',rose,5)
    +p('M-29-12Q-26-16-18-11M18-11Q24-15 29-12','none',4,'#ffb9df')+dot(0,0,11,pink,5),scale);
  const heart = (x,y,s,color=rose) => move(x,y,p('M0 20C-45-7-17-31 0-12C17-31 45-7 0 20Z',color,5)+dot(-12,-7,4,white),s);

  function palette(on) {
    if (on.loaf === 2) return {fur:'#f6c570', stripe:'#b5682d', shade:'#eb9b50'};
    if (on.silver) return {fur:'#dbd6dc', stripe:'#807988', shade:'#c9bfcd'};
    const style=Collection.styles.find(([id])=>on[id]);
    if(style){const [,,,,fur,stripe,shade]=style;return {fur,stripe,shade}}
    return {fur:'#f6cda9', stripe:'#be612e', shade:'#e6ab83'};
  }

  function tail({fur,stripe,shade}) {
    const outline='M151 302C114 321 62 325 74 281C88 234 27 234 19 280C8 344 76 380 158 341Z';
    return anim('tail',p(outline,fur)
      + p('M19 284Q29 351 149 324L151 343C62 373 13 346 19 284Z',shade)
      + p('M22 274Q34 236 65 253L73 275Q52 261 22 274',white)
      + p('M19 283Q41 268 74 284L72 298Q47 282 20 300ZM27 317Q41 297 73 303L80 312Q55 311 43 335ZM66 347Q69 325 91 318L105 319Q87 331 86 354ZM113 352Q108 331 121 314L133 311Q125 332 134 347Z',stripe)
      + p(outline,'none',7.7));
  }
  function body({fur,stripe,shade},loaf) {
    if(loaf===2) return p('M67 343Q38 217 132 212H268Q362 217 333 343Q329 365 291 365H109Q71 365 67 343Z','#cc7534',7)
      +p('M84 342Q64 240 142 235H258Q336 240 316 342Q313 350 290 350H110Q87 350 84 342Z','#ffe6b4')
      +pair(p('M97 291L105 282M110 302L118 293M101 311L109 302','none',4,'#dd9251'));

    const outline='M139 205C113 224 97 277 107 319C117 365 162 362 200 362S283 365 293 319C303 277 287 224 261 205Z';
    return p(outline,fur,7.5)
      + p('M122 245Q201 280 278 245L260 211H141Z',shade)
      + dot(200,305,52,white,0,53)
      + pair(p('M114 264Q158 275 110 282M109 295Q150 301 110 313',stripe));
  }
  function feet({fur,stripe}) {
    const foot='M150 380C112 392 77 333 105 309C143 275 193 349 150 380Z';
    return pair(p(foot,fur)
      +p('M97 338C103 307 157 298 166 347Q141 318 97 348',stripe)
      +p('M105 359Q105 330 135 329Q162 329 163 368Q147 393 120 375Z',white)
      +p(foot,'none',7.6));
  }
  function pupils(x,y,twinkle,action) {
    if(action==='sleep'||action==='gift')
      return move(x,y,p('M-24-1Q-3 18 24-1','none',8));
    if(action==='happy'||(action==='dance'&&x>200))
      return move(x,y,p('M-22 5Q0-22 22 5','none',8));
    if(action==='fish') return dot(x,y,31,white,6)+dot(x+(x<200?16:-16),y+(x<200?8:-8),12);
    if(action==='game') return star(x,y,1.44);
    const iris=twinkle? p('M-27-9Q-10-33 12-26Q32-20 29 2Q24 28 0 29Q-28 28-27-9','#6f45bf')
      + p('M-26 7Q-6-5 27 5Q24 26 0 28Q-21 26-26 7','#cc73f6')
      + p('M-19 17Q0 10 19 17Q0 33-19 17','#ffb1db')
      + dot(0,-1,12,'#411f55') + glint(12,-11,.77) + dot(11,13,5,white)
      + glint(-12,12,.44) : '';
    return move(x,y,anim('blink',dot(0,0,twinkle?33:29)+iris+dot(-10,-10,11,white)+dot(-5,4,3.8,white)));
  }
  function face(on,action,{fur,stripe,shade}) {
    const earsDown=on.bunny||on.toast===2;
    const head = earsDown ? 'M67 121C69 59 130 34 200 34C270 34 331 59 333 121C358 201 299 241 200 241C101 241 42 201 67 121Z'
      : 'M67 121C47 70 55 2 80 17Q104 27 132 46Q200 14 268 46Q296 27 320 17C345 2 353 70 333 121C358 201 299 241 200 241C101 241 42 201 67 121Z';
    const muzzle='M92 210C94 185 155 197 165 169C179 131 221 131 235 169C245 197 306 185 308 210Q292 237 200 240Q107 237 92 210Z';
    const ears=pair(p('M63 46Q63 11 84 24L126 50Q171 24 200 38Q163 33 132 57L82 31Q69 24 63 46','#fff2df')
      +p('M68 117Q60 72 69 35L98 71Q78 89 68 117','#ff9ca7')
      +p('M68 118Q77 88 98 71L70 35M124 51L134 45','none',6.5));
    const markings=pair(p('M152 41Q168 88 178 85Q188 84 172 35ZM69 114C112 111 108 124 65 131ZM65 150Q116 144 68 167ZM75 180Q108 172 83 194Z',stripe))
      +p('M185 34C190 101 211 119 215 34Z',stripe);
    const brows=pair(action==='game'?p('M119 89l16 13','none',8):dot(135,104,6.2));
    const expression=pose=>pupils(138,156,on.eyes,pose)+pupils(262,156,on.eyes,pose);
    // During a game she concentrates before the star-eyed victory jump.
    // She watches Bubbles first, then imitates the fish's expression.
    const eyes=['fish','game','gift'].includes(action)
      ? anim('watch',expression('idle'))+anim('react',expression(action)) : expression(on.derpy&&action==='idle'&&!on.eyes?'fish':action);
    const whiskers=on.headset?pair(p('M98 196Q66 198 39 216M105 205Q80 215 62 229','none',5.8)):pair(p('M90 166Q50 154 25 162M89 178Q52 173 23 188M93 188Q54 193 33 214','none',6.4));
    const smile=action==='fish'?dot(200,184,10,'#ff94a7',5,13)
      :action==='sip'?dot(200,173,6,'#ef7883',4)
      :(action==='sleep'||action==='gift'?'':p('M187 174Q188 205 200 205Q213 205 213 174Z','#f16b7b')
      +p('M189 187Q201 179 211 186Q211 206 201 206Q191 206 189 187','#ffa1a5')
      +p('M187 175Q188 205 200 205Q213 205 213 175','none',4.7))
      +p('M179 166C179 178 200 178 200 162C200 178 221 178 221 166','none',5.1);
    const blush=pair(dot(134,196,18,'#ff9ba4',0,9.8));
    const base=p(head,fur)+(earsDown?'':ears)+markings
      +p('M63 145Q67 225 200 232Q333 225 337 145Q342 241 200 241Q58 241 63 145',shade)
      +p(muzzle,white)+p(head,'none',7.7);
    return base + Adventures.details(on) + brows + blush + eyes + dot(200,158,6.6,ink,0,4.2) + smile
      + (on.toast===2?toastFrame():'') + (on.bunny?bunny():'') + whiskers;
  }
  // Accessories sit in front of the face, except for the curls behind the ears.
  function headset() {
    const band='M58 150C41-15 359-15 342 150';
    return p(band,'none',28)+p(band,'none',14,'#ba9bef')
      +p('M72 81Q112 14 230 27','none',4,'#eccffb')
      +pair(rect(24,90,69,112,35,lilac,7)
        +dot(39,146,29,'#fb8ac0',6.5,46)
        +dot(39,154,10,white,0,7)+dot(34,156,7,white)
        +dot(44,156,7,white)+dot(29,141,3.7,white,0,5)
        +dot(40,135,4.1,white,0,5.8)+dot(50,141,3.7,white,0,5)
        +p('M34 108Q47 104 55 121','none',4,'#ffd8f1'))
      +p('M323 172Q304 208 252 213','none',17)
      +p('M323 172Q304 208 252 213','none',7,lilac)
      +rect(228,199,37,24,12,'#ff86a8',6);
  }
  function shades() {
    const lens='M96 132Q98 124 113 125L173 128Q191 129 191 146C186 204 113 206 104 145Q94 144 96 132Z';
    return p('M179 144Q202 134 221 144','none',16)
      +p('M179 144Q202 134 221 144','none',5,'#483543')
      +pair(p(lens,'#342539')
        +p('M108 137Q156 162 180 136Q184 169 150 179Q125 185 108 137','#463b4e')
        +p(lens,'none',6.6))
      +p('M116 166L141 128 151 129 121 174ZM132 179L163 131 177 132 145 182ZM224 165L249 129 259 128 231 173ZM242 181L273 130 285 131 256 180Z',white);
  }
  function bunny() {
    const hood='M45 178C18-21 376-40 357 176Q352 202 300 224Q329 191 322 148C306 51 94 51 78 148Q70 191 100 224Q55 206 45 178Z';
    return p(hood,'#ffd4e7',7)
      +pair(p('M168 37Q142-12 81 34C31 69-15 156 44 151C90 145 107 19 139 48','#ffd4e7',7)
        +p('M139 48L109 60Q123 29 139 48','#fc87ad')
        +p('M107 61Q126 29 138 47','none',4)
        +dot(173,48,5)+dot(150,61,10,'#ff86a4',0,6.5))
      +dot(200,49,6,ink,0,4)+p('M185 54Q191 63 200 51Q209 63 215 54','none',5);
  }
  function beanie() {
    const band='M64 98Q201 10 336 98C352 109 328 151 309 136Q200 77 91 136C72 151 48 109 64 98Z';
    return p('M67 100C91-4 309-4 333 100Z','#fa3f56',7)
      +p('M115 79Q130 41 181 30M245 70Q239 47 213 30M199 71V35','none',5,'#b5213c')
      +dot(200,28,23,white,6)+p(band,'#f43a55',7)
      +pair(p('M84 90Q75 109 97 132M112 76Q104 93 125 116M147 67Q142 83 159 108','none',4.5,'#a61536'))
      +p('M195 63Q190 85 195 102','none',4.5,'#a61536');
  }
  function tiara() {
    return p('M125 51Q170 69 200 53Q230 69 275 51L266 83Q200 69 134 83Z',gold,6)
      +pair(dot(129,48,8,gold,5)+p('M152 62L165 49 175 66 162 78Z',lilac,4))
      +p('M203 8C158 8 163 71 201 70Q228 70 229 42C207 57 186 25 203 8Z',gold,6)
      +glint(220,22,.86,'#fc9e20')+glint(138,46,.5);
  }
  function curls() {
    return pair(p('M102 90C12 34 3 144 32 213Q51 256 15 235Q53 305 89 242C129 183 54 152 102 90Z','#dcb3ff',7.5)
      +p('M65 136Q20 165 69 229Q72 214 58 186Q45 159 65 136','#af80d9')
      +p('M35 167Q22 113 55 99','none',6,'#f7dafe')
      +p('M43 249Q78 261 77 225','none',4.5));
  }
  const hairBows = () => pair(group('rotate(-22 77 76)',bow(77,76,1.15)));
  const hair = () => curls()+hairBows();
  function wings() {
    return anim('fly',pair(
      p('M164 278C89 99 13 126 11 193Q10 260 78 278C-41 278 41 413 143 308Z','#a7eeff',7)
      +p('M85 266Q38 232 34 182Q94 152 144 284Q55 352 42 300Q32 272 85 266','#dfc3ff')
      +p('M140 284Q61 263 34 182M140 284Q90 286 62 321M116 268Q76 222 76 184M70 248L35 239','none',6,white)
      +glint(50,204,1.2)+glint(73,300,1.3)+glint(50,310,.72)));
  }

  function jacket() {
    const half='M133 225L194 241L188 332Q145 344 100 323L109 256Q113 234 133 225Z';
    return pair(p(half,mint,7)+p('M107 301Q135 320 188 313L188 332Q145 344 100 323Z',white,5)
      +p('M105 313Q138 330 187 323','none',7,pink)
      +p('M134 222L194 241L198 264Q136 256 134 222Z',white,5)
      +p('M143 230Q159 245 187 253','none',5,pink)
      +p('M113 235Q70 239 69 287Q72 310 90 305L116 292Z',pink,6)
      +p('M71 276L114 270 116 293 82 302Q73 299 71 276',white,5)
      +p('M81 284L110 278','none',6,pink))
      +group('rotate(-41 145 280)',rect(126,275,38,13,6,white,4.8))
      +dot(228,276,7,white,4)+dot(228,300,7,white,4);
  }
  function skirt(fabric='#ff94c1', sparkle=false) {
    const edge='M126 285Q200 304 274 285L306 329Q290 352 269 339Q250 358 227 346Q201 364 173 346Q150 358 131 339Q110 352 94 329Z';
    return p(edge,fabric,6.5)
      +pair(p('M149 300L131 338M180 307L173 344','none',5,'#37113e72'))
      +p('M104 324Q201 351 296 324','none',5,sparkle?gold:white)
      +p('M126 276Q200 293 274 276V299Q200 318 126 299Z',sparkle?'#39264e':rose,6)
      + (sparkle?pair(glint(149,313,.65)+glint(123,319,.44))+glint(209,323,.85):bow(200,298,1.12));
  }
  function dress(fairy=false) {
    const fabric=fairy?'#493985':'#fc418e';
    return pair(p('M124 224Q73 249 91 291L129 281L141 242Z',fabric,6))
      +p('M121 229L200 246L279 229L273 294Q200 311 127 294Z',fairy?'#282454':'#38233d',6)
      +p('M135 232Q200 291 265 232','none',6,gold)
      +pair(glint(157,267,.63))
      +group('translate(0 12)',skirt(fairy?'#a78df2':'#462735',true))
      +skirt(fabric,true)
      +(fairy?bow(200,290,1.07)+star(200,289,.62):heart(200,276,.94));
  }
  function scarf() {
    return p('M133 242Q118 292 79 297Q58 305 78 328Q128 348 176 255Z','#eb2948',6)
      +p('M99 298L114 319M121 281L136 301','none',13,white)
      +p('M114 224Q200 243 286 224Q300 265 272 270Q200 290 128 270Q100 264 114 224Z','#ef3750',7)
      +pair(p('M135 233Q130 249 137 263M177 238Q168 255 175 268','none',16,white));
  }
  function yukata() {
    const flower=(x,y,c) => move(x,y,[0,45,90,135].map(a=>group('rotate('+a+')',p('M0-12V12','none',3.9,c))).join(''));
    return pair(p('M121 226L69 276L91 302L130 275Z','#455bcc',6)+flower(99,274,gold))
      +p('M128 218L200 251L272 218L295 334Q200 367 105 334Z','#414fb5',7)
      +p('M157 228L213 289M243 228L187 289','none',10,white)
      +p('M122 269Q200 281 278 269L281 297Q200 312 119 297Z',rose,5)
      +bow(200,286,1.1)+flower(145,316,gold)+flower(217,329,pink)+flower(251,310,gold);
  }
  // Props use independent front paws so the same sweater works with any toy.
  function controller() {
    const shell='M200 256C161 256 124 217 101 278C82 330 108 367 154 338Q174 326 200 330Q226 326 246 338C292 367 318 330 299 278C276 217 239 256 200 256Z';
    return p(shell,lilac,7)+pair(p('M113 272Q124 242 162 258','none',6,'#f9e4ff')
      +dot(174,315,15,'#9970b9',5))
      +p('M141 263H154V276H167V290H154V303H141V290H128V276H141Z','#95ddff',5)
      +dot(252,269,9,pink,4.5)+dot(235,285,9,gold,4.5)
      +dot(268,285,9,'#ebd7ff',4.5)+dot(252,300,9,mint,4.5);
  }
  function phone() {
    const shell='var(--phone-case,#ff82b9)';
    return p('M150 252Q141 198 179 234H221Q259 198 250 252Z',shell,6)
      +rect(147,231,106,119,21,shell,6)+rect(156,239,33,33,10,pink,4)
      +dot(166,249,5)+dot(179,261,5)+dot(179,249,4,white)
      +dot(200,312,14,white,0,10)+dot(200,304,9,white)
      +[[-16,296],[-6,287],[6,287],[16,296]].map(([x,y])=>dot(200+x,y,4.5,white,0,6)).join('')
      +star(228,254,.62)+glint(169,323,.6);
  }
  function ipad() {
    return rect(95,237,210,128,19,lilac,7)
      +p('M106 268Q104 247 121 247H241','none',5,'#fce6fc')
      +rect(257,246,37,23,11,'#a18abc',4)
      +dot(278,257,7)+dot(280,255,2,white)
      +group('rotate(22 200 300)',p('M199 275C153 263 176 342 201 334C224 330 243 266 199 275Z',white,7,white)
        +p('M200 279C165 271 179 327 200 329C216 328 239 273 200 279Z','#ff628f',4)
        +p('M202 276C196 256 171 269 190 280C173 284 202 295 201 282C208 295 231 278 213 277C225 266 205 260 202 276Z','#a1e07d',4)
        +dot(192,295,2.7,white)+dot(211,295,2.7,white)+dot(201,307,2.7,white)+dot(190,307,2.7,white)+dot(212,306,2.7,white));
  }
  function boba() {
    return p('M158 264C158 207 242 207 242 264Z','#fffafb',6)
      +p('M168 254Q183 226 216 241Q230 244 235 254','#fc91ad')
      +p('M194 173H206L216 258H202Z',rose,5)
      +p('M157 264H243L234 348Q234 357 225 357H175Q166 357 166 348Z','#ffd2dc',6)
      +p('M162 291Q184 308 197 295Q222 285 238 294L230 349H170Z','#fe9ab4')
      +rect(149,253,102,17,8,white,6)
      +p('M169 278L174 315','none',6,white)
      +dot(180,337,7)+dot(193,323,7)+dot(223,338,7)+dot(220,315,7)+dot(201,343,7)+dot(206,301,6);
  }
  function mic() {
    return group('rotate(26 304 268)',rect(289,256,30,99,13,'#7567ad',6)
      +rect(282,254,44,18,9,gold,6)+heart(304,225,1.9));
  }
  function penguin() {
    return anim('buddy',p('M312 322Q261 367 308 360L372 360Q412 366 378 325Z','#514762',6)
      +dot(342,331,42,'#514762',6,56)
      +p('M342 304C321 285 304 315 314 333C297 392 386 394 371 333C383 317 362 282 342 304Z',white)
      +dot(328,318,5)+dot(357,318,5)+dot(342,328,7,gold,3,4)
      +dot(320,332,6,pink,0,4)+dot(365,332,6,pink,0,4)
      +dot(324,382,14,gold,5,9)+dot(359,382,14,gold,5,9));
  }
  function toast() {
    return group('rotate(-9 200 55)',p('M159 47C137 1 263 1 241 47V79Q241 91 229 91H171Q159 91 159 79Z','#cd782c',6)
      +p('M168 44C149 15 251 15 232 44V79H168Z','#ffe6b3')+rect(185,38,31,25,6,gold,4));
  }
  function toastFrame() {
    const crust='M54 95C-27-26 427-26 346 95L340 220Q340 246 316 246H84Q60 246 60 220Z';
    const inside='M73 99C6 1 394 1 327 99L320 213Q320 227 306 227H94Q80 227 80 213Z';
    const round='M79 152C79 34 321 34 321 152C321 258 79 258 79 152Z';
    return p(crust,'none',7)
      +`<path fill-rule="evenodd" d="${crust} ${inside}" fill="#d78742"/>`
      +`<path fill-rule="evenodd" d="${round} ${inside}" fill="#ffe7af"/>`
      +group('rotate(-10 240 47)',rect(206,19,66,48,10,gold,5));
  }
  function breadPaw(x,y,scale=1) {
    return move(x,y,p('M-20 0C-36-32 36-32 20 0V18Q20 24 15 24H-15Q-20 24-20 18Z','#d9803a',6)
      +p('M-13 0C-25-20 25-20 13 0V16H-13Z','#ffe3a1'),scale);
  }
  const paw=(x,y,on) => on.loaf?breadPaw(x,y):dot(x,y,22,white,6.8,24);
  function arms(on,action,pal) {
    const held=on.phone||on.ipad||on.boba||on.controller;
    const outfit=on.jacket||on.gown||on.yukata||on.dress||on.skirt;
    const sleeve=on.jacket?pink:on.gown?'#55389f':on.dress?'#393047':on.yukata?'#455bcc':pal.fur;
    const rest=() => {
      if (outfit) return (on.skirt&&!on.jacket?p('M117 245Q84 257 84 287L116 295L136 259',sleeve,6):'')+paw(101,298,on);
      return p('M134 260Q137 318 147 342C156 359 193 357 193 340L185 264Q182 249 168 254L142 258',pal.fur)
        +p('M140 309Q162 302 190 312L192 340Q183 364 150 347Z',white)
        +p('M134 260Q137 318 147 342C156 359 193 357 193 340L185 264','none',6.5)
        +(on.loaf?breadPaw(169,321):'');
    };
    if (held) {
      const reach=on.phone?145:on.boba?151:on.controller?104:91;
      const arm=pair(p('M114 248Q76 264 93 301Q105 310 143 299',sleeve,7));
      const left=paw(reach,287,on),right=paw(400-reach,287,on);
      const prop=on.phone?phone():on.ipad?move(0,-11,ipad()):on.controller?move(0,-9,controller()):boba();
      return arm+anim('held',prop+left+anim('tap',right));
    }
    if(on.mic)return rest()+p('M288 249Q334 263 307 294L276 285Z',sleeve,5)+mic()+paw(298,290,on);
    if(action==='dance'||action==='happy')
      return pair(p('M115 261Q83 278 64 246L48 274Q65 318 118 310',sleeve,6)+paw(54,250,on));
    return pair(rest());
  }

  function effects(action){
    if(action==='sleep')return anim('float',p('M316 58H342L315 84H342M353 15H386L353 47H386','none',8,rose));
    if(action==='dance')return anim('float',pair(dot(43,113,13,rose,4,10)
      +p('M54 112V58L80 68V84L55 73Z',rose,4)));
    if(action==='fish')return anim('pop',pair(p('M18 73L42 93M45 60L56 80','none',10,'#ffac21')));
    if(action==='game')return anim('pop',pair(star(33,217,.84)+glint(36,259,.85,rose)+glint(61,191,.63,mint)));
    if(action==='happy')return anim('float',pair(heart(39,100,.8)+glint(26,145,.8,'#ffad24')));
    if(action==='sip')return anim('float',heart(361,64,1));
    if(action==='tablet')return anim('float',glint(64,222,1.55,gold)+glint(331,270,1,rose));
    if(action==='gift')return anim('present',
      rect(89,259,222,120,11,pink,7)+rect(174,260,52,119,2,mint,5)
      +rect(79,238,242,42,10,'#ff76ac',6)+bow(200,263,1.2)
      +pair(dot(129,242,25,white,6,21)))
      +anim('duck',move(201,41,p('M-28 1C-53-49 22-45 5-3L35-16Q52 32-7 30Q-45 26-28 1Z',gold,6)
      +p('M-25-8L-46-11Q-44 3-26 2Z','#ff8855',4)+dot(-20,-16,4)));
    return '';
  }

  const icons={
    headset:[0,4,400,235,headset],shades:[83,101,234,106,shades],
    jacket:[52,204,296,152,jacket],bunny:[3,0,394,244,bunny],
    skirt:[78,248,244,124,skirt],controller:[78,232,244,130,controller],
    phone:[136,207,128,155,phone],ipad:[80,221,240,160,ipad],boba:[125,153,150,220,boba],
    hair:[0,25,400,270,hair],mic:[224,157,153,213,mic],
    dress:[63,205,274,178,dress],beanie:[48,-5,304,170,beanie],
    scarf:[54,200,254,146,scarf],tiara:[98,-12,204,120,tiara],
    wings:[0,110,400,268,wings],gown:[63,205,274,178,()=>dress(true)],
    penguin:[276,256,126,147,penguin],toast:[137,-3,126,114,toast],
    loaf:[-32,-31,64,62,()=>breadPaw(0,0)],yukata:[45,201,310,164,yukata],
    eyes:[93,111,90,90,()=>pupils(138,156,true)]
  };
  const svg=(box,content)=>`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" height="100%" viewBox="${box}" fill="none" stroke-linejoin="round" stroke-linecap="round" class="tabby-svg">${content}</svg>`;
  function icon(id) {
    if(id==='silver')return svg('0 0 400 265',face({silver:true},'',palette({silver:true})));
    const spec=icons[id];
    return Array.isArray(spec)?svg(spec.slice(0,4).join(' '),spec[4]()):'';
  }
  function cat(on={},action='') {
    if(!['game','sip','dance','sleep','fish','gift','happy','tablet'].includes(action))action='idle';
    // During special actions hands are free and the expression remains visible.
    if(['sleep','gift'].includes(action)) on={...on,shades:0,controller:0,boba:0,mic:0,ipad:0,phone:0};
    if(action==='fish'||action==='game') on={...on,shades:0};
    const pal=palette(on);
    let apparel='';
    if(on.jacket)apparel+=jacket();
    if(on.skirt)apparel+=skirt();
    if(on.dress||on.gown)apparel+=dress(!!on.gown);
    if(on.yukata)apparel+=yukata();
    const neck=on.scarf?scarf():'';
    const hat=['beanie','tiara','headset'].find(id=>on[id]);
    const head=(on.hair?curls():'') + face(on,action,pal)
      +(action==='sleep'?anim('doze',dot(226,165,16,'#a1e9ffdb',3)+dot(231,159,4,white)):'')
      +(on.shades?shades():'')+(on.hair?hairBows():'')
      +(hat?icons[hat][4]():'')+(on.toast===1?toast():'');
    const prop=on.phone||on.boba||on.ipad||on.controller||on.mic;
    const hands=arms(on,action,pal);
    const kitten=tail(pal)+(on.wings?wings():'')+body(pal,on.loaf)+apparel
      +(prop?'':hands)+neck+anim('head',head)+(prop?hands:'')
      +(action==='gift'?'':feet(pal));
    return svg('0 0 400 400',dot(199,371,151,'#62224026',0,19)
      +anim(action,anim('body',kitten)+effects(action))+(on.penguin?penguin():'')+Adventures.companion(on));
  }
  window.KittyArt={cat,icon,portrait:()=>face({},'idle',palette({}))};
})();
