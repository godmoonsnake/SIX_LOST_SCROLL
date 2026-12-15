const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const w=await browser.newPage({viewport:{width:1366,height:768},offline:true}),errors=[]
  w.setDefaultTimeout(7500)
  w.on('pageerror',e=>errors.push(e.message));w.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
  await w.goto(pathToFileURL(path.join(__dirname,'Review/Watch.html')).href)
  await w.waitForFunction(()=>document.querySelector('video').readyState>=1)
  await w.screenshot({path:'NalandaSource/evidence/review7.jpg'})
  const buttons=w.locator('nav button')
  assert.equal(await buttons.count(),10)
  for(let j=0;j<10;j++){
   await buttons.nth(j).click()
   await w.waitForFunction(()=>{const v=document.querySelector("video");return !v.paused&&v.currentTime>.08&&v.readyState>=2})
   const info=await w.evaluate(()=>{const v=document.querySelector("video");v.pause();return [v.duration,v.videoWidth,v.videoHeight,v.textTracks[0].cues?.length]})
   console.log(j,info)
   assert(Math.abs(info[0]-[19,92,36,7,7,7,7,7,7,14][j])<.1)
   assert.deepEqual(info.slice(1),[1920,1080,j===0?5:j<3?9:0])
  }
  await w.setViewportSize({width:390,height:820})
  assert(await w.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
  console.log("PASS local playback, dimensions, durations, chapter switching, captions and narrow view")
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
