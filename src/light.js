'use strict';
// The reflected light changes with the fate of the star. Keep the air cool
// until the little gold bird opens its wings.
function starLight(t,b,bird){
  const sugar=ramp(t,11.44,12.25)*(1-ramp(t,38.66,39.67));
  const flare=pulse(t,12.02,12.47,13.97);
  const dawn=ramp(t,56.39,56.88);
  const burst=pulse(t,56.39,56.75,57.86);
  if(sugar>0){
    begin(b.x,b.y);
    g.globalAlpha*=sugar*(.66+.34*flare);
    haze(0,2,167,167,'#ffa12183');
    haze(-2,4,114,114,'#ffe84b88');
    end();
  }
  if(dawn<=0)return;
  const x=bird.x,y=bird.y-69;
  begin(x,y);
  g.globalAlpha*=dawn;
  haze(0,30,384,375,'#ff985838');
  haze(0,4,212+burst*85,212+burst*85,'#ffba4d60');
  haze(0,0,154,154,'#fff19a93');
  // Tapered rays behind the five points, like the foil on a printed card.
  for(let i=0;i<20;i++){
    const a=TAU*i/20;
    const r=(i%4===0?162:114+19*sin(i))* (1+.12*sin(3*t+i)+.33*burst);
    begin(0,0,a);
    fill('M-9 -53 L0 -157 L9 -53Z',linear(0,-155,0,-60,'#fff4b200','#fff3aa4c'));
    if(i%2===1)line(0,-80,0,-r,'#fff2b982',1.8);
    else spark(0,-r,3+2.5*sin(3*t+i),'#fff9ae');
    end();
  }
  end();
}
function magic(t){
  if(t<56.39)return;
  const f=ramp(t,56.39,57.15);
  const rnd=randomSeries(1603);
  for(let i=0;i<46;i++){
    const at=56.38+.69*rnd(),q=norm(t,at,at+1.2+.85*rnd());
    const a=rnd()*TAU,sz=rnd()*7+2,radius=91+(89+155*rnd())*(1-(1-q)**1.7);
    if(q===0||q===1)continue;
    const x=940+cos(a)*radius,y=239+sin(a)*radius+q*q*162;
    begin(x,y,q*.56);g.globalAlpha*=sin(q*PI);
    if(i%2) spark(0,0,sz,'#fff3ad');
    else dot(0,0,sz*.5,'#fff6ba');end();
  }
  // Warm touches light the tips one pair at a time, below the birds.
  for(let tier=0;tier<3;tier++){
    const half=[65,111,206][tier];
    const start=56.79+.31*tier;
    const y=440+70*tier;
    const sideCount=[1,2,4][tier];
    for(let j=-sideCount;j<=sideCount;j++){
      const u=j/sideCount;
      const on=ramp(t,start+abs(u)*.18,start+.44+abs(u)*.22);
      if(!on)continue;
      const v=.5+.5*sin(t*3.8+j+tier*4);
      begin(940+u*half,y-8*u*u+3*cos(j*4));
      g.globalAlpha*=on;
      haze(0,0,30,31,'#ffa324bc');
      haze(0,0,15,15,'#ffb62be1');
      dot(0,0,4.4+v,'#fff3a1');
      spark(0,0,6+v*4.2,'#fffdd3');end();
    }
  }
  if(f>0){
    const bright=pulse(t,56.44,56.72,57.54);
    begin();
    g.globalAlpha*=f*(.55+bright*.36);
    haze(938,232,301,301,'#ffdc652c');
    haze(873,654,434,87,'#ffab468c');
    end();
  }
}
function reflected(t,m,b){
  const golden=ramp(t,56.39,57.39);
  const firelight=1-ramp(t,0,2.9);
  if(firelight>0){
    begin();g.globalAlpha=firelight;
    haze(144,436,218,353,'#ff923d45');end();
  }
  if(b.size>0){
    const lit=.36+.31*pulse(t,12.06,12.46,13.59)+.32*pulse(t,40.15,42.61,43.91);
    begin(b.x,b.y);
    g.globalAlpha*=lit;
    haze(0,0,132,132,'#ffbe362d');
    end();
  }
  if(golden){
    begin(m.x,m.y-263);
    g.globalAlpha*=golden;
    haze(131,-66,204,215,'#ffb03841');
    haze(36,61,112,108,'#ff8e3d28');
    end();
  }
}
function edge(){
  rect(0,0,W,H,glow(W*.51,H*.48,W*.618,[0,'#13245100'],[.53,'#11224700'],[.84,'#060f3023'],[1,'#07062266']));
}
// A fixed paper tooth, intentionally still. Noise is generated in Canvas.
let grain;
function finish(t){
  if(!grain){
    const tile=document.createElement('canvas');
    tile.width=tile.height=311;
    const c=tile.getContext('2d');
    const sheet=c.createImageData(311,311);
    const rnd=randomSeries(14231);
    for(let i=0;i<sheet.data.length;i+=4){
      const n=rnd()+rnd()+rnd()-1.5;
      const tone=n>0?255:6;
      sheet.data[i]=tone;
      sheet.data[i+1]=tone;
      sheet.data[i+2]=n>0?233:32;
      sheet.data[i+3]=abs(n)*16;
    }
    c.putImageData(sheet,0,0);
    grain=g.createPattern(tile,'repeat');
  }
  layer('corners',edge,0,0,W,H,.56);
  if(t>=0){
    const hush=ramp(t,24.92,28.6)-ramp(t,34.38,37.2);
    if(hush)rect(0,0,W,H,'rgba(28,56,131,'+.078*hush+')');
  }
  // Sample the grain at device pixels instead of zooming it with the camera.
  begin();g.resetTransform();rect(0,0,canvas.width,canvas.height,grain);end();
}
