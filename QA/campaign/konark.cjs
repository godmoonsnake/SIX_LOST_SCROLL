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
  await require("./lane-transition.cjs")(p, 5);
  await part(0);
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

  const { routes, pads, rounds } = require("./konarkRules.ts");
  const sequence = async (letters) => {
    for (let l of letters) {
      await key(l);
      await delay(93);
    }
  };
  await story(5, "guru");
  for (let [i, seq] of ["wwdssdw", "sssdwwdss", "wwwdsssdwww"].entries()) {
    await begin(i + 1);
    await sequence(seq);
    await delay(200);
    await shot("sun" + i);
    await e();
    await exit();
  }
  await story(4, "teacher");
  for (let n of [5, 6]) {
    await begin(n);
    const seen = [];
    for (let i = 0; i < (n === 5 ? 5 : 7); i++) {
      await p.waitForFunction((i) => +document.body.dataset.pulse === i, i);
      seen.push(await p.evaluate(() => +document.body.dataset.beat));
    }
    await p.waitForFunction(() => document.body.dataset.beat === "-1");
    let flag = false;
    for (let [i, val] of (n === 5
      ? seen
      : seen.reverse().map((x) => (x + 3) % 6)
    ).entries()) {
      await key(["a", "w", "d"][val % 3]);
      if (val >= 3 !== flag) {
        await key("Space");
        flag = !flag;
      }
      if (i === 2) await shot("dance" + n);
      await delay(159);
      await e();
    }
    await exit();
  }
  async function runRoof(n) {
    await begin(n);
    await p.keyboard.down("d");
    for (let [x, k] of routes[n].obstacles) {
      await at(x - (k === "jump" ? 62 : k === "roll" ? 96 : 121));
      if (k === "water") {
        await p.keyboard.down("s");
        await at(x + 320);
        await p.keyboard.up("s");
      } else
        await key(
          {
            jump: "w",
            roll: "s",
            echo: "q",
            sun: "e",
            guard: "j",
            string: "f",
            roots: "q",
          }[k],
        );
      if (k === "jump" && x === 480) {
        await delay(235);
        await shot("flight");
      }
    }
    await state("portal");
    await p.keyboard.up("d");
    await shot("roof" + n);
    await exit();
  }
  await runRoof(7);
  await story(4, "chopper");
  for (let n of [9, 10]) {
    await begin(n);
    await delay(200);
    await shot("battle" + n);
    let current = 110;
    for (let [i, idx] of rounds[n - 9].entries()) {
      const pad = pads[idx],
        d = pad > current ? 1 : -1,
        k = d === 1 ? "d" : "a",
        heavy = n === 10 && i % 2 === 0;
      await p.keyboard.down(k);
      const near = (r) =>
        p.waitForFunction(
          ([pad, d, r]) => (pad - +document.body.dataset.distance) * d < r,
          [pad, d, r],
        );
      await near(160);
      await key(heavy ? "q" : "f");
      await near(80);
      await key(heavy ? "k" : "j");
      await near(30);
      await p.keyboard.up(k);
      await p.keyboard.down("s");
      if (!i) await shot("boss" + n);
      for (let j = 0; j < 70; j++) {
        let ds = await p.evaluate(() => ({ ...document.body.dataset }));
        if (+ds.charge >= 1) break;
        if (+ds.rock < 0.23) await key("Space");
        await delay(45);
      }
      await e();
      await p.keyboard.up("s");
      current = pad;
      if (i < rounds[n - 9].length - 1)
        await p.waitForFunction((i) => +document.body.dataset.hits > i, i);
    }
    await exit();
  }
  await runRoof(11);
  await runRoof(12);
  await story(4, "map6");
  await require("./lane-transition.cjs")(p, 7);
  await begin(14);
  await shot("seal6");
  await sequence("wdsddsdwdw");
  await e();
  await exit();
  await p.waitForSelector("#vault-reveal");
  await key("Escape");
  await p.waitForSelector("#vault-reveal", { state: "detached" });
  await story(7, "library");
  await require("./collector-route.cjs")(p, shot);
  await story(5, "knot");
  await p.waitForSelector("#skyQuest article button");
  await key("Enter");
  const replay = require("node:fs")
    .readFileSync("NalandaSource/run-test.cjs", "utf8")
    .split("const keys={")[1]
    .split("}")[0];
  const script = JSON.parse("{" + replay.replace(/(\d+):/g, '"$1":') + "}");
  const outcome = await p.evaluate(async (plan) => {
    const steps = Object.entries(plan),
      run = document.querySelector("#skyQuest");
    const start = performance.now();
    let cursor = 0;
    return new Promise((resolve) => {
      function tick() {
        const elapsed = parseFloat(run.lastElementChild.style.width) * 0.6;
        while (
          cursor < steps.length &&
          elapsed >= Number(steps[cursor][0]) * 0.1
        ) {
          const code = steps[cursor++][1];
          for (const type of ["keydown", "keyup"])
            window.dispatchEvent(new KeyboardEvent(type, { code }));
        }
        const panel = run.querySelector("article");
        if (!panel.hidden && panel.innerText.includes("The clock is paused"))
          panel.querySelector("button").click();
        if (!panel.hidden || performance.now() - start > 95000)
          return resolve(panel.innerText);
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, script);
  console.log(outcome);
  assert.match(outcome, /The Last Library/);
  await key("Enter");
  await part(16);
  await story(3, "dadu6");
  await story(4, "end6");
  await p.waitForSelector('#storyFilm[data-clip="8"]');
  await part(18);
  await p.reload();
  await click("continue");
  await wait("lane");
  const save = await p.evaluate(() =>
    JSON.parse(localStorage.getItem("scrolls.hampi.preview.1")),
  );
  assert(save.restored.every(Boolean) && save.sky.won);
  assert.equal(save.wardrobe.equipped, "keeper");
};
