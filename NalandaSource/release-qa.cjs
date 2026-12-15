const {_electron}=require("playwright-core"),fs=require("fs"),path=require("path"),os=require("os"),assert=require("node:assert/strict")
const dir=path.resolve("Nalanda Edition")
const out=path.join(__dirname,"evidence");fs.mkdirSync(out,{recursive:true})
const log={errors:[],console:[],failed:[],scenes:[],checks:[]}
const key="scrolls.hampi.preview.1",base={version:1,round:3,scroll:false,quiet:false,mute:true,slow:false},full={...base,stage:"konark",sun:22,scroll:true,rivers:true,roots:true,light:true,strings:true,strength:true}
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"Scrolls-QA-"))
const report=()=>fs.writeFileSync(path.join(out,process.argv.includes("--final")?"release.json":"native.json"),JSON.stringify(log,null,2))
;(async()=>{
 const app=await _electron.launch({executablePath:path.join(dir,"SixLostScrolls.exe"),args:["--user-data-dir="+temp],env:{...process.env,SCROLLS_WINDOWED:"1",SCROLLS_LOCAL_HINTS:"1",SCROLLS_PROOF_OFFLINE:"1"}})
 try{
 const w=await app.firstWindow();w.setDefaultTimeout(10000)
 w.on("pageerror",e=>log.errors.push(e.stack.slice(0,450)))
 w.on("console",m=>{if(m.type()==="error"&&log.console.length<15)log.console.push(m.text().slice(0,240))})
 w.on("requestfailed",r=>{if(log.failed.length<15)log.failed.push(r.url().slice(0,130))})
 const wait=ms=>w.waitForTimeout(ms),press=k=>w.keyboard.press(k),click=a=>w.locator('[data-do="'+a+'"]').first().click(),shot=n=>w.screenshot({path:path.join(out,n+".jpg"),quality:88})
 const pass=n=>{log.checks.push(n);report();console.log(n)}
 await w.addInitScript(k=>{const s=sessionStorage.getItem("test-slot");if(s){sessionStorage.removeItem("test-slot");localStorage.setItem(k,s)}},key)
 const saved=()=>w.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 async function load(data){
  await w.evaluate(([k,s])=>sessionStorage.setItem("test-slot",JSON.stringify(s)),[key,data])
  await w.reload();await click("continue");await wait(1100);console.log(data.stage,(await w.locator("body").innerText()).slice(0,90))
 }
 await w.waitForSelector("body[data-scene]");await wait(600);await press("Escape");await wait(700)
 await w.waitForSelector("[data-do=new]");await shot("title");await click("new");await w.waitForSelector("#storyFilm button");await w.click("#storyFilm button");await wait(1300)
 log.initial=await w.locator("body").innerText();await shot("new")
 assert(await saved());pass("Start new game")
 await load({...base,stage:"pillars"});await click("listen")
 for(const i of [2,0,1])await click("note"+i)
 await click("pause");await click("coach");await w.waitForSelector("#coaching[data-source]:not([data-busy]) p")
 log.chotu=await w.locator("#coaching").innerText();await shot("hint");pass("Hampi wrong sequence and Chotu")
 if(!process.argv.includes("--short")){
 for(const [stage,part,v] of [["dholavira","desert",0],["kerala","kerala",0],["meghalaya","mountain",0],["abhaneri","well",0],["konark","sun",0],["konark","sun",14],["konark","sun",19]]){
 await load({...full,stage,[part]:v})
 if(await w.locator("[data-do=skip]").count()){await click("skip");await wait(450)}
 const name=stage+v;await shot(name);log.scenes.push([name,await w.locator("body").innerText().then(s=>s.slice(0,150))])
 assert.equal((await saved()).stage,stage);pass(name+" checkpoint")
 }
 }
 await load(full);await click("skip");await w.waitForSelector("#skyQuest article button")
 await shot("intro");await press("Enter");await wait(900);await press("ArrowLeft");await press("Space");await wait(260);await shot("jump")
 await press("ArrowDown");await wait(190);await shot("slide")
 await press("Escape");await wait(250)
 const timer=()=>w.locator("#skyQuest").evaluate(root=>root.lastElementChild.style.width)
 const before=await timer();await wait(1200);assert.equal(before,await timer())
 await press("ArrowRight");assert.equal(await w.evaluate(()=>document.activeElement.textContent),"Retry");await press("Enter")
 pass("Post-fight transition, jump, slide, pause and retry")
 const replay=fs.readFileSync(path.join(__dirname,"run-test.cjs"),"utf8").split("const keys={")[1].split("}")[0]
 const script=JSON.parse("{"+replay.replace(/(\d+):/g,'"$1":')+"}")
 const r=await w.evaluate(async plan=>{
  const times=[],start=performance.now(),read=()=>document.querySelector("#skyQuest aside span").innerText
  let pauses=0,last=start,one=false,two=false;const steps=Object.entries(plan);let cursor=0
  const send=code=>{for(const type of ["keydown","keyup"])window.dispatchEvent(new KeyboardEvent(type,{code}))}
  return await new Promise(resolve=>{
   function tick(now){
    times.push(now-last);last=now
    const label=read()
    const prompt=document.querySelector("#skyQuest strong").innerText
    const sec=parseFloat(document.querySelector("#skyQuest").lastElementChild.style.width)*.6
    while(cursor<steps.length&&sec>=Number(steps[cursor][0])*.1){
     const action=steps[cursor++][1];send(action);if(action==="ArrowUp")one=true;if(action==="ArrowDown")two=true
    }
    const modal=document.querySelector("#skyQuest article")
    if(!modal.hidden&&modal.innerText.includes("The clock is paused")&&pauses<8){pauses++;modal.querySelector("button").click()}
    if(!modal.hidden||now-start>115000)return resolve({pauses,times,seconds:(now-start)/1000,one,two,label,text:document.querySelector("#skyQuest article").innerText})
    requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick)
  })
 },script)
 const a=r.times.sort((a,b)=>a-b),n=a.length;delete r.times
 log.perf={...r,frames:n,fps:n/r.seconds,p99:a[Math.floor(n*.99)],max:a[n-1],over50:a.filter(x=>x>50).length};console.log(log.perf);report()
 await shot("end")
 assert(r.text.includes("The Last Library"));assert((await saved()).sky.won);assert((await saved()).sky.perfect);assert.equal((await saved()).sky.books.length,12);await press("Enter");await wait(1450)
 assert.equal((await saved()).sun,16);assert((await saved()).wardrobe.gifts.includes("keeper"));await shot("reunion")
 pass("Timed run, finish, saved rewards, reunion")
 await w.reload();await click("continue");await wait(1200)
 assert.equal((await saved()).wardrobe.equipped,"keeper");assert.equal((await saved()).sun,16)
 pass("Reload keeper and reunion")
 assert.deepEqual(log.errors,[])
 }finally{report();await app.close()}
})().catch(e=>{log.failure=e.stack;report();console.error(e.message);process.exitCode=1})
