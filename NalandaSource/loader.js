const assets={},frames=ASSET_FRAMES
const src=ASSET_FILES
const loadArt=async()=>{
 let loaded=0
 await Promise.all(Object.entries(src).map(async ([key,path])=>{
  const im=new Image()
  im.src=path
  await im.decode()
  assets[key]=im
  panel.textContent="Opening the Last Library · "+Math.round(++loaded/Object.keys(src).length*100)+"%"
 }))
 function cell(key,file,col,row,i){
  const {width:w,height:h}=assets[file]
  frames[key]={file,frame:{x:i%col*w/col,y:Math.floor(i/col)*h/row,w:w/col,h:h/row}}
 }
 function palette(){
  const id=save.wardrobe.equipped
  for(const key of ["meeralane","action","swimmer","run"]){
   const alt=id.endsWith("-lane")&&key!=="meeralane"?id.slice(0,-5):id
   assets[key+"Style"]=alt==="red"?assets[key]:costume(assets[key],key,alt)
  }
 }
 palette()
 for(let j=0;j<12;j++)cell("lane"+j,"meeralaneStyle",4,3,j)
 for(let j=0;j<4;j++)cell("swim"+j,"swimmerStyle",2,2,j)
 for(const f of Object.values(frames))if(["action","run"].includes(f.file))f.file+="Style"
 cell("dollL","dolls",2,1,0);cell("dollR","dolls",2,1,1)
 const {width:w,height:h}=assets.baori
 frames.water={file:"baori",frame:{x:w*.425,y:h*.71,w:w*.15,h:h*.12}}
 return palette
}
panel.hidden=false;panel.textContent="Opening the Last Library · 0%"
let refreshPalette
try{
 refreshPalette=await loadArt()
 // The lane may be loading behind the finale after the post-duel save.
 while(document.querySelector(".inkLoad"))await new Promise(resolve=>setTimeout(resolve,30))
}catch(error){
 console.error("Library art",error);root.remove();renderer.dispose();close(false);alert("The library artwork could not load. Please reopen the game.");return
}
panel.hidden=true
