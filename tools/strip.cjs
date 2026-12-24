// Record actual playback with Playwright Core. Open the film once and copy
// the live canvas after it paints each selected pose. No seeks or overlays.
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const root=path.resolve(__dirname,'..');
(async()=>{
  const browser=await chromium.launch({
    executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',
    args:['--autoplay-policy=user-gesture-required']
  });
  try{
    const page=await browser.newPage({viewport:{width:1440,height:810}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.join(root,process.env.PAGE||'index.html')).href);
    await page.evaluate(()=>{
      const source=document.querySelector('canvas');
      const times=[12.32,20.97,25.632,31.37,41.965,57.57];
      const sheet=document.createElement('canvas');
      const w=960,h=540,margin=9;
      sheet.width=w*6+5*margin;sheet.height=h;
      const ctx=sheet.getContext('2d');
      ctx.fillStyle='#091523';ctx.fillRect(0,0,sheet.width,h);
      ctx.imageSmoothingQuality='high';
      const paint=window.film.frame;
      window.captured={sheet,frames:[],count:0};
      window.film.frame=(time,...rest)=>{
        paint(time,...rest);
        const p=window.captured;
        p.count++;
        if(time>=times[p.frames.length]){
          ctx.drawImage(source,p.frames.length*(w+margin),0,w,h);
          p.frames.push(time);
        }
      };
    });
    await page.click('#start');
    await page.waitForFunction(()=>document.querySelector('audio').ended,null,{timeout:85000});
    if(errors.length)throw new Error(errors.join('\n'));
    const result=await page.evaluate(()=>{
      const {frames,sheet,count}=window.captured;
      return {frames,count,image:sheet.toDataURL('image/png').split(',')[1]};
    });
    if(result.frames.length!==6)throw new Error('Missed a frame');
    console.log('Captured at',result.frames.map(t=>t.toFixed(3)).join(', '),'from',result.count,'frames');
    fs.writeFileSync(path.join(root,'six-frames.png'),Buffer.from(result.image,'base64'));
  }finally{
    await browser.close();
  }
})().catch(err=>{console.error(err);process.exitCode=1});
