// Build a local browsing companion directly from the authored prompts.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const dir=path.resolve(__dirname,"../docs");
const src=fs.readFileSync(path.join(dir,"R6-Cinematic-Prompts.md"),"utf8").replaceAll("\r","");
const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const sections=src.split(/^## /m).slice(2);
let total=0;
const html=sections.map((block,i)=>{
 const name=block.split("\n")[0];
 const cards=block.split(/^### /m).slice(1).map(piece=>{
   const title=piece.split("\n")[0];
   const [,asset,sec]=piece.match(/\[Scene reference\]\(([^)]+)\) · ([\d.]+) seconds/);
   assert(asset.startsWith("../base/dist/assets/")&&fs.existsSync(path.resolve(dir,asset)));
   const prompt=piece.split("\x60\x60\x60text\n")[1].split("\n\x60\x60\x60")[0];
   total++;
   return '<article><a href="'+asset+'" target="_blank" rel="noopener"><img loading="lazy" src="'+asset+'" alt="Open the game artwork for '+esc(title)+'"></a><div><small>'+sec+' s　 /　 16∶9　 /　 24 FPS</small><h2>'+esc(title)+'</h2><p>'+esc(prompt)+'</p><button>Copy prompt</button> <a href="'+asset+'" target="_blank" rel="noopener">Open artwork ↗</a></div></article>'
 }).join("");
 return '<section id="s'+i+'"><h3>'+esc(name)+'</h3>'+cards+'</section>'
}).join("");
assert.equal(total,54);
fs.writeFileSync(path.join(dir,"R6-Prompt-Book.html"),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' file:"><title>The Six Lost Scrolls · Film journal</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f8f2e4;color:#142f31;font:16px/1.55 Segoe UI,sans-serif}header{background:#0a3035;color:#fce8bd;padding:2rem 6vw}main{margin:auto;max-width:1200px;padding:0 5vw 5vw}h1,h2{font:normal clamp(28px,4vw,54px)/1.1 Georgia;margin:.45em 0}h2{font-size:27px}h3{font-size:19px;margin-top:2em;border-bottom:2px solid #a26b35;padding-bottom:.65em}header p{max-width:770px;color:#d3eae1}small{font-weight:700;letter-spacing:.12em}article{display:grid;grid-template-columns:30% 1fr;gap:2em;margin:1em 0;padding:1em 0 2em;border-bottom:1px solid #c6b89a}img{width:100%;max-height:280px;object-fit:contain;background:#142f31;border-radius:6px}article p{white-space:pre-line}a{color:#075c57;font-weight:600}button,input,select{font:inherit;border:1px solid #adad94;padding:.52em .8em;border-radius:6px;margin:0 .65em .3em 0}button{background:#0b4742;color:white;cursor:pointer}button:hover{background:#245d57}nav{background:#f8f2e4;padding:1em 0 .5em;position:sticky;top:0;border-bottom:1px solid #c6b89a}input,select{max-width:100%}[hidden]{display:none}section{scroll-margin-top:110px}@media(max-width:740px){article{grid-template-columns:1fr;gap:1em}nav{position:static}}
</style></head><body><header><small>THE SIX LOST SCROLLS　/　R6</small><h1>Film journal</h1><p>Copy a scene, then open its reference painting. For a sheet with several poses, choose the pose or panel described in the prompt. Add voices, credits and subtitles during editing.</p></header>
<main><nav><input type="search" aria-label="Search prompts" placeholder="Find a scene or character"><select aria-label="Chapter"><option value="">All chapters</option></select><span aria-live="polite">54 scenes</span>　 <a href="R6-Cinematic-Prompts.md">Production notes</a></nav>${html}</main>
<script>
const input=document.querySelector('input'),select=document.querySelector('select'),sections=[...document.querySelectorAll('section')];
for(const s of sections)select.add(new Option(s.querySelector('h3').textContent,s.id));
function filter(){let total=0;for(const s of sections){let n=0;for(const a of s.querySelectorAll('article')){a.hidden=!!(select.value&&select.value!==s.id)||!a.textContent.toLowerCase().includes(input.value.toLowerCase().trim());if(!a.hidden)n++}s.hidden=!n;total+=n}document.querySelector('nav span').textContent=total+' scene'+(total===1?'':'s');scrollTo(0,0)}
select.onchange=input.oninput=filter;
for(const b of document.querySelectorAll('button'))b.onclick=async()=>{const p=b.parentElement.querySelector('p');try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copied'}catch{getSelection().selectAllChildren(p);b.textContent='Selected · Ctrl+C'}setTimeout(()=>b.textContent='Copy prompt',2200)}
</script></body></html>`);
console.log(total,"prompts",sections.length,"chapters");
