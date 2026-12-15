// Named anchors fail closed if the supplied desktop bundle changes.
module.exports=function integrate(src,sub){
 function span(first,last,replace){
   const from=src.indexOf(first),to=src.indexOf(last,from);
   if(from<0||to<0||to-from>2400)throw Error("Unexpected bundle around "+first);
   sub(src.slice(from,to),replace)
 }
 // Preserve the old long introduction in the Journal. New games get the short cut.
 sub('this.seen||(this.mode="boot")','this.mode=""')
 sub('ki=3,jr=0,_e("lane");if(C==="mute"', 'ki=3,jr=0,lc(),so(),window.playScrollFilm(0,nt,te.captions).then(()=>{As=false;_e("lane")});if(C==="mute"')
 sub('i===18&&(w.finished=!0),this.h.commit(),this.reset(),this.h.music(),g&&this.revealVault?.()',`i===18&&(w.finished=!0),this.h.commit();
   if(i===18&&!Zt.demo&&!rs){
     lc();so();window.playScrollFilm(8,w).then(()=>{As=false;this.reset();this.h.music();Kt()});return
   }
   this.reset(),this.h.music(),g&&this.revealVault?.()`)
 sub("function vC(){",`window.inkRoad.bind({
   save:()=>nt,refresh:Kt,pause:gi,action:Be,inLane:()=>tt==="lane",
   busy:()=>As||!!$t||te.active||!!document.querySelector("#skyQuest"),
   duel:()=>tt==="konark"&&Ae.duel,moves:()=>Be("folio")
 });function vC(){`)
 sub('function Be(C){',`function Be(C){
   if(C.startsWith("atlas"))return window.inkRoad.act(C);
   if(C==="folio"&&tt==="konark"&&Ae.duel&&!$t)return Ae.input("folio");
 `)
 sub('const C=Ft("Restart checkpoint","reset")',`if($t==="atlas"){ze.innerHTML=window.inkRoad.atlas(nt,false);return}const C=Ft("Restart checkpoint","reset")`)
 sub('ze.innerHTML=F+ge.ui()',`const menu=ge.ui();ze.innerHTML=ge.mode==="map"?window.inkRoad.atlas(nt,true):F+menu`)
 sub('this.tricksOpen=!1,this.mode=i,this.cursor=0','this.tricksOpen=!1,i==="map"&&window.inkRoad.open(window.inkRoad.index("lane",this.h.save)),this.mode=i,this.cursor=0')
 sub('if(Yi.needed(C)){lc(),so(),Jr?.enter(C),Yi.prepare(C).then(()=>{As=!1,_e(C)});return}',`if(Yi.needed(C)||(!roadReady&&tt!==C&&["arrival","lane","dholavira","kerala","meghalaya","abhaneri","konark"].includes(C))){
   lc();so();Jr?.enter(C);
   if(C==="lane"&&nt.stage==="lane")fi();window.inkRoad.load(C,nt,()=>Yi.needed(C)?Yi.prepare(C):Promise.resolve()).then(()=>{As=false;_e(C,true)});return
 }`)
 sub('if(this.duel)return this.fightEnd.ui();',`if(this.duel){
   const d=this.fightEnd;
   document.body.dataset.part=String(this.p);document.body.dataset.state=d.mode;
   return window.inkRoad.fight(d,this.h.btn)
 }`)
 sub('if(this.duel)return this.fightEnd.input(i);',`if(this.duel){
  const d=this.fightEnd;
  if(i==="folio"||i==="hint"){
   if(["wheel","portal","binding"].includes(d.mode))return;
   if(d.folio){d.mode=d.folio;d.folio=null}
   else {d.folio=d.mode;d.mode="help"}
   this.h.held.clear();this.h.refresh();return
  }
  if(d.folio){if(i==="use")this.input("folio");return}
  return d.input(i)
 }`)
 // Preserve the original unlock points. A replay of an earned scroll is silent.
 sub('C==="echo"&&(nt.scroll=!0)','C==="echo"&&window.inkRoad.learn(nt,0)')
 for(const [n,expr] of ['i>=9&&(this.h.save.rivers=!0)','i>=8&&(this.h.save.strength=!0)','i===8&&(this.h.save.roots=!0)','i===13&&(this.h.save.strings=!0)'].entries())
   sub(expr,expr.split("&&")[0]+"&&window.inkRoad.learn(this.h.save,"+(n+1)+")")
 sub('i===8&&(w.light=!0)','i===8&&window.inkRoad.learn(w,5)')
 sub('this.used|=1<<i','window.inkRoad.combine(this,i)')
 sub('this.sparks=[],this.mode="brief"','this.sparks=[],this.unitedAt=-10,this.folio=null,this.mode="brief"')
 span('for(let E of this.sparks)for(let M=0;M<17;M++)','this.flash&&','window.inkRoad.fx(i,this);')
 sub('s(this.cue,684,100,16,this.warning?m:o)','s(this.melee?this.melee.spec.label:this.counter?"Eclipse":this.action==="exposed"?"Exposed":this.ward==="none"?"":this.ward.toUpperCase(),684,100,16,this.warning?m:o)')
 span('n(414,135,452,40),s(this.objective','}i.restore()}}const da=',`if(this.streak>=2&&this.chain)s(this.streak+" ×",R.x,276,24,Ci[1]);
   n(522,622,236,46);s("Q   ·   Scroll wheel",640,652,20,t)`)
 sub('!this.active||g<578||g>646||(i>=304&&i<=769?this.input("use"):i>=781&&i<=976&&this.input("wheel"))','this.active&&g>=622&&g<=668&&i>=522&&i<=758&&this.input("wheel")')
 sub('Chotu snatches the keys. Bhanwar Lal ji knots the glowing strings Meera left around the Collector’s wrists. The police take him away as Meera runs to Dadu.', 'Chotu snatches the keys. The last thread snaps. The Collector staggers up, clutching his injured side. Meera races for the library as he limps after her.')
 sub('The library doors open to everyone. Bah Kyn turns a page with both hands.', 'With the Collector in custody, the library doors open to everyone. Bah Kyn turns a page with both hands.')
}
