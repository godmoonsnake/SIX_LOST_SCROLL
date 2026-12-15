const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const cards = [];
const window = { addEventListener() {} };
const document = {
  createElement: () => ({ style: { setProperty() {} }, remove() {} }),
  querySelector: () => null,
  body: { append: card => cards.push(card.innerHTML) },
  head: { append() {} },
};
const source = fs.readFileSync("NalandaSource/atlas.js", "utf8")
  .replace("/*ATLAS_CSS*/", '""').replace("/*ART_PATHS*/", "{}");
vm.runInNewContext(source, { window, document, setTimeout() {} });
const { learn, combine } = window.inkRoad;
const save = {};
const flags = ["scroll", "rivers", "strength", "roots", "strings", "light"];
const names = ["Echo Strike", "Water Walker", "Kalari Arts", "Root Call", "Puppet Strings", "Sunbeam"];
for (const [i, name] of names.entries()) {
  learn(save, i);
  learn(save, i);
  assert.deepEqual(Object.keys(save), flags.slice(0, i + 1));
  assert.equal(cards.length, i + 1);
  assert.ok(cards[i].includes(name));
}
let rewards = 0;
const duel = { hero: {}, cool: Array(6), h: { sound: () => rewards++ } };
for (let phase = 1; phase <= 3; phase++) {
  duel.used = 0;
  duel.time = phase * 10;
  duel.hero.energy = 9;
  duel.cool.fill(3);
  for (const i of [4, 2, 4, 5, 0, 1]) combine(duel, i);
  assert.equal(duel.hero.energy, 9);
  assert.ok(duel.cool.every(x => x === 3));
  combine(duel, 3);
  assert.equal(duel.used, 63);
  assert.equal(duel.hero.energy, 100);
  assert.ok(duel.cool.every(x => x === 0));
  assert.equal(duel.unitedAt, duel.time);
  duel.hero.energy = 12;
  combine(duel, 0);
  assert.equal(duel.hero.energy, 12);
  assert.equal(rewards, phase);
}
console.log("PASS six unlocks, duplicate casts, energy and cooldown reset once per phase");
