'use strict';
// Finch coordinates use a foot mark, a flexible body pivot and a bill tip.
// The tapered lines on the wing fold up as the feathers close.
function foldedWing(t,b){
  const twitch=b.twitch||0;
  begin(26,-1,.08+twitch);
  fill('M-14 -10 C-9 -33 26 -22 39 -10 Q49 -2 60 -7 Q60 1 49 8 L53 11 Q39 27 11 23 Q-16 19 -14 -10Z',linear(1,-23,27,27,'#316887','#224367','#152d51'));
  fill('M-14 -7 Q-11 -27 13 -22 Q23 -20 35 -12 Q19 0 24 15 Q5 26 -11 9Z',linear(0,-23,0,17,'#548da2','#325e7c'));
  stroke('M32 -13 Q37 -7 31 4 Q27 16 20 18',b.red?'#e9e2ba':'#ffcf54',5.5);
  stroke('M38 11 Q47 7 49 4 M34 16 L41 13','#6084a0',2);
  for(let j=0;j<3;j++){
    ellipse(-1+8*j,-11+4*j,3.5,5.7,'#ffecba',-.75);
  }
  end();
}
function flightWing(far,phase,openness=1){
  const lift=sin(phase),rise=cos(phase);
  begin(far?-12:16,-5,(-1.42*lift+.16*rise-.17)*(far?-1:1),far?-.86:1,.64+.36*abs(lift));
  const feather=far?'#183655':linear(0,-26,72,14,'#5689a6','#234c73','#172c50');
  begin(0,0,0,openness,1);
  fill('M-6 18 Q-22 -14 11 -20 Q52 -28 86 -61 Q90 -35 65 -20 Q85 -24 91 -30 Q86 -8 58 -3 L82 -4 Q71 13 40 13 Q46 17 57 19 Q32 34 -6 18Z',feather);
  stroke('M46 -30 Q67 -33 76 -47 M55 -14 Q68 -13 78 -20 M50 5 L67 3','#87acbf88',2);
  fill('M1 -11 Q29 -20 50 -33 Q40 -24 49 -16 Q40 -13 37 -3 Q29 4 40 9 Q29 19 0 14Z',far?'#ae7d3b':'#ffcc55');
  for(let i=0;i<3;i++)ellipse(21+i*5,9-11*i,5,3,'#fff1ae',-.56);
  end();end();
}
function tailFan(t,b){
  begin(32,7,b.tail||0);
  for(let j=0;j<3;j++){
    begin(0,0,-.16+j*.18);
    fill('M-8 2 Q25 -11 68 -12 Q57 5 35 9 Q11 11 -8 2Z',j===1?'#2b5977':'#152d50');
    stroke('M44 -3L55 -7',b.red?'#f48168':'#ffbd42',3);
    end();
  }
  end();
}
function toes(x,y,angle=0,ink='#843f2b'){
  begin(x,y,angle);
  stroke('M6 0 Q-4 -5 -15 -1 M-2 -2 L-8 1',ink,4);
  stroke('M-4 -3L-11 -2','#da7951',1.4);
  end();
}
function birdLegs(b,dx,dy){
  for(const s of [-1,1]){
    const x=s*14;
    const y=b.fly?-16:0;
    const tuck=b.fly?13:0;
    curve(x+dx,dy+29,x-4+tuck,y-11,x+tuck,y,'#713444',4.5);
    toes(x+tuck,y,tuck*.046);
  }
}
function plumage(b){
  const {red=false}=b;
  const body='M-53 -13 Q-47 -47 -17 -54 C12 -64 43 -45 50 -16 Q55 -7 60 0 L56 2 L61 8 L53 11 C48 38 22 52 -5 51 Q-44 50 -53 22 Q-60 20 -60 10 Q-53 6 -56 -5Z';
  fill(body,linear(-11,-53,8,52,...(red?['#ff7954','#f43e34','#ae1d33']:['#ffe46a','#ffc62c','#f28615'])));
  begin();g.clip(shape(body));
  fill('M-58 4 Q-22 -10 -3 10 Q29 42 40 19 Q33 54 -7 55 Q-52 51 -58 4Z',linear(-21,5,13,56,red?'#ffb56c':'#ffefa0',red?'#ffd5a5':'#fff6de'));
  for(let i=0;i<4;i++) {
    begin(-40+i*10,13+5*(i%2),.04);
    stroke('M-3 -1Q0 4 3 -1',red?'#f47752':'#ffc958',2.25);end();
  }
  stroke('M-48 -20 Q-40 -39 -20 -46 M-16 -48Q-10 -50 -4 -49',red?'#ffa366':'#fff799',2.9);
  end();
  if(b.spread>.04)return;
  const cold=b.cold||0;
  begin(0,-49,.13+cold*.41+(b.crest||0));
  fill('M-19 6 Q-9 -9 14 -13 L7 -6 Q22 -11 28 -5 Q19 -4 9 5Z',red?'#d92c35':'#ffb521');
  fill('M-22 4 Q-15 -11 7 -18 Q6 -9 -4 -5 Q4 -6 13 -7 L5 2Z',red?'#ff6940':'#ffdb45');
  end();
}
function birdEye(x,y,b,flip=1){
  const {open=1,worry=0,joy=0}=b;
  begin(x,y,0,flip,1);
  if(open>.28){
    begin(0,0,0,1,open);
    ellipse(0,0,9.2,11.2,'#38202f');
    ellipse(-1,-1,7.25,9,'#1b1b30');
    dot(-2.8,-4.1,3.45,'#ffffff');dot(3,4,1.3,'#fff3cd');end();
  }else{
    curve(-9,2,0,joy>0?-10:9,9,1,'#502b37',3.9);
  }
  if(worry>.04){
    begin(-2,-18,-.19+.68*worry);g.globalAlpha*=worry;
    curve(-8,-1,0,-4,8,1,'#995032',3);end();
  }
  end();
}
function bill(b){
  const gap=b.gap||0;
  begin(-50,-4);
  begin(0,0,.22*gap);
  fill('M1 -8 Q-7 -9 -28 0 Q-8 4 3 1Z',linear(0,-9,0,1,'#fe8f27','#d74918'));
  stroke('M-19 -2L-9 -5','#ffaa39',1.8);
  end();
  if(b.mouthful>0){
    const v=ease(b.mouthful);
    if(b.berry){
      dot(-25+23*v,2,8*(1-v),'#cd261c');
      dot(-28+23*v,-1,2*(1-v),'#ffe6a6');
    }else crumb(-25+23*v,1,6.4*(1-v),v*3.6);
  }
  begin(0,0,-.58*gap);
  fill('M-27 1 L3 -1 Q2 7 -3 9Z','#a7311d');
  end();
  end();
}
function crownWings(t,b){
  const f=b.spread;
  // The two long primaries describe the upper arms of the biscuit silhouette.
  for(const s of [-1,1]){
    begin(0,0,0,s,1);
    begin(26,8,.87*(1-f)+.037*sin(5*t)*f,.25+.75*f,.36+.64*f);
    fill('M4 -28 Q31 -12 75 -43 Q75 -19 54 -5 L68 -9 Q59 15 43 16 Q48 21 52 21 Q31 37 4 19Z',
      linear(50,-35,29,28,'#ffed87','#ffcb30','#ff9921'));
    stroke('M12 -17 Q37 -13 67 -33 M17 1 Q36 7 54 -1 M15 10 Q21 18 32 19','#fff3bb',3.6);
    stroke('M19 -14 Q32 -7 49 -15 M15 4 Q24 11 35 10','#edad28',2.4);
    dot(52,-15,3.7,'#fff9db');dot(21,-7,4.4,'#fff1ac');
    end();
    begin(24,26,.5*(1-f),.25+.75*f,.4+.6*f);
    fill('M-19 -13 Q13 -16 26 13 Q32 27 38 48 Q17 45 7 26 L7 37 Q-12 35 -19 8Z',
      linear(-7,11,28,38,'#ed8717','#ffba22','#ffda4e'));
    stroke('M12 12 Q14 24 30 40','#fff0a9',3.2);
    end();end();
  }
}
function crownCrest(t,b){
  const f=b.spread;
  begin(0,-42,.08*sin(t*4),1,.41+.59*f);
  fill('M-24 5 Q-19 -10 -11 -17 L-14 -26 L-9 -23 Q-5 -36 1 -53 Q12 -34 10 -20 L19 -27 Q13 -16 20 -5 L27 4Z',
    linear(0,-46,0,0,'#fff5a0','#ffcd2e','#ffe76c'));
  fill('M-6 -20 Q-2 -27 1 -41 Q5 -31 4 -25 L9 -26 Q5 -24 3 -14 L1 -20 L-4 -14Z','#fff7bf');
  end();
}
function frontFace(t,b){
  for(const s of [-1,1]){
    const x=s*22;
    birdEye(x,-13,b,-s);
    ellipse(s*33,3,10.3,6.7,'#ff9961');
    stroke(s<0?'M-38 4L-35 1 M-33 5L-30 2':'M38 4L35 1 M33 5L30 2','#ffcf89',1.7);
  }
  begin(0,-1);
  const gape=b.gap||0;
  begin(0,0,0,1,1+.8*gape);
  fill('M-12 -3 Q0 -7 12 -3 Q7 12 0 12 Q-5 12 -12 -3Z','#b32f15');
  if(gape>.25)ellipse(0,6,5,3,'#ff8960');
  end();
  fill('M-13 -4 Q0 -15 13 -4 Q9 3 0 6 Q-6 5 -13 -4Z','#ee5c15');
  stroke('M-5 -5L0 -6','#ffb348',2.6);
  end();
}
function finch(t,b){
  const {x,y,dx=0,dy=-59,angle=0,face=1,size=1,fly=0,sx=1,sy=1,phase=t*37,turn=0}=b;
  if(!b.red&&y>423&&t<52)shadow(x,FLOOR,69*size,10,.25*ramp(y,423,660));
  begin(x,y,0,size*face,size);
  birdLegs(b,dx,dy);
  begin(dx,dy,angle,sx,sy);
  if(turn<.96){
    begin(30,0,0,(b.red?.66:1)*(1-turn),1-turn*.68);g.translate(-30,0);
    tailFan(t,b);end();
  }
  if(fly)flightWing(true,phase+.39);
  if(b.spread>.01)crownWings(t,b);
  if(turn>.05&&b.spread<=.1){
    begin(-34,5,0,-turn*.33,turn);
    foldedWing(t,b);end();
  }
  plumage(b);
  if(!b.red)snowCap(t);
  if(turn>.46){
    if(b.spread>0)crownCrest(t,b);
    frontFace(t,b);
  }else{
    if(!b.red){
      ellipse(-15,-.5,10.4,6.3,'#ff8e52',-.21);
      line(-19,1,-16,-2,'#ffcd7e',1.5);
      line(-14,1,-11,-2,'#ffcd7e',1.5);
    }
    birdEye(-30+turn*18,-16,b);
    begin(18*turn,0);bill(b);end();
  }
  if(fly)flightWing(false,phase);
  else if(b.spread<=.1){
    begin(37*turn,11*turn,.28*turn,1-.65*turn,1);
    foldedWing(t,b);end();
  }
  end();end();
}
function snowPuff(x,y,u,radius,seed,up=1){
  if(u<=0||u>=1)return;
  const rnd=randomSeries(seed);
  begin(x,y);
  for(let i=0;i<42;i++){
    const side=i%2?1:-1;
    const d=(.33+.68*rnd())*radius;
    const h=(.18+.92*rnd())*radius*up;
    const r=(.02+.083*rnd())*radius;
    const p=clamp(u*(.78+rnd()*.64));
    const xx=d*side*(.14+.98*p),yy=-h*4*p*(1-p);
    begin(xx,yy);
    g.globalAlpha*=(1-p*p)*min(1,p*15);
    ellipse(0,0,r*(1.2-p),r*(1.12-p),i%3?'#fbfffa':'#c2e1ef',p*side);
    end();
  }
  end();
}
function impact(t,b){
  snowPuff(1260,FLOOR,norm(t,19.64,19.98),44,142,.42);
  snowPuff(1165,FLOOR,norm(t,26.47,27.48),154,91,.96);
  snowPuff(1180,559,norm(t,28.36,29.09),77,537,.65);
  snowPuff(993,FLOOR,norm(t,47.36,47.94),76,170,.54);
  // Powder in front of the breast as the bird rolls upright.
  if(t>26.52&&t<28.58){
    const h=keys(t,26.52,0,26.7,1,27.75,.88,28.03,.91,28.48,0);
    begin(b.x,FLOOR,0,1,h);
    fill('M-89 0 Q-82 -16 -58 -15 Q-43 -13 -36 -7 Q-22 -26 -4 -14 Q13 -25 38 -15 Q55 -45 82 -22 Q88 -20 92 -3 Q63 5 -3 5 Q-52 7 -89 0Z',
      linear(0,-31,0,3,'#fdfdf0','#deeff2','#aed5e5'));
    fill('M-69 -8 Q-58 -15 -40 -6 Q-13 -4 -10 -8 Q0 -13 16 -11 Q22 -2 41 -5 Q0 7 -69 -8Z','#f9fffaa2');
    end();
  }
  // A tiny cloud of breath on the cold hold.
  if(t>29.16&&t<30){
    const q=norm(t,29.16,30);
    begin(1112-67*q,576-q*27,-.31,.22+q);
    g.globalAlpha*=sin(q*PI)*.52;
    haze(-2,-3,34,16,'#fffefaee');haze(-17,-12,23,22,'#fffcf2bb');end();
  }
}
function snowCap(t){
  const q=keys(t,26.47,0,26.66,1,28.27,1,28.54,0);
  if(q<=0)return;
  begin(0,-48,0,q,q);
  fill('M-44 17 Q-52 6 -33 -6 Q-27 -26 -9 -19 Q15 -36 34 -16 Q60 -7 50 10 Q45 17 36 13 Q34 22 26 17 Q19 14 13 7 Q4 10 -5 6 Q-18 21 -23 12 Q-41 25 -44 17Z',linear(0,-24,1,20,'#fffef1','#e2f3f6','#9dc3da'));
  stroke('M-35 -2 Q-31 -15 -17 -13 M-8 -14 Q6 -23 16 -17','#fffef6',3.4);
  dot(-5,12,3,'#d6edf1');dot(23,22,2,'#e7f9ff');end();
}
