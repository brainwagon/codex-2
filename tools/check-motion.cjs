// Run from any folder with Node. No browser or dependencies needed.
// Sample every frame on a 60 Hz timeline and check the contact poses.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const sources=['draw','blocking'].map(n=>fs.readFileSync(path.join(__dirname,'../src',n+'.js'),'utf8'));
const ctx={document:{querySelector:()=>({getContext:()=>null})}};
vm.createContext(ctx);
vm.runInContext(sources.join('\n')+'\nthis.api={camera,choreography,footfalls,bites};',ctx);
const {camera,choreography,footfalls,bites}=ctx.api;
for(let frame=0;frame<=64*60;frame++){
  const t=frame/60;
  const [x,y,z]=camera(t),state=choreography(t);
  assert(x-720/z>=-1e-6&&x+720/z<=1440.00001&&y-405/z>=-1e-6&&y+405/z<=810.00001,'outside stage at '+t);
  JSON.stringify(state,(key,value)=>{
    if(typeof value==='number')assert(Number.isFinite(value),key+' at '+t);
    return value;
  });
  const {m,biscuit,bird,tree}=state;
  if(t>13.45&&t<37.42){
    assert.equal(biscuit.x,tree.x);
    assert.equal(biscuit.y+42,tree.y);
    assert.equal(m.grab,0);
  }
  if(t>56.26){
    assert.equal(tree.x,bird.x);
    assert.equal(tree.y,bird.y);
  }
}
for(const mark of footfalls){
  const m=choreography(mark.stop).m;
  const foot=mark.side<0?m.back:m.front;
  assert(Math.abs(foot.x-mark.to)<.00001);
  assert(Math.abs(foot.y-660)<.00001);
}
function contact(t,x,y){
  const {bird:b}=choreography(t);
  const u=-78*b.sx,v=-4*b.sy;
  const tx=b.x+b.size*(b.dx+Math.cos(b.angle)*u-Math.sin(b.angle)*v);
  const ty=b.y+b.size*(b.dy+Math.sin(b.angle)*u+Math.cos(b.angle)*v);
  assert(Math.hypot(x-tx,y-ty)<.01,'missed peck at '+t);
}
[20.68,21,21.55,22.05,22.37].forEach((at,i)=>contact(at,[1154,1142,1127,1118,1113][i],656));
bites.forEach((at,i)=>contact(at,[980,981,974,961,948][i],[566,573,573,575,573][i]));
console.log('Motion OK. Checked 3841 poses, '+footfalls.length+' footfalls and 10 food contacts.');
