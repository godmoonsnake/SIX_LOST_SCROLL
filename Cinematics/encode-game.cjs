const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const review = path.join(__dirname,"Review"), out = path.join(__dirname,"Game");
fs.mkdirSync(out,{recursive:true});
for (const id of ["00","02","03","04","05","06","07","08"]) {
  const files = fs.readdirSync(review).filter(f=>f.startsWith(id+"-") && f.endsWith(".mp4"));
  if (files.length !== 1) throw Error("Expected one source for clip "+id);
  execFileSync(process.argv[2] || "ffmpeg", [
    "-v","error","-y","-i",path.join(review,files[0]),
    "-vf","scale=1600:900:out_range=tv,format=yuv420p",
    "-c:v","libvpx-vp9","-crf","25","-b:v","0","-deadline","good",
    "-cpu-used","4","-row-mt","1","-threads","8","-tile-columns","2",
    "-c:a","libopus","-b:a","144k",path.join(out,id+".webm")
  ],{stdio:"inherit",windowsHide:true});
}
