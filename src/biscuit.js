'use strict';
// Gingerbread with piped icing, five sugar pearls and a red currant.
const pastry=roundStar(82,.535,.155),icing=roundStar(63,.535,.129);
function gingerbread(){
  const rnd=randomSeries(913);
  begin(0,9);fill(pastry,'#812e1e');stroke(pastry,'#752a20',2.6);end();
  for(let i=7;i>0;i-=2){
    begin(0,i);
    fill(pastry,linear(-75,0,75,0,'#a34923','#da772a','#a44523','#c86720','#9d391c'));end();
  }
  fill(pastry,linear(-20,-63,0,69,'#ffce67','#fbac43','#e07e2c'));
  stroke(pastry,'#ee832f',3);
  begin();g.clip(pastry);
  for(let i=0;i<1000;i++){
    const x=rnd()*156-78,y=rnd()*151-82;
    if(i%13===0){
      dot(x+.4,y+1,1.9,'#ffe184cc');
      dot(x,y,1.65,'#ad431aab');
    }else ellipse(x,y,.3+rnd()*1.8,.3+rnd(),i%2?'#ffc86389':'#ad412034',4*rnd());
  }
  stroke(pastry,'#b14d2052',9);
  end();
  begin(0,3);stroke(icing,'#b7531dcc',10);end();
  stroke(icing,'#ffebbe',8.5);
  begin(0,-1.4);stroke(icing,'#fffced',5.4);end();
  for(let i=0;i<5;i++){
    begin(0,-35);
    dot(.5,1.6,5.4,'#c5652c');
    dot(0,0,5.1,'#fff1cc');
    dot(-.7,-1.8,3.5,'#ffffff');
    dot(0,-10.4,1.86,'#ffffe9');
    end();
    g.rotate(TAU/5);
  }
  begin(0,1);
  dot(0,1,19,'#bc531f');
  for(let i=0;i<10;i++){
    dot(0,-15,5,'#fff3cb');dot(0,-17,2.6,'#fffef4');
    g.rotate(TAU/10);
  }
  dot(0,0,14,glow(-3,-5,19,'#ff6341','#da291c','#8a1c21'));
  ellipse(-4,-6,5,2.38,'#ffdb97',-.47);
  dot(3,-8,1.25,'#fff7bf');
  end();
}
// Remove jagged slices from the same biscuit on each peck.
function cutBiscuit(x){
  const p=new Path2D();
  p.moveTo(-94,-94);p.lineTo(x,-94);
  for(let y=-94;y<88;y+=14){
    p.quadraticCurveTo(x-10,y+5,x,y+14);
  }
  p.lineTo(-94,94);p.closePath();
  return p;
}
function cookie(t,b){
  if(b.size<=0)return;
  begin(b.x,b.y,b.a,b.size);
  if(b.cut<78){
    g.clip(cutBiscuit(b.cut));
  }
  layer('pastry',gingerbread,-91,-92,182,182,3.35);
  const glint=pulse(t,12.12,12.47,12.96)+pulse(t,15.17,15.66,16.17)+pulse(t,31.57,32.07,32.71);
  if(glint>.02){
    haze(-6,-7,49,49,'#ffefae48');
    spark(-7,-7,14*glint,'#ffffdc');
    spark(54,-20,8*glint,'#ffffdc');
  }
  end();
}
const morsels=[
  {start:13.01,x:1154,at:20.68,r:7.6},
  {start:13.09,x:1142,at:21,r:6},
  {start:13.16,x:1127,at:21.55,r:6.8},
  {start:13.25,x:1118,at:22.05,r:5.4},
  {start:13.31,x:1113,at:22.37,r:3.5}
];
function crumb(x,y,r,a){
  begin(x,y,a,r/8);
  fill('M-7 -4 L-3 -9 L6 -5 L8 1 L3 7 L-6 6 L-9 0Z','#9f451f');
  fill('M-7 -4 L-3 -9 L5 -6 L6 -1 L-2 2 L-8 0Z','#ef963b');
  dot(1,-4,2,'#ffda77');dot(1,3,1.6,'#e18132');
  end();
}
function crumbs(t){
  if(t<13||t>23)return;
  for(let i=0;i<morsels.length;i++){
    const c=morsels[i];
    const r=t-c.start;
    if(r<0||t>=c.at)continue;
    const d=i%2===0?1:-1;
    const f=norm(r,0,.61),h=norm(r,.61,1.36),j=norm(r,1.36,1.63);
    const x=1001+f*(34-i*2)+h*(c.x-1040+i*2)+5*j;
    const y=255+143*f*f-23*sin(PI*f)+259*h*h-52*sin(PI*h)-16*sin(PI*j);
    if(h>.78)shadow(x,658,c.r*1.63,3,h*.24);
    crumb(x,y,c.r,d*(f*6+h*7+j*2.2));
    crumb(x+d*c.r*1.52,y+1,c.r*.41,j*6);
  }
}
function nibbleDust(t){
  for(const [i,at] of bites.entries()){
    const f=norm(t,at,at+.55);
    if(!f||f>=1)continue;
    const rnd=randomSeries(396+i);
    const originX=[980,981,974,961,948][i],originY=[566,573,573,575,573][i];
    begin();g.globalAlpha*=1-f*f;
    for(let j=0;j<13;j++){
      const a=rnd()*TAU,d=28+73*rnd();
      const x=originX+cos(a)*d*f,y=originY+sin(a)*d*f-28*f+134*f*f;
      crumb(x,min(y,658),1.5+rnd()*3.8,f*TAU*(j%2?-1:1));
    }end();
  }
}
