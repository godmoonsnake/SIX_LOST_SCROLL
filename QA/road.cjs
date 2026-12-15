const {_electron}=require("playwright-core"),fs=require("node:fs"),path=require("node:path"),os=require("node:os"),assert=require("node:assert/strict");
const out=path.resolve("NalandaSource/evidence/road");fs.mkdirSync(out,{recursive:true});
(async()=>{
 const user=fs.mkdtempSync(path.join(os.tmpdir(),"ScrollsRoad-"));
 const app=await _electron.launch({executablePath:path.resolve("Six Lost Scrolls/Game/SixLostScrolls.exe"),
 args:["--user-data-dir="+user,"--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows"],env:{...process.env,SCROLLS_WINDOWED:"1",SCROLLS_LOCAL_HINTS:"1",SCROLLS_PROOF_OFFLINE:"1",SCROLLS_TOUR:"0"}});
 const p=await app.firstWindow();p.setDefaultTimeout(10500);
 const errors=[],key=k=>p.keyboard.press(k),click=a=>p.locator('[data-do="'+a+'"]').first().click(),shot=n=>p.screenshot({path:path.join(out,n+".jpg"),quality:90});
 const wait=s=>p.waitForSelector(s),delay=n=>p.waitForTimeout(n);
 p.on("pageerror",e=>{errors.push(e.message);console.error(e.stack.slice(0,320))});
 try{
 await require("./focus.cjs")(p);
 await wait("body[data-scene]");await delay(600);await key("Escape");await wait("[data-do=new]");
 await p.evaluate(()=>{window.samples=[];new MutationObserver(()=>{let n=document.querySelector(".inkLoad b");if(n)window.samples.push(n.textContent)}).observe(document.body,{childList:true,subtree:true})});
 await click("new");await wait('#storyFilm[data-clip="0"]');await key("Space");await wait(".inkLoad");await delay(160);await shot("loading");await wait("body[data-scene=lane]");await key("m");await wait(".inkAtlas");
 const samples=await p.evaluate(()=>window.samples);
 console.log("loading",samples.length,samples[0],samples.at(-1));
 await shot("atlas");
 for(let j=0;j<7;j++){
  await click("atlas"+j);await delay(160);await shot("route"+j);
  assert.equal(await p.locator(".inkAtlas .legend").count(),[7,10,8,6,9,11,4][j]);
  const pins=p.locator(".inkAtlas [data-stop]");
  const all=await pins.count();
  assert.equal(all,[7,10,8,6,9,11,4][j]);
  for(let n=0;n<all;n++){
    const pin=pins.nth(n),name=await pin.getAttribute("aria-label");
    await pin.locator(".legend").click();
    const line=await p.locator(".pin").innerText();
    assert(line.includes(name)&&!line.includes("undefined"),line)
  }
  assert(await p.locator(".inkAtlas").evaluate(n=>n.scrollWidth<=n.clientWidth+1))
 }
 await click("atlasBook");await shot("locked");
 assert.equal(await p.locator(".talents .earned").count(),0);
 await click("atlas0");await key("ArrowRight");await wait("[data-do=warp1]");await key("ArrowLeft");await click("warp0");await wait("body[data-state=walk]");
 const slot="scrolls.hampi.preview.1";
 const data=JSON.parse(fs.readFileSync("NalandaSource/evidence/campaign/konark.json","utf8"));
 await p.addInitScript(k=>{const s=sessionStorage.getItem("route");if(s){sessionStorage.removeItem("route");localStorage.setItem(k,s)}},slot)
 async function load(obj){
  await p.evaluate(s=>sessionStorage.setItem("route",JSON.stringify(s)),obj);
  await p.reload();await click("continue");await wait("body[data-scene="+obj.stage+"]");await delay(260)
 }
 await p.evaluate(s=>sessionStorage.setItem("route",JSON.stringify(s)),{version:1,stage:"journal",scroll:true,round:3,mute:true,quiet:false,slow:false,restored:[false,false,false,false,false,false]});
 await p.reload();await click("continue");await wait(".inkLoad span");await shot("unlock");
 assert.match(await p.locator(".inkLoad h2").innerText(),/Echo Strike/);
 await wait("body[data-scene=lane]");
 await load({...data,stage:"lane"});await key("m");await click("atlasBook");await shot("powers");
 assert.equal(await p.locator(".talents .earned").count(),6);
 await key("Escape");
 await load({...data,stage:"meghalaya",mountain:1});await key("m");await wait(".inkAtlas");
 assert.match(await p.locator(".inkAtlas h2").innerText(),/Meghalaya/);
 await key("Escape");await p.locator(".inkAtlas").waitFor({state:"hidden"});
 for(const sun of [19,20,21]){
  await load({...data,stage:"konark",sun,finished:false});await wait("body[data-state=brief]");
  await click("folio");await wait(".inkMoves");await shot("moves");
  await key("v");await wait("body[data-state=brief]");await key("e");await wait("body[data-state=active]");
  await key("v");await wait(".inkMoves");const before=await p.getAttribute("body","data-clock");await delay(350);assert.equal(await p.getAttribute("body","data-clock"),before);
  await click("folio");await wait("body[data-state=active]");await key("e");await delay(135);await shot("fight"+sun);
  await key("q");await wait(".scroll-wheel");await key("q");
 }
 await load({...data,stage:"konark",sun:22,finished:false});await click("skip");await wait("#skyQuest article button");await shot("intro");
 assert.match(await p.locator("#skyQuest article").innerText(),/64 seconds/);
 assert.doesNotMatch(await p.locator("#skyQuest article").innerText(),/regional gifts/);
 await key("Enter");await delay(1050);await shot("chase");await key("Escape");await wait("#skyQuest article button");await key("Escape");
 assert.deepEqual(errors,[]);assert(samples.includes("0%")&&samples.includes("100%"));
 console.log("PASS seven maps, new/returning rewards, chapter map, three duel menus, chase, 0-100")
 }catch(e){await shot("error");console.log((await p.locator("body").innerText()).slice(0,360));throw e}
 finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
