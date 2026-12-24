'use strict';
// Drawn directly at a 100-unit cap height. The cutouts are counters,
// separate from the connecting strokes so the brush can overlap itself.
const lettering={
  M:[108,`M-17 -4 C-29 -6 -33 9 -17 10 C3 12 23 -32 38 -73
          L25 -8 Q25 6 41 -2 L89 -79 C73 -40 54 13 87 3
          Q97 0 107 -19 L103 -22 C79 9 82 -28 116 -96
          Q113 -107 96 -100 Q77 -85 46 -29 L58 -97
          Q54 -105 39 -100 C24 -79 0 3 -14 2Z`],
  y:[52,`M1 -9 Q-3 -22 15 -54 Q23 -60 32 -54 Q7 -7 21 -12
          Q30 -15 45 -51 Q48 -59 61 -54 Q46 -13 41 2
          Q25 41 2 40 C-22 40 -12 12 26 1 L31 -12 Q11 8 1 -9Z
          M23 11 Q2 17 0 28 Q5 39 23 11Z`],
  C:[79,`M55 -57 C70 -76 78 -104 54 -88 C25 -68 2 -7 33 -8
          Q55 -8 78 -36 L83 -33 C60 6 21 14 6 -5
          C-15 -30 21 -100 68 -103 C99 -105 85 -63 68 -54
          Q50 -46 55 -57Z`],
  i:[26,`M-1 -9 Q-4 -19 12 -53 Q19 -61 30 -55 Q5 -5 22 -12
          L34 -25 L37 -21 Q11 15 -1 -9Z
          M21 -74 C25 -89 45 -87 39 -72 Q35 -63 26 -65 Q19 -66 21 -74Z`],
  s:[41,`M-6 -22 L18 -50 Q24 -63 34 -59 Q39 -56 34 -49
          C24 -38 49 -26 30 -7 Q40 -10 48 -25 L51 -21 Q42 -3 22 1
          C6 7 -4 -4 0 -13 Q8 -24 11 -12 Q15 -1 20 -16
          Q23 -24 19 -38 L-2 -18Z`],
  m:[79,`M-2 -2 L15 -53 Q21 -58 30 -55 L25 -39 Q48 -70 54 -48
          L53 -39 C72 -67 90 -56 82 -40 Q68 -11 74 -11 L88 -25 L91 -22
          C71 10 46 10 54 -15 Q59 -29 65 -40 C58 -39 44 -19 39 -2
          Q30 3 23 -2 Q34 -25 36 -42 Q24 -36 12 0 Q6 4 -2 -2Z`],
  A:[93,`M-11 -5 C-21 -4 -27 4 -20 9 C-11 16 4 7 18 -9
        Q28 -21 37 -32 L64 -35 Q60 -8 68 -2 Q75 5 90 -2 Q96 -6 100 -14
        Q91 -8 85 -11 Q78 -18 90 -95 Q90 -106 80 -104 Q68 -102 58 -87
        L28 -41 C-2 -42 -5 -25 1 -22 Q8 -26 22 -28 Q1 2 -9 3 Q-16 3 -11 -5Z
        M42 -42 L70 -85 L65 -44Z`],
  S:[81,`M62 -66 C79 -82 75 -98 53 -92 C33 -87 18 -68 33 -60
        C53 -49 83 -45 77 -24 C73 -6 46 6 20 3 C-12 0 -17 -19 4 -32
        Q17 -40 35 -35 C40 -34 39 -29 34 -29 C10 -30 -6 -14 11 -8
        C33 1 67 -16 55 -28 C46 -36 12 -38 9 -55 C4 -77 33 -100 66 -103
        C100 -107 98 -81 79 -66 C67 -56 53 -57 62 -66Z`],
  t:[37,`M-4 -52 L10 -54 L21 -81 Q30 -87 39 -82 L27 -56 Q59 -59 72 -56
        Q77 -54 72 -52 Q43 -51 24 -47 C16 -25 10 -10 18 -9 Q25 -8 40 -26
        L43 -22 Q29 0 14 2 C-9 5 -4 -22 7 -45 L-6 -43 Q-10 -46 -4 -52Z`],
  a:[55,`M44 -53 Q18 -67 2 -32 C-10 -4 7 15 30 -7
        Q38 14 58 -15 L57 -20 C51 -12 45 -8 46 -16 Q48 -30 61 -54 Q60 -58 46 -56Z
        M40 -44 C34 -53 21 -37 17 -20 C14 -7 23 -7 30 -20 Q37 -32 40 -44Z`],
  r:[43,`M-6 -19 Q8 -34 13 -42 C6 -42 4 -54 14 -60 Q26 -65 25 -53
        Q32 -52 44 -57 C51 -57 52 -52 49 -46 C37 -27 32 -10 38 -11 Q46 -14 55 -26
        L58 -21 C42 6 20 9 19 -9 Q18 -19 32 -43 L23 -42 Q8 -22 -3 -15Z`],
  o:[50,`M43 -54 C26 -64 3 -41 1 -19 C-2 10 32 10 46 -19 Q51 -28 51 -36
        Q59 -35 68 -42 L69 -48 Q57 -41 50 -44 Q49 -52 43 -54Z
        M33 -42 Q23 -39 19 -21 Q16 -6 23 -8 Q33 -10 39 -35 Q34 -37 33 -42Z`],
  h:[55,`M-1 -3 C7 -20 21 -86 45 -97 C59 -104 66 -94 58 -78
        Q46 -57 25 -42 L22 -33 Q43 -64 57 -52 C65 -44 35 -5 46 -10
        Q51 -11 62 -26 L65 -21 C47 8 20 10 28 -16 Q32 -28 39 -42
        C30 -39 19 -20 13 -1 Q9 4 -1 -3Z
        M29 -55 Q52 -78 51 -90 Q46 -92 29 -55Z`],
  e:[47,`M16 -22 C50 -29 57 -60 33 -56 C11 -53 -7 -23 3 -7
        C12 10 39 3 55 -23 L53 -27 Q27 1 16 -14 Q15 -17 16 -22Z
        M19 -31 C26 -47 39 -53 36 -45 Q33 -37 19 -31Z`],
};
function brush(letter,x,y,ink,scale=1,tilt=0){
  const [width,d]=lettering[letter];
  begin(x,y,tilt,scale);
  g.fillStyle=ink;g.fill(shape(d),'evenodd');
  end();
  return width*scale;
}
function brushWord(word,x,y,ink,scale=1){
  begin(x,y,0,scale);
  let cursor=0;
  for(const c of word)cursor+=brush(c,cursor,0,ink);
  end();return cursor*scale;
}
function coverType(){
  // Cream and gold with a fine edge of copper showing below the ink.
  begin(365,280,-.065);
  function paint(offset,shadow){
    begin(0,offset);
    const cream=shadow?'#874129':linear(0,-194,0,165,'#fff5ce','#fffdeb','#ffedc9');
    const gold=shadow?'#a44728':linear(0,-183,0,12,'#fff5af','#ffdc73','#ffb94b');
    brush('A',-244,-15,cream,1.39);
    brushWord('Star',-61,-12,gold,1.65);
    brushWord('to',-282,133,cream,1.14);
    brushWord('Share',-147,159,cream,1.49);
    fill('M-176 211 C-55 175 104 169 233 178 Q283 183 253 193 C91 177 -42 198 -168 216 Q-189 219 -176 211Z',gold);
    end();
  }
  paint(4,true);paint(0,false);end();
  for(const [x,y,r] of [[82,151,12],[148,120,5],[265,65,8],[626,97,15],[660,152,5],[84,442,7],[170,466,4],[642,466,7]]){
    spark(x,y,r,'#ffda7c');
  }
}
function evergreen(x,y,s){
  begin(x,y,0,s,1);
  stroke('M0 0 Q-56 -6 -80 -19','#85b89f',2);
  for(let i=0;i<4;i++){
    begin(-19-i*15,-2-i*i*1.12,.15+i*.11,1-.1*i);
    fill('M0 0 Q-19 -7 -18 -20 Q-7 -17 0 0 M3 0 Q-10 14 -24 13 Q-18 1 3 0Z',i%2?'#7bb599':'#afd7ac');
    end();
  }
  begin(-10,-1);
  for(const [u,v] of [[-8,5],[0,-7],[6,6]]){
    dot(u,v,7,'#ff5a3b');dot(u-2,v-2,2,'#ffc580');
  }
  end();end();
}
function greetingArt(){
  begin(419,113,-.037);
  for(const under of [true,false]){
    begin(0,under?3:0);
    brushWord('Merry',-121,0,under?'#9c4930':'#ffdc79',.78);
    brushWord('Christmas',-248,117,under?'#923e32':'#fff6d8',1.04);
    end();
  }
  evergreen(-145,-20,1);evergreen(140,-22,-1);
  spark(245,19,11,'#ffe59c');spark(222,30,5,'#ffe59c');
  spark(-254,0,7,'#ffe59c');
  end();
}
function drawGreeting(t){
  const f=ramp(t,58.86,60.46);
  if(f<=0)return;
  begin(0,(1-f)*21);
  g.globalAlpha=f;
  haze(411,138,361,151,'#0a1a4677');
  layer('greeting',greetingArt,125,7,655,264,1.83);
  const flash=norm(t,60.05,62.25);
  if(flash&&flash<1){
    const s=sin(PI*flash);
    spark(184+477*flash,186-24*sin(flash*PI*3),13*s,'#ffffde');
  }
  end();
}
