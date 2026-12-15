// Generate the lane's runtime textures from approved painted sources.
const sharp=require("sharp"),fs=require("node:fs"),hub=require("../content/hub.json")
const src="art-direction/hub/",dst="assets/hub/"
async function prepare(id){
const house=hub.houses.find(h=>h.facade.restored===id)
let file=src+id+".png"
let input=sharp(file)
if(house||["gatehub","studyhouse","treehub"].includes(id))input=input.resize({width:850,height:850,fit:"inside"})
await input.clone().webp({quality:94}).toFile(dst+id+".webp")
if(!house)return
await input.clone().modulate({saturation:.69,brightness:1.08}).linear(.91,14).webp({quality:91}).toFile(dst+house.facade.painted+".webp")
const {data,info}=await input.ensureAlpha().raw().toBuffer({resolveWithObject:true})
const {width:w,height:h}=info
const l=new Float32Array(w*h)
for(let i=0;i<l.length;i++)l[i]=.27*data[i*4]+.58*data[i*4+1]+.15*data[i*4+2]
for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
let i=x+y*w
let grad=Math.abs(l[i+2]-l[i-2])+Math.abs(l[i+2*w]-l[i-2*w])
let ink=Math.min(1,grad/135)*.83+Math.max(0,70-l[i])*.002
let k=1-ink*.75+Math.sin(x*67+y*163)*.028
data[4*i]=233*k;data[4*i+1]=201*k;data[4*i+2]=149*k
}
await sharp(data,{raw:{width:w,height:h,channels:4}}).webp({quality:92}).toFile(dst+house.facade.sketched+".webp")
}
;(async()=>{for(let file of fs.readdirSync(src).filter(x=>x.endsWith(".png"))) await prepare(file.slice(0,-4))})()
