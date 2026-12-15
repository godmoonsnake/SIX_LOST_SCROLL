// Route diagrams use the campaign stamp identifiers. They are not geographic surveys.
;(() => {
 const regions = [
 ["Hampi","Karnataka","vista","#ffbd68","Echo Strike","Shatter violet wards","Q · Break the seals, including one in midair","M44 210 Q174 128 270 200 T580 180 T850 210","bazaar patrol pillars escape warden wheels echo","Bazaar|Lanterns|Pillars|Corridor|Guardian|Chariot|Echo gate"],
 ["Dholavira","Gujarat","rann","#80e5ef","Water Walker","Restore stamina and block low waves","WASD · Dive and gather three air pockets","M0 68H180V154H390V70H586V170H844","1 2 3 4 5 6 7 8 10 12","Buried gate|Upper tank|East tank|Great tank|Seals|Citadel|Market|South gate|Water Walker|Cistern"],
 ["Alappuzha","Kerala","regatta","#ffa080","Kalari Arts","Break armour at close range","Q · Spin through the screen, F · Slam the lock","M-4 255Q240 0 383 176T856 36","1 2 3 4 5 6 7 9","Kalari|Sparring|Pearl dive|Regatta|Captain I|Captain II|Captain III|Kalari Arts"],
 ["Meghalaya","Living root bridges","gorge","#b7ec84","Root Call","Bind the Collector in place","Q · Grow a ladder and a living bridge","M365 -6C50 102 752 232 314 340","1 2 3 4 6 8","First roots|Thorns|Ravine|Waterfall|Bridge|Root Call"],
 ["Abhaneri","Rajasthan","baori","#ffe199","Puppet Strings","Pull the Collector within reach","Q · Pull linked rings, Space · Swing across","M10 44H810V288H48V82H772V250H86V120H734V212H124","1 2 3 5 6 8 9 11 13","Curtain|Shadows|Encore|Descent|True path|Silent steps|Lanterns|Lieutenant|Strings"],
 ["Konark","Odisha","solar","#ffe069","Sunbeam","Reflect an incoming orb","E · Reflect light from a charged wheel","M20 260L254 44L416 190L550 58L812 234","1 2 3 5 6 7 9 10 11 12 14","First light|Turn light|Sun wheel|First pose|Dance|Sky chase|Storm I|Storm II|Rooftops|Last leap|Sunbeam"],
 ["Nalanda","Bihar","nalanda","#ceb4ff","Keeper of Dawn","Reach Dadu in the Last Library","Six keys and no stumbles unlock Eclipse","M-4 245Q400 35 840 245","19 20 21 wing","Voice|Flood|Eclipse|Last Library"]
 ];
 const schemes=[
 [209,136,189,66,153,219,132],[238,171,80,149,71,165,247,162,72,168],
 [158,90,173,249,148,73,147,226],[209,91,164,69,177,110],
 [95,165,236,164,87,157,231,159,90],[230,156,74,147,228,158,74,147,228,154,78],[223,108,212,80]
 ];
 const travel=[0,1,2,3,4,5,7],flags=["scroll","rivers","strength","roots","strings","light"];
 const stamps=(s,j)=> j===6?s.sky?.won:s.restored?.[j];
 const scenes=["hampi","dholavira","kerala","meghalaya","abhaneri","konark","library"];
 const index=(scene,s)=>scene==="lane"?Math.min(6,s.restored?.filter(Boolean).length||0):scene==="konark"&&s.sun>=14?6:Math.max(0,scenes.indexOf(scene));
 const style=document.createElement("style");style.textContent=/*ATLAS_CSS*/;document.head.append(style);
 const picture=name=>"url("+/*ART_PATHS*/[name]+")";
 const svg=(r,j,owned,cursor)=>{
   const yy=schemes[j],names=r[9].split("|");
   const xy=yy.map((y,i)=>[54+Math.round(i*712/(yy.length-1)),y]);
   const route=xy.map(([x,y],i)=>(i?"L":"M")+x+" "+y).join(" ");
   const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
   const wheel=(x,y,r)=>'<g transform="translate('+x+' '+y+')"><circle r="'+r+'"/><circle r="'+r*.78+'"/>'+repeat(16,i=>'<path transform="rotate('+i*22.5+')" d="M0 0V-'+r+'"/>')+'</g>';
   const mark=[
    repeat(6,i=>'<path transform="translate('+(205+i*67)+' 0)" d="M0 38h44v14h-6v73h6v12H0v-12h6V52H0zM15 60v56M28 60v56"/>'),
    repeat(3,i=>'<path transform="translate('+(95+i*246)+' 177)" d="M0 0h123v88H0zM10 10h103v68H10zM20 20h83v48H20z"/>'),
    repeat(3,i=>'<g transform="translate('+(110+228*i)+' '+(48+i*43)+')"><path d="M0 0Q56 36 165 -12Q123 45 0 0Z"/>'+repeat(7,k=>'<path d="M'+(25+15*k)+' 0l-16 37"/>')+'</g>'),
    repeat(7,i=>'<path d="M40 '+(50+i*6)+'Q420 '+(285-i*13)+' 780 '+(50+i*6)+'"/>')+repeat(12,i=>'<path d="M'+(100+55*i)+' 90v75"/>'),
    repeat(7,i=>'<rect x="'+(160+i*26)+'" y="'+(12+i*17)+'" width="'+(500-i*52)+'" height="'+(297-i*34)+'"/>'),
    wheel(412,164,147),repeat(5,i=>'<path transform="translate('+(165+100*i)+' 85)" d="M0 128V20L48 0L96 20V128H70V60Q48 16 26 60V128Z"/>')
   ][j];
   return '<svg viewBox="0 0 820 324" role="group" aria-label="'+r[0]+' chapter route"><g fill="none" stroke="currentColor" opacity=".38" stroke-width="2">'+mark+'<path d="'+r[7]+'" stroke-width="8" opacity=".52"/></g><path d="'+route+'" stroke="#092027" stroke-width="8" fill="none"/><path d="'+route+'" stroke="currentColor" stroke-width="3.5" stroke-dasharray="6 5" fill="none"/>'+xy.map(([x,y],i)=>{
     const active=cursor===i;
     return '<g data-stop="'+i+'" tabindex="0" role="button" aria-label="'+names[i]+'" transform="translate('+x+' '+y+')">'+(active?'<circle r="25" stroke="white" stroke-width="2" fill="none"/>':'')+'<circle r="17" fill="'+(owned[i]?'currentColor':'#102833')+'" stroke="currentColor" stroke-width="2"/><text y="6" fill="'+(owned[i]?'#10232a':'white')+'">'+(owned[i]?'✓':i+1)+'</text><text class="legend" y="'+(y<126?-32:43)+'">'+names[i]+'</text></g>'
   }).join("")+'</svg>';
 };
 const observations=[
  "Chotu has a lead on the missing key.|Lantern light sweeps the old market path.|The stone pillars answer one another in song.|The corridor narrows beyond the pillars.|A final verse echoes through the hall.|The chariot wheels turn together.|The first scroll sends sound through stone.",
  "Sand covers the old entrance.|The upper reservoir receives the first water.|The eastern channel crosses dry ground.|Two streams converge at the great reservoir.|A chamber hides the seals of the city.|The citadel stands above the reservoirs.|Footsteps carry through the lower market.|The southern exit leads back toward water.|Blue rings spread from each footfall.|The last crossing rises with the water.",
  "Gurukkal Amma watches Meera find her footing.|The practice ground fills with dust.|A pearl glints below the surface.|An entire boat moves to one rhythm.|The prize box is on the captain’s deck.|A rolling deck makes balance difficult.|The crew is waiting at the jetty.|The third scroll honours the whole crew.",
  "Bah Kyn shows Meera the youngest strand.|Thorns crowd the new growth.|Mist hides the far edge of the gorge.|Spray rises between the ledges.|Smoke drifts over the old crossing.|New buds grow beyond the hollow tree.",
  "A puppet king greets the sun.|The queen has a secret about the moon.|The final bow brings the audience to its feet.|The steps fold down toward the water.|Three brass symbols mark the path.|Sound travels far in the well.|Shadows move between the lanterns.|Someone waits on the last landing.|A thread of gold points toward the coast.",
  "Dawn brushes the edge of a stone wheel.|Reflections cross the courtyard.|A long shadow passes between the spokes.|Guru Sanjukta demonstrates a pose.|The carvings seem to share a rhythm.|A searchlight crosses the sky.|A storm rolls in from the sea.|The wind catches Meera’s scarf.|Chotu carries a message beyond the roof.|The shore comes into view.|Six trails meet on a single page.",
  "A violet seal hums beneath the sun disk.|Reflections ripple across the shelves.|The hall falls into shadow.|Dadu waits beyond the moonlit causeway."
 ].map(s=>s.split("|"));
 let tab=0,book=false,api,reward=null,focusStop=-1;
 function atlas(s,lane){
   const j=tab,r=regions[j],ids=r[8].split(" "),has=s.stamps||[],owned=ids.map(k=>has.includes(Math.min(5,j)+"/"+k));
   if(j===6&&s.sky?.won)owned[3]=true;
   const count=has.filter(k=>k!=="5/wing").length;
   const next=owned.indexOf(false),rank=count>=54?"Master archivist":count>=36?"Curator":count>=18?"Story keeper":"Explorer";
   const button=(a,t,active=false)=>'<button data-do="'+a+'" class="'+(active?'chosen':'')+'">'+t+'</button>';
   const stop=focusStop<0?next:focusStop;
   const pin=stop<0?'Every stop marked':(owned[stop]?'✓ ':'')+r[9].split("|")[stop]+'　·　'+observations[j][stop];
   const panel=book?'<div class="talents">'+regions.slice(0,6).map((v,i)=>'<div class="'+(s[flags[i]]?'earned':'')+'"><small>'+v[0]+' · '+(s[flags[i]]?'LEARNED':'LOCKED')+'</small><h3>'+v[4]+'</h3>'+v[6]+'<br><b>Collector · '+v[5]+'</b></div>').join("")+'</div><p>18 stamps · Bronze trail　 36 · Jade trail　 54 · Golden trail　 /　 Current best • '+(Number(s.sky?.bestPages)||0)+' of 12 pages</p>':
   '<div class="chart" style="background-image:linear-gradient(#06222e73,#031820a8),'+picture(r[2])+'">'+svg(r,j,owned,stop)+'</div><div class="pin" aria-live="polite">'+pin+'<span>Select a stop to inspect</span></div><div class="rail"><div><small>'+r[1]+'　 /　 '+owned.filter(Boolean).length+' of '+ids.length+' marked</small><h2>'+r[0]+'</h2>'+(next<0?'Every stop marked':'Next unmarked · '+r[9].split("|")[next])+'</div><div><small>'+(stamps(s,j)?'✦ RESTORED':j<6&&s[flags[j]]?'SCROLL FOUND':'CHAPTER REWARD')+'</small><h3>'+r[4]+'</h3>'+r[6]+'</div>'+(lane?button("warp"+travel[j],"Travel to "+r[0]+" ›",true):"")+'</div>';
   return '<section class="inkAtlas" style="--tone:'+r[3]+'"><header><b>DADU’S ATLAS</b><span>'+rank+'　✦ '+count+' / 54</span>'+button("atlasBook",book?"View routes":"Powers & rewards",book)+button(lane?"close":"atlasExit","Back · Esc")+'</header><nav>'+regions.map((v,i)=>button("atlas"+i,v[0],!book&&i===j)).join("")+'</nav>'+panel+(lane?'<footer>'+[6,8,9].map(i=>button("warp"+i,({6:"Dadu’s study",8:"Chotu’s perch",9:"Keeper notes"})[i])).join("")+'</footer>':'')+'</section>'
 }
 function act(k){
   if(k==="atlasExit"){api.pause("");return}
   if(k==="atlasBook")book=!book;
   else {tab=Number(k.slice(5));book=false;focusStop=-1}
   api.refresh();
 }
 function open(j){tab=j;book=false;focusStop=-1}
 function inspect(i){
   focusStop=i;api.refresh();
   document.querySelector('.inkAtlas [data-stop="'+i+'"]')?.focus({preventScroll:true})
 }
 window.addEventListener("click",e=>{
   const mark=e.target.closest?.(".inkAtlas [data-stop]");
   if(!mark)return;
   e.preventDefault();e.stopImmediatePropagation();inspect(Number(mark.dataset.stop))
 },true)
 window.addEventListener("keydown",e=>{
   if(!api||e.altKey||e.metaKey||e.ctrlKey||document.querySelector("#skyQuest")||document.querySelector("#scrollCompanion")?.shadowRoot?.querySelector("dialog[open]"))return;
   const scene=document.body.dataset.scene;
   if(e.repeat&&["KeyV","KeyM","KeyP"].includes(e.code)){e.stopImmediatePropagation();return}
   if(document.querySelector(".inkAtlas")){
     if((e.key==="Enter"||e.key===" ")&&e.target.matches?.("[data-stop]"))inspect(Number(e.target.dataset.stop));
     else if(e.key==="Enter"&&e.target.matches?.(".inkAtlas button"))e.target.click();
     else if(e.key==="Escape"||e.code==="KeyM")api.action(api.inLane()?"close":"atlasExit");
     else if(e.key==="ArrowLeft"||e.key==="ArrowRight")act("atlas"+((tab+(e.key==="ArrowLeft"?6:1))%7));
     else if((e.key==="Enter"||e.code==="KeyE")&&api.inLane()&&!book)api.action("warp"+travel[tab]);
     else if(e.key.toLowerCase()==="p")act("atlasBook");
     else if(e.key==="Tab"||e.key===" "){e.stopImmediatePropagation();return}
   }else if(e.code==="KeyM"&&!api.busy()&&scene!=="lane"&&scene!=="title"&&scene!=="transition"){
     open(index(scene,api.save()));api.pause("atlas");
   }else if((e.code==="KeyV"||e.key==="Escape"&&document.querySelector(".inkMoves"))&&api.duel()&&!api.busy()){
     api.moves()
   }else return;
   e.preventDefault();e.stopImmediatePropagation();
 },true);
 function moves(d,btn){
   return '<section class="inkMoves"><small>NALANDA　 /　 COMBAT PAUSED</small><h2>Meera’s moves</h2><div class="moveGrid">'+[
     ["A / D","Move"],["W / S","Jump / duck"],["Space","Roll"],["J","Palm · repeat for a cross"],["K","Kick"],["S + K","Low sweep"],["W then J or K","Flying strike"],["L","Parry at contact"],["E","Cast a matching scroll"],["Q","Choose a scroll"]
   ].map(([k,m])=>'<div><kbd>'+k+'</kbd>'+m+'</div>').join("")+'</div><p>Scroll arts　·　Cast all six in one phase to refill stamina and refresh all six scrolls once.</p><div class="moveGrid">'+regions.slice(0,6).map(v=>'<div><b>'+v[4]+'</b>'+v[5]+'</div>').join("")+'</div>'+btn("Back · V","folio",true)+'</section>'
 }
 function fight(d,btn){
   if(d.folio)return moves(d,btn);
   if(d.mode==="wheel"||d.mode==="binding"||d.mode==="portal")return d.ui();
   const trigger=btn("Moves · V","folio");
   if(d.active)return '<div class="inkTrigger">'+trigger+'</div>'+d.ui();
   return '<section class="dialog"><small>NALANDA　 /　 '+["The stolen voice","Flooded stacks","The last eclipse"][d.stage]+'</small><p>'+(d.mode==="retry"?"The Collector held the hall. Try again.":["Every story has a price. Name yours.","Even a library can drown, Miss Rao.","Then I’ll take the light itself."][d.stage])+'</p><div class="row">'+btn(d.mode==="retry"?"Retry phase · E":"Fight · E","use",true)+trigger+btn("Slower pace "+(d.h.save.slow?"✓":""),"slow")+'</div></section>'
 }
 const palette=["#db99ff","#59dfff","#ff915e","#94ec76","#ffc475","#fff293"];
 function learn(save,i){
   if(save[flags[i]])return;
   save[flags[i]]=true;
   const r=regions[i],card=document.createElement("aside");
   card.className="scrollLearned";card.role="status";
   card.style.setProperty("--seal",palette[i]);
   card.innerHTML="<small>"+r[0]+"　 /　 SCROLL 0"+(i+1)+"</small><strong>"+r[4]+"</strong>"+r[6];
   document.querySelector(".scrollLearned")?.remove();
   document.body.append(card);
   setTimeout(()=>card.remove(),4250)
 }
 function combine(d,i){
   const before=d.used;
   d.used|=1<<i;
   if(before===63||d.used!==63)return;
   d.hero.energy=100;d.cool.fill(0);d.unitedAt=d.time;
   d.h.sound("reward",.45)
 }
 function fx(c,d){
   const elapsed=d.time-d.unitedAt;
   if(d.active){
     c.save();
     for(let i=0;i<6;i++){
       c.beginPath();c.arc(50+i*26,124,7,0,2*Math.PI);
       c.fillStyle=d.used&(1<<i)?palette[i]:"#172131";c.fill();
       c.lineWidth=1.6;c.strokeStyle=palette[i];c.stroke()
     }
     if(elapsed>=0&&elapsed<2){
       c.fillStyle="#0c2032eb";c.fillRect(215,113,208,29);
       c.textAlign="center";c.font="bold 16px Georgia";c.fillStyle="#ffe19a";
       c.fillText("Six scrolls united",319,133)
     }
     c.restore()
   }
   if(d.h.save.quiet)return;
   c.save();c.globalCompositeOperation="lighter";c.lineCap="round";
   if(elapsed>=0&&elapsed<1.25){
     const u=elapsed/1.25;
     c.save();c.translate(d.hero.x,445+d.hero.y);
     for(let i=0;i<6;i++){
       c.rotate(Math.PI/3);c.globalAlpha=Math.sin(Math.PI*u)*.85;
       c.lineWidth=5-3*u;c.strokeStyle=palette[i];
       c.beginPath();c.arc(0,0,55+u*126,u*5,u*5+.91);c.stroke()
     }
     c.restore()
   }
   for(const b of d.sparks){
     const p=b.age/.46,rad=10+105*(1-(1-p)**3);
     c.save();c.translate(b.x,b.y);c.scale(1,.67);c.rotate(-.25+p*.6);
     c.strokeStyle=b.color;c.fillStyle=b.color;
     for(let n=0;n<3;n++){
       c.globalAlpha=(1-p)*.8;c.lineWidth=1+6*(1-p);
       c.beginPath();c.arc(0,0,rad*(1-.14*n),n*2.09+p,n*2.09+p+1.6);c.stroke()
     }
     for(let n=0;n<16;n++){
       c.rotate(2.4);const x=rad*(.7+(n%6)*.17);
       c.globalAlpha=(1-p)**1.4;c.beginPath();c.moveTo(x,0);c.lineTo(x+30*(1-p),3);c.lineTo(x,6);c.fill()
     }
     c.restore()
   }
   if(d.castTime>0&&d.cast>=0){
     const f=d.hero,p=Math.min(1,d.castTime/.46);
     c.translate(f.x,453+f.y);c.rotate(d.time*4);
     c.strokeStyle=palette[d.cast];
     c.globalAlpha=.75*p;c.lineWidth=3;
     for(let k=0;k<12;k++){c.rotate(Math.PI/6);c.beginPath();c.ellipse(0,75,11,25+30*(1-p),0,0,7);c.stroke()}
   }
   c.restore()
 }
 async function load(scene,s,prepare){
   const node=document.createElement("div"),j=index(scene,s),r=regions[j];
   node.className="inkLoad";node.style.backgroundImage="linear-gradient(#0b20289c,#091d26f5),"+picture(scene==="lane"?"laneground":r[2]);
   node.innerHTML='<small>THE SIX LOST SCROLLS　 /　 JOURNEY</small><h2>'+(scene==="lane"?"Journal Lane":r[0])+'</h2><div><i></i></div><b>0%</b>';
   const gift=scene==="lane"?reward:null; reward=null;
   if(gift){
     node.querySelector("small").textContent=gift[0]+"   /   CHAPTER RESTORED";
     node.querySelector("h2").textContent=gift[4];
     node.querySelector("div").insertAdjacentHTML("beforebegin","<span>Collector duel　✦　"+gift[5]+"</span>");
   }
   document.body.append(node);
   const fill=node.querySelector("i"),label=node.querySelector("b");
   const start=performance.now(),minimum=gift?1650:s.quiet?270:740;
   let ready=false,frame;
   try{
     await Promise.all([prepare().then(()=>ready=true),new Promise(resolve=>{
       function step(now){
         const f=Math.max(0,(now-start)/minimum);
         const pct=ready?Math.min(100,Math.floor(100*f)):Math.min(96,Math.floor(92*f));
         fill.style.width=label.textContent=pct+"%";
         if(pct===100)setTimeout(resolve,125);else frame=requestAnimationFrame(step)
       }
       frame=requestAnimationFrame(step)
     })])
   }finally{cancelAnimationFrame(frame);node.remove()}
   if(gift)await window.playScrollFilm(regions.indexOf(gift)+2,s)
 }
 window.inkRoad={bind:a=>api=a,atlas,act,open,index,fx,load,fight,learn,combine,earn:j=>reward=regions[j]};
})();
