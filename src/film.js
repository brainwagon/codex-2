'use strict';
// Reuse a stationary background on held camera setups. Keep the snow,
// boughs, set dressing and cast independent so they can all move.
const hold=document.createElement('canvas');
let previousLens='',heldLens='';
function scenery(t,cam){
  const key=cam.join('/')+'/'+canvas.width;
  if(key!==previousLens){
    backdrop(t,cam);previousLens=key;return;
  }
  if(heldLens!==key){
    const main=g;
    hold.width=canvas.width;hold.height=canvas.height;
    g=hold.getContext('2d',{alpha:false});
    g.setTransform(main.getTransform());
    g.lineJoin='round';g.lineCap='round';
    backdrop(t,cam);
    g=main;heldLens=key;
  }
  g.save();g.resetTransform();g.drawImage(hold,0,0);g.restore();
}
function shot(t,{greeting=true}={}){
  const cam=camera(t), {m,biscuit,bird,tree}=choreography(t);
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  g.lineJoin='round'; g.lineCap='round';
  begin(W/2,H/2,0,cam[2]);
  g.translate(-cam[0],-cam[1]);
  scenery(t,cam);
  snow(t,false);
  footprints(t);
  spruce(t,tree);
  shedding(t);
  starLight(t,biscuit,bird);
  flock(t);
  crumbs(t);
  mouse(t,m,biscuit);
  if(t>49.95&&t<51.25){
    const q=norm(t,49.95,51.25);
    begin(m.x+94+107*q,449-q*76,-.25,.22+q);
    g.globalAlpha*=sin(q*PI)*.39;
    haze(0,0,46,23,'#fffcf7cc');haze(21,-13,29,25,'#fffcf9cc');end();
  }
  powder(t);
  snowPuff(m.x,FLOOR,norm(t,57.94,58.48),94,258,.51);
  if(t>17.5)finch(t,bird);
  impact(t,bird);
  if(t>45.4&&t<47.46){
    forepaw(t,m);
  }
  nibbleDust(t);
  reflected(t,m,biscuit);
  magic(t);
  snow(t,true);
  end();
  finish(t);
  if(greeting)drawGreeting(t);
}
function poster(){
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  g.lineJoin='round';g.lineCap='round';
  layer('sky',heavens,-50,-60,1540,910,1.2);
  begin(0,123);
  layer('ridge',hills,-15,229,1470,516,1.12);
  layer('town',town,-30,274,1500,457,1.2);
  end();
  rect(0,0,W,H,linear(0,240,0,815,'#0a173600','#17284e33','#0e1e41af'));
  haze(330,404,591,485,'#0d1e4688');
  snow(0,false);
  begin(0,109);
  layer('ledge',rooftop,-9,526,1460,306,1.9);end();
  begin(957,757,-.06,1.57);
  g.translate(-580,-660);
  const {m,biscuit}=choreography(3.99);
  Object.assign(m,{x:580,y:660,tilt:.06,step:0,walk:0,hx:710,hy:525,front:null,back:null,lean:0,gazeY:.92,fx:774,fy:534,look:.17});
  Object.assign(biscuit,{x:762,y:486,a:.21,size:1.21});
  haze(biscuit.x,biscuit.y,160,148,'#ff9b3b87');
  mouse(4,m,biscuit);
  spark(biscuit.x-6,biscuit.y-6,9,'#fffbe1');end();
  snow(0,true);
  finish(-1);
  coverType();
}
window.film={frame:shot,poster};
