const fs=require("fs")
const src=fs.readFileSync(__dirname+"/preview.cjs","utf8")
let init=src.slice(0,src.indexOf('await ev(()=>window.openLibrary')).replace('content:art.replace','content:art.replace("renderer.render(scene,camera)","if(window.show)renderer.render(scene,camera)").replaceAll("frame=requestAnimationFrame(loop)","frame=0").replace("function loop(ms)","window.advance=loop;function loop(ms)").replace')
eval(init+`
await ev(()=>{window.save={mute:true,wardrobe:{equipped:"red"}};return window.openLibrary(save,()=>{},e=>window.closedRun=e,()=>{},()=>{},window.palette)})
await press('Enter')
await ev(()=>{advance(1);for(let t=101;t<=36101;t+=100){window.show=t===36101;advance(t)}})
await w.screenshot({path:'NalandaSource/evidence/pursuit.jpg'})
await ev(()=>{window.show=false;for(let t=36201;t<=60001;t+=100)advance(t);advance(60002)})
console.log(await ev(()=>document.querySelector('article').innerText))
assert(await ev(()=>document.querySelector('article').innerText.includes("The Collector caught up")&&!save.sky.won))
await w.getByText("Retry chase",{exact:true}).click({timeout:1500})
// Three misses leave a small lead. A late clear still loses on time.
await ev(()=>{
 advance(1)
 for(let t=1;t<=601;t++){
  if([391,481,556].includes(t))window.dispatchEvent(new KeyboardEvent("keydown",{code:"ArrowUp"}))
  if([424,456,526,574].includes(t))window.dispatchEvent(new KeyboardEvent("keydown",{code:"ArrowDown"}))
  if(t===505)window.dispatchEvent(new KeyboardEvent("keydown",{code:"ArrowLeft"}))
  advance(1+t*100)
 }
})
console.log(await ev(()=>document.querySelector("article").innerText))
assert(await ev(()=>document.querySelector("article").innerText.includes("library closed")&&!save.sky.won))
await press("Enter")
await ev(()=>{window.sim=t=>{
 const keys={21:"ArrowLeft",55:"ArrowRight",58:"ArrowRight",96:"ArrowLeft",132:"ArrowLeft",155:"ArrowRight",160:"ArrowRight",175:"ArrowLeft",190:"ArrowLeft",215:"ArrowRight",242:"ArrowUp",251:"ArrowRight",268:"ArrowLeft",294:"ArrowUp",322:"ArrowUp",333:"ArrowRight",336:"ArrowRight",345:"ArrowLeft",349:"ArrowLeft",365:"ArrowRight",391:"ArrowUp",403:"ArrowRight",424:"ArrowDown",438:"ArrowLeft",456:"ArrowDown",469:"ArrowLeft",481:"ArrowUp",494:"ArrowRight",509:"ArrowRight",526:"ArrowDown",534:"ArrowLeft",556:"ArrowUp",574:"ArrowDown"}
 if(keys[t])window.dispatchEvent(new KeyboardEvent("keydown",{code:keys[t]}))
 advance(1+t*100)
}})
for(let t=0;t<601;t++){
 await w.evaluate(t=>{window.show=[14,30,241,246,428,584].includes(t);sim(t)},t)
 if([14,30,241,246,428,584].includes(t)){await wait(450);await w.screenshot({path:'NalandaSource/run'+t+'.jpg'})}
}
await ev(()=>advance(60002))
console.log(await ev(()=>[document.querySelector('article').innerText,save.sky]))
assert(await ev(()=>save.sky.won&&save.sky.perfect))
await press("Enter")
assert(await ev(()=>closedRun))
assert.deepEqual(errors,[])
`+src.slice(src.indexOf('}finally{await browser.close()')))
