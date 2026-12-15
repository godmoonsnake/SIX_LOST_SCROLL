const fs=require('node:fs')
const crypto=require('node:crypto')
const sharp=require('sharp')
const root='assets/hampi/'
const frames=require('../assets/hampi/frames.json')
const prompts=require('../art-direction/hampi/prompts.json')
const cues=require('../assets/hampi/audio/cues.json')
async function inventory(){
 const items=[]
 for(const file of fs.readdirSync(root,{recursive:true}).sort()){
   const full=root+file
   if(!fs.statSync(full).isFile())continue
   const path=file.replaceAll('\\','/')
   const name=path.split('.')[0]
   const source=name==='icon'?'portraits':name
   const art=prompts.some(p=>p.name===source)
   const voice=['dadu-temp','resolve','question','reflection','radio','couriers','promise','mynah'].includes(name.slice(6)) && name.startsWith('audio/')
   const audio=path.startsWith('audio/')&&!path.endsWith('.json')
   const item={id:'hampi.'+path.replaceAll('/','.'),path,sha256:crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex'),bytes:fs.statSync(full).size}
   if(/\.(png|webp|svg)$/.test(file)){
     const {width,height,hasAlpha}=await sharp(full).metadata()
     Object.assign(item,{width,height,hasAlpha})
     if(width>2048||height>2048)throw Error(path)
     if(art)item.prompt=source
     const names=Object.keys(frames).filter(n=>frames[n].file===name)
     if(names.length){
       if(!hasAlpha)throw Error(path)
       item.frames=names
       for(const id of names){
         const {x,y,w,h}=frames[id].frame
         if(x<0||y<0||x+w>width||y+h>height||w<=0||h<=0)throw Error(id)
       }
     }
   }
   if(audio)item.duration=voice ? (item.bytes-44)/88200 : cues[name.slice(6)]?.seconds
   item.origin=voice?'Google Flow, user-supplied dialogue. Edited with production/flow_dialogue.py':audio?'Original procedural audio, production/score.py':art?'OpenAI built-in image generation, see art-direction/hampi/prompts.json':'Project-authored text, metadata or UI'
   items.push(item)
 }
 const manifest={revision:1,owner:'The Six Lost Scrolls project',status:'A2–A5 internal review',rights:'Distribution review pending. Opening dialogue supplied by the team via Google Flow.',culturalReviewer:null,credit:'See story.json credits',coordinates:'layout.json logical pixels. frames.json native pixel rectangles and normalized pivots. motion.json clip tags and socket offsets.',edits:'Native PNG atlases, WebP conversions, icon extraction, synthesized audio and runtime encodes.',items}
 fs.writeFileSync('art-direction/hampi/manifest.json',JSON.stringify(manifest,null,2))
 console.log(items.length,items.reduce((n,i)=>n+i.bytes,0))
}
inventory()
