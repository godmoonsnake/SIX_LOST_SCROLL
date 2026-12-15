// Exercise the packaged player, including the actual game protocol and decoder.
const { _electron } = require("playwright-core");
const path = require("node:path"), os = require("node:os"), fs = require("node:fs");
const assert = require("node:assert/strict");
(async () => {
  const user = fs.mkdtempSync(path.join(os.tmpdir(), "ScrollsFilms-"));
  const app = await _electron.launch({
    executablePath: path.resolve("Six Lost Scrolls/Game/SixLostScrolls.exe"),
    args: ["--user-data-dir="+user,"--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows"],
    env: {...process.env, SCROLLS_WINDOWED:"1", SCROLLS_LOCAL_HINTS:"1", SCROLLS_PROOF_OFFLINE:"1", SCROLLS_TOUR:"0"}
  });
  try {
    const p = await app.firstWindow(), errors = [];
    p.on("pageerror", e=>errors.push(e.message));
    await require("./focus.cjs")(p);
    const film = p.locator("#storyFilm");
    const waitForPlay = async () => p.waitForFunction(()=>{
      const v=document.querySelector("#storyFilm video");
      return v && v.currentTime>.4 && v.videoWidth===1600 && !v.paused;
    }, null, {timeout:8000}).catch(async error=>{
      console.error(await p.evaluate(()=>[document.body.dataset.scene,document.body.innerText.slice(0,160),document.querySelector("#storyFilm video")?.error?.message]));
      throw error;
    });
    const lane = async () => {
      await p.waitForSelector('body[data-scene="lane"]');
      await film.waitFor({state:"detached"});
      assert.notEqual(await p.getAttribute("body","data-state"),"pause");
    };
    const slot = "scrolls.hampi.preview.1";
    await p.addInitScript(k=>{
      const s=sessionStorage.getItem("resumeFilm");
      if(s){localStorage.setItem(k,s);sessionStorage.removeItem("resumeFilm")}
    },slot);
    p.on("console",m=>{ if(m.type()==="error") console.log(m.text().slice(0,130)) });
    const resume = async data => {
      await p.evaluate(v=>sessionStorage.setItem("resumeFilm",JSON.stringify(v)),data);
      await p.reload();
      await p.click("[data-do=continue]");
    };
    await p.click("[data-do=new]");
    await waitForPlay();
    await p.waitForSelector("#storyFilm span:not(:empty)");
    await p.screenshot({path:"NalandaSource/evidence/intro8.jpg"});
    await p.keyboard.press("m");
    assert.equal(await p.locator(".inkAtlas").count(),0);
    assert.equal(await film.getAttribute("data-clip"),"0");
    assert.ok(await film.locator("video").evaluate(v=>Math.abs(v.duration-19)<.1));
    assert.equal(await film.locator("video").evaluate(v=>new Promise(r=>{
      v.addEventListener("ended",()=>r(true),{once:true});
      setTimeout(()=>r([v.currentTime,v.paused,v.error?.message,v.isConnected]),26000);
    })),true);
    await lane();
    assert.ok(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),slot));
    console.log("PASS 19s opening, captions, input isolation and natural return");
    const earned = {version:1,stage:"journal",scroll:true,mute:true,quiet:false,slow:false,round:3,restored:Array(6).fill(false)};
    for (const skip of ["Enter","click","Escape","Space"]) {
      await resume(earned);
      await waitForPlay();
      assert.equal(await film.getAttribute("data-clip"),"2");
      assert.ok(await film.locator("video").evaluate(v=>v.muted));
      assert.ok(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).restored[0],slot));
      if (skip==="click") await film.locator("button").click();
      else await p.keyboard.press(skip);
      await lane();
      await p.keyboard.press("m");
      await p.waitForSelector(".inkAtlas",{timeout:2400});
      console.log("PASS muted transition, saved reward and skip",skip);
    }
    await resume({...earned,restored:[true,false,false,false,false,false]});
    await p.waitForSelector("body[data-scene=lane]",{timeout:4000});
    await resume(earned);
    await waitForPlay();
    await film.locator("video").evaluate(v=>v.dispatchEvent(new Event("error")));
    await lane();
    console.log("PASS replay suppression and media error recovery");
    const last = JSON.parse(fs.readFileSync("NalandaSource/evidence/campaign/konark.json"));
    await resume({...last,stage:"konark",sun:17,finished:false});
    await p.waitForSelector('body[data-part="17"]');
    await p.click("[data-do=skip]");
    await waitForPlay();
    assert.equal(await film.getAttribute("data-clip"),"8");
    await film.locator("button").click();
    await p.waitForSelector('body[data-part="18"]',{timeout:3000});
    assert.ok(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).finished,slot));
    assert.deepEqual(errors,[]);
    console.log("PASS outro skip and completion save");
  } finally { await app.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
