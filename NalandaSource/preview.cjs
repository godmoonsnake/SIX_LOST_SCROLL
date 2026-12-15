const fs=require("fs"),{chromium}=require("playwright-core"),assert=require("node:assert/strict")
const b=fs.readFileSync("Nalanda Edition/resources/app.asar"),start=b.readUInt32LE(4)+8,tree=JSON.parse(b.toString("utf8",16,16+b.readUInt32LE(12)))
function read(k){const v=k.split('/').reduce((d,p)=>d.files[p],tree.files.dist);return b.subarray(start+Number(v.offset),start+Number(v.offset)+v.size)}
const html=read('index.html').toString()
const [art,game]=html.split('<script type="module">').slice(1).map(x=>x.split('</script>')[0])
assert(!html.includes('window.quest='))
;(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.SCROLLS_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']})
try{
const w=await browser.newPage({viewport:{width:960,height:540}})
const errors=[]
w.on('pageerror',e=>{console.log(e.stack.slice(0,440));errors.push(e.message)})
w.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,400))})
await w.route("**/*",r=>{
 const url=new URL(r.request().url())
 if(url.hostname!=="preview.test")return r.abort()
 if(url.pathname==="/")return r.fulfill({body:html.split('<script type="module">')[0]+'</head><body></body>',contentType:"text/html"})
 if(!url.pathname.startsWith('/assets/'))return r.abort()
 return r.fulfill({body:read(url.pathname.slice(1)),contentType:url.pathname.endsWith('png')?'image/png':'image/webp'})
})
await w.goto("https://preview.test/")
const wc=game.slice(game.indexOf('const cm={meeralane'),game.indexOf('class vm'))
const wardrobe=game.slice(game.indexOf('const Oi=['),game.indexOf('const Dl=C=>')).replace('const Oi=','const Oi=')
await w.addScriptTag({type:'module',content:art.replace("walk(0);challenges","window.quest={pos,chotu,spawn,interact,walk,challenges,nodes,get room(){return room},get stage(){return stage},get p(){return p}};walk(0);challenges")})
await w.waitForFunction(()=>window.openLibrary!==undefined,null,{timeout:4000})
await w.addScriptTag({content:'(()=>{'+wardrobe+wc+';const Oa=k=>k.endsWith("-lane");window.palette=wc})()'})
const ev=fn=>w.evaluate(fn),press=k=>w.keyboard.press(k),wait=t=>w.waitForTimeout(t)
await ev(()=>window.openLibrary({mute:true,wardrobe:{equipped:"red"}},()=>{},()=>{},()=>{},()=>{},window.palette))
await press('Enter');await wait(850)
async function snap(k){await w.screenshot({path:"NalandaSource/"+k+".jpg",quality:92})}
await snap("painted")
assert.deepEqual(errors,[])
}finally{await browser.close()}
})().catch(e=>{console.log(e.stack.slice(0,700));process.exitCode=1})
