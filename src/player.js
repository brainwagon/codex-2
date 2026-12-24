'use strict';
(()=>{
  const $=s=>document.getElementById(s);
  const player=$('player'),a=$('track'),start=$('start'),toggle=$('toggle');
  const controls=$('controls'),slider=$('seek'),sound=$('sound'),full=$('fullscreen');
  const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0');
  let frameId,timer,dragging=false;
  function icon(el,on,label,key){
    el.classList.toggle('active',on);
    el.setAttribute('aria-label',label);
    el.title=label+' ('+key+')';
  }
  function wake(){
    player.classList.remove('idle');
    clearTimeout(timer);
    if(!a.paused)timer=setTimeout(()=>{
      if(!dragging&&!controls.matches(':hover'))player.classList.add('idle');
    },1850);
  }
  const isDone=()=>a.ended||(a.paused&&a.currentTime>=63.999);
  function update(){
    player.classList.toggle('ended',isDone());
    icon(toggle,!a.paused,a.paused?'Play':'Pause','Space');
    icon(sound,a.muted,a.muted?'Unmute':'Mute','M');
    icon(full,!!document.fullscreenElement,document.fullscreenElement?'Exit full screen':'Full screen','F');
  }
  function draw(){
    const t=a.ended?64:Math.min(a.currentTime,64);
    window.film.frame(t);
    if(!dragging)slider.value=t;
    slider.style.setProperty('--fill',t*100/64+'%');
    const stamp=clock(t);
    if($('counter').value!==stamp){
      $('counter').value=stamp;
      slider.setAttribute('aria-valuetext',stamp+' of 1:04');
    }
  }
  function loop(){
    draw();
    if(!a.paused)frameId=requestAnimationFrame(loop);
  }
  function reveal(){
    player.classList.remove('cover');
    start.hidden=true;
    $('notice').hidden=true;
  }
  function play(restart=false){
    if(restart||isDone())a.currentTime=0;
    reveal();update();wake();
    a.play().catch(err=>{
      if(err.name==='AbortError')return;
      $('notice').textContent=a.error?'The soundtrack could not load. Please open the complete page.':'Press Play to resume with sound.';
      $('notice').hidden=false;wake();update();
    });
  }
  const playPause=()=>a.paused?play():a.pause();
  start.onclick=playPause;
  canvas.onclick=playPause;
  toggle.onclick=playPause;
  $('replay').onclick=()=>play(true);
  sound.onclick=()=>{a.muted=!a.muted;update();wake()};
  full.hidden=!document.fullscreenEnabled;
  full.onclick=async()=>{
    if(full.hidden)return;
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await player.requestFullscreen();
    }catch{full.hidden=true}
  };
  document.addEventListener('fullscreenchange',()=>{update();wake()});
  slider.onpointerdown=()=>{dragging=true;wake()};
  window.addEventListener('pointerup',()=>{dragging=false;wake()});
  window.addEventListener('pointercancel',()=>{dragging=false;wake()});
  slider.oninput=()=>{reveal();a.currentTime=+slider.value;update();draw();wake()};
  a.onplay=()=>{update();wake();cancelAnimationFrame(frameId);loop()};
  a.onpause=()=>{update();wake();cancelAnimationFrame(frameId);draw()};
  a.onseeked=()=>{update();draw()};
  a.onended=()=>{update();wake();draw()};
  player.addEventListener('pointermove',wake);
  player.addEventListener('pointerdown',wake);
  player.addEventListener('focusin',wake);
  controls.addEventListener('pointerleave',wake);
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.code==='Space'){
      if(e.target.matches('button:focus-visible'))return;
      e.preventDefault();if(!e.repeat)playPause();
    }
    if(e.code==='KeyM')sound.click();
    if(e.code==='KeyR')play(true);
    if(e.code==='KeyF')full.click();
    if(['ArrowLeft','ArrowRight'].includes(e.code)){
      const jump=e.target===slider?1:5;
      e.preventDefault();reveal();a.currentTime=clamp(a.currentTime+(e.code==='ArrowLeft'?-jump:jump),0,64);draw();wake();
    }
  });
  // Render at the display's pixel density, capped at 1080p. Use an exact
  // 16:9 backing store so a resize cannot stretch a circle into an oval.
  function fit(){
    const scale=Math.ceil(canvas.getBoundingClientRect().width*(window.devicePixelRatio||1)/16);
    const units=clamp(scale,40,120);
    if(canvas.width!==16*units){
      canvas.width=16*units;
      canvas.height=9*units;
    }
    if(player.classList.contains('cover'))window.film.poster();
    else draw();
  }
  update();fit();
  new ResizeObserver(fit).observe($('screen'));
})();
