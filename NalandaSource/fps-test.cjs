const fs=require("fs")
const harness=fs.readFileSync(__dirname+"/run-test.cjs","utf8")
const keys=harness.split("const keys=")[1].split("\n")[0]
const setup=harness.slice(0,harness.indexOf("await ev(()=>{advance(1)")).replace('content:art.replace(', 'content:art.replace("function draw(){","function draw(){window.state={x,lift,slidePose,keys,leaps,slides,misses,pages};return;").replace(')
eval(setup+`
const result=await ev(()=>{
 const keys=`+keys+`
 const results=[]
 for(const fps of [30,60,120]){
  const key=code=>window.dispatchEvent(new KeyboardEvent("keydown",{code}))
  for(let f=0;f<=fps*60;f++){
   const t=f*10/fps
   if(t===418)key("ArrowUp")
   if(keys[t])key(keys[t])
   advance(1+f*1000/fps)
  }
  results.push([fps,state,save.sky.won])
  document.querySelectorAll("article button")[1].click()
 }
 return results
})
console.log(result)
for(const [fps,s,won] of result)assert(won&&s.keys===6&&s.leaps===6&&s.slides===4&&s.misses===0)
assert.deepEqual(errors,[])
`+harness.slice(harness.indexOf("assert.deepEqual(errors")))
