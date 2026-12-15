// Pack native PNG sheets without resampling their animation frames.
const fs = require('node:fs')
const sharp = require('sharp')
const source = 'art-direction/hampi/'
const out = 'assets/hampi/'
const save = (name, data) => fs.writeFileSync(out+name+'.json', JSON.stringify(data,null,2))
const sequence = (key,count) => Array.from({length:count},(_,i)=>key+(i+1))
const sheets = {
 run:[4,sequence('run',8)],
 rest:[3,sequence('idle',6)],
 action:[4,'stand watch blink listen takeoff jump fall land grab climb slide roll interact hurt echo celebrate'.split(' ')],
 cast:[4,'guideIdle guideSpeak guideShow guidePoint perch up down sing'.split(' ')],
 portraits:[2,['meeraFace','guideFace','birdFace','icon']],
 tiles:[3,'left floor right beam debris vine column banana bush'.split(' ')],
 relics:[4,'amber violet sapphire emerald elephant peacock lion bull wheelA wheelB hub boulder door cracked scroll key'.split(' ')]
}
const library={}
function gap(from,to,projection){
 const radius=Math.ceil((to-from)*.16)
 const values=[]
 for(let i=Math.round(to)-radius;i<=Math.round(to)+radius;i++){
   values.push([projection[i]+.05*Math.abs(i-to),i])
 }
 return values.sort((a,b)=>a[0]-b[0])[0][1]
}
function bands(length,count,projection){
 const edges=[0]
 for(let j=1;j<count;j++) edges.push(gap((j-1)*length/count,j*length/count,projection))
 return edges.concat(length)
}
async function pack(file,[cols,names]){
 const input=source+file+'.png'
 const {data,info:{width:w,height:h,channels}}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const visible=(x,y)=>data[(y*w+x)*channels+3]>48
 const rows=names.length/cols
 const ys=new Uint32Array(h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(visible(x,y))ys[y]++
 const Y=bands(h,rows,ys)
 if(file==='relics') Y[1]=380
 const frames={}
 for(let r=0;r<rows;r++){
  const xs=new Uint32Array(w)
  for(let y=Y[r];y<Y[r+1];y++)for(let x=0;x<w;x++)if(visible(x,y))xs[x]++
  const X=bands(w,cols,xs)
  for(let c=0;c<cols;c++){
   const id=names[r*cols+c]
   let l=w,t=h,right=0,bottom=0
   for(let y=Y[r];y<Y[r+1];y++)for(let x=X[c];x<X[c+1];x++){
     if(xs[x]<2||ys[y]<2||!visible(x,y))continue
     l=Math.min(l,x);right=Math.max(right,x);t=Math.min(t,y);bottom=Math.max(bottom,y)
   }
   if(right<l)throw Error(id+' missing')
   const x=Math.max(l-2,X[c]),y=Math.max(t-2,Y[r])
   const frame={x,y,w:Math.min(right+3,X[c+1])-x,h:Math.min(bottom+3,Y[r+1])-y}
   const center=['wheelA','wheelB','hub','boulder','icon','key','scroll'].includes(id)
   const pivot={x:.5,y:center?.5:1}
   frames[id]={frame,rotated:false,trimmed:false,sourceSize:{w:frame.w,h:frame.h},spriteSourceSize:{x:0,y:0,w:frame.w,h:frame.h},pivot}
   library[id]={file,frame,pivot}
   if(xs[X[c]]>5||ys[Y[r]]>5)console.log('check boundary',id,X[c],Y[r],xs[X[c]],ys[Y[r]])
  }
 }
 fs.copyFileSync(input,out+file+'.png')
 save(file,{frames,meta:{image:file+'.png',size:{w,h},scale:'1'}})
}
async function main(){
 for(const [name,def] of Object.entries(sheets))if(fs.existsSync(source+name+'.png'))await pack(name,def)
 for(const name of ['bazaar','hall','corridor','chariot','passage','vista','journal','story','arches']){
   if(fs.existsSync(source+name+'.png'))await sharp(source+name+'.png').webp({quality:94}).toFile(out+name+'.webp')
 }
 save('frames',library)
 console.log(Object.keys(library).length,'frames')
}
main().catch(e=>{console.error(e);process.exitCode=1})
