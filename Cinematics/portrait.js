// Meera rig adapted from the supplied project screenActing.ts and performance.json.
window.paintMeera=(()=>{
const curves={"question":[0,5,16,30,58,88,96,83,59,43,44,72,94,100,100,96,74,29,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,12,21,23,37,64,77,73,59,64,79,66,28,11,30,64,77,75,88,90,73,72,90,94,77,53,39,35,26,13,18,47,82,94,89,89,89,82,72,64,66,72,70,61,50,40,32,24,17,11,7,3,0,0,0,0,0,0,0,0,0,0],"reflection":[0,0,0,4,15,21,28,58,86,85,57,29,29,70,94,99,96,81,52,30,13,3,0,0,0,0,0,0,0,0,0,0,0,1,10,41,67,57,40,33,52,85,90,66,35,11,19,62,92,95,86,80,81,85,91,97,100,96,87,78,72,69,66,64,69,74,76,84,85,62,37,49,57,37,24,19,22,43,52,45,40,34,26,16,5,1,0,0,0,0,0,0,0,0,0,0],"resolve":[0,0,0,0,1,6,14,21,22,21,22,37,74,74,34,9,13,30,34,31,29,29,23,9,8,28,60,86,86,73,64,60,55,45,34,26,22,15,9,10,14,14,12,8,4,1,0,0,0,0,0,0,0,0,0,0,0,1,3,10,17,20,22,23,38,75,79,40,9,4,13,21,21,18,11,3,2,4,7,19,45,57,55,46,29,17,13,12,11,13,13,12,9,6,5,6,7,8,7,5,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,21,56,89,99,99,91,80,90,98,100,99,94,85,82,82,93,95,77,45,31,42,70,76,66,59,44,24,9,2,1,1,0,0,0,2,6,20,60,89,94,97,91,63,35,49,83,97,89,66,58,54,46,31,22,21,18,12,7,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,2,25,69,80,81,70,46,27,20,17,35,79,98,98,96,98,97,82,55,39,14,1,0,5,32,79,98,99,90,73,62,52,51,68,91,99,100,98,85,62,66,85,86,70,57,53,50,36,18,10,6,5,12,17,16,13,12,11,9,5,2,0,0,0,0,0,0,0,0,0,0,0,0,3,15,32,33,13,2,2,7,15,20,22,29,51,62,56,40,27,22,18,14,10,6,5,8,12,13,11,10,8,6,2,0,0,0,0,0,0],"mynah":[0,0,0,1,2,2,6,22,43,55,71,90,99,100,100,100,100,99,92,77,69,68,74,60,37,20,12,8,4,2,1,0,0,0,0,0,0,0,0,0,0,0,1,5,27,66,71,49,23,12,11,12,13,13,12,16,37,62,60,68,80,75,66,68,80,95,99,98,82,46,17,4,1,5,22,46,57,55,45,35,31,25,14,6,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,10,22,37,53,61,47,24,12,10,12,13,18,44,82,95,87,66,44,35,40,55,79,95,92,68,42,29,27,45,82,98,96,89,86,89,91,85,71,63,60,62,55,28,7,2,5,7,4,2,0,0,0,0,0,0,0],"couriers":[9,34,66,87,96,99,100,98,81,42,31,53,86,99,100,99,87,50,16,8,22,56,78,79,84,81,70,70,74,75,59,33,19,18,14,11,36,72,63,31,18,15,16,18,18,14,10,9,9,24,62,82,58,18,3,7,19,27,29,21,7,4,12,28,60,80,86,84,77,60,35,22,23,34,40,40,41,39,35,33,34,40,47,46,29,15,10,7,3,1,0,0,0,1,16,57,89,83,44,13,4,4,20,55,81,95,97,85,56,38,60,87,96,80,40,17,16,43,76,64,32,21,17,8,2,2,5,25,71,92,86,79,79,87,95,89,61,31,17,9,5,1,1,9,41,83,95,84,69,58,38,16,24,63,78,50,16,6,21,59,81,88,89,85,76,66,56,51,52,56,54,48,46,43,34,24,27,38,48,50,44,40,34,24,11,3,1,9,26,27,38,75,85,74,62,46,25,10,3,1,0,0,4,26,66,75,76,83,75,66,60,58,57,48,41,39,36,29,23,21,19,15,12,9,4,1,3,9,10,6,2,0,0,0,0,0,0],"promise":[1,6,14,24,40,67,91,99,91,72,58,39,27,26,29,28,26,32,37,36,34,29,24,25,27,29,29,30,25,13,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,15,23,39,59,75,92,89,62,33,12,2,2,10,29,55,76,92,99,99,94,85,83,81,75,67,62,63,64,56,35,23,37,70,85,68,45,34,33,35,36,38,43,61,88,99,100,100,99,92,67,41,33,38,41,36,28,20,14,8,3,3,12,27,39,44,42,40,35,24,18,17,15,22,41,54,61,53,37,26,25,28,24,17,13,10,4,1,0,0,0,0,0,0,0,0]};
const { sin, cos, PI } = Math;
const takes = [
  ["question", 4],
  ["mynah", 27.15],
  ["reflection", 31.25],
  ["couriers", 54.5],
  ["promise", 60.46],
  ["resolve", 67.91],
]         ;
function speech(t        ) {
  for (const [name, start] of takes) {
    const a = curves[name],
      pos = (t - start) * 40,
      i = Math.floor(pos);
    if (i >= 0 && i < a.length)
      return (a[i] + ((a[i + 1] ?? 0) - a[i]) * (pos - i)) / 100;
  }
  return 0;
}
const ramp = (x        ) => {
  x = Math.min(1, Math.max(0, x));
  return x * x * (3 - 2 * x);
};
function path(c   , d        , col        ) {
  c.fillStyle = col;
  c.fill(new Path2D(d));
}
function oval(
  c   ,
  x        ,
  y        ,
  rx        ,
  ry        ,
  color        ,
) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, PI * 2);
  c.fill();
}
function pivot(c   , x        , y        , a        ) {
  c.translate(x, y);
  c.rotate(a);
  c.translate(-x, -y);
}
const blink = (t        ) =>
  Math.max(
    0,
    ...[
      3.86, 6.78, 12.12, 15.87, 19.01, 22.81, 25.67, 27.92, 29.5, 31.21, 33.26,
      68.13, 70.75, 73.45,
    ].map((n) => ramp(1 - Math.abs(t - n) / 0.126)),
  );

// The portrait atlas is kept at its original coordinates. The head pivots at
// the base of the neck, while the shoulder and scarf layer breathes below it.
function closeUp(
  c   ,
  im     ,
  t        ,
  x        ,
  y        ,
  scale        ,
  mirror = false,
) {
  const img = im.portraits,
    voice = speech(t);
  const decision = t > 66 ? ramp((t - 68.3) / 1.5) : 0;
  const alarm = t < 8 ? ramp((t - 3.7) / 0.53) : t > 30 && t < 36 ? 1 : 0;
  const down =
    t < 9
      ? 0.19 + 0.13 * ramp((t - 4.4) / 1.1)
      : t > 66
        ? 0.15 - 0.22 * decision
        : t > 30
          ? 0
          : 0.18 + 0.16 * ramp((t - 23.8) / 2);
  const nod = 0.018 * sin(3.2 * t) + 0.012 * voice + 0.036 * sin(6 * t) * voice;
  c.save();
  c.translate(x, y + 3 * sin(t * 2.1));
  c.scale(mirror ? -scale : scale, scale);
  c.translate(-323, -227);
  const base = () => c.drawImage(img, 62, 22, 513, 591, 62, 22, 513, 591);
  const scarf = new Path2D(
    "M62 356 L207 362 Q337 393 403 395 L525 431 L575 620 H62Z",
  );
  c.save();
  c.clip(scarf);
  base();
  c.restore();
  c.save();
  pivot(c, 332, 345, down + nod);
  c.beginPath();
  c.rect(60, 15, 522, 412);
  c.clip();
  base();
  // Move the brows separately. The skin feathers hide the resting brows.
  const sorrow =
    t > 10 && t < 28
      ? ramp((t - 12) / 2) * (0.58 + 0.42 * ramp((t - 23) / 2))
      : 0;
  const worry = alarm + 1.45 * sorrow - decision * 0.85;
  const skin = (x        , y        , rx        , ry        , col        ) => {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0.62, 0, 0, 1);
    g.addColorStop(0, col);
    g.addColorStop(1, col + "00");
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  };
  skin(404, 165, 35, 21, "#ffa954");
  c.save();
  c.translate(0, -6 * worry + voice * 2);
  pivot(c, 375, 173, -0.185 * worry);
  path(
    c,
    "M357 185 Q378 158 417 158 Q426 161 424 170 Q390 166 357 185",
    "#331812",
  );
  c.restore();
  const lid = blink(t),
    gaze = decision * 3 - 4 * sin(t * 2) - 4;
  c.save();
  c.clip(
    new Path2D("M373 218 Q394 188 413 199 Q420 208 420 225 Q396 233 373 218"),
  );
  c.fillStyle = "#fff1da";
  c.fillRect(366, 185, 61, 50);
  const eye = 408 + gaze;
  oval(c, eye, 212, 11.8, 17, "#46210e");
  oval(c, eye + 1, 211, 7.5, 13, "#140d0b");
  oval(c, eye - 4, 205, 3.2, 3, "#fff9e9");
  c.restore();
  if (lid > 0) {
    if (lid > 0.55) {
      skin(399, 209, 39, 24, "#f79749");
      skin(462, 200, 13, 21, "#df7735");
    }
    for (const [a, b, w, h] of [
      [370, 195, 52, 34],
      [452, 182, 20, 33],
    ]) {
      c.save();
      c.translate(a, b);
      c.scale(w / 52, h / 34);
      c.beginPath();
      c.moveTo(-3, 25);
      c.quadraticCurveTo(29, -20, 51, 2);
      c.lineTo(54, 6 + lid * 24);
      c.quadraticCurveTo(26, -15 + lid * 61, -3, 25);
      c.fillStyle = "#ed9147";
      c.fill();
      c.beginPath();
      c.moveTo(-6, 23);
      c.quadraticCurveTo(26, -15 + lid * 61, 53, 6 + lid * 24);
      c.strokeStyle = "#2e120d";
      c.lineWidth = 4;
      c.stroke();
      c.restore();
    }
  }
  // Lip aperture and corners follow the recorded syllable envelope.
  skin(452, 284, 39, 22, "#ffad65");
  c.save();
  c.translate(453, 281);
  c.rotate(-0.11);
  const w = 22 + decision * 4 - voice * 5,
    gape = 1.1 + voice * 11 + alarm * 1.6;
  c.scale(w / 24, 1);
  if (sorrow) {
    c.translate(0, 4 * sorrow);
  }
  path(
    c,
    sorrow > 0.2
      ? "M-26 3 Q-12 -5 -4 -5 Q8 -7 24 1 Q5 6 -8 5 Z"
      : "M-26 0 Q-11 -4 -3 -4 Q5 -7 24 -1 Q15 12 0 10 Q-12 9 -26 0",
    "#c85431",
  );
  c.beginPath();
  c.moveTo(-26, 1 - decision * 4 + 3 * sorrow);
  c.quadraticCurveTo(3, -gape - 5 * sorrow, 24, sorrow);
  c.quadraticCurveTo(
    6,
    gape * 1.65 - 5 * sorrow,
    -26,
    1 - decision * 4 + 3 * sorrow,
  );
  c.fillStyle = "#571d17";
  c.fill();
  if (voice > 0.31) {
    c.clip();
    oval(c, 1, -3, 17, 3.3, "#fff2da");
    oval(c, 2, 9, 13, 4, "#e06e56");
  }
  c.restore();
  c.restore();
  c.save();
  c.clip(
    new Path2D(
      "M188 428 Q231 358 310 382 Q386 422 398 384 L503 413 L560 614 H120Z",
    ),
  );
  base();
  c.restore();
  c.restore();
}

return closeUp;})();
