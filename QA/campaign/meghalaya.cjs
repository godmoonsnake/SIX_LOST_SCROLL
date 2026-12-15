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
  await require("./lane-transition.cjs")(p, 3);
  await part(0);
  await shot("welcome");
  const play = async (seq) => {
    for (let k of seq) {
      await key(k);
      await delay(205);
    }
  };
  const begin = async (n) => {
    await part(n);
    await e();
    await state("active");
  };
  const exit = async () => {
    await state("portal");
    await delay(390);
    await e();
  };
  await play("eeeee");
  await begin(1);
  await delay(750);
  await shot("ravine");
  await play("wdsswd");
  await exit();
  await begin(2);
  await play("wssd");
  await shot("braid");
  await play("wwsswd");
  await exit();
  await begin(3);
  await delay(430);
  await shot("gorge");
  const run = async (actions) => {
    await p.keyboard.down("d");
    for (let [x, k] of actions) {
      await at(x);
      await key(k);
      if (x === 4270) await shot("burning");
    }
    await state("portal");
    await p.keyboard.up("d");
    await exit();
  };
  await run([
    [382, "w"],
    [756, "s"],
    [1020, "f"],
    [1319, "w"],
    [1640, "s"],
    [1835, "w"],
  ]);
  await begin(4);
  let i = 0;
  for (let k of [
    "a",
    "d",
    "d",
    "w",
    "Space",
    "a",
    "a",
    "a",
    "a",
    "Space",
    "d",
    "d",
    "d",
    "w",
    "Space",
    "a",
    "a",
    "a",
    "d",
    "Space",
    "d",
    "d",
    "a",
    "d",
    "Space",
    "a",
    "a",
    "d",
    "d",
    "d",
  ]) {
    await key(k);
    await p.waitForFunction(
      (n) => Number(document.body.dataset.hold) === n,
      ++i,
    );
    await delay(175);
    if ([7, 12, 17, 22, 27].includes(i)) await key("s");
    if (i === 26) await shot("summit");
    if (i === 5 || i === 15) await key("f");
    if (i === 6) await shot("cliff");
  }
  await exit();
  await part(5);
  await delay(500);
  await shot("fire");
  await play("eee");
  await begin(6);
  await run([
    [473, "w"],
    [870, "s"],
    [1030, "q"],
    [1660, "s"],
    [1950, "w"],
    [2780, "f"],
    [3380, "s"],
    [3690, "w"],
    [4030, "s"],
    [4270, "q"],
    [4930, "s"],
    [5230, "w"],
    [5650, "f"],
    [6210, "s"],
    [6492, "w"],
    [6760, "q"],
    [7260, "s"],
  ]);
  await part(7);
  await delay(600);
  await play("eeeeee");
  await begin(8);
  await delay(180);
  await walkTo(353);
  await key("q");
  await hold("w", 1500);
  await walkTo(540);
  await key("q");
  await walkTo(1090);
  await exit();
  await wait("lane");
  await shot("page4");
  await p.reload();
  await click("continue");
  await wait("lane");
  assert.deepEqual(errors, []);
};
