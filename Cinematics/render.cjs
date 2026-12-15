// Run from the project root. This standalone renderer is independent of the game build.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright-core'),{spawn,spawnSync}=require('node:child_process'),{once}=require('node:events');
const ff=process.argv[2],dir=__dirname,images={},base=path.resolve('base/dist/assets'),frames=require('../base/dist/assets/hampi/frames.json');
for(const f of fs.readdirSync(base,{recursive:true}))if(/\.(webp|png)$/.test(f))images[path.parse(f).name]=path.join(base,f);
const list='story journal cast run action relics vista bazaar hall chariot arrival2 rann tanks riverscroll river regatta crew strength prizereturn haven gorge patience falls mela rang baori ceiling guru solar mapsky steed vault nalanda library laststand reunion epilogue lastknot collectorcast collectorrush portraits gatehub'.split(' ').filter(n=>images[n]);
const output=path.join(dir,'Review');fs.mkdirSync(output,{recursive:true});
(async()=>{
const browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-gpu","--disable-background-timer-throttling"]});
try{
 const p=await browser.newPage({viewport:{width:1280,height:720}});
 p.on('pageerror',e=>console.error(e.message));
 await p.route('**/*',r=>{const k=new URL(r.request().url()).pathname.slice(1);return k?images[k]?r.fulfill({path:images[k]}):r.abort():r.fulfill({body:'<body style="margin:0"><canvas width="1920" height="1080"></canvas>',contentType:'text/html'})});
 await p.goto('https://film.test/');
 await p.evaluate(async ([names,frames])=>{window.F=frames;window.I={};await Promise.all(names.map(async n=>{const im=new Image();im.src='/'+n;await im.decode();I[n]=im}))},[list,frames]);
 if(process.argv[3]==='sheet'){
 const data=await p.evaluate(names=>{let a=document.querySelector('canvas');a.width=1120;a.height=140*Math.ceil(names.length/5);let c=a.getContext('2d');c.fillStyle='#183244';c.fillRect(0,0,a.width,a.height);c.fillStyle='white';c.font='14px Arial';names.forEach((n,i)=>{let x=i%5*224,y=140*Math.floor(i/5),im=I[n],s=Math.min(220/im.width,116/im.height);c.drawImage(im,x,y,im.width*s,im.height*s);c.fillText(n,x,y+131)});return a.toDataURL('image/jpeg',.91)},list);fs.writeFileSync('NalandaSource/evidence/sheet.jpg',Buffer.from(data.split(',')[1],'base64'));return
 }
 await p.addScriptTag({path:path.join(dir,'portrait.js')});
 await p.addScriptTag({path:path.join(dir,'film.js')});
 await encode(p)
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
const songs=['konark/reckoning','dholavira/rann','kerala/tide','meghalaya/mist','abhaneri/fair','konark/dawn','abhaneri/depths','konark/finale']
const names=['01-The-six-couriers-and-Hampi','02-Hampi-to-Dholavira','03-Dholavira-to-Alappuzha','04-Alappuzha-to-Meghalaya','05-Meghalaya-to-Abhaneri','06-Abhaneri-to-Konark','07-Konark-to-Nalanda','08-The-library-opens']
const length=[36,7,7,7,7,7,7,14,19]
names.push("00-Demo-opener")
 songs.push("konark/reckoning")
function sound(j){
 const n=length[j],inputs=[],filters=[];
 function track(src,start,limit,vol,fade=.15,offset=0){
  const i=inputs.length/2;inputs.push('-i',path.join(base,src.includes('/')?src:('hampi/audio/'+src+'.wav')));
  filters.push('['+(i+1)+':a]aresample=48000,aformat=channel_layouts=stereo,atrim=start='+offset+':duration='+limit+',asetpts=PTS-STARTPTS,volume='+vol+',afade=in:st=0:d='+Math.min(.07,fade)+',afade=out:st='+(limit-fade)+':d='+fade+',adelay='+Math.round(start*1000)+':all=1[t'+i+']')
 }
 track(songs[j]+'.ogg',0,j===0?25:j===8?13:n,j===0||j===8?.34:.83,.7)
 if(j===8){
  track('question',.15,2.59,1);track('dadu-temp',2.83,3.91,1)
  track('radio',6.85,2.38,1);track('resolve',9.35,4.58,1,.06)
  track('konark/dawn.ogg',11.86,7.14,.58,.56)
  track('kerala/swish.wav',2.78,.73,.36);track('echo',6.6,1.92,.23)
  for(let k=0;k<6;k++)track('kerala/pulse'+k%4+'.wav',9.34+k*.55,.56,.16)
  track('reward',14.16,2,.62);track('chotu-3',16.76,1.5,.43)
  for(let k=0;k<6;k++)track(k%2?'step-a':'step-b',16.82+k*.34,.35,.19,.04)
 }
 else if(!j){
  track('konark/dawn.ogg',23,13,.50,.7)
  track('couriers',.16,5.95,.95);track('question',6.34,2.58,1);track('dadu-temp',9.03,7.06,1);track('radio',16.55,2.38,1);track('resolve',19.22,7.68,1)
  track('door',.0,2,.23);track('kerala/swish.wav',5.94,1,.29);track('echo',12.42,2,.31)
  track('reward',26.91,2,.66);track('chotu-3',30.86,1.75,.46)
  for(let k=0;k<6;k++)track('kerala/pulse'+k%4+'.wav',19.13+k*.77,.7,.15)
  for(let k=0;k<12;k++)track(k%2?'step-a':'step-b',31.16+k*.36,.36,.19,.06)
 }else if(j===7){track('door',.4,2,.55);track('reward',2.64,3,.42);track('chotu-4',7.43,2,.3);track('echo',10.65,2,.28)}
 else{track('kerala/swish.wav',2.05,1,.48);track('echo',4.33,2.5,.34);track(['','stone','hum-peacock','chotu-3','ui','hum-lion','door'][j],.42,1.5,.36)}
 const mix=filters.map((_,i)=>'[t'+i+']').join('')+'amix=inputs='+filters.length+':normalize=0:duration=longest,apad=whole_dur='+n+',atrim=duration='+n+',alimiter=limit=0.91:latency=1[out]'
 return [...inputs,'-filter_complex',filters.concat(mix).join(';'),'-map','0:v','-map','[out]']
}
async function encode(p){
 if(process.argv[3]==='proof'){
 const data=await p.evaluate(l=>{let a=document.createElement("canvas");a.width=1280;a.height=180*6;const ctx=a.getContext("2d");
 const shots=[[0,4.1],[0,7.65],[0,11],[0,15],[0,18],[0,24.8],[0,28.5],[0,33.3],...[1,2,3,4,5,6].flatMap(j=>[[j,3.2],[j,5.9]]),[7,1.3],[7,4.8],[7,8.4],[7,12]];
 shots.forEach(([j,t],i)=>{render(j,t,l[j],640);ctx.drawImage(document.querySelector('canvas'),i%4*320,Math.floor(i/4)*180,320,180)});return a.toDataURL("image/jpeg",.94)},length);
 fs.writeFileSync('NalandaSource/evidence/film.jpg',Buffer.from(data.split(',')[1],'base64'));return
 }
 for(let j=0;j<names.length;j++){
  if(process.argv[3]&&process.argv[3]!=='all'&&!process.argv.slice(3).includes(String(j)))continue
  const name=names[j],duration=length[j],args=['-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','pipe:0',...sound(j),'-c:v','libx264','-threads','6','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-g','48','-c:a','aac','-b:a','192k','-movflags','+faststart',path.join(output,name+'.mp4')];
  const ffmpeg=spawn(ff,args,{windowsHide:true,stdio:['pipe','ignore','inherit']});const exit=once(ffmpeg,'close');
  ffmpeg.stdin.on('error',e=>console.error('pipe',e.message));
  try{for(let frame=0;frame<duration*24;frame++){
   const str=await p.evaluate(a=>render(...a),[j,frame/24,duration]);
   if(ffmpeg.stdin.destroyed)throw Error('encoder stopped');
   if(!ffmpeg.stdin.write(Buffer.from(str,'base64')))await once(ffmpeg.stdin,'drain');
   if(frame%144===0)console.log(name,frame/24,'s');
  }}finally{ffmpeg.stdin.end()}
  if((await exit)[0])throw Error('encoder failed '+name)
 }
 if(process.argv[3]==="8")return
 const file=path.join(dir,'playlist.txt');fs.writeFileSync(file,names.slice(0,8).map(n=>"file 'Review/"+n+".mp4'").join('\n'))
 const res=spawnSync(ff,['-y','-loglevel','error','-f','concat','-safe','0','-i',file,'-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',path.join(output,'Six-Lost-Scrolls-Review.mp4')],{windowsHide:true,stdio:"inherit"})
 if(res.status)throw Error("concat failed");console.log("Complete")
}
