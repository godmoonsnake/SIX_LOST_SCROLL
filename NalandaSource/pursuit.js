// Rear-view pursuer. The cape is a connected cloth grid attached to the shoulders.
// Lane changes trail Meera and a shorter left stride gives the chase a limp.
function createPursuer(){
 const rig=joint(scene),body=joint(rig),head=joint(body,0,1.02,0)
 const coat=0x2b1e2b,boot=0x24192a,brass=0xe9a74c,silver=0xc7c2be,skinTone=0xb86541
 const mat=(color)=>new MeshStandardMaterial({color,roughness:color===brass?.36:.83,metalness:color===brass?.48:0})
 function solid(parent,geometry,color,x,y,z){
  const mesh=new Mesh(geometry,mat(color))
  mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 function oval(parent,x,y,z,a,b,c,color){
  const mesh=solid(parent,new SphereGeometry(1,14,10),color,x,y,z)
  mesh.scale.set(a,b,c);return mesh
 }
 function band(parent,y,r,h,color){
  const mesh=solid(parent,new CylinderGeometry(r,r*.99,h,16),color,0,y,0)
  mesh.scale.z=.7;return mesh
 }
 function limb(parent,length,r,color){
  return solid(parent,new CapsuleGeometry(r,length-1.1*r,4,10),color,0,-length/2,0)
 }
 const light=new DirectionalLight(0xffdf9b,2.7);light.position.set(-3,6,2)
 const rim=new DirectionalLight(0xffab4a,3.4);rim.position.set(0,4,-6)
 scene.add(light,rim,new HemisphereLight(0xffecd8,0x947389,1.36))
 oval(body,0,.42,0,.35,.56,.22,coat)
 oval(body,0,.74,0,.46,.21,.225,coat)
 band(body,.12,.313,.085,brass)
 band(body,.89,.22,.105,coat);band(body,.94,.219,.029,brass)
 oval(head,0,.138,0,.219,.266,.212,skinTone)
 oval(head,0,.226,.04,.252,.25,.247,silver)
 for(let i=0;i<22;i++){
   const a=(i-10.5)*.15
   const lock=oval(head,Math.sin(a)*.21,.18+.048*Math.cos(a)+.018*Math.sin(i*5),.04+.194*Math.cos(a),.047,.185+.024*Math.cos(i),.066,[0xb8a9a6,0xd2c7bc,0x9d9096][i%3])
   lock.rotation.set(.27+.15*Math.sin(i*1.6),a*.2,-.56+.25*Math.cos(i*.45))
 }
 const limbs=[-1,1].map(side=>{
   const hip=joint(rig,.166*side,0,0),knee=joint(hip,0,-.55,0)
   limb(hip,.56,.145,boot);limb(knee,.5,.108,boot);band(knee,-.24,.128,.04,brass)
   oval(knee,0,-.475,-.075,.126,.105,.225,boot)
   const arm=joint(body,side*.395,.72,0),elbow=joint(arm,0,-.4,0)
   limb(arm,.41,.124,coat);limb(elbow,.38,.101,coat)
   band(elbow,-.305,.116,.068,brass);oval(elbow,0,-.399,0,.092,.125,.09,skinTone)
   oval(arm,0,.048,0,.158,.071,.14,brass)
   return {side,hip,knee,arm,elbow}
 })
 const nx=18,ny=18,cloth=new PlaneGeometry(1,1,nx,ny),pos=cloth.attributes.position
 const fabric=document.createElement("canvas");fabric.width=384;fabric.height=512
 const c=fabric.getContext("2d"),dye=c.createLinearGradient(0,0,0,512)
 dye.addColorStop(0,"#261220");dye.addColorStop(.52,"#851727");dye.addColorStop(1,"#48041a")
 c.fillStyle=dye;c.fillRect(0,0,384,512)
 c.strokeStyle="#d69942"
 for(const edge of [5,14,28,32]){
  c.lineWidth=edge===14?6:2;c.strokeRect(edge,edge,384-edge*2,512-edge*2)
 }
 c.translate(192,193)
 for(let i=0;i<24;i++){
  c.rotate(Math.PI/12);c.lineWidth=i%2?2:4
  c.beginPath();c.ellipse(0,76,i%2?4:8,i%2?18:33,0,0,Math.PI*2);c.stroke()
 }
 for(const radius of [18,39,43,114,119]){
  c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke()
 }
 const silk=new CanvasTexture(fabric);silk.colorSpace=SRGBColorSpace;textures.set("pursuitCape",silk)
 const cape=new Mesh(cloth,new MeshStandardMaterial({map:silk,side:DoubleSide,roughness:.89}))
 cape.frustumCulled=false;body.add(cape)
 const shade=flat(atlas("shade"),0,.055,0,1.72,1.1)
 let sideX=-1.4,lastTime=0
 return function chaseStep(){
  const danger=Math.max(1-lead/100,1-clamp((deadline-penalty-time-gateTime)/5,0,1))
  rig.visible=shade.visible=(mode==="run"||mode==="gate")&&danger>.08&&!save.quiet
  if(!rig.visible){sideX=-1.4;lastTime=time;return}
  const t=time+gateTime,step=t*10.45+.14*Math.sin(t*10.45),lift=Math.sin(step)
  const target=x*.58+(x>1?-1.18:x< -1?1.18:-1.29)
  sideX=mix(sideX,target,1-Math.exp(-5*clamp(t-lastTime,0,.12)));lastTime=t
  const close=clamp((danger-.08)/.92,0,1)
  rig.position.set(sideX,1+.09*Math.abs(lift)-.075*lift,4.77-2.54*close)
  rig.rotation.y=.11*(sideX-x)
  shade.position.x=sideX;shade.position.z=rig.position.z
  body.rotation.set(-.29+.04*lift,.15*lift,-.085+.044*lift)
  head.rotation.set(.19,-.1*lift,.09)
  for(const {side,hip,knee,arm,elbow} of limbs){
   const v=lift*side
   hip.rotation.x=.23+v*(side<0?.53:.77)
   knee.rotation.x=-.19-.92*Math.max(0,Math.cos(step)*side)
   arm.rotation.x=side<0?.45:-.36-.86*v
   arm.rotation.z=side*.22
   elbow.rotation.x=side<0?1.32:1.03+.28*v
   elbow.rotation.z=side<0?.76:0
  }
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const u=i/nx*2-1,v=j/ny,phase=t*9-v*9+u
   pos.setXYZ(j*(nx+1)+i,u*(.39+.32*v)+.19*v*Math.sin(t*5-v*5),.84-v*(1.13+.14*Math.cos(phase)),.16+.83*v+.075*Math.sin(u*13)*v+.13*v*Math.sin(phase))
  }
  pos.needsUpdate=true;cloth.computeVertexNormals()
 }
}
const updatePursuer=createPursuer()
