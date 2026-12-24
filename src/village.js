'use strict';
// A wintry valley in three planes, viewed from the rooftop.
function heavens(){
  const rnd=randomSeries(13828);
  rect(-60,-100,1560,940,linear(0,-22,0,593,[0,'#0e1938'],[.42,'#163763'],[.78,'#337299'],[1,'#78adbb']));
  haze(1056,531,671,490,'#5ca2bc3a');
  haze(310,297,488,452,'#402a6545');
  for(let i=0;i<735;i++){
    const x=rnd()*1560-60,y=rnd()*520-20;
    if(y>270+240*rnd())continue;
    const a=.25+.75*rnd();
    begin(x,y);g.globalAlpha=a;
    if(i%21===0){
      const size=2+rnd()*4;
      haze(0,0,4*size,4*size,'#ffe7af44');
      spark(0,0,size,'#ffebb3');
      if(i%3===0){dot(-8,4,1,'#ffeab1');dot(1,12,1,'#ffeab1')}
    }else dot(0,0,.38+1.5*rnd()**3,i%3?'#b4dded':'#fff5cd');
    end();
  }
  // Streaks of wind high above the hills.
  for(let i=0;i<24;i++){
    const x=1400*rnd(),y=296+200*rnd(),l=80+370*rnd();
    begin(x,y,-.06);
    g.globalAlpha=.017+.055*rnd();
    g.beginPath();g.moveTo(-l,0);
    g.bezierCurveTo(-l*.2,0,-l*.48,-15,0,-17);
    g.bezierCurveTo(l*.65,-18,l*.3,-31,l,-34);
    g.bezierCurveTo(l*.32,-26,l*.23,-1,-l,0);
    g.fillStyle='#bfe2e0';g.fill();end();
  }
  begin(1211,142,-.28);
  haze(0,0,185,185,'#ffe9be32');
  haze(0,0,94,94,'#ffdf9960');
  fill('M17 -62 C-60 -62 -61 45 30 36 Q52 34 63 19 A65 65 0 1 1 17 -62Z',linear(0,-58,0,63,'#fffad8','#ffda92'));
  stroke('M-61 40 Q-31 89 22 71','#ffd69890',1.1);
  spark(26,-19,9,'#fff0c2');spark(50,-42,4,'#fff0c2');
  end();
}
function pine(x,y,s,c,snow=false){
  begin(x,y,0,s);
  fill('M0 -110 Q-8 -79 -21 -60 L-12 -62 L-29 -37 L-17 -39 L-37 -7 Q-2 6 32 -5 L15 -39 L24 -37 L9 -64 L15 -60 Z',c);
  if(snow){
    fill('M0 -110 Q-6 -80 -22 -59 Q-9 -61 0 -72 Q7 -64 15 -60Z M-14 -58 L-30 -37 Q-15 -33 1 -44 Q10 -38 23 -37 Q14 -45 6 -54 Q-1 -47 -14 -58Z M-19 -34 L-35 -9 Q-11 -9 -1 -22 Q9 -11 29 -8 L14 -31 Q0 -22 -19 -34Z','#9dc7d599');
  }
  end();
}
function hills(){
  const rnd=randomSeries(9890);
  fill('M-30 374 Q50 351 157 436 Q280 470 362 428 Q470 366 673 462 Q764 501 846 429 C903 392 953 466 1031 438 Q1135 426 1239 362 Q1320 324 1500 391 V690 H-30Z',linear(0,369,0,500,'#497ba1','#82b2c6'));
  fill('M-30 372 Q50 349 157 434 Q280 468 362 426 Q470 364 673 460 Q476 390 380 433 T144 454 Q47 373 -30 379Z','#9bc7d340');
  fill('M836 436 Q906 391 953 462 1031 436 Q1135 424 1239 360 Q1320 322 1500 389 Q1336 335 1241 371 Q1053 486 943 432Z','#addce941');
  for(let j=0;j<2;j++){
    for(let i=0;i<392;i++){
      const x=i*4-50,y=505+52*j+42*sin(x*.009-4)+18*sin(x*.021);
      const h=(.16+rnd()**3*.42)*(1+.18*j);
      pine(x,y,h,j?'#315f84':'#407397');
      rect(x-2,y-1,6,185,j?'#315f84':'#407397');
    }
  }
}
function cottage(x,y,s,type,rnd){
  const cold=['#33517a','#43567e','#354366','#4c5073','#4b5272','#42597a'];
  const roof=['#90b8d0','#b8ccd8','#8db0cb','#849fbe','#a1c3d1','#8fadc9'];
  const w=68+42*rnd(),h=28+41*rnd(),r=23+32*rnd(),flip=rnd()<.5?-1:1;
  begin(x,y,0,s*flip,s);
  g.transform(1,0,rnd()*.08-.04,1,0,0);
  rect(-w*.5,0,w,188,cold[type]);
  rect(-w*.5,0,w*.44,188,'#15294a66');
  polygon([-w*.06,-h,w*.5,-3,w*.5,3,-w*.06,3],cold[type]);
  if(rnd()>.34){
    rect(-w*.4,-h-13,10,h,'#36476a');
    ellipse(-w*.4+4,-h-12,9,3,'#adc8d1');
  }
  polygon([-w*.5-8,-1,-w*.33,-h-5,w*.18,-h-4,-w*.07,3],roof[type]);
  polygon([-w*.07,4,w*.18,-h-4,w*.56,2],cold[type]);
  line(-w*.08,3,w*.18,-h-5,'#c7dfea',6);
  line(w*.18,-h-4,w*.56,1,'#b1cddb',6);
  line(-w*.08,1,-w*.54,0,'#b8d1da',5);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const px=i*.29*w-.32*w,py=j*r*.67+18;
    const lit=rnd()>.44;
    const c=lit?['#f4b880','#ffcf85','#ffdd99'][Math.floor(rnd()*3)]:'#243c60';
    if(lit)haze(px,py,22,23,'#fda36155');
    rect(px-5,py-9,10,15,c);rect(px,py-9,1,15,'#263c5a88');
    rect(px-6,py+6,13,2,'#8aa8c588');
  }
  if(rnd()>.45)dot(.2*w,-h*.28,5,'#f5cb92');
  end();
}
function town(){
  const rnd=randomSeries(285);
  for(let i=0;i<57;i++)cottage(30*i-15,474+54*sin(i*.37)+rnd()*55,.34+.27*rnd(),i%6,rnd);
  // Bell tower and a high cap of snow.
  begin(341,476);
  rect(-24,-46,48,120,'#40547a');rect(-24,-46,16,120,'#364667');
  for(let x of [-14,0,13]){
    rect(x-3,-33,6,18,'#ffcf88');dot(x,-33,3,'#ffda9d');
  }
  fill('M-34 -39 Q-12 -65 -3 -133 L33 -39Z','#203c62');
  fill('M-34 -39 Q-12 -65 -3 -133 Q-6 -57 6 -39Z','#b9d4e0');
  ellipse(0,-39,34,4,'#d4e0e4');dot(-3,-133,3,'#ffd17b');
  end();
  for(let i=0;i<29;i++){
    const x=i*56-38, y=530+28*sin(i*.48-.6)+rnd()*49;
    cottage(x,y,.61+.5*rnd(),(i+3)%6,rnd);
    if(i%4===0)pine(x-22,613,1+.3*rnd(),'#254365',true);
  }
  for(let i=0;i<96;i++){
    const x=i*16-60;
    pine(x,628+.2*rnd(),.25+rnd()**2*.57,'#213b5f');
  }
  for(const [x,s] of [[103,1.96],[156,1.19],[215,.91],[1390,2.63],[1325,1.72],[1269,1.1],[1440,1.6]])
    pine(x,643,s,'#1c3856',true);
  rect(-80,325,1600,340,linear(0,325,0,670,'#4d7c9900','#366d9c54','#789abb33'));
}
function dormer(){
  const rnd=randomSeries(710);
  rect(-5,-60,139,704,linear(0,0,143,0,'#3e263f','#623444','#351f36'));
  for(let i=0;i<18;i++){
    let y=i*42;
    line(0,y,135,y,'#432437',4);
    for(let j=0;j<6;j++){
      const x=rnd()*100,dy=rnd()*35;
      line(x,y+dy,min(129,x+17*rnd()),y+dy-.5,'#ee996927',1.3);
    }
  }
  rect(123,0,15,609,'#291d35');
  rect(133,0,6,596,'#80505c');
  rect(-10,90,112,372,'#2c1b36');
  rect(-10,99,100,360,'#e0915c');
  rect(-10,111,92,336,linear(0,111,0,447,'#ff9e4b','#ffdf82','#ffbc58'));
  haze(4,245,224,364,'#ffbb5855');
  for(let i=0;i<20;i++){
    const y=rnd()*311+105,x=rnd()*65;
    ellipse(x,y,2+rnd()*9,2+rnd()*7,'#fffce331');
  }
  rect(0,264,86,12,'#663037');rect(0,274,86,3,'#ac4b2e');
  rect(31,109,8,343,'#743339');rect(38,109,3,343,'#944332');
  rect(0,448,120,18,'#9f503a');rect(0,464,115,13,'#401f36');
  fill('M-5 409 Q16 392 58 413 Q127 418 124 447 Q123 460 110 455 Q47 440 -5 452Z',linear(0,398,0,463,'#ffe8b2','#dfbdd0'));
  fill('M-5 20 Q60 55 232 -68 L233 0 Q86 117 -5 112Z','#201932');
  stroke('M-4 75 Q80 70 196 -7','#894b50',15);
  stroke('M-4 47 Q80 46 184 -15','#c1d3e1',46);
  for(let i=0;i<15;i++){
    const x=13*i,y=74-.003*x*x;
    begin(x,y,0,1,.42+.85*rnd());
    fill('M-7 -4 Q-3 40 0 50 Q5 14 8 -8Z','#b4dbe1c9');
    end();
  }
  // Loops of fir and strings of dried berries around the window.
  for(let i=0;i<19;i++){
    const x=5*i,y=124+22*sin(i/19*PI)-i;
    begin(x,y,-.37+.28*rnd());
    stroke('M-8 -4L13 16M-6 -4L0 20M-12 -4L-9 17','#124450',6);
    stroke('M-8 -9L10 8M-5 -9L-3 15','#32716c',4);
    if(i%4===2){
      dot(0,9,5,'#ad2b27');dot(7,16,6,'#ea3624');dot(8,14,2,'#ffe280');
    }
    end();
  }
  haze(-14,454,278,224,'#ef7a415a');
}
function rooftop(){
  const rnd=randomSeries(8832);
  // Deep blue tile below the white ledge.
  rect(-40,695,1550,138,linear(0,710,0,810,'#142039','#283c61'));
  for(let n=-2;n<27;n++){
    const x=n*56;
    begin(x,736,.03);
    fill('M2 3 H55 L54 69 Q19 78 0 69Z','#304967');
    stroke('M2 5L0 65 Q24 74 51 68','#192b49',5);
    stroke('M4 39L3 66 Q29 72 42 67','#546387',3);end();
  }
  fill('M-30 605 Q55 577 111 589 Q182 612 330 600 Q443 594 600 606 Q798 617 936 599 Q1098 579 1222 601 Q1309 612 1367 584 Q1433 566 1490 586 L1490 748 Q1410 789 1328 764 Q1253 745 1194 756 Q1060 783 891 763 Q684 753 517 766 Q358 772 310 759 Q207 747 128 769 Q-21 788 -30 760Z',
    linear(0,579,0,771,[0,'#f8f6ee'],[.35,'#cfe9ed'],[.7,'#c1e1ee'],[.95,'#8cbad9'],[1,'#5988ba']));
  fill('M-60 657 Q113 638 221 642 Q343 643 413 655 Q247 665 208 670 T-50 700Z','#f8f3e24f');
  fill('M930 702 Q1071 671 1182 678 Q1290 675 1439 650 L1460 688 Q1286 672 1054 705 Q993 706 930 702Z','#94c2db48');
  fill('M-2 605 Q58 569 145 599 Q276 603 346 598 Q465 579 615 608 Q397 580 315 613 Q197 625 123 610 Q84 587 -2 616Z','#fffdfaab');
  for(let i=0;i<24;i++){
    const x=rnd()*1460-10,y=749+12*sin(x*.024);
    begin(x,y,.05,.42+rnd()*.54,.26+rnd()*.94);
    fill('M-11 -5 Q-2 23 -1 79 Q8 55 10 -3Z',linear(-8,0,9,0,'#79a2c8','#b7dfed','#709bc1'));
    end();
  }
  for(let i=0;i<740;i++){
    const x=rnd()*1460-10,y=615+rnd()*137;
    ellipse(x,y,rnd()**3*9+.4,.56+1.6*rnd(),i%3?'#e8ffff7c':'#558bb545',-.05);
  }
  haze(42,621,405,152,'#ffb36492');
  haze(61,637,312,49,'#ffe1aaaa');
  for(let i=0;i<29;i++){
    const x=rnd()*1440,y=rnd()*118+621;
    spark(x,y,rnd()*4+.62,'#fffff5');
  }
}
function backdrop(t,[cx,cy,z]){
  // Fake depth by cancelling a portion of the zoom at each distance.
  const plane=(d,paint)=>{
    const sc=(1+d*(z-1))/z;
    begin(cx-(W/2+(cx-W/2)*d)*sc,cy-(H/2+(cy-H/2)*d)*sc,0,sc);
    paint();end();
  };
  plane(.35,()=>layer('sky',heavens,-50,-60,1540,910,1.2));
  plane(.63,()=>layer('ridge',hills,-15,229,1470,516,1.12));
  plane(.78,()=>layer('houses',()=>{
    g.filter='blur(1.25px)';layer('town',town,-30,274,1500,457,1.2);g.filter='none';
    rect(-22,305,1500,356,linear(0,310,0,581,'#33517e00','#2b4b7544','#17356433'));
  },-30,274,1500,457,1.3));
  layer('attic',dormer,-5,-30,300,715);
  layer('ledge',rooftop,-9,526,1460,306,1.9);
}
function shadow(x,y,w,h=13,alpha=.3){
  begin(x,y);g.globalAlpha*=alpha;ellipse(0,0,w,h,'#366393');end();
}
function pot(){
  begin(0,FLOOR);
  const silhouette='M-86 -94 L-66 -9 Q-64 -2 -56 0 Q2 10 60 -1 Q66 -3 67 -8 L85 -94Z';
  fill(silhouette,linear(-79,0,82,0,[0,'#eb7642'],[.34,'#d95333'],[.68,'#ab3130'],[1,'#782639']));
  begin();g.clip(shape(silhouette));
  fill('M-98 -68 Q14 -41 92 -68 L90 -98 H-96Z','#64203988');
  stroke('M-87 -50 Q-6 -26 92 -50 M-91 -20 Q-16 1 90 -21','#ffaf60',3);
  for(let i=-4;i<5;i++){
    begin(i*20,-24-i*i*.72,-i*.063,max(.25,1-.04*i*i),1);
    if(i%2===0){
      fill('M0 -11 L8 0 L0 11 L-8 0Z','#ffda96');
      fill('M0 -5 L3 0 L0 5 L-3 0Z','#cf4331');
    }else dot(0,0,3.6,'#ef9555');
    end();
  }
  end();
  fill('M-98 -96 Q-98 -103 0 -107 Q94 -105 97 -95 L94 -74 Q94 -66 0 -62 Q-90 -62 -96 -72Z',linear(-99,0,98,0,'#ff9e4b','#dc5633','#96333a'));
  stroke('M-91 -73 Q2 -57 92 -74','#c04436',3);
  ellipse(0,-95,98,11,'#713348');
  fill('M-98 -98 Q-75 -110 -22 -100 C9 -108 93 -110 103 -96 C108 -80 79 -90 72 -78 Q62 -64 53 -83 Q41 -88 24 -86 Q12 -75 -18 -85 Q-49 -89 -65 -83 Q-93 -77 -98 -88Z','#a3c8db');
  fill('M-97 -96 Q-84 -110 -23 -101 Q13 -108 44 -104 Q103 -105 104 -95 Q96 -88 66 -90 Q28 -86 -16 -91 Q-101 -85 -97 -96Z','#e3f3ef');
  fill('M-126 3 Q-115 -5 -91 -4 Q-76 -17 -59 -11 Q-29 -5 -38 1 Q-50 6 -126 3 M29 6 Q54 -8 66 -5 Q83 -10 103 0 Q89 8 29 6Z','#e6f5f5');
  end();
}
// One tier of the spruce. Each side is painted in its own local coordinates.
function bough(row,side){
  const rnd=randomSeries(283+row*7+side);
  const tint=['#267d78','#156565','#125159'][row];
  const deep=['#093d4f','#0b3449','#0c2e43'][row];
  fill('M-9 -94 Q23 -72 51 -44 L44 -45 Q65 -27 101 -13 Q113 -6 119 -10 Q116 7 96 15 L102 17 Q96 25 65 23 Q75 28 76 30 Q67 37 37 31 Q26 32 14 42 L-9 45Z',linear(10,-42,20,33,tint,deep));
  // Small hooked sprays just peeking below the snow.
  for(let j=0;j<8;j++){
    const x=3+j*14;
    begin(x,17-x*.25+rnd()*4,-.4+(j-3)*.1,.75+rnd()*.28,1+rnd()*.23);
    fill('M-8 -15 Q0 -6 10 -9 Q9 -5 5 -2 L14 -1 L9 4 L15 7 L8 9 L12 16 L6 16 L1 25 L-2 17 L-10 21 L-7 12 L-12 15 L-9 6 L-13 7Z',j%2===0?deep:tint);
    stroke('M-3 -3 Q0 7 1 17 M1 11 L6 6 M-1 8 L-5 4','#70c4ae44',1.7);
    end();
  }
  // Snow is thin on the steep crown. Dark overlapping tufts come through it.
  fill('M-13 -96 Q4 -98 23 -75 Q51 -50 78 -40 Q91 -39 106 -25 Q121 -21 124 -17 L114 -6 Q108 4 91 1 Q59 -14 32 4 L-8 11Z',linear(0,-72,0,14,tint,'#144c57'));
  const tufts=[[12,-69,1.04],[35,-50,1.3],[65,-37,1.21],[86,-29,.94],[106,-19,.64]];
  for(let i=0;i<tufts.length;i++){
    const [x,y,s]=tufts[i];
    begin(x,y,.38+(.25*rnd()),s,s);
    fill('M-18 -5 Q4 -16 17 -8 L11 -5 L21 -1 L14 1 L18 5 Q5 13 -12 8Z',i%2?'#247a70':'#2a8c7d');
    stroke('M-6 -9 Q-3 -6 6 -5 M-9 -1L2 2L-2 8','#65b69a99',2);
    end();
  }
  fill('M-14 -91 Q4 -100 19 -77 Q29 -60 43 -55 Q48 -48 38 -44 Q20 -39 4 -55 Q0 -47 -14 -45Z',linear(0,-98,0,-48,'#faf9ed','#a6cfdc'));
  fill('M-14 -30 Q8 -36 23 -27 Q48 -17 65 -24 Q77 -26 90 -16 Q94 -13 107 -15 Q128 -22 121 -6 Q106 13 88 7 Q54 25 39 11 Q12 28 -13 14Z',linear(0,-32,0,22,'#c5e4e9','#6d9cbb'));
  fill('M-15 -33 Q-2 -48 20 -35 Q37 -26 48 -29 Q65 -37 86 -23 Q97 -17 110 -21 Q124 -24 124 -15 Q122 -4 103 -3 Q96 6 81 1 Q63 9 47 2 Q29 16 8 3 L-15 4Z',linear(0,-35,0,11,[0,'#ffffff'],[.44,'#f3f6e9'],[1,'#b5dce8']));
  stroke('M5 -84 Q9 -82 13 -76 M57 -26 Q66 -29 74 -24 M104 -16 Q121 -21 119 -14','#ffffedbf',3);
  fill('M6 -15 Q25 -6 38 -16 Q32 -1 6 -15 M58 -9 Q72 -11 79 -16 Q75 -5 58 -9 M92 -7 Q107 -8 113 -13 Q111 -5 92 -7','#9acbdeaa');
  for(let i=0;i<40;i++){
    const x=10+rnd()*103,y=-14*(1-x/128)**2-5+(rnd()-.5)*19;
    dot(x,y,.4+rnd()**2*1.3,i%2?'#ffffffbb':'#699dbc66');
  }
}
function spruce(t,tree){
  begin(tree.x,0);
  shadow(14,662,149,16,.19);shadow(0,662,81,9,.32);
  layer('pot',pot,-137,536,280,149,2);
  rect(-15,392,33,176,linear(-14,0,18,0,'#794241','#332638'));
  const weight=ramp(t,11.77,12.27)-ramp(t,38.45,38.95);
  const impact=pulse(t,11.8,12.12,12.48)-.5*pulse(t,12.34,12.58,12.93)-pulse(t,38.54,38.84,39.16);
  const dx=3*impact;
  const tipY=tree.y;
  for(let row=2;row>=0;row--){
    const dy=weight*3+impact*(7-row*2);
    const top=425+row*69;
    for(const side of [1,-1]){
      const at=landings[row*2+(side>0?1:0)];
      const flex=bounce(t,at);
      begin(dx,top+dy,0,(1+row*.38)*side,1+row*.046);
      g.transform(1,flex/84,0,1,0,0);
      layer('spruce'+row+':'+side,()=>bough(row,side),-22,-112,168,166,2.32);
      end();
    }
    begin(dx,top+dy,0,1+row*.27,1);
    fill('M-25 -23 Q-19 -38 1 -40 Q25 -39 25 -24 L21 -12 Q2 -1 -19 -5Z','#dceef1');
    fill('M-38 -23 Q-15 -32 -4 -48 Q2 -36 31 -22 L16 -19 L27 -11 L9 -10 L0 -1 L-10 -13 L-30 -12 L-21 -20Z',row===0?'#318a7b':'#19696a');
    stroke('M-21 -23 L-7 -21 L-8 -32 M3 -29 L1 -13 L11 -24','#64afa2',2.4);
    fill('M-30 -66 Q-9 -79 -4 -58 Q16 -68 28 -52 L19 -50 L24 -40 Q3 -43 -6 -47 Q-16 -33 -36 -46 L-20 -52Z','#277c75');
    stroke('M-25 -57 Q-16 -57 -12 -61 M2 -52 L11 -55','#55ab93',2.4);
    end();
  }
  begin(dx,tipY);
  stroke('M0 40 Q-5 22 0 -1','#1b625c',8);
  stroke('M0 19 Q-4 4 -25 2 M-1 14 Q9 2 25 2','#185251',5.5);
  stroke('M-22 2L-9 6 M18 3L23 3','#59ad85',1.7);
  fill('M-27 3 Q-34 -8 -39 -4 Q-37 4 -27 3 M25 3 Q33 -8 40 -3 Q35 5 25 3Z','#28806e');
  fill('M-3 27 Q-15 10 -24 9 Q-23 26 -2 30 Q14 28 24 6 Q9 7 -3 27Z','#298979');
  stroke('M-17 14L-5 25 M4 24L16 13','#7cbb94',2);
  end();
  end();
}
function snow(t,near){
  const rand=randomSeries(near?451:90);
  for(let i=0;i<(near?40:160);i++){
    const x=(rand()*1650+50*sin(t*.45+i)+t*8)%1650-110;
    const y=(rand()*920+t*(17+rand()*26)*(near?1.5:1))%920-70;
    dot(x,y,rand()*(near?5:2)+1,near?'#ffffff8a':'#ffffffe0');
  }
}
// Marks left on the roof let the retreat retrace the first approach.
function footprints(t){
  for(let [i,step] of footfalls.entries()){
    const age=t-step.stop;
    if(age<0||age>22)continue;
    const pressure=ramp(age,0,.12)*(1-ramp(age,6,22));
    begin(step.to+9,FLOOR+4*step.side,-.12*step.side);
    g.globalAlpha*=pressure*.34;
    ellipse(0,0,29,5,'#6f9dc2');
    ellipse(-2,1,23,3.7,'#9abfd8');
    stroke('M-26 2 Q-3 9 22 3','#f7ffff',2);
    end();
  }
  if(t<20)return;
  for(const [start,stop,x] of hops){
    if(t<stop||t>stop+13)continue;
    for(let s of [-1,1]){
      begin(x+15*s,659+5*s,.27*s);
      g.globalAlpha*=.35*(1-ramp(t,stop+2,stop+13));
      stroke('M6 0L-5 0 M-3 -3L2 0L-2 3','#7ca6c1',1.7);
      end();
    }
  }
}
function shedding(t){
  // Loose powder knocked off the bough by the cookie and the bird.
  for(const [start,x,y,dir] of [[12.16,835,406,-1],[12.33,1050,413,1],[13.69,1043,403,1],
      [26.07,1095,487,1],[38.84,838,414,-1],[39.11,1056,414,1],[56.43,1051,413,1]]){
    const u=norm(t,start,start+.89);
    if(u<=0||u>=1)continue;
    const r=randomSeries(225+x);
    begin(x,y);g.globalAlpha*=1-u*u;
    for(let j=0;j<14;j++){
      const q=clamp(u*1.36-r()*.32);
      dot((4+48*r())*q*dir,q*q*(50+112*r())-sin(q*PI)*15,.6+r()**2*5.4,'#edfaff');
    }
    end();
  }
}
