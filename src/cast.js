'use strict';
// Each perch has its own clock. The spruce and the bird share the flex value.
const landings=[53.07,53.49,53.94,54.31,54.83,55.26];
function bounce(t,at){
  return 10*pulse(t,at-.01,at+.085,at+.27)-3*pulse(t,at+.22,at+.37,at+.54)+1.4*pulse(t,at+.48,at+.62,at+.81);
}
function flock(t){
  if(t<51.84)return;
  for(let i=0;i<6;i++){
    const side=i%2?1:-1,row=i>>1;
    const at=landings[i],elapsed=t-at;
    const f=norm(t,at-[1.25,1.19,1.35,1.5,1.4,1.26][i],at);
    if(!f)continue;
    const dist=[84,126,177][row];
    const perchX=940+side*dist,perchY=[411,472,544][row];
    const wiggle=bounce(t,at)*dist/(1+row*.38)/84;
    const wave=pulse(t,56.63+.12*i,56.89+.12*i,57.32+.12*i)
      +pulse(t,59.13+.15*i,59.52+.15*i,60.02+.15*i);
    const tilt=keys(t,at-.6,-.25,at-.22,.01,at,.28,at+.16,-.25,at+.38,.13,at+.58,.01,
      55.56,.11,56.07,.39,56.65,.43,57.29,.01,58.18,.06);
    const angle=tilt+.053*sin(t*4.2+i*3)+wave*.33;
    const fly=f<.98;
    // The birds swoop in from above the edge of the frame. Lower left
    // passes over Nib's hat before settling on the lowest branch.
    const x=perchX+side*(i%2?570:615)*((1-f)**1.61);
    const approach=[-.45,-.49,-.19,-.35,-.17,-.21][i];
    const y=perchY+wiggle-389*(1-f)+sin(TAU*f)*((i%2?83:13)-row*11)
      -sin(PI*f)*(i%2?10:107)+approach*62*sin(PI*f*2);
    const squash=pulse(t,at-.058,at+.097,at+.272);
    const size=([.64,.64,.68,.71,.76,.72][i]+.017*wave)*(.71+.29*f);
    if(!fly)shadow(perchX,perchY+wiggle+2,30,5,.24);
    finch(t,{
      x,y,angle,face:side,size,red:true,fly,spread:0,
      sx:1+squash*.09,sy:1-.27*squash,dy:-59+squash*12+2*sin(5*t+i)-6*wave,
      tail:.2*sin(t*7+3*i)+.32*squash,phase:elapsed*(36+i),
      open:blink(t,[at+.053,at+1.21,56.87+.131*i,58.88+.13*i,61.03+.21*i,62.6-.3*i]),
      joy:1,gap:wave+.8*pulse(t,at+.41,at+.59,at+.71),crest:.23*squash+.1*sin(t*3+i),
      twitch:.09*sin(t*3+i)-.38*wave,
    });
    snowPuff(perchX,perchY,norm(t,at,at+.57),56,170+i,.57);
  }
}
