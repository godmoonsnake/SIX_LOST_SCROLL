// Deterministic, frame-addressable animation in 1920x1080. The virtual stage is 1600x900.
const canvas=document.querySelector("canvas"),c=canvas.getContext("2d",{alpha:false});
const {sin,cos,PI,pow}=Math,TAU=PI*2,gold="#ffd583",cream="#fff1c3",ink="#061824";
const clamp=x=>Math.max(0,Math.min(x,1)),mix=(a,b,t)=>a+(b-a)*t,frac=x=>x-Math.floor(x),rand=i=>frac(Math.sin(i*437.384+42)*45322.318);
function ease(t,a=0,b=1){let p=clamp((t-a)/(b-a));return p*p*(3-2*p)}
function local(fn){c.save();fn();c.restore()}
function alpha(a,fn){if(a>0)local(()=>{c.globalAlpha*=clamp(a);fn()})}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(x,y,u,v,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function disc(x,y,r,col,stroke=0){c.beginPath();c.arc(x,y,r,0,TAU);if(stroke){c.lineWidth=stroke;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}}
function glow(x,y,s,col=gold,a=.7){alpha(a,()=>{c.globalCompositeOperation='lighter';let g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,col);g.addColorStop(.16,col+'98');g.addColorStop(1,col+'00');rect(x-s,y-s,s*2,s*2,g)})}
function text(str,x,y,size,col=cream,tracking=0,font="Georgia",align="center"){
 c.font=(font==="Georgia"?"bold ":"600 ")+size+"px "+font;c.letterSpacing=tracking+"px";c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y);c.letterSpacing="0px"
}
function shade(a=.8){let g=c.createRadialGradient(800,395,210,800,395,920);g.addColorStop(0,"#04122400");g.addColorStop(1,"rgba(1,8,20,"+a+")");rect(0,0,1600,900,g)}
function panel(k,z=1,x=.5,y=.5){
 const crops={fire:[0,0,835,469],study:[838,0,834,469],mentor:[0,472,835,469],triumph:[838,472,834,469]};
 let im=I[k]||I.story,[a,b,w,h]=crops[k]||[0,0,im.width,im.height],s=Math.max(1600/w,900/h)*z;
 c.drawImage(im,a,b,w,h,(1600-w*s)*x,(900-h*s)*y,w*s,h*s)
}
function sprite(k,x,y,w,angle=0,flip=1){
 const f=F[k],im=f?I[f.file]:I[k],r=f?f.frame:{x:0,y:0,w:im.width,h:im.height};
 local(()=>{c.translate(x,y);c.rotate(angle);c.scale(flip,1);const h=w*r.h/r.w;c.drawImage(im,r.x,r.y,r.w,r.h,-w/2,-h/2,w,h)})
}
function particles(t,n=85,col=gold,rate=1){
 local(()=>{c.globalCompositeOperation="lighter";for(let i=0;i<n;i++){
 const a=rand(i+32),b=rand(i*7+13),p=frac(rand(i+118)+t*(.04+.17*b)*rate);
 const x=1600*a+65*sin(p*6+i),y=910-880*p;
 c.globalAlpha=.7*sin(PI*p)*(.67+.33*sin(i+t*4));disc(x,y,.8+2.7*b,col);
 if(i%9===0)glow(x,y,12*b+5,col,.52)
 }})
}
function rose(x,y,r,t,color=gold){
 local(()=>{c.translate(x,y);c.rotate(t*.21);c.strokeStyle=color;c.lineWidth=1.6;
 for(const s of [1,.965,.76,.27,.2])disc(0,0,r*s,color,1.35);
 for(let i=0;i<24;i++){
 c.rotate(TAU/24);c.beginPath();c.moveTo(0,r*.25);c.quadraticCurveTo(r*.095,r*.53,0,r*.76);c.quadraticCurveTo(-r*.095,r*.53,0,r*.25);c.stroke();
 line(0,r*.79,0,r*.91,color,1.3);disc(0,r*.92,i%4?1.8:4,color)
 }})
}
function thread(t,p,dir=1,base=490){
 const pt=u=>[(dir>0?u:1-u)*1900-150,base+102*sin(6.4*u+.5+t*.35)+37*sin(13*u+t)];
 local(()=>{c.globalCompositeOperation="lighter";const [x,y]=pt(p);
 for(let k=0;k<4;k++){
 c.beginPath();for(let n=0;n<=90;n++){const u=p-(90-n)*.006,[a,b]=pt(u);c.lineTo(a,b+k*.14*(90-n)*sin(n*.12+k+t*2))}
 c.lineWidth=k===0?3:1.2;c.strokeStyle=k?"#fec34e8f":"#ffdd8290";c.stroke()
 }
 for(let i=0;i<72;i++){let u=rand(i+10),[x,y]=pt(p-u*.26);c.globalAlpha=1-u;disc(x,y+u*56*sin(i*3.4+t),2*rand(9*i)+.5,gold)}
 c.globalAlpha=1;glow(x,y,66,gold);disc(x,y,5,cream)})
}
function bird(t,x,y,w,dir=1){
 const h=sin(t*16),k=h>0?"up":"down";sprite(k,x,y+sin(t*7)*10-(k==="up"?w*.19:0),w*(k==="up"?.93:1),.08*sin(t*8),dir)
}
function runner(t,x,y,w){const i=Math.floor(t*14)%8+1;local(()=>{c.translate(x,y);c.scale(1,.16);disc(0,0,w*.44,"#05152b65")});sprite("run"+i,x,y-w*.55,w)}
function bands(){rect(0,0,1600,53,"#02090e");rect(0,847,1600,53,"#02090e")}
function titleLine(name,label,q,side=1){
 const a=ease(q,.18,.42)*(1-ease(q,.88,1));alpha(a,()=>{
 const x=side===1?105:1495,align=side===1?"left":"right",y=690+25*(1-a);
 let g=c.createLinearGradient(0,375,0,860);g.addColorStop(0,"#02131d00");g.addColorStop(1,"#02131df1");rect(0,375,1600,525,g);
 c.shadowColor="#06111f";c.shadowBlur=10;
 text(label,x,y-40,21,gold,5,"Segoe UI",align);text(name,x,y+44,84,cream,0,"Georgia",align);
 line(x,y+73,x+side*340*a,y+73,gold,2);disc(x+side*350*a,y+73,4,gold)
 })
}
function cut(t,start,d,fn){const u=ease(t,start,start+d);if(u<=0)return;if(u===1)return fn();
 local(()=>{const x=2000*u-140;c.beginPath();c.moveTo(-2,-10);for(let i=0;i<=90;i++)c.lineTo(x-i*1.9+sin(i*.17)*23+rand(i)*15,i*10);c.lineTo(-2,900);c.closePath();c.clip();fn()});
 for(let i=0;i<47;i++){const y=i*20;glow(2000*u-140-y*.19+sin(i*.34)*23,y,42,"#ffb944",.47)}
}
function rain(t){
 local(()=>{c.beginPath();c.rect(1125,52,465,391);c.clip();for(let j=0;j<90;j++){const x=1110+rand(j)*550,y=440*frac(rand(j+12)+t*(1.3+rand(j+20)));line(x,y,x-6,y+25,"#bcdde13a",1.5)}})
}
function tape(t){
 local(()=>{c.translate(802,460);c.rotate(-.09+.02*t);c.scale(1+t*.035,1+t*.035);
 c.shadowColor="#120a0d";c.shadowBlur=32;rect(-378,-201,756,402,"#191a23");c.shadowBlur=0;
 for(const [v,color] of [[4,"#937453"],[9,"#342937"],[20,"#ba9e6a"],[23,"#28323a"]])rect(-378+v,-201+v,756-2*v,402-2*v,color);
 rect(-324,-137,648,214,"#080f19");rect(-290,-113,580,169,"#58412e");
 for(const x of [-185,185]){local(()=>{c.translate(x,-29);disc(0,0,104,"#17141b");disc(0,0,x<0?90-t*3:65+t*3,"#744531",6);disc(0,0,51,"#d5b884");disc(0,0,23,ink);c.rotate(t*(x<0?2.5:3.1));for(let i=0;i<6;i++){c.rotate(TAU/6);disc(0,34,7,ink)}})}
 line(-185,60,185,60,"#bc8452",3);for(let i=0;i<40;i++){let y=10+35*Math.abs(sin(i*.34+t*9)*sin(t*3+i*.93));rect(-83+i*4,-29-y/2,2.4,y,gold)}
 for(let i=0;i<16;i++)rect(150+i*10,105,5,40,"#0a111d");
 text("DADU   /   01",-298,134,24,cream,3,"Segoe UI","left");disc(40,124,9,"#ff6553");glow(40,124,33,"#ff4025",.6+.35*sin(7*t));
 })
}
function closeShot(t,clock,home){
 if(home){
  rect(0,0,1600,900,"#131e2a");c.drawImage(I.story,1350,0,319,334,702-t*22,0,973,1018);rain(t);
  const shade=c.createLinearGradient(0,0,1600,0);
  shade.addColorStop(0,"#17141e");shade.addColorStop(.48,"#17141e");shade.addColorStop(.74,"#0a193486");shade.addColorStop(1,"#2f150e51");rect(0,0,1600,900,shade);
  glow(1472,430,214,gold,.32+.04*sin(7*t))
 }else{
  panel("vista",1.14+.04*t,.44,.53);rect(0,0,1600,900,"#29123680");
  alpha(.37,()=>rose(1094,415,301,t))
 }
 glow(440,436,572,"#9b5127",.63);
 paintMeera(c,I,clock,home?555:604,372,(home?1.54:1.85)+t*.058);
 shade(.7);particles(t,48)
}
function couriers(t){
 const slope=x=>684+33*sin(x*.0046)+.055*x;
 alpha(ease(t,1.95,2.73)*(1-ease(t,5.15,6.05)),()=>{
  c.fillStyle="#100f1c";c.beginPath();c.moveTo(0,900);
  for(let x=0;x<=1620;x+=8)c.lineTo(x,slope(x));
  c.lineTo(1620,900);c.fill();
  for(let i=0;i<6;i++)local(()=>{
   const x=223+157*i+(t-2)*93,phase=t*5.1+i*4,step=sin(phase),dark="#130f19";
   c.translate(x,slope(x)+2);
   c.scale(.83+rand(i)*.26,.83+rand(i)*.26);
   c.lineCap="round";
   const fall=5*Math.abs(step);
   for(let side of [-1,1]){
    const xf=step*side*30,knee=side*step*14+11,ankle=-Math.max(0,cos(phase)*side)*13;
    line(0,-49+fall,knee,-23,dark,12);line(knee,-23,xf,ankle,dark,10);line(xf,ankle,xf+10,ankle,dark,7)
   }
   c.translate(0,fall);
   c.beginPath();c.moveTo(7,-106);c.quadraticCurveTo(-13,-106,-18,-71);c.lineTo(-46,-28+5*sin(phase));c.lineTo(23,-33);c.lineTo(15,-94);c.fill();
   disc(10,-112,14,dark);line(9,-93,25,-67,dark,10);line(25,-67,42,-78,dark,10);
   line(-16,-97,-26,-59,"#8b4223",12);line(-18,-90,-23,-71,"#e7ad5f",10);
   line(42,-76,42,-53,dark,2);glow(42,-50,39,"#ff9132",.84);disc(42,-50,6,gold)
  })
 })
}
function intro(t){
 if(t<6.45){
  panel("fire",1.4-.058*t,.44,.57);rect(0,0,1600,900,"#2c071638");
  for(let i=0;i<5;i++)glow(200+i*300,650+sin(t*3+i)*40,340,"#ff661e",.14+.07*sin(t*11+i));
  particles(t,220,"#ff993e",1.95);shade();couriers(t);titleLine("Nalanda","THE JOURNAL    /    1193",t/4.1);
  if(t>4.3){const u=ease(t,4.3,6.15);for(let i=0;i<6;i++){let a=i*TAU/6+.35;const x=800+u*900*cos(a),y=440+u*440*sin(a);line(800,440,x,y,"#ffc97977",2);glow(x,y,56);disc(x,y,5,cream)}}
 }
 if(t>=5.89&&t<9.75)cut(t,5.89,.56,()=>{closeShot(t-6,4+t-6.34,true);titleLine("Pune","MEERA’S HOME    /    PRESENT DAY",(t-6)/3.5,-1)});
 if(t>=9.16&&t<12.98)cut(t,9.16,.55,()=>{panel("journal",1.25);rect(0,0,1600,900,"#391d1794");tape(t-9);shade();particles(t,42)});
 if(t>=12.4&&t<16.88)cut(t,12.4,.55,()=>{panel("mapsky",1+.04*(t-12.4),.64,.44);shade();const q=ease(t,12.8,15.75);
 for(let i=0;i<6;i++){let a=i*TAU/6+t*.58,x=988+266*cos(a),y=330+171*sin(a);alpha(ease(q,i*.1,i*.1+.48),()=>{glow(x,y,96);sprite("scroll",x,y,116,.25*sin(2*a))})}
 particles(t,105);thread(t,(t-12.5)/2.9)})
 if(t>=16.3&&t<19.58)cut(t,16.3,.55,()=>{panel("vault",1.35,.5,.42);rect(0,0,1600,900,"#080a23ab");rose(1075,423,305,-t,"#cd7af2");glow(1060,350,490,"#792aa7",.5);sprite("collectorcast",1010+(t-17)*26,650,890+(t-17)*86);particles(-t,110,"#e3a5ff");shade();thread(t,(t-16.5)/1.88,-1,384)})
 if(t>=19.1&&t<24.07){
  const seq=["bazaar","rann","regatta","gorge","baori","solar"],n=Math.min(5,Math.floor((t-19.1)/.77));
  const bg=j=>{const u=(t-19.1)/.77-j;panel(seq[j],1.03+u*.09,j%2?.85:.18,.43);shade();particles(t,75);thread(t,u*.92,1,355);
    text("0"+(j+1)+"   /   06",800,727,22,cream,6,"Segoe UI")};
  if(n)bg(n-1);cut(t,19.1+n*.77,.19,()=>bg(n))
 }
 if(t>=23.6&&t<27.47)cut(t,23.6,.46,()=>closeShot(t-23.6,67.91+t-19.22,false));
 if(t>=26.84&&t<31.15)cut(t,26.84,.62,()=>{
  panel("vista",1.07+.02*(t-25),.5,.5);rect(0,0,1600,900,"#04192cb9");shade();
  alpha(.37,()=>rose(800,452,355,t*.41));particles(t,155);
  const a=ease(t,26.95,27.75);alpha(a,()=>{c.shadowColor="#020c1a";c.shadowBlur=19;text("T H E",800,302,30,gold,9,"Segoe UI");text("Six Lost",800,453,150,cream,3);text("Scrolls",800,602,148,gold,4);line(540,659,1060,659,gold,1.5);disc(800,659,6,cream)});
  thread(t,(t-25.8)/2.1,1,590);bird(t,1910-(t-27.7)*685,187+45*cos(t*2),165,-1)
 })
 if(t>=30.55)cut(t,30.55,.6,()=>{panel("bazaar",1.16-.03*(t-31),.43,.4);runner(t,20+(t-30.55)*341,784,253);bird(t,240+(t-30.55)*348,392+53*sin(2*t),122);particles(t);shade();titleLine("Hampi","I    /    KARNATAKA",(t-30.55)/5.45)})
}
const chapters=[
 ["chariot","rann","arrival2","Dholavira","II    /    GUJARAT"],
 ["riverscroll","river","regatta","Alappuzha","III    /    KERALA"],
 ["strength","falls","haven","Meghalaya","IV    /    KHASI HILLS"],
 ["patience","rang","mela","Abhaneri","V    /    RAJASTHAN"],
 ["ceiling","solar","guru","Konark","VI    /    ODISHA"],
 ["mapsky","nalanda","vault","The Last Library","NALANDA    /    BIHAR"]
]
function ripple(x,y,t){
 for(let n=0;n<5;n++){let f=frac(t*.55+n/5);alpha((1-f)*.78,()=>{c.strokeStyle="#bbfaff";c.lineWidth=3;c.beginPath();c.ellipse(x,y,450*f,74*f,0,0,TAU);c.stroke()})}
}
function bridge(j,t){
 const [a,b,d,name,cap]=chapters[j],q=t/7;
 if(t<2.7){
  panel(a,1.18-.062*t,.55,.52);shade();particles(t+10,94);
  if(j===0){glow(825,545,246);sprite("wheelA",818,536,330,t*1.7)}
  if(j===1)ripple(1015,686,t);
  if(j===2){glow(840,517,175);bird(t,1580-t*620,223+92*sin(2*t),170,-1)}
  if(j===3)glow(1230,220,203,"#d3ff58");
  if(j===4)alpha(.64,()=>rose(865,202,149,-t));
  if(j===5)for(let i=0;i<6;i++){let angle=i*TAU/6+t*.7;glow(1000+260*cos(angle),337+156*sin(angle),89)}
  thread(t,t/1.89,1,472)
 }
 if(t>1.98&&t<4.94)cut(t,1.98,.66,()=>{
  panel(b,1.17-.044*(t-2),.3,.53);shade();particles(t,90,j===1?"#9af7fc":gold);
  if(j===0){for(let i=0;i<13;i++){const x=i*150-158+170*(t-2);alpha(.3,()=>glow(x,570+sin(i)*83,105,"#f7cc96"))}bird(t,(t-2)*567,230+77*sin(t),117)}
  if(j===1)for(let i=0;i<75;i++){const f=frac(rand(i)+t*.34);disc(1600*rand(i+4)+32*sin(2*t+i),952-1000*f,rand(i+12)*13,"#d8ffff7d",1.6)}
  if(j===2){for(let i=0;i<172;i++){let x=1600*rand(i),y=950*frac(t*(.54+rand(i+4))+rand(i+2));line(x,y,x-8,y+45,"#d9f5ff76",1.7)}bird(t,1700-(t-2)*671,416+100*sin(3*t),193,-1)}
  if(j===3){for(let i=0;i<3;i++){const x=480+320*i,y=380+85*sin(3*t+i*1.5);line(x,50,x,y,gold,2);local(()=>{c.translate(x,y);c.scale(.26+.74*Math.abs(cos(2*t+i)),1);disc(0,0,91,"#4a1d22");rose(0,0,88,t+i);text(["☀","☾","❀"][i],0,23,70,gold,0,"Segoe UI")})}}
  if(j===4){const f=ease(t,2.2,4.3);glow(1150,642-f*501,340,"#ffca64",.8);line(1150,642-f*501,256+617*f,737,gold,3)}
  if(j===5){const s=1+.86*ease(t,2,4.78);sprite("gatehub",800,522,586*s);glow(801,521,460*ease(t,2.1,4.8)+1,gold)}
 })
 if(t>4.25)cut(t,4.25,.65,()=>{
  panel(d,j===5?1+(t-4.2)*.11:1.06+(t-4.2)*.025,.57,.46);shade();particles(t,95);
  if(j===1){let y=191+(t-4.25)*112;const w=89+(t-4.25)*58;for(let i=0;i<3;i++)ripple(790,y+w*.45+i*40,t+i);sprite("crew",790,y,w)}
  if(j===2){bird(t,(t-4.15)*597,360+70*cos(2*t),188);for(let k=0;k<6;k++){let f=ease(t,4.2+k*.1,6.1+k*.1);c.lineWidth=5;c.strokeStyle=k%2?"#bcc67a":"#6e833c";c.beginPath();for(let i=0;i<=100*f;i++)c.lineTo(99+i*14,346+k*6+156*sin(i*PI/100)+4*sin(i*.38+k));c.stroke()}}
  if(j===3){for(let i=0;i<8;i++)glow(40+211*i,160+82*sin(i*2),40+16*sin(5*t+i))}
  if(j===4)glow(309,337,198,"#fca546",.74)
  if(j===5){for(let i=0;i<6;i++){const a=TAU*i/6+t*.48,x=809+483*cos(a),y=407+250*sin(a);glow(x,y,64);sprite("scroll",x,y,98,.28*sin(a*3))}}
 })
 titleLine(name,cap,(t-3.43)/3.57,j===3?-1:1)
}
function outro(t){
 if(t<3.22){panel("vault",1.16-t*.046);sprite("gatehub",800,467,540+210*ease(t,0,2));glow(800,502,560*(1-ease(t,.9,2.6))+4);particles(t,170);shade()}
 if(t>=2.49&&t<7.62)cut(t,2.49,.7,()=>{panel("reunion",1.02+.039*(t-2.5),.52,.31);shade();particles(t,99);glow(295,244,233,gold,.26);glow(1427,185,220,gold,.29)})
 if(t>=6.9)cut(t,6.9,.7,()=>{panel("epilogue",1.2-.025*(t-7),.35,.4);shade();particles(t,88);bird(t,1680-420*(t-7),160+65*sin(3*t),104,-1)});
 alpha(ease(t,9.35,11),()=>{rect(0,0,1600,900,"#041625d9");alpha(.24,()=>rose(800,436,322,t*.3));text("SIX STORIES. SIX PLACES.",800,378,29,gold,7,"Segoe UI");text("Keep them alive.",800,502,98);line(620,580,980,580,gold,1.5);glow(800,580,38);particles(t,58)});
}
function demo(t){
 if(t<2.8){closeShot(t+.19,4+t-.15,true);titleLine("Pune","MEERA’S HOME    /    PRESENT DAY",t/2.8,-1)}
 else if(t<4.85)intro(9.72+(t-2.8)*1.26)
 else if(t<6.77)intro(2.97+(t-4.85)*1.37)
 else if(t<9.3)intro(16.92+(t-6.77)*.85)
 else if(t<12.6)intro(19.1+(t-9.3)*1.4)
 else if(t<14.23)closeShot(t-12.6,67.91+t-9.35,false)
 else if(t<16.62)intro(27.47+(t-14.23)*1.28)
 else intro(31.05+(t-16.62)*1.94)
}
window.render=(j,t,duration,w=1920)=>{
 if(canvas.width!==w){canvas.width=w;canvas.height=w*9/16}
 c.setTransform(w/1600,0,0,w/1600,0,0);
 rect(0,0,1600,900,ink);
 if(j===0)intro(t);else if(j===7)outro(t);else if(j===8)demo(t);else bridge(j-1,t);
 const a=1-ease(t,0,.31)*(1-ease(t,duration-.42,duration-.04));alpha(a,()=>rect(0,0,1600,900,"#030c12"));bands();
 return canvas.toDataURL('image/jpeg',.934).split(',')[1]
}
