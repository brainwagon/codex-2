'use strict';
// World space uses 1440 × 810 units. Coordinates stay stable through cuts.
const canvas = document.querySelector('canvas');
let g = canvas.getContext('2d',{alpha:false});
const W=1440,H=810, FLOOR=660, PI=Math.PI, TAU=2*PI;
const {sin,cos,sqrt,abs,round,min,max,pow}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const norm=(x,a,b)=>clamp((x-a)/(b-a));
const ease=t=>t*t*(3-2*t);
const ramp=(x,a,b)=>ease(norm(x,a,b));
const pulse=(x,a,b,c)=>ramp(x,a,b)*(1-ramp(x,b,c));
function keys(t,...points) {
  for(let i=2;i<points.length;i+=2){
    if(t<=points[i])return mix(points[i-1],points[i+1],ramp(t,points[i-2],points[i]));
  }
  return points[points.length-1];
}
function randomSeries(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
function begin(x=0,y=0,a=0,sx=1,sy=sx){
  g.save();g.translate(x,y);
  if(a)g.rotate(a);
  if(sx!==1||sy!==1)g.scale(sx,sy);
}
function end(){g.restore()}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function ellipse(x,y,rx,ry,c,tilt=0){
  g.beginPath();g.ellipse(x,y,rx,ry,tilt,0,TAU);g.fillStyle=c;g.fill();
}
const dot=(x,y,r,c)=>ellipse(x,y,r,r,c);
function stops(grad,colors){
  colors.forEach((c,i)=>Array.isArray(c)?grad.addColorStop(c[0],c[1]):grad.addColorStop(i/(colors.length-1),c));
  return grad;
}
const linear=(x1,y1,x2,y2,...colors)=>stops(g.createLinearGradient(x1,y1,x2,y2),colors);
const glow=(x,y,r,...colors)=>stops(g.createRadialGradient(x,y,0,x,y,r),colors);
const shapes=new Map();
function shape(d){
  if(typeof d!=='string')return d;
  if(!shapes.has(d))shapes.set(d,new Path2D(d));
  return shapes.get(d);
}
function fill(d,c){g.fillStyle=c;g.fill(shape(d))}
function stroke(d,c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke(shape(d))}
function line(x,y,x2,y2,c,w){
  g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function curve(x,y,cx,cy,x2,y2,c,w){
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,x2,y2);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function spark(x,y,r,c){
  begin(x,y,0,r/10);
  fill('M0 -13 Q1 -1 9 0 Q1 1 0 13 Q-1 1 -9 0 Q-1 -1 0 -13Z',c);
  end();
}
function roundStar(r,inside=.53,soft=.1){
  const p=new Path2D();
  const pts=Array.from({length:10},(_,i)=>{
    const a=i*PI/5,rad=r*(i%2?inside:1);
    return [sin(a)*rad,-cos(a)*rad];
  });
  const btw=(i,j,f)=>[0,1].map(k=>mix(pts[i%10][k],pts[j%10][k],f));
  p.moveTo(...btw(0,9,soft));
  for(let i=0;i<10;i++){
    p.quadraticCurveTo(...pts[i],...btw(i,i+1,soft));p.lineTo(...btw(i,i+1,1-soft));
  }
  p.closePath();return p;
}

// Cache layers in world coordinates. Keep the distant textures a little soft.
const layers=new Map();
function layer(key,paint,x=0,y=0,w=W,h=H,res=1.5){
  let saved=layers.get(key);
  if(!saved){
    saved=document.createElement('canvas');
    saved.width=Math.ceil(w*res);saved.height=Math.ceil(h*res);
    const main=g;g=saved.getContext('2d');
    g.scale(res,res);g.translate(-x,-y);g.lineJoin='round';g.lineCap='round';
    paint();g=main;layers.set(key,saved);
  }
  g.drawImage(saved,x,y,w,h);
}
function cubic(x,y,a,b,c,d,tx,ty,ink,w){
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,c,d,tx,ty);
  g.strokeStyle=ink;g.lineWidth=w;g.stroke();
}
function polygon(coords,c){
  g.beginPath();g.moveTo(coords[0],coords[1]);
  for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);
  g.closePath();g.fillStyle=c;g.fill();
}
function haze(x,y,rx,ry,color){
  begin(x,y,0,rx,ry);dot(0,0,1,glow(0,0,1,color,color.slice(0,7)+'00'));end();
}
