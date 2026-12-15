// Playback owns input only while the campaign is in its transition state.
;(() => {
  const cues = [
    [.15,2.73,"Meera  ·  Dadu? Your recorder’s still on."],
    [2.83,6.67,"Dadu  ·  Meera, if you’re hearing this, they’ve found me."],
    [6.85,9.2,"The Collector  ·  Good. Let her do the work."],
    [9.35,11.68,"Meera  ·  Six scrolls. Six places."],
    [11.7,14,"Hold on, Dadu. I’m coming."]
  ];
  const labels = ["The six scrolls", "", "Dholavira", "Alappuzha", "Meghalaya", "Abhaneri", "Konark", "Nalanda", "The library opens"];
  const style = document.createElement("style");
  style.textContent = `
    #storyFilm { position:fixed;inset:0;z-index:2147483647;background:#050b10;color:#fff6de;pointer-events:auto;display:grid;place-items:center; }
    #storyFilm video { width:100%;height:100%;position:absolute;inset:0;object-fit:contain;pointer-events:none; }
    #storyFilm button { position:absolute;right:3%;top:5%;display:flex;align-items:center;gap:12px;min-width:0;min-height:42px;padding:8px 16px;border:1px solid #ecc98288;border-radius:26px;background:#081823cc;color:#fff4da;font:600 clamp(14px,1.35vw,21px) system-ui;cursor:pointer; }
    #storyFilm button:hover,#storyFilm button:focus-visible { background:#273e49;border-color:#ffe1a1; }
    #storyFilm kbd { border:1px solid #e4c68e88;border-radius:5px;padding:2px 6px;color:#ffdf96;font:inherit;font-size:.8em; }
    #storyFilm span { position:absolute;bottom:7%;max-width:90%;padding:.32em .74em;background:#081219de;border-radius:6px;font:500 clamp(15px,1.8vw,31px)/1.35 system-ui;text-align:center; }
    #storyFilm span:empty { display:none; }`;
  document.head.append(style);
  let active;
  const held = new Set();
  // Register before the game's keyboard handlers. Keep a held skip out of the next scene.
  for (const type of ["keydown","keyup"]) window.addEventListener(type, e => {
    if (!active && !(held.has(e.code) && (e.repeat || type==="keyup"))) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    if (type==="keyup") return void held.delete(e.code);
    held.add(e.code);
    if (!e.repeat && ["Escape","Space","Enter","NumpadEnter"].includes(e.code)) active?.finish();
  },true);
  window.addEventListener("blur",()=>held.clear());
  window.playScrollFilm = (id,save,captions=true) => {
    if (active) return active.done;
    const panel = document.createElement("section");
    panel.id = "storyFilm";
    panel.dataset.clip = id;
    panel.setAttribute("role","dialog");
    panel.setAttribute("aria-label",labels[id]);
    panel.innerHTML = '<video playsinline></video><span></span><button type="button" aria-label="Skip cinematic">Skip <kbd>Esc</kbd></button>';
    const video = panel.querySelector("video"), caption = panel.querySelector("span");
    const button = panel.querySelector("button");
    let resolve, timer, last = -1;
    const done = new Promise(r=>resolve=r);
    function finish(){
      if (active?.done !== done) return;
      active = null;
      clearInterval(timer);
      video.onended = video.onerror = video.ontimeupdate = null;
      video.pause();
      video.removeAttribute("src");
      video.load();
      panel.remove();
      resolve();
    }
    active = {finish,done};
    button.onclick = e => { e.stopPropagation(); finish(); };
    for (const type of ["pointerdown","pointerup","click","touchstart","touchend"])
      panel.addEventListener(type,e=>e.stopPropagation());
    video.muted = !!save.mute;
    video.onended = video.onerror = finish;
    if (id===0 && (captions || save.mute)) video.ontimeupdate = () => {
      caption.textContent = cues.find(([a,b])=>video.currentTime>=a && video.currentTime<b)?.[2] || "";
    };
    document.body.append(panel);
    // A bad file or a stalled decoder must never hold the campaign hostage.
    timer = setInterval(()=>{
      if (video.currentTime === last) finish();
      last = video.currentTime;
    },4000);
    video.src = "/films/0"+id+".webm";
    video.play().catch(finish);
    return done;
  };
})();
