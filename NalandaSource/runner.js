window.openLibrary=async function(save,commit,close,sfx,stamp,costume){
 if(document.getElementById("skyQuest"))return
 const root=document.createElement("div")
 root.id="skyQuest"
 root.innerHTML=`<style>
 #skyQuest{position:fixed;inset:0;z-index:100000;background:#102033;color:#fff4d3;font:600 clamp(13px,1.25vw,21px)/1.4 "Segoe UI",sans-serif;isolation:isolate;overflow:hidden;user-select:none}
 #skyQuest canvas{position:absolute;width:100%;height:100%;inset:0;max-width:none;max-height:none;display:block;touch-action:none}
 #skyQuest section{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#101729bb,transparent 24%,transparent 72%,#101729ef);padding:2.6vh 3vw}
 #skyQuest h1{font:bold 1.85em Georgia;margin:.15em 0}
 #skyQuest small{color:#ffda87;letter-spacing:.18em;font-weight:bold}
 #skyQuest aside{position:absolute;right:3vw;top:3vh;text-align:right}
 #skyQuest footer{position:absolute;bottom:2.6vh;width:94%;text-align:center}
 #skyQuest strong{display:inline-block;background:#08272beb;border:1px solid #f7cb7c88;padding:.5em 1.2em;border-radius:6px;margin-bottom:.55em;color:#ffe09a}
 #skyQuest article{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(580px,86vw);background:#08272bf7;padding:2em;border:1px solid #d7a95b;border-radius:12px;text-align:center;box-shadow:0 0 0 100vw #07172a99;white-space:pre-line;max-height:95vh;overflow:auto}
 #skyQuest button{pointer-events:auto;font:inherit;color:#ffdc95;background:#112734;border:1px solid #ffc87588;border-radius:5px;padding:.48em .85em;margin:.4em;cursor:pointer}
 #skyQuest article button:focus-visible{outline:3px solid white;outline-offset:3px}
 #skyQuest .pursuit{display:flex;align-items:center;gap:.65em;background:#141828ef;border:1px solid #ffbf6877;position:absolute;left:3vw;top:14vh;padding:.5em .9em .5em 0;border-radius:8px;font-size:.91em}
 #skyQuest .pursuit img{height:4.25em;width:5.5em;object-fit:cover;object-position:20% 20%;transform:scaleX(-1)}
 #skyQuest .pursuit div{min-width:12em}
 #skyQuest .pursuit b{color:#ffc172;font-variant-numeric:tabular-nums}
 #skyQuest .pursuit i{display:block;height:5px;background:#594045;margin:.33em 0}
 #skyQuest .pursuit em{display:block;background:#73efca;height:100%}
 #skyQuest .danger{border-color:#ff7048;box-shadow:0 0 20px #ff553464}
 #skyQuest .danger em{background:#ff744d}
 #skyQuest .pursuit[hidden]{display:none}
 #skyQuest button:first-of-type{background:#ffd689;color:#172431}
 </style><section><small>NALANDA　 /　 THE LAST LIBRARY</small><h1></h1><aside></aside><footer></footer></section><article hidden></article>`
 const find=x=>root.querySelector(x),panel=find("article")
 let renderer
 try{renderer=new WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"})}
 catch{alert("The library needs WebGL 2. Enable hardware acceleration and reopen the game.");return}
 document.body.append(root);root.prepend(renderer.domElement)
 const scene=new Scene(),camera=new PerspectiveCamera(53,1,.08,145),events=new AbortController()
 const on=(obj,key,fn)=>obj.addEventListener(key,fn,{capture:true,signal:events.signal})
 function size(){let w=innerWidth,h=innerHeight;renderer.setPixelRatio(Math.min(1.4,1600/w));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 on(window,"resize",size);size()
 LOAD_ART
 const p=save.sky??={seals:0,books:[],doors:[],won:false,perfect:false}
// Painted layers and frame atlases come directly from this game's ASAR.
const sky=document.createElement("div")
sky.style.cssText="position:absolute;inset:0;background:#081b22;overflow:hidden;z-index:-2"
root.prepend(sky)
renderer.setClearColor(0,0)
const backgrounds=["nalanda","corridor","vault"]
const skies={}
for(const key of new Set(backgrounds)){
 const el=assets[key].cloneNode()
 el.style.cssText="position:absolute;left:-4%;width:108%;top:-7%;height:84%;object-fit:fill;opacity:0;transition:opacity .55s"
 sky.append(el);skies[key]=el
}
const textures=new Map(),sprites=[],paths=[],decor=[],glints=[]
const gold=0xffd479,teal=0x8ffff0
function atlas(k){
 if(textures.has(k))return textures.get(k)
 let info=frames[k],img=assets[info?.file||k]
 const c=document.createElement("canvas"),ctx=c.getContext("2d")
 let rect=info?Object.values(info.frame):[0,0,img.width,img.height]
 let [x,y,w,h]=rect
 c.width=w;c.height=h;ctx.drawImage(img,x,y,w,h,0,0,w,h)
 const map=new CanvasTexture(c);map.colorSpace=SRGBColorSpace
 map.userData.aspect=w/h;textures.set(k,map);return map
}
function setFrame(o,k,h,flip=false,width){
 const map=atlas(k)
 if(o.material.map!==map)o.material.map=map
 o.scale.set((flip?-1:1)*(width||h*map.userData.aspect),h,1)
}
function paint(k,x,y,z,h,width){
 const o=new Sprite(new SpriteMaterial({map:atlas(k),transparent:true,depthWrite:false,alphaTest:.02}))
 o.center.set(.5,0);o.position.set(x,y,z);setFrame(o,k,h,false,width)
 sprites.push(o);scene.add(o);return o
}
function flat(map,x,y,z,w,d){
 let o=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map,transparent:true,depthWrite:false,side:DoubleSide}))
 o.rotation.x=-pi/2;o.position.set(x,y,z);o.scale.set(w,d,1);scene.add(o);return o
}
function radial(name,color,stops){
 const c=document.createElement("canvas");c.width=c.height=256
 const g=c.getContext("2d"),r=g.createRadialGradient(128,128,0,128,128,128)
 stops.forEach(([x,a])=>r.addColorStop(x,"rgba("+color+","+a+")"))
 g.fillStyle=r;g.fillRect(0,0,256,256)
 const m=new CanvasTexture(c);m.colorSpace=SRGBColorSpace;m.userData.aspect=1;textures.set(name,m)
}
radial("shade","7,13,24",[[0,.8],[.65,.5],[1,0]])
radial("shine","255,206,88",[[0,.82],[.38,.35],[1,0]])
radial("circle","255,255,255",[[0,.04],[.78,.22],[.87,1],[.92,.8],[1,0]])
function halo(x,y,z,w){
 const o=paint("shine",x,y,z,w);o.center.y=.5;o.material.blending=AdditiveBlending;glints.push(o);return o
}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),pi=Math.PI
const sections=["Moonlit Causeway","Keeper’s Arcade","The Last Library"]
const length=60,spacing=2.66
const distance=t=>9*t+.032*t*t
const lanes=["Left","Centre","Right"]
const track=atlas("laneground")
track.wrapT=MirroredRepeatWrapping;track.repeat.set(1,5)
const path=flat(track,0,0,-19,10.6,54)
path.renderOrder=-20
const canvasHeight={value:1}
path.material.onBeforeCompile=shader=>{
 shader.uniforms.runHeight=canvasHeight
 shader.fragmentShader="uniform float runHeight;\n"+shader.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a *= 1.0-smoothstep(.58,.64,gl_FragCoord.y/runHeight);\n#include <opaque_fragment>")
}
const sides=track.clone();sides.wrapS=MirroredRepeatWrapping;sides.repeat.set(6,5);sides.needsUpdate=true
const base=flat(sides,0,-.06,-19,63.6,54)
base.renderOrder=-21;base.material.onBeforeCompile=path.material.onBeforeCompile;base.material.color.set(0x68625d)
const guides=[]
for(const x of [-4.24,-1.33,1.33,4.24]){
 const strip=flat(atlas("shine"),x,.025,-17,Math.abs(x)>2?.23:.085,52)
 strip.material.opacity=.81;strip.renderOrder=-12
}
for(let i=0;i<10;i++)for(const side of [-1,1]){
 const pillar=paint("column",side*5.15,0,0,5.4)
 const plant=paint(i%2?"bush":"banana",side*5,0,0,1.64)
 const lamp=halo(side*5.14,3.62,0,1.5)
 const edge=flat(atlas("beam"),side*4.52,.04,0,.41,6.04)
 edge.renderOrder=-10
 guides.push({pillar,plant,lamp,edge,i})
}
const bird=paint("up",1.12,2.31,-.4,.77)
const shadow=flat(atlas("shade"),0,.05,0,1.96,1.19)
const glow=halo(0,1.18,-.25,3.4)
const count=(save.stamps||[]).filter(k=>k!=="5/wing").length
const tier=Math.min(3,Math.floor(count/18)),trail=[]
for(let i=0;i<tier*4;i++){
 const mote=halo(0,0,0,.25);mote.material.color.set([0,0xffa164,0x79ffda,0xffe46a][tier]);trail.push(mote)
}
const chase=document.createElement("div")
chase.className="pursuit";chase.hidden=true
chase.innerHTML="<div>THE COLLECTOR<i><em></em></i><b></b></div>"
const rival=assets.collectorrecoil.cloneNode();chase.prepend(rival);find("section").append(chase)
const gapBar=chase.querySelector("em"),clockLabel=chase.querySelector("b")
const deadline=64+(save.slow?4:0)
let lead=100,penalty=0,gateTime=0
function caught(){
 mode="caught";swipe=null;sound("door")
 dialog("The Collector caught up",lead<=0?"Too many impacts. Change lanes before you reach a boulder.":"The library closed. Each collision costs time. Open the gate before the clock runs out.",[["Retry chase",startRun],["Journal Lane",()=>exitRun(false)]])
}
function chaseHud(){
 const left=Math.max(0,deadline-time-penalty-gateTime)
 chase.hidden=mode!=="run"&&mode!=="gate"
 if(chase.hidden)return
 const tight=lead<40||left<5
 chase.classList.toggle("danger",tight)
 const art=tight?assets.collectorrush:assets.collectorrecoil
 if(rival.src!==art.src)rival.src=art.src
 const label=Math.ceil(left)+"s left　·　"+Math.round(lead)+"% lead"
 if(clockLabel.textContent!==label)clockLabel.textContent=label
 gapBar.style.width=lead+"%"
 if(!save.quiet)rival.style.transform="scaleX(-1) translateY("+Math.sin(time*9)*2+"px) scale("+(1+(100-lead)*.0017)+")"
}
STRIDE_CODE
PURSUIT_CODE
const goal=paint("gatehub",0,0,-50,8.3)
const rows=[]
let pageCount=0,keyCount=0
function row(t,type,lane=0){
 const id=type==="key"?keyCount++:type==="page"?pageCount++:-1
 const key={key:"key",page:"scroll",jump:"debris",slide:"vine",dodge:"boulder"}[type]
 const group=[]
 if(type==="jump"||type==="slide"){
  for(let j=-1;j<=1;j++)group.push(paint(key,j*2.93,type==="jump"?0:1.14,-50,type==="jump"?1.14:2.38,3.08))
  if(type==="slide")group.push(paint("beam",0,3.12,-50,.64,9.25))
 }else{
  const x=lane*spacing
  group.push(paint(key,x,type==="dodge"?0:.65,-50,type==="key"?1.57:type==="page"?.88:2.25))
  if(type!=="dodge")group.push(halo(x,1.26,-50,2.28))
 }
 const mark=flat(atlas("shade"),lane*spacing,.04,-50,group.length>=3?9:2.5,1.33)
 rows.push({t,type,lane,id,group,mark,at:distance(t),used:false})
}
for(const [t,l] of [[2,0],[5,-1],[9,1],[13,0],[17,1],[21,-1],[26,1],[31,0],[36,-1],[41,1],[47,-1],[54,0]])row(t,"page",l)
for(const [t,l] of [[3.6,-1],[7,1],[15,-1],[23,0],[34,1],[50,0]])row(t,"key",l)
for(const [t,l] of [[10.8,1],[18.7,1],[28.4,1],[38,-1],[45,1],[52,0]])row(t,"dodge",l)
for(const t of [24.6,29.8,32.6,39.5,48.5,56])row(t,"jump")
for(const t of [42.8,46,53,57.8])row(t,"slide")
rows.sort((a,b)=>a.t-b.t)
let time=0,prev=0,frame,mode="intro",lane=0,x=0,slide=-2,stumble=-2
let keys=0,leaps=0,slides=0,pages=0,misses=0,streak=0,feedback="",until=0,flash=0,swipe,done=false
let section=-1,previousText="",nextGoal=null
const progress=document.createElement("div")
progress.style.cssText="position:absolute;top:0;left:0;height:5px;background:linear-gradient(90deg,#e7a849,#ffea93);box-shadow:0 0 12px #fc8;pointer-events:none"
root.append(progress)
const sound=(k="ui")=>{if(!save.mute)sfx(k,.38)}
function message(s,d=.84){feedback=s;until=time+d}
function dialog(title,copy,actions){
 panel.hidden=false;panel.replaceChildren()
 const h=document.createElement("h1"),body=document.createElement("p")
 h.textContent=title;body.textContent=copy;panel.append(h,body)
 for(const [name,fn] of actions){
  const b=document.createElement("button");b.textContent=name
  b.onclick=()=>{panel.hidden=true;fn()};panel.append(b)
 }
 panel.querySelector("button")?.focus({preventScroll:true})
}
function exitRun(ending){
 if(done)return
 done=true;events.abort();cancelAnimationFrame(frame)
 scene.traverse(o=>{if(o.isMesh)o.geometry.dispose();o.material?.dispose()})
 for(const t of textures.values())t.dispose()
 sides.dispose();renderer.dispose();renderer.forceContextLoss();root.remove();commit();close(ending)
}
function startRun(){
 lead=100;penalty=gateTime=0
 time=lane=x=keys=leaps=slides=pages=misses=streak=until=flash=0
 resetStride();slide=stumble=-2;mode="run";prev=0;section=-1
 for(const r of rows)r.used=false
 message("Follow the golden keys",1.7)
}
function pause(){
 const previous=mode
 swipe=null;mode="pause";dialog("The road to Nalanda","The clock is paused.\n\n← →  Change lane     ↑  Jump     ↓  Slide\nSwitch lanes in the air. Press ↓ during a jump to drop into a slide. You can also swipe.",[["Resume",()=>{mode="run";prev=0;if(previous==="gate")gate()}],["Retry",startRun],["Journal Lane",()=>exitRun(false)]])
}
function finish(){
 mode="finished"
 p.won=true;p.seals=6;p.perfect||=!misses&&keys===6;p.bestPages=Math.max(p.bestPages||0,pages)
 p.libraryReady=true;save.finished=true;save.wardrobe.equipped="keeper";stamp("wing");commit();sound("reward")
 const extra=[!misses&&keys===6?"Flawless run  ✦  Eclipse outfit":"",p.books.length===12?"Golden Chotu":"",p.doors.length===6?"Dadu’s diary":""].filter(Boolean)
 const grade=misses===0&&keys===6&&pages===12?"S · Perfect archive":misses===0?"A · Untouched":misses<=2?"B · Quick feet":"C · Escaped"
 dialog("The Last Library","The doors close behind Meera. The keepers stop the Collector outside. Dadu is waiting.\n\n"+grade+"　·　Best pages "+p.bestPages+" / 12\nKeeper of Dawn outfit equipped  •  Starweave scarf earned\n"+pages+" / 12 pages   ·   "+misses+" stumbles"+(extra.length?"\n"+extra.join("   ·   "):""),[["Reunite with Dadu",()=>exitRun(true)],...(p.doors.length===6?[["Dadu’s diary",diary]]:[]),["Run again",startRun]])
}
function diary(){
 dialog("Dadu’s diary","I used to count the locks on the library doors. Six locks meant the scrolls were safe. Or so I thought.\n\nToday I heard six keys turn, one after the other. Then I heard your footsteps, Meera. I have never been so glad to be wrong.\n\nTomorrow, let’s open the library to everyone.",[["Reunite with Dadu",()=>exitRun(true)],["Run again",startRun]])
}
function gate(){
 const missing=!keys?["right","Turn the key","→  Turn"]:!leaps?["jump","Cross the threshold","↑  Jump"]:!slides?["slide","Slip beneath the final arch","↓  Slide"]:null
 if(!missing)return finish()
 mode="gate";nextGoal=missing[0]
 dialog("One last step",missing[1]+" to open the library.",[[missing[2],()=>input(nextGoal)]])
}
function input(k){
 if(mode==="gate"){
  if(k==="pause")return pause()
  if(k!==nextGoal)return
  panel.hidden=true
  if(k==="right")keys++;else if(k==="jump")leaps++;else slides++
  sound("door");gate();return
 }
 if(mode!=="run")return
 if(k==="pause")return pause()
 if(k==="left"||k==="right"){
  const n=clamp(lane+(k==="left"?-1:1),-1,1)
  lane=n
 }else if(k==="jump")leap()
 else if(k==="slide")duck()
}
on(window,"keydown",e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 e.preventDefault();e.stopImmediatePropagation()
 if(e.repeat)return
 const k=({ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"jump",KeyW:"jump",ArrowUp:"jump",ArrowDown:"slide",KeyS:"slide",Escape:"pause"})[e.code]
 if(mode==="gate"&&(k===nextGoal||k==="pause"))return input(k)
 if(!panel.hidden){
  const buttons=[...panel.querySelectorAll("button")]
  if(!buttons.length)return
  const index=Math.max(0,buttons.indexOf(document.activeElement))
  if(["Enter","Space","KeyE"].includes(e.code))buttons[index].click()
  else if(e.code==="Escape"&&mode==="pause")buttons[0].click()
  else if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp","Tab"].includes(e.code)){
   const delta=["ArrowLeft","ArrowUp"].includes(e.code)||e.shiftKey?-1:1
   buttons[(index+delta+buttons.length)%buttons.length].focus()
  }
  return
 }
 if(k)input(k)
})
on(window,"keyup",e=>e.stopImmediatePropagation())
on(window,"blur",e=>{if(e.target===window&&(mode==="run"||mode==="gate"))pause()})
on(renderer.domElement,"pointerdown",e=>{swipe=[e.clientX,e.clientY];renderer.domElement.setPointerCapture(e.pointerId)})
function swipeMove(e){
 if(!swipe)return
 const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1]
 if(Math.max(Math.abs(dx),Math.abs(dy))<19)return
 swipe=null;input(Math.abs(dx)>Math.abs(dy)?dx>0?"right":"left":dy>0?"slide":"jump")
}
on(renderer.domElement,"pointermove",swipeMove)
on(renderer.domElement,"pointerup",e=>{swipeMove(e);swipe=null})
on(renderer.domElement,"pointercancel",()=>{swipe=null})
const pauseBtn=document.createElement("button");pauseBtn.textContent="Pause  Ⅱ";pauseBtn.onclick=()=>input("pause")
find("aside").append(pauseBtn)
const tally=document.createElement("span");find("aside").prepend(tally)
function award(r){
 r.used=true
 const aligned=Math.abs(x-r.lane*spacing)<1.26
 if(r.type==="page"||r.type==="key"){
  if(!aligned){if(r.type==="key")message("Key missed  ·  Keep running");return}
  const key=r.type==="key",set=key?p.doors:p.books
  if(!set.includes(r.id)){set.push(r.id);commit()}
  if(key){keys++;message("Key recovered")}else pages++
  sound();flash=time+.31;return
 }
 if(r.type==="jump"&&lift>.52)leaps++
 else if(r.type==="slide"&&slidePose>.48&&lift<.28)slides++
 else if(r.type!=="dodge"||aligned){
  lead=Math.max(0,lead-(save.slow?16:26));penalty+=save.slow?1:1.5
  misses++;streak=0;stumble=time;sound("door");message("Stumble · He’s gaining!",.8)
  if(!lead)caught()
  return
 }
 streak++;sound()
 message(streak>1?"Clear streak   × "+streak:"Clear!",.48)
}
function draw(){
 const z=distance(time),part=Math.min(2,Math.floor(time/20))
 if(section!==part){
  section=part
  for(const [k,el] of Object.entries(skies))el.style.opacity=k===backgrounds[section]?"1":"0"
  find("h1").textContent=sections[section]
 }
 canvasHeight.value=renderer.domElement.height
 track.offset.y=sides.offset.y=z/10.8
 for(const {pillar,plant,lamp,edge,i} of guides){
  const d=((i*6+z)%60)-53
  for(const o of [pillar,plant,lamp,edge]){
   o.position.z=d+(o===plant?.65:o===lamp?.15:0)
   o.material.opacity=clamp((d+46)/15,0,1)*clamp((6-d)/3,0,1)
   o.visible=o.material.opacity>.001
  }
 }
 for(const r of rows){
  const dz=z-r.at
  const opacity=clamp((dz+39)/10,0,1)*clamp((2.1-dz)/2.1,0,1)
  for(const o of r.group){
   o.visible=opacity>0&&(!r.used||r.type==="jump"||r.type==="dodge"||r.type==="slide")
   if(!o.visible)continue
   o.position.z=dz;o.material.opacity=opacity
   if(o===r.group[0]&&(r.type==="page"||r.type==="key")){
    o.position.y=.62+.12*Math.sin(time*5+r.t)
    o.material.rotation=.12*Math.sin(time*4+r.t)
   }
  }
  r.mark.visible=r.group[0].visible;r.mark.position.z=dz;r.mark.material.opacity=opacity
 }
 goal.position.z=z-distance(60)-3;goal.visible=time>57;goal.material.opacity=clamp((time-57)/1.6,0,1)
 animateRunner()
 updatePursuer()
 chaseHud()
 for(const [i,mote] of trail.entries()){
  const q=(time*1.35+i/trail.length)%1
  mote.position.set(x+Math.sin(i*37)*(.15+q*.58),.3+lift*.62+.34*Math.sin(i*3+q*2),q*1.84)
  mote.material.opacity=save.quiet?0:.94*(1-q)
 }
 progress.style.width=time/length*100+"%"
 const tallyText=pages+" / 12 pages "
 if(tally.textContent!==tallyText)tally.textContent=tallyText
 const target=rows.find(r=>!r.used&&r.type!=="page"&&r.t-time<1.7)
 let prompt=time>58?"The doors are opening":time<20?"Collect the keys":time<40?"Jump the fallen stones":"Slide beneath the vines"
 if(target){
  const now=target.t-time<.61
  prompt=target.type==="key"?"Key   ·   "+lanes[target.lane+1]:target.type==="dodge"?"Avoid the boulder   ·   "+lanes[target.lane+1]:target.type==="slide"?(now?"↓   Slide now":"Low vines ahead"):(now?"↑   Jump now":"Fallen stones ahead")
 }else if(time<until)prompt=feedback
 if(time-stumble<.53)prompt=feedback
 if(prompt!==previousText){
  find("footer").innerHTML="<strong>"+prompt+"</strong><br>← →　Change lane　　 ↑ / Space　Jump　　 ↓　Slide"
  previousText=prompt
 }
 renderer.render(scene,camera)
}
function loop(ms){
 if(done)return
 const dt=prev?clamp((ms-prev)/1000,0,.12):0;prev=ms
 if(mode==="run"){
  const end=Math.min(length,time+dt)
  while(mode==="run"&&time<end-1e-7){
   const step=Math.min(1/120,end-time)
   time+=step;advanceStride(step)
   for(const r of rows)if(!r.used&&time>=r.t-1e-7)award(r)
   if(mode==="run"&&time+penalty>=deadline)caught()
  }
  time=end
  if(mode==="run"&&time>=length)gate()
 }else if(mode==="gate"){
  gateTime+=dt
  if(time+penalty+gateTime>=deadline)caught()
 }
 draw()
 frame=requestAnimationFrame(loop)
}
draw()
dialog("The road to Nalanda","The injured Collector is following you. Reach the library in "+deadline+" seconds. Every collision costs time and distance. Lose your lead or run out of time and he catches you.\n\nCollect a key, jump rubble and slide under vines. Dodge boulders.\n← →  Change lane     ↑  Jump     ↓  Slide\n\nTrail   ·   "+["No trail yet","Bronze trail","Jade trail","Golden trail"][tier],[["Start running",startRun],["Journal Lane",()=>exitRun(false)]])
frame=requestAnimationFrame(loop)
}
