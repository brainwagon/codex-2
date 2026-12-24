'use strict';
// Nib. All face coordinates are local to a pivot below the eyes.
const cocoa='#402034', eclair='#ffe2af';
function ear(t,m,near){
  const drift=m.drag||0;
  if(!near){
    begin(45,-73,.29+drift*.3,.91);
    ellipse(0,0,55,61,'#994431');
    ellipse(6,0,41,48,linear(0,-42,0,44,'#bc5543','#f6906a'));
    stroke('M23 -49 Q53 -32 52 7','#ffc680',3);
    end();return;
  }
  const dip=m.ear||0;
  begin(-74-4*dip,-36+14*dip,-.32+drift*.46+.3*dip,1,1-.12*dip);
  ellipse(-4,3,58,64,'#973f2f');
  ellipse(-3,-1,59,62,linear(-21,-60,1,60,'#ffa755','#d87138','#b05330'));
  ellipse(-3,-4,46,49,linear(10,-41,-13,46,'#b24a40','#f28868','#ffbf89'));
  fill('M-38 22 Q-55 -28 -10 -46 Q-37 -29 -38 22Z','#e88764');
  fill('M28 -16 C-2 -36 -29 -9 -16 22 Q-17 -4 6 -3 Q-11 1 -2 17 Q6 31 21 26 Q4 31 -3 20 C-20 -9 20 -26 28 -16Z','#ce5e51');
  stroke('M-56 16 Q-67 -21 -43 -47 M-37 -51 Q-24 -60 -14 -60','#ffd58c',3.1);
  fill('M19 57 Q32 43 29 31 Q39 33 44 26 Q41 37 38 39 Q47 40 52 35 Q46 52 19 57Z','#c36332');
  end();
}
function knittedCap(t,m){
  const drag=m.drag||0, shake=m.shake||0;
  begin(-6,-44,-.063+drag*.075);
  const hat='M-99 6 C-111 -61 -86 -112 -48 -108 C-18 -104 33 -108 70 -25 Q51 -35 -4 -33 Q-55 -31 -99 6Z';
  fill(hat,linear(-96,0,49,-89,'#7a1f38','#cf2233','#f54732','#ff7546'));
  begin();g.clip(shape(hat));
  stroke('M-109 -40 Q-48 -84 35 -70','#9b1f35',6);
  stroke('M-109 -44 Q-48 -88 40 -74','#ff8963',3);
  stroke('M-111 -17 Q-48 -61 60 -46','#ff8b66',3.7);
  for(let i=0;i<10;i++){
    const a=i/9,x=-99+a*148;
    begin(x,-34-28*(1-(a-.74)**2/.59),-.61+a*.79);
    if(i%2===0){
      fill('M0 -7L5 0L0 7L-5 0Z','#ffbc7c');
    }else{
      stroke('M-4 -4L3 4 M-4 4L3 -4','#ffe9b1',2.4);
    }
    end();
  }
  fill('M-90 -10 Q-94 -86 -61 -109 L-106 -106 L-114 1Z','#9a203844');
  end();
  // The ribbed cuff arcs across the forehead.
  const cuff='M-100 18 C-123 28 -117 -8 -100 -18 Q-33 -64 62 -37 Q77 -33 84 -17 Q86 -1 69 -1 Q-20 -27 -100 18Z';
  begin(0,3);fill(cuff,'#98373999');end();
  fill(cuff,linear(-112,-1,72,-28,'#a71d36','#e62a34','#fa462f','#ff6949'));
  begin();g.clip(shape(cuff));
  for(let i=-110;i<94;i+=9){
    const f=(i+110)/196;
    begin(i,-6-23*(1-(f-.7)**2/.49),.4*(f-.65)-.22);
    stroke('M1 -14 Q-5 -3 -1 13','#9a1b3566',3);
    stroke('M4 -14 Q-1 -3 2 13','#ff99744d',2);
    end();
  }end();
  stroke('M-14 -46 Q31 -48 59 -37 Q73 -33 78 -23','#ff9b64',3);
  // Cap peak and loose pompom on a springy stem.
  begin(-58,-97,-drag*.58+shake*.19);
  stroke('M4 2 Q-14 -13 -30 -8','#cb2830',18);
  begin(-35,-10+shake*2.2,drag*.8);
  dot(0,0,27,'#ffe3b2');
  for(let i=0;i<13;i++){
    const a=TAU*i/13;
    dot(22*cos(a),22*sin(a),6+i%4,sin(a)>.4?'#f6cf9c':'#fff2c8');
  }
  dot(-4,-6,19,'#fff4cf');
  stroke('M-13 6L-7 11L-9 6 M10 8L15 3L14 9','#ffdfa7',2.6);
  end();end();end();
}
function nibEye(m,x,y,scale){
  const openness=m.eyes,up=m.smile>.33,stress=m.concern||0;
  const gazeY=m.gazeY??m.look, gazeX=m.gazeX??.68;
  const browY=-26-(m.brow||0)*10;
  begin(x,y,0,scale,1);
  const inner=x<54?1:-1;
  begin(-2,browY,-stress*.47*inner);
  curve(-11,0,-2,-6,9,-2,'#803523',4);
  end();
  if(openness<.46){
    curve(-12,1,-1,up?-12:9,11,1,cocoa,4.7);
  }else{
    const sx=1+(m.wide||0)*.13;
    begin(0,0,0,sx,openness);
    ellipse(0,0,13,18,'#fff8e6');
    begin();
    g.beginPath();g.ellipse(0,0,13,18,0,0,TAU);g.clip();
    begin(4.8*gazeX,5*gazeY);
    ellipse(0,0,11.5,16,linear(0,-15,0,16,'#211727','#392032','#6c3628'));
    ellipse(0,0,8.1,12,'#231a2c');
    dot(3,-6,4.25,'#fff8e3');dot(-4,5,1.68,'#ffecd5');
    end();end();
    stroke('M-12 -6 Q-6 -23 7 -16 Q12 -13 13 -8','#432331',2.8);
    end();
  }
  end();
}
function nibMouth(m){
  const f=m.smile,o=m.open||0;
  begin(71,45,-.17);
  if(o>.04){
    const width=8+max(0,f)*10;
    begin(0,1+o*5,0,width/17,o);
    const lip='M-18 -6 Q-3 -2 15 -9 Q16 14 2 16 Q-10 17 -18 -6Z';
    const round='M-12 1 Q-12 -13 -2 -14 Q9 -15 10 -1 Q11 13 0 14 Q-11 15 -12 1Z';
    fill(f>.27?lip:round,'#572332');
    g.clip(shape(f>.27?lip:round));
    ellipse(-2,13,13,8,'#f97963');
    if(f>.4)rect(-6,-10,10,11,'#fffae7');
    end();
  }else{
    curve(-14,-2*f,1,13*f,13,-3*f,'#642d2a',3.7);
    if(f>.42)curve(-16,1,-15,-4,-11,-5,'#a04c36',2.6);
  }
  end();
}
function nibHead(t,m){
  const bob=m.breathe||0;
  begin(m.x+(m.lean||0),m.y-245+bob,m.tilt,1-(m.squish||0)*.035,1+(m.squish||0)*.05);
  ear(t,m,false);
  const skull='M-98 -16 C-90 -71 -47 -94 3 -93 Q63 -92 88 -45 Q100 -27 116 -10 Q133 4 120 28 Q99 81 30 87 Q-28 97 -78 61 L-91 64 L-87 53 L-100 52 L-95 44 Q-106 24 -98 -16Z';
  fill(skull,linear(-28,-70,62,75,'#ffb354','#e6863f','#ce6534','#9e442c'));
  const cream='M-51 30 Q-4 45 16 8 Q30 -11 47 -7 Q61 0 73 -7 Q104 -27 120 -7 C144 6 108 65 65 77 C21 94 -31 76 -51 30Z';
  fill(cream,linear(0,0,0,92,'#fff0bf','#ffdfa2','#f3b372'));
  fill('M-28 55 Q-16 72 5 78 Q-13 77 -25 70 L-20 80 Q-52 72 -56 48Z','#e48a49');
  stroke('M61 -75 Q78 -61 89 -42 Q99 -25 111 -14','#ffca7a',4);
  haze(3,29,39,31,'#ff655192');
  ellipse(4,32,22,14,'#f57960b3',-.17);
  for(let i=0;i<3;i++)line(-7+7*i,35,-3+7*i,29,'#ffb183',2.6);
  knittedCap(t,m);
  ear(t,m,true);
  nibEye(m,29,-11,1);
  nibEye(m,83,-12,.84);
  nibMouth(m);
  // Freckles and whiskers clear the corners of the mouth when she smiles.
  for(const [x,y] of [[45,18],[51,26],[38,25]])dot(x,y,1.8,'#aa5742');
  curve(35,29,8,24,-26,20,'#7c342ba6',1.55);
  curve(37,32,2,34,-33,45,'#7c342ba6',1.7);
  curve(42,36,7,44,-17,59,'#7c342ba6',1.35);
  begin(123,5+(m.sniff||0),-.04);
  fill('M-17 -9 Q-14 -17 5 -14 C27 -13 15 4 4 13 Q-6 19 -15 4 Q-20 -4 -17 -9Z',linear(0,-11,0,13,'#78333b','#361d31','#241933'));
  ellipse(5,-8,6,3,'#ffb4a0',.14);
  end();
  end();
}

function mouseTail(t,m){
  const q=m.step||0, y=clamp(m.y-57,554,614);
  const sway=sin(3*t)*11+(m.drag||0)*27;
  begin(m.x,y);
  const dy=FLOOR-y-17-4*abs(q)-61*pulse(t,57.35,57.75,58.17);
  const tail=new Path2D();
  tail.moveTo(-42,0);
  tail.bezierCurveTo(-95,0,-126,dy+4,-191,dy);
  tail.bezierCurveTo(-251,dy-1,-246,dy-72+sway,-210+q*13,dy-68+sway);
  tail.quadraticCurveTo(-184+q*13,dy-65+sway,-201+q*13,dy-49+sway);
  stroke(tail,'#923c42',12);
  begin(0,-2);stroke(tail,linear(-221,0,-42,0,'#ff997a','#de7658','#aa4040'),8);end();
  stroke(tail,'#ffc59b8a',2);
  end();
}
function boot(x,y,a,far){
  begin(x,y,a);
  const boot='M-27 -44 L17 -47 Q18 -33 25 -33 C57 -32 58 -5 39 -4 Q13 0 -25 -3 Q-34 -15 -27 -44Z';
  fill(boot,linear(-22,-43,3,-1,far?'#633245':'#7c3942',far?'#803839':'#ae4a36','#632038'));
  fill('M-32 -12 Q-12 -7 51 -12 Q52 1 37 1 Q6 2 -26 1 Q-35 -3 -32 -12Z','#3b2034');
  stroke('M-28 -14 Q-2 -10 49 -15','#d48755',2.8);
  stroke('M19 -32L22 -24 M26 -32L28 -26 M31 -31Q43 -30 45 -23','#ed9165',2.6);
  fill('M-30 -52 Q-10 -48 19 -54 Q29 -56 27 -41 Q12 -33 -30 -38 Q-36 -43 -30 -52Z',far?'#d1a695':'#ffce97');
  stroke('M-25 -49 Q-9 -45 19 -51',far?'#edba86':'#ffedc6',4);
  if(far){g.globalAlpha=.15;fill(boot,'#240f30')}
  end();
}
function legs(t,m){
  for(const s of [1,-1]){
    const foot=(s===1?m.front:m.back)??{x:m.x+34*s,y:FLOOR,angle:0};
    const at=m.x+29*s;
    const bend=clamp(m.bow,0,1.5)*25;
    const hip=Math.min(602,m.y-69);
    const tip=(m.lift||0)*.29;
    const angle=foot.angle+tip;
    const fy=foot.y-44*tip;
    const fx=foot.x+20*tip;
    const kneeX=(at+fx)/2+9+bend;
    const kneeY=(hip+fy-33)/2-10;
    curve(at,hip,kneeX,kneeY,fx+12*angle,fy-31,s===1?'#402337':'#592839',33);
    curve(at-5,hip,kneeX-7,kneeY,fx-8,fy-34,'#803e40',6);
    boot(fx,fy,angle,s===1);
  }
}
function coat(t,m){
  const anchor=m.y-170;
  const height=min(m.y-27,631)-anchor;
  begin(m.x,anchor,0,1+.11*m.bow,height/143);
  const shell='M-58 -13 C-64 34 -95 73 -91 120 C-80 153 65 151 84 117 Q88 35 50 -14Z';
  fill(shell,linear(-89,18,72,91,[0,'#07384d'],[.35,'#085771'],[.72,'#15738a'],[1,'#0a405f']));
  begin();g.clip(shape(shell));
  fill('M-85 69 Q-32 108 83 42 L90 -19 H-90Z','#0836515c');
  stroke('M40 1 Q66 57 56 141','#0c3d54',5);
  stroke('M44 3 Q70 58 61 135','#4ca2a2',2);
  stroke('M-95 108 Q-19 142 88 105','#102f48',10);
  stroke('M-95 113 Q-7 144 91 110','#308899',4);
  fill('M-68 60 Q-45 70 -19 69 L-24 99 Q-47 108 -71 90Z','#0c435b');
  stroke('M-68 61 Q-45 70 -19 70','#348899',6);
  g.setLineDash([3.8,5.6]);
  stroke('M-67 71 L-67 89 Q-49 102 -29 96 L-26 78 M-85 104 Q-23 128 83 100','#60a1a4',1.6);
  g.setLineDash([]);
  for(let i=0;i<2;i++){
    begin(53+5*i,52+38*i);
    line(-17,1,16,1,'#0c344e',6);dot(0,1,10,'#0e3c54');
    begin(0,-1,-.14);
    ellipse(0,0,11,8,'#c16a33');ellipse(0,-2,10,7,'#ffbd52');
    stroke('M-6 -4L-3 -6','#fff2b5',2.5);
    dot(3,-2,1.6,'#995032');dot(-2,0,1.6,'#995032');
    end();end();
  }
  end();
  end();
}
// Build the wool ribbon along a moving centreline. Sample progressively
// earlier impulses towards the tassels so they follow the shoulder.
function scarfTails(t,m){
  const travel=keys(t,0,1,3.84,1,4.71,0,6,0,6.59,.6,7.32,.6,7.91,0,9,.2,10.56,.52,11.65,.13,14,0,
    35.88,0,36.47,.74,37.51,.73,38.1,0,56.97,0,57.58,.73,58,.75,59,0);
  const q=t*3.12;
  begin(m.x-54,m.y-163);
  function piece(length,width,offset,back){
    const pts=[];
    let x=-13,y=0,a=0;
    const n=29;
    for(let j=0;j<=n;j++){
      const u=j/n;
      const wave=.21*sin(7.4*u-q+offset)+.13*sin(4.6*u-1.53*q+offset);
      const jolt=settling(t-.2*u);
      a=.48-.38*travel+offset+wave-.28*jolt+.07*m.step+.31*sin(6.5*u-.6);
      if(j){x-=length*cos(a)/n;y+=length*sin(a)/n}
      const half=width*(.88+.08*cos(7*u)+.11*u);
      const dx=sin(a)*half,dy=cos(a)*half;
      pts.push({x,y,top:[x-dx,y-dy],bottom:[x+dx,y+dy],a});
    }
    const last=pts[n];
    for(let j=0;j<7;j++){
      const s=j/6;
      const px=mix(last.top[0],last.bottom[0],s),py=mix(last.top[1],last.bottom[1],s);
      const v=a+.23*sin(q+4*s)+.23;
      curve(px,py,px-10*cos(a),py+9*sin(a),px-(16+j%3*2)*cos(v),py+(16+j%3*2)*sin(v),back?'#ac2033':'#d62830',4.1);
    }
    function patch(start,finish,ink){
      const seg=pts.slice(start,finish+1);
      polygon([...seg.flatMap(p=>p.top),...seg.reverse().flatMap(p=>p.bottom)],ink);
    }
    const ink=back?linear(0,0,-80,0,'#711537','#bc2933'):
        linear(0,0,-150,0,'#841932','#cb2133','#ff4832');
    patch(0,n,ink);
    const hem=new Path2D();
    for(let i=0;i<=n;i++)hem.lineTo(...pts[i].bottom);
    stroke(hem,back?'#861f32':'#b72031',2);
    for(let j of [21,24,26])patch(j,j+1,back?'#da6635':j===21?'#ffab47':'#ffe290');
    if(!back){
      begin(pts[14].x,pts[14].y,-pts[14].a);
      fill('M-8 1L0 -10L8 0L0 10Z','#ed6038');dot(0,0,3,'#ffb953');end();
    }
  }
  piece(105,16,.47,true);piece(151,20,0,false);end();
}
function collar(t,m){
  begin(m.x+(m.lean||0)*.45,m.y-162+(m.breathe||0)*.35,m.tilt*.18);
  fill('M-86 -26 Q0 -19 74 -22 Q95 -15 83 9 Q40 36 -60 18 Q-97 11 -86 -26Z',linear(-78,0,89,0,'#a82136','#f14731','#c72c32'));
  stroke('M-76 -3 Q-16 22 76 1','#b42232',7);
  stroke('M-72 5 Q-10 25 68 9','#ff8852',3.6);
  stroke('M36 -7 L41 10 M45 -9 L51 9','#ffca70',4);
  end();
}
function mitten(t,x,y,a,far=false,release=0){
  begin(x,y,a,far?.92:1,far?.92:1);
  const wool='M-30 -22 L-6 -29 Q25 -35 33 -10 Q40 22 9 26 Q-3 30 -30 22Z';
  fill(wool,linear(19,-27,-5,24,far?'#c22b32':'#ff6143','#e0292c','#a81934'));
  stroke('M3 -27 Q23 -29 30 -11','#ff9461',3.6);
  begin(-9,-14,-.49-release*.69);
  ellipse(6,-9,12,19,linear(8,-25,0,1,'#ff5b45','#cf202d'));
  stroke('M-2 -20 Q4 -30 12 -24','#ff9763',2.2);
  end();
  begin(-32,0);
  fill('M-12 -24 Q1 -32 16 -26 L15 27 Q0 32 -12 25Z','#af2434');
  for(let i=0;i<7;i++)line(-9,-20+7*i,11,-20+7*i,'#ec4b3a',3.4);
  stroke('M8 -26 Q12 -6 8 25','#ffd475',4);
  end();
  if(!far){
    begin(5,0,.1);
    for(let i=0;i<3;i++){
      line(-13,0,13,0,'#ffde98',2.6);
      for(const s of [-1,1])stroke(s<0?'M-12 -4L-8 0L-12 4':'M12 -4L8 0L12 4','#ffde98',2);
      g.rotate(PI/3);
    }
    dot(0,0,3,'#fff3bd');end();
  }
  end();
}
function sleeve(t,m,x,y,far=false){
  const sx=m.x+(far?59:10+31*m.lift-56*(m.triumph||0))+(m.lean||0)*.55,sy=m.y-(far?129:117+29*m.lift);
  const dx=x-sx,dy=y-sy,len=Math.hypot(dx,dy);
  // Flex the elbow as the target approaches the shoulder.
  const bend=clamp((196-len)*.48,3,45);
  const pet=far?0:m.touch||0;
  const lift=m.lift*m.grab;
  const ex=sx+.46*dx+dy*bend/(len||1)+pet*24+(far?14:42)*lift;
  const ey=sy+.42*dy+abs(dx)*bend/(len||1)+pet*52+(far?16:38)*lift;
  const angle=Math.atan2(y-ey,x-ex);
  const ax=x-cos(angle)*31,ay=y-sin(angle)*31;
  curve(sx,sy,ex,ey,ax,ay,far?'#0d354b':'#0a3d55',53);
  curve(sx,sy-4,ex,ey-4,ax,ay-4,far?'#12516a':linear(sx,sy+17,sx,sy-55,'#0b5371','#24869b'),46);
  if(!far)curve(sx-8,sy-15,ex-3,ey-17,ax,ay-16,'#63aeb64e',6);
  return angle+.29*lift;
}
function mouse(t,m,b){
  shadow(m.x,FLOOR,115,14,.2);
  shadow(m.x,FLOOR+1,91,8,.19);
  mouseTail(t,m);scarfTails(t,m);legs(t,m);
  const grip=m.grab??1;
  const fx=m.fx??mix(m.x+95,b.x+6,grip);
  const fy=m.fy??mix(m.y-112,b.y+48*b.size,grip);
  const handAngle=sleeve(t,m,fx,fy,true);
  mitten(t,fx,fy,handAngle,true);
  coat(t,m);collar(t,m);
  nibHead(t,m);
  cookie(t,b);
  if(t>45.4&&t<47.46)return;
  forepaw(t,m);
}
function forepaw(t,m){
  const a=sleeve(t,m,m.hx,m.hy);
  mitten(t,m.hx,m.hy,a+(m.wrist||0),false,m.release);
}
