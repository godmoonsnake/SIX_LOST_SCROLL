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
  const r = require("./keralaRules.ts");
  const state = async (s) => p.waitForSelector('body[data-state="' + s + '"]');
  const part = async (n) => {
    await p.waitForSelector('body[data-part="' + n + '"]');
    console.log("part", n);
  };
  const e = () => key("e");
  const go = async (k, prop, value, sign = 1) => {
    await p.keyboard.down(k);
    await p.waitForFunction(
      ([field, n, s]) => s * Number(document.body.dataset[field]) >= n * s,
      [prop, value, sign],
    );
    await p.keyboard.up(k);
  };
  const right = (x) => go("d", "distance", x);
  const down = (y) => go("s", "height", y);
  const up = (y) => go("w", "height", y, -1);

  await require("./lane-transition.cjs")(p, 2);
  await part(0);
  await shot("amma");
  await e();
  const start = async (n) => {
    await part(n);
    await e();
    await state("active");
  };
  const pass = async () => {
    await state("portal");
    await e();
  };
  const combat = async (n) => {
    if (n === 5) {
      await part(5);
      await state("story");
      await click("skipScene");
    }
    await start(n);
    let dir = "",
      guard = false,
      i = 0,
      phase = n;
    const seen = new Set();
    if (n === 1) {
      await key("Space");
      await p.waitForTimeout(550);
    }
    for (let j = 0; j < 630; j++) {
      const d = await p.evaluate(() => ({ ...document.body.dataset }));
      if (d.story === "prizereturn") {
        await e();
        break;
      }
      if (d.state === "portal") break;
      if (d.state === "retry") throw Error("Fight lost " + JSON.stringify(d));
      if (d.part != phase) {
        phase = +d.part;
        console.log("phase", phase);
      }
      const gap = +d.foe - +d.distance;
      const brace = d.counter === "true";
      if (brace !== guard) {
        if (brace) await p.keyboard.down("l");
        else await p.keyboard.up("l");
        guard = brace;
      }
      const next = brace || Math.abs(gap) < 112 ? "" : gap > 0 ? "d" : "a";
      if (next !== dir) {
        if (dir) await p.keyboard.up(dir);
        if (next) await p.keyboard.down(next);
        dir = next;
      }
      if (!brace && Math.abs(gap) < 200 && j % 2 === 0) {
        await key(+d.focus >= 100 ? "q" : i++ % 3 === 2 ? "k" : "j");
      }
      if (!seen.has(d.part) && d.move === "kick") {
        seen.add(d.part);
        await shot("fight" + d.part);
      }
      await p.waitForTimeout(92);
    }
    if (dir) await p.keyboard.up(dir);
    if (guard) await p.keyboard.up("l");
    await state("portal");
  };
  await combat(1);
  await e();
  await combat(2);
  await e();
  await start(3);
  await shot("dive");
  await down(448);
  await right(215);
  await up(190);
  await right(499);
  await down(554);
  await right(621);
  await up(497);
  await right(750);
  await up(224);
  await right(1009);
  await p.keyboard.down("d");
  await state("portal");
  await p.keyboard.up("d");
  await pass();
  await start(4);
  await key("f");
  let lane = 1;
  for (let i = 1; i <= 48; i++) {
    await p.waitForFunction(
      (n) =>
        document.body.dataset.state === "portal" ||
        +document.body.dataset.clock >= n - 0.045,
      i,
    );
    const stateNow = await p.evaluate(() => ({ ...document.body.dataset }));
    if (stateNow.state === "portal") break;
    if (i === 1) assert.equal(+stateNow.score, 0);
    if (i === 5) assert.ok(+stateNow.bow < 390 && +stateNow.score > 1);
    await key("Space");
    const hazard = r.hazards.find((h) => h[0] > +stateNow.score);
    if (hazard && hazard[1].includes(lane)) {
      const target = [0, 1, 2].find((x) => !hazard[1].includes(x));
      while (lane !== target) {
        await key(lane < target ? "d" : "a");
        lane += Math.sign(target - lane);
      }
    }
    if (i === 7 || i === 15) await shot("race" + i);
    if (i % 6 === 0) await key("f");
  }
  await state("portal");
  await shot("finish");
  await e();
  await combat(5);
  await e();
  await part(8);
  await shot("strength");
  await e();
  await start(9);
  await right(209);
  await key("q");
  await right(808);
  await key("f");
  await p.keyboard.down("d");
  await state("portal");
  await p.keyboard.up("d");
  await pass();
  await wait("lane");
  await shot("south-end");
  await p.reload();
  await click("continue");
  await wait("lane");
  assert.deepEqual(errors, []);
};
