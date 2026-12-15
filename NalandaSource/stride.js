// Joint pivots use the 314 x 418 rear-view cell of the original wardrobe atlas.
// Positive Z points back toward the player. All parts remain in the 3D scene.
const UNIT=1/166
function joint(parent,x=0,y=0,z=0){
 const j=new Group();parent.add(j);j.position.set(x,y,z);return j
}
const dust=Array.from({length:12},(_,i)=>{
 const o=flat(atlas("shine"),0,.063,0,.12,.34)
 o.material.blending=AdditiveBlending;o.material.color.set(i%2?0xffefb1:0xffc675)
 return o
})
const bodyRig=joint(scene),spine=joint(bodyRig),headJoint=joint(spine,0,162*UNIT,.012)
const limbs=[],parts=[]
function skin(parent,origin,points,order,frame="lane5"){
 const map=atlas(frame),w=map.image.width,h=map.image.height
 const shape=points.map(([u,v])=>new Vector2(u,v))
 const geo=new BufferGeometry()
 geo.setAttribute("position",new Float32BufferAttribute(points.flatMap(([u,v])=>[(u-origin[0])*UNIT,(origin[1]-v)*UNIT,0]),3))
 geo.setAttribute("uv",new Float32BufferAttribute(points.flatMap(([u,v])=>[u/w,1-v/h]),2))
 geo.setIndex(ShapeUtils.triangulateShape(shape,[]).flat())
 const m=new Mesh(geo,new MeshBasicMaterial({map,side:DoubleSide,transparent:true,depthWrite:false,alphaTest:.05,forceSinglePass:true}))
 m.renderOrder=order;parent.add(m);parts.push(m);return m
}
skin(spine,[166,256],[[138,88],[189,87],[210,118],[196,147],[191,159],[204,185],[219,226],[231,278],[105,284],[103,234],[128,160],[119,120]],6)
skin(headJoint,[166,94],[[106,8],[227,8],[217,79],[191,94],[172,112],[145,99],[120,79]],9)
const scarf=joint(spine,-32*UNIT,149*UNIT,.037)
skin(scarf,[134,107],[[28,86],[117,83],[144,101],[137,125],[112,154],[90,182],[74,205],[25,188]],10)
for(const s of [-1,1]){
 const leg=joint(bodyRig,s*.087,.04),shin=joint(leg,0,-.39),arm=joint(spine,s*.201,.818),fore=joint(arm,s*.113,-.295)
 const thigh=skin(leg,[148,247],[[115,246],[165,247],[167,323],[124,327],[113,288]],2)
 const boot=skin(shin,[149,311],[[122,301],[165,302],[166,389],[124,390]],3)
 if(s===1){thigh.scale.x=-1;boot.scale.x=-1}
 if(s<0){
  skin(arm,[133,120],[[99,112],[131,107],[144,136],[123,175],[99,170],[105,143]],5)
  skin(fore,[114,169],[[101,158],[124,165],[106,208],[105,235],[74,232],[71,201]],7)
 }else{
  skin(arm,[199,120],[[185,106],[214,93],[232,159],[228,178],[210,178],[195,145]],5)
  skin(fore,[218,169],[[205,162],[229,150],[254,223],[228,238],[218,201]],7)
 }
 limbs.push({s,leg,shin,arm,fore})
}
let releasePose=0,lateral=0,lateralSpeed=0,camX=0,camY=0,birdX=1.1,bank=0,lift=0,vertical=0,slidePose=0,landing=0,buffer=0,cycle=0
const smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}
const mix=(a,b,t)=>a+(b-a)*t
function resetStride(){
 releasePose=lateral=lateralSpeed=camX=camY=bank=lift=vertical=slidePose=landing=buffer=cycle=0;birdX=1.1
}
function leap(){
 if(lift>.001||vertical>0){if(vertical<0&&lift<1.04)buffer=.155;return}
 releasePose=slidePose;vertical=9.95;slide=-2;landing=0;buffer=0
}
function duck(){
 buffer=0
 if(time-slide>.77)slide=time-.096*slidePose
 if(lift>0||vertical>0)vertical=Math.min(vertical,-6.8-lift*4.6)
}
function advanceStride(dt){
 // A damped spring preserves lateral velocity on reversals and multiple taps.
 const k=31,offset=lateral-lane*spacing,v=lateralSpeed+k*offset,f=Math.exp(-k*dt)
 lateral=lane*spacing+(offset+v*dt)*f
 lateralSpeed=clamp((lateralSpeed-v*k*dt)*f,-17,17)
 x=clamp(lateral,-spacing,spacing)
 bank=mix(bank,clamp(lateralSpeed/22,-.78,.78),1-Math.exp(-23*dt))
 buffer=Math.max(0,buffer-dt)
 if(vertical||lift){
  const gravity=vertical>0?24.8:27.7
  lift+=vertical*dt-gravity*.5*dt*dt;vertical-=gravity*dt
  if(lift<=0){lift=vertical=0;landing=1;if(buffer>0)leap()}
 }
 landing=Math.max(0,landing-dt*6.7)
 const phase=time-slide
 releasePose=Math.max(0,releasePose-dt*10)
 slidePose=Math.max(smooth(releasePose),smooth(phase/.096)*(1-smooth((phase-.635)/.18)))
 cycle+=dt*(2.04+time*.0045)*pi*2
 camX=mix(camX,x,1-Math.exp(-9*dt))
 camY=mix(camY,lift*.16-slidePose*.17,1-Math.exp(-8*dt))
 birdX=mix(birdX,x*.64+1.2-1.66*smooth((x+.25)/spacing),1-Math.exp(-6*dt))
}
function animateRunner(){
 const trip=1-smooth((time-stumble)/.36),crouch=slidePose,air=smooth(lift/.75)*(1-crouch)
 const running=mode==="run"||mode==="pause"
 const run=(running?1:0)*(1-air)*(1-crouch)*(1-trip)
 const step=Math.sin(cycle),bounce=step*step*.066*run
 const press=Math.sin(landing*pi)*(1-crouch)
 bodyRig.position.set(x,.77+bounce+lift-.43*crouch-.145*press-.13*trip,0)
 bodyRig.rotation.z=-bank*.18
 spine.rotation.x=-.11-.04*run*Math.sin(2*cycle)+ .78*crouch-.22*air-.28*press-.32*trip
 spine.rotation.y=.107*step*run-.13*air-bank*.17
 spine.rotation.z=.029*step*run-.38*crouch
 headJoint.rotation.x=-spine.rotation.x*.88
 headJoint.rotation.z=-bodyRig.rotation.z*.56
 scarf.rotation.z=.085*Math.sin(time*12)+.13*Math.cos(time*6)+.24*air-.42*crouch-.23*bank
 scarf.rotation.y=.17*Math.sin(time*8)+.18
 for(const {s,leg,shin,arm,fore} of limbs){
  const swing=step*s,back=Math.max(0,-Math.cos(cycle)*s)
  leg.rotation.x=mix(.08+run*(swing*.64+back*.31)+air*(s===1?1.25:.34)+.55*press,1.39+(s<0?.38:0),crouch)
  leg.rotation.z=s*(.046+.17*air+.42*crouch)
  leg.rotation.y=crouch*(s===1?-.3:-.1)
  shin.rotation.x=mix(-.16-run*(back*1.08+.12)-air*(s===1?.92:1.3)-press*1.08,s===1?-.19:-1.23,crouch)
  arm.rotation.x=mix(-swing*run*.78+air*(s===1?-.25:.24),-.24,crouch)
  arm.rotation.z=s*(.04+.14*run+1.02*air+.84*crouch+.24*trip)-bank*.29
  fore.rotation.x=.21+.62*run+.12*air+.14*crouch
  fore.rotation.z=s*(air*.37+.27*crouch)
 }
 dust.forEach((o,i)=>{
  const s=i%2?1:-1,t=(time*3.2+i*.382)%1
  o.position.set(x+s*(.19+t*(.23+.07*(i%4)))-bank*t,.065,.16+t*(1.1+1.58*crouch))
  o.scale.set(.095+.16*t,.29+.29*t+crouch*.51,1)
  o.material.opacity=running?(1-t)*(.14*run+.83*crouch+.85*press):0
 })
 shadow.position.x=x;shadow.material.opacity=1-lift*.32
 shadow.scale.set(1.96-.32*air,1.16+1.3*crouch,1)
 bird.position.set(birdX,2.42+.16*Math.sin(time*4)+lift*.48,-.88)
 bird.material.rotation=bank*.15+.084*Math.sin(time*6)
 setFrame(bird,Math.sin(time*18)>0?"up":"down",.79,false)
 bird.material.color.set(p.books.length===12?gold:0xffffff)
 glow.position.set(x,1.15+lift,-.13);glow.material.opacity=clamp((flash-time)*2.7,0,1)
 camera.position.set(camX*.28,4.38+camY,8.15)
 camera.lookAt(camX*.15,1.32+camY,-5.7)
}
