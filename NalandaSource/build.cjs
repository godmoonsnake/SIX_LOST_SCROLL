const fs=require('fs'),crypto=require('crypto')
const tree=JSON.parse(fs.readFileSync('base/asar-layout.json','utf8'))
const files={}
function walk(dir,p=''){
 for(const [k,v] of Object.entries(dir.files)){
  if(v.files)walk(v,p+k+'/')
  else files[p+k]={v,data:fs.readFileSync('base/'+(p+k).replace(/^node_modules\//,'vendor/'))}
 }
}
walk(tree)
const films=tree.files.dist.files.films={files:{}}
for(const id of ["00","02","03","04","05","06","07","08"]){
 const name=id+".webm", data=fs.readFileSync("Cinematics/Game/"+name)
 if(data.length<100000 || data.readUInt32BE()!==0x1a45dfa3)throw Error("Invalid film "+name)
 const v=films.files[name]={integrity:{algorithm:"SHA256",blockSize:4194304}}
 files["dist/films/"+name]={v,data}
}
let three=files['node_modules/.vite/deps/three.js'].data.toString()
three=three.slice(three.indexOf('\n'),three.lastIndexOf('export {'))
const manifest={}
for(const key of Object.keys(files)){
 const name=key.split('/').pop().split('.')[0]
 if(key.startsWith('dist/assets/')&&'nalanda baori passage gorge corridor vault laneground meeralane action swimmer dolls cast relics tiles gatehub tangle run'.split(' ').includes(name)&&/\.(webp|png)$/.test(key))manifest[name]=key.slice(4)
}
if(Object.keys(manifest).length!==17)throw Error(JSON.stringify(manifest))
const artPaths={}
for(const key of Object.keys(files)){
 const m=key.match(/^dist\/assets\/\w+\/(vista|rann|gorge|baori|regatta|solar|nalanda|laneground|collectorrush|collectorrecoil)\.webp$/)
 if(m)artPaths[m[1]]=key.slice(4)
}
if(Object.keys(artPaths).length!==10)throw Error(JSON.stringify(artPaths))
for(const k of ["collectorrush","collectorrecoil"])manifest[k]=artPaths[k]
const layer=name=>fs.readFileSync(__dirname+'/'+name+'.js','utf8')
const lessons=JSON.parse(fs.readFileSync('chotu/lessons.json','utf8'))
const fixtures=JSON.parse(fs.readFileSync('QA/questions.json','utf8'))
const code=[layer('field-rules'),layer('field-art'),layer('field'),fs.readFileSync('QA/evaluate.js','utf8'),
  'const fieldLessons='+JSON.stringify(lessons)+', testQuestions='+JSON.stringify(fixtures)+', lessonHash="'+crypto.createHash('sha256').update(JSON.stringify(lessons)).digest('hex')+'";'].join('\n')
const coach=layer('coach').replace('/*WORKSHOPS*/',()=>code).replace('/*COACH_STYLE*/',()=>['coach','field'].map(name=>fs.readFileSync(__dirname+'/'+name+'.css','utf8')).join('\n'))
if(coach.includes('</script>')||!coach.includes('const fieldLessons='))throw Error('Companion embedding failed')
new Function(coach)
const road=layer("atlas").replace("/*ART_PATHS*/",()=>JSON.stringify(artPaths)).replace("/*ATLAS_CSS*/",()=>JSON.stringify(fs.readFileSync(__dirname+"/atlas.css","utf8")))
new Function(road)
const loader=layer('loader').replace('ASSET_FILES',JSON.stringify(manifest)).replace('ASSET_FRAMES',files['dist/assets/hampi/frames.json'].data.toString())
let game=layer('runner').replace("STRIDE_CODE",()=>layer("stride")).replace("PURSUIT_CODE",()=>layer("pursuit")).replace('LOAD_ART',()=>loader)
new Function(game)
for(const page of ['dist/index.html','dist/preview.html']){
 const original=files[page].data.toString()
 const updated=original.replace(/<title>[^<]*<\/title>/,'<title>The Six Lost Scrolls</title>')
 if(!updated.includes('<title>The Six Lost Scrolls</title>'))throw Error('Title missing in '+page)
 files[page].data=Buffer.from(updated)
}
for(const key of ['dist/index.html','dist/assets/index-DAMF2_k5.js']){
 let s=files[key].data.toString()
 function sub(a,c){
  if(s.split(a).length!==2)throw Error('Build mismatch '+a)
  s=s.replace(a,()=>c)
 }
 // Keep the packaged baseline intact. Fail the build if any integration point drifts.
 require("./road-build.cjs")(s,sub)
 sub('sa=Jn?"scrolls.lane.karnataka.1":"scrolls.hampi.preview.1"',
     'sa=window.scrollCoach.tour?"scrolls.judge.r5":Jn?"scrolls.lane.karnataka.1":"scrolls.hampi.preview.1"')
 sub('const oC=window.chotu?.choose;', 'const oC=window.scrollCoach.choose;')
 sub('return l1(C,i,window.chotu?.choose,g,w)','return l1(C,i,window.scrollCoach.choose,g||!window.scrollCoach.ai,w)')
 sub('async function wh(C=!1,i=0){','async function wh(C=!1,i=0){C=C||!window.scrollCoach.ai;')
 sub('async function xC(){if(Ki||di)return;', 'async function xC(){if(Ki||di)return;if(!window.scrollCoach.ai){jt=window.scrollCoach.fixed;Kt();return}')
 sub('y0(Yn(),ts),Cs=', 'window.scrollCoach.miss(Yn(),ts,Cs),y0(Yn(),ts),Cs=')
 sub('ls.clear(),xe=!1,jt=nt.round','window.scrollCoach.solved(nt.round),ls.clear(),xe=!1,jt=nt.round')
 sub('function vC(){',`window.scrollCoach.bind({
  houses:de.houses,
  note:n=>ae("hum-"+ve.notes[n-1]),
  canReset:()=>tt==="pillars"&&!nt.guardian&&!di&&!Ti&&!$t,
  clear:()=>oe.clear(),
  pause:()=>{if(!As&&!$t&&!te.active&&tt!=="title"&&!document.getElementById("skyQuest")){gi("pause");return true}return false},
  resume:()=>{if($t==="pause")gi("")},
  reset:()=>{if(tt==="pillars"&&!nt.guardian&&!di&&!Ti&&!$t){ts=[];Cs=[];Eh=0;ls.clear();Fp();return true}return false},
  invalidate:()=>{Ch++;Tn++;const c=document.getElementById("coaching");if(c){delete c.dataset.busy;c.replaceChildren()}if(tt==="pillars"&&!nt.guardian&&!di&&!Ti){jt="";Kt()}}
 });function vC(){`)
 sub('function _e(C){','function _e(C,roadReady=false){window.scrollCoach.scene(C);')
 sub('function Be(C){','function Be(C){if(C==="passportR4")return window.scrollCoach.passport();')
 sub('ei("close","Back"));if(i==="cards")','ei("passportR4","Heritage passport")+ei("close","Back"));if(i==="cards")')
 // Availability is a game setting independent of cultural sign-off.
 sub('Ku=Mc,vs=Mc&&Dl(dh.regional)&&Oi.every(C=>Dl(dh[C]))','Ku=true,vs=true')
 sub('const[F,v,T]=om[C]','const[F,v,T]=C===6?[[21,46,82],[30,235,211],[255,194,67]]:C===7?[[77,37,128],[172,112,248],[255,213,112]]:om[C]')
 sub('r=h&&Oa(g)?m.slice():void 0','r=h&&(Oa(g)||g==="keeper"||g==="legend")?m.slice():void 0')
 sub('r&&hm(m,r,v,T,w,R,a)','r&&hm(m,r,v,T,w,R,g==="keeper"?6:g==="legend"?7:a)')
 sub('this.gift==="nalanda"?5:Ia(this.gift)','Ia(this.gift)<0?5:Ia(this.gift)')
 sub('C.scroll&&C.stage!=="echo"&&g.push("karnataka");const w=Ts(C)','const w=C.restored??Ts(C);w[0]&&g.push("karnataka")')
 sub('w.every(Boolean)&&g.push("nalanda"),g','w.every(Boolean)&&g.push("nalanda"),C.sky?.seals===6&&g.push("celestial"),C.sky?.won&&g.push("keeper"),C.sky?.perfect&&g.push("legend"),g')
 sub('function Cc()', 'for(const [id,name,line] of [["celestial","Starweave","Sky Library restored."],["keeper","Keeper of Dawn","You brought the library home."],["legend","Eclipse","Six keys and a flawless run."]]){cs.push(id);Un[id]=name;Il[id]="Chotu   •   "+line}function Cc()')
 sub('z=a>0?Ec','z=g==="keeper"?(B||D%2?[255,203,62]:[29,243,222]):g==="legend"?(B?[255,221,122]:[109,55,196]):g==="celestial"?(B?[245,255,255]:[75,184,255]):a>0?Ec')
 sub('g.wardrobe=lm(g,i.wardrobe)','g.restored=i.restored??Ts(g).map((v,j)=>!!v&&([g.stage!=="echo",g.desert>=11,g.kerala>=10,g.mountain>=9,g.well>=14,g.sun>=13][j]||g.stage!==["echo","dholavira","kerala","meghalaya","abhaneri","konark"][j])),g.wardrobe=lm(g,i.wardrobe)')
 sub('function zr(C){nt=Lc','function zr(C){if(C>=0&&C<6){nt.restored??=Array(6).fill(false);if(!nt.restored[C])window.inkRoad.earn(C);nt.restored[C]=true}nt=Lc')
 sub('return nt.wing=ku(),nt.wardrobe','return nt.sky=undefined,nt.restored=Array(6).fill(false),nt.wing=ku(),nt.wardrobe')
 sub('this.gifts=this.wardrobe?fm(g,!0):[]','this.gifts=this.wardrobe?fm(g,!0):[];if(this.wardrobe)Oi.forEach((_,j)=>{if(g.restored?.[j])um(g,j)})')
 sub('p=Oa(u)?"After the chapter, see both exhibits in "+Gi[f]+" or try Chotu’s "+aa[f]+" there."','p=u==="keeper"?"Finish the Nalanda quest.":u==="legend"?"Win the Collector duel without damage.":u==="celestial"?"Restore the Sky Library.":Oa(u)?"Complete "+Gi[f]+" for this outfit."')
 sub(' · Visit both exhibits for the outfit',' · Complete the chapter')
 sub('+" restored",4)','+" restored   •   Scarf + outfit",4)')
 sub('enter(C){const i=Sm(nt,C,Jn);','enter(C){if(C===7&&ch(nt,6,Jn)&&!Zt.demo&&!rs){if(!nt.restored?.every(Boolean))return ge.say("Complete all six chapters first.");if(nt.sky?.libraryReady||nt.sky?.won||nt.finished)return runNalanda()}const i=Sm(nt,C,Jn);')
 sub('function vC(){', 'function runNalanda(){oe.clear();window.openLibrary(nt,()=>{fm(nt,true);fi()},ending=>{oe.clear();if(ending){nt.sun=16;nt.finished=true;_e("konark")}else zr(7)},ae,id=>tr(5,id),wc)}function vC(){')
 sub('let w=this.h.save;if(i===14&&this.h.finishRegion)', 'let w=this.h.save;if(i===16&&this.p===22&&!Zt.demo&&!rs){w.sky??={seals:0,books:[],doors:[],won:false,perfect:false};w.sky.libraryReady=true;zr(7);runNalanda();return}if(i===14&&this.h.finishRegion)')
 sub('this.allowed(6)?"Open with Sunbeam"', 'this.allowed(6)?this.h.save.sky?.libraryReady||this.h.save.finished?"Run to Nalanda":"Open with Sunbeam"')
 sub('?"Finish the Nalanda quest.":u==="legend"?"Win the Collector duel without damage."', '?"Finish the Nalanda run.":u==="legend"?"Collect six keys without stumbling."')
 sub('active:()=>tt==="lane",paused:()=>As','active:()=>tt==="lane",paused:()=>!!document.getElementById("skyQuest")||As')
 sub('C&&(nt=gm(C))','C&&(!localStorage.getItem(sa+".beforeNalanda")&&localStorage.setItem(sa+".beforeNalanda",C),nt=gm(C))')
 const extensions=layer("cinema")+'\n'+road+'\n'+coach+'\n'
 if(key.endsWith('html'))sub('<script type="module">','<script type="module">\n'+three+'\n'+game+'\n</script><script type="module">\n'+extensions)
 else s=extensions+s
 files[key].data=Buffer.from(s)
}
const hash=x=>crypto.createHash('sha256').update(x).digest('hex')
let offset=0
for(const {v,data} of Object.values(files)){
 v.size=data.length;v.offset=String(offset);offset+=v.size
 if(v.integrity){
  const blocks=[]
  for(let i=0;i<data.length;i+=v.integrity.blockSize)blocks.push(hash(data.subarray(i,i+v.integrity.blockSize)))
  Object.assign(v.integrity,{hash:hash(data),blocks})
 }
}
const json=Buffer.from(JSON.stringify(tree)),header=Buffer.alloc(16+Math.ceil(json.length/4)*4)
;[4,header.length-8,header.length-12,json.length].forEach((n,i)=>header.writeUInt32LE(n,i*4))
json.copy(header,16)
fs.mkdirSync('Nalanda Edition/resources',{recursive:true})
fs.writeFileSync('Nalanda Edition/resources/app.asar',Buffer.concat([header,...Object.values(files).map(x=>x.data)]))
console.log('Built Nalanda Edition')

