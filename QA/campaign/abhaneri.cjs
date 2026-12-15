const assert = require("node:assert/strict");
module.exports = async function play({ p, click, key, wait, shot, errors }) {
  const hold = async (k, ms) => {
    await p.keyboard.down(k);
    await p.waitForTimeout(ms);
    await p.keyboard.up(k);
  };
  const at = (x) =>
    p.waitForFunction((n) => Number(document.body.dataset.distance) >= n, x);
  async function portal(name) {
    await p.waitForSelector("[data-do=enter]");
    if (name) await shot(name);
    await key("e");
  }
  async function walkTo(x) {
    await p.keyboard.down("d");
    await at(x);
    await p.keyboard.up("d");
  }
  const state = async (s) => p.waitForSelector('body[data-state="' + s + '"]');
  const part = async (n) => {
    await p.waitForSelector('body[data-part="' + n + '"]');
    console.log("part", n);
  };
  const e = () => key("e");

  const delay = (n) => p.waitForTimeout(n);
  await require("./lane-transition.cjs")(p, 4);
  await part(0);

  const { flights, gate, sundials, pools } = require("./abhaneriRules.ts");
  const ready = () =>
    p.waitForFunction(() => document.body.dataset.ready === "true");
  const exit = async () => {
    await state("portal");
    await delay(340);
    await e();
  };
  const begin = async (n) => {
    await part(n);
    await e();
    await state("active");
  };
  const story = async (n, name) => {
    await state("story");
    await delay(460);
    await shot(name);
    for (let j = 0; j < n; j++) {
      await e();
      await delay(105);
    }
  };
  await story(5, "mela");
  await begin(1);

  await delay(300);
  await shot("theatre");
  for (let [j, seq] of [
    [2, -1, 1, -1],
    [2, -2, 2, -1],
    [-2, 2, -2, 2],
  ].entries()) {
    if (j) await begin(j + 1);
    for (let [i, n] of seq.entries()) {
      if (i) await key("d");
      for (let k = 0; k < Math.abs(n); k++) {
        await key(n > 0 ? "w" : "s");
        await delay(112);
      }
    }
    await e();
    await exit();
  }
  await story(3, "arrival5");
  for (let m of [0, 1]) {
    await begin(m + 5);
    let light = 0;
    await delay(200);
    await shot("steps" + m);
    for (let [i, b] of flights[m].slice(1).entries()) {
      let a = flights[m][i],
        g = gate(m, a, b);
      if (sundials[m].includes(a)) {
        await key("Space");
        light = g;
      }
      if (m && pools.includes(a)) await e();
      if (g === 2 || g === 3) await key(["q", "f"][g - 2]);
      await key({ 1: "d", "-1": "a", 7: "s", "-7": "w" }[b - a]);
      if (i < flights[m].length - 2)
        await p.waitForFunction(
          (n) =>
            +document.body.dataset.node === n &&
            document.body.dataset.ready === "true",
          b,
        );
    }
    await exit();
  }
  await story(4, "mask");
  for (let m of [0, 1]) {
    await begin(8 + m);
    await delay(210);
    await shot("lantern" + m);
    for (let i = 0; i < 3; i++) {
      let dir = i === 1 ? "a" : "d";
      const to = async (x) => {
        await p.waitForFunction(
          ([n, s]) => s * (+document.body.dataset.distance - n) >= 0,
          [x, i === 1 ? -1 : 1],
        );
      };
      if (i)
        await p.waitForFunction(
          (n) => +document.body.dataset.clock >= n,
          (m ? [0, 5.8, 12.2] : [0, 5, 10])[i],
        );
      await p.keyboard.down(dir);
      console.log("terrace", m, i);
      if (m && i === 0) {
        await to(485);
        await p.keyboard.down("w");
      }
      await to((m ? [595, 1060, 200] : [515, 970, 515])[i]);
      await key(i === 1 ? "q" : "f");
      if (m) {
        if (i !== 0) {
          await to(i === 1 ? 716 : 517);
          await p.keyboard.down("w");
        }
        await to(i === 1 ? 544 : 681);
        await p.keyboard.up("w");
      }
      await to(i === 1 ? (m ? 397 : 350) : i === 2 && m ? 859 : 899);
      await e();
      await to(i === 1 ? 180 : 1095);
      await p.keyboard.up(dir);
      await key("s");
      if (i < 2) await delay(560);
    }
    await exit();
  }
  await story(3, "showdown");
  await begin(11);
  for (let i = 0; i < 4; i++) {
    await p.waitForFunction(
      () =>
        document.body.dataset.phase === "1" &&
        +document.body.dataset.wind <= 0.26,
    );
    await key("Space");
    await p.waitForFunction(() => document.body.dataset.phase === "2");
    await key("j");
    if (i < 3) await key(i === 1 ? "a" : "d");
    if (i === 0) await shot("duel5");
  }
  await exit();
  await story(5, "scroll5");
  await begin(13);
  for (let k of ["q", "d", "q", "d", "d", "q", "Space"]) {
    await key(k);
    await delay(125);
  }
  await exit();
  await wait("lane");
  await delay(350);
  await shot("journal5");
  await p.reload();
  await click("continue");
  await wait("lane");
  assert.deepEqual(errors, []);
};
