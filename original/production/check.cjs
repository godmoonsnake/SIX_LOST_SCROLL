const fs=require('fs'),sharp=require('sharp'),{chromium}=require('playwright')
const base='assets/hampi/'
const data=['frames','audio/cues','story','layout','motion'].map(n=>JSON.parse(fs.readFileSync(base+n+'.json')))
async function check(){
 const {x,y,w,h}=data[0].icon.frame
 await sharp(base+'portraits.png').extract({left:x,top:y,width:w,height:h}).resize(256,256,{fit:'contain',background:'#00000000'}).toFile(base+'icon.png')
 fs.writeFileSync('Hampi-Review.html',fs.readFileSync('production/review.html','utf8').replace('=DATA','='+JSON.stringify(data)))
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
 try{
 const p=await b.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL('Hampi-Review.html').href)
 await p.waitForSelector('body[data-ready=yes]',{timeout:7000})
 const shots=[]
 for(const width of [1280,1920]){
 await p.setViewportSize({width,height:width*9/16})
 await p.evaluate(w=>{document.body.style.cssText='padding:0;margin:0;max-width:none;width:'+w+'px'},width)
 for(let i=0;i<11;i++){
 await p.locator('nav button').nth(i).click()
 await p.evaluate(()=>draw(.1))
 if(width===1280&&i<9)shots.push({input:await sharp(await p.locator('canvas').screenshot()).resize(440,248).png().toBuffer(),left:(i%3)*440,top:Math.floor(i/3)*248})
 }
 }
 await sharp({create:{width:1320,height:744,channels:3,background:'#172827'}}).composite(shots).png().toFile('art-direction/hampi/contact.png')
 const audioCount=await p.evaluate(async()=>{for(const opt of $('#audio').options){$('#audio').value=opt.value;await new Promise((ok,fail)=>{$('audio').onloadedmetadata=ok;$('audio').onerror=fail;setAudio()})}return $('#audio').options.length})
 console.log(audioCount,errors)
 if(errors.length)throw Error(errors[0])
 }finally{await b.close()}
}
check()
