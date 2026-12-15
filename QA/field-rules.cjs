const assert = require("node:assert/strict");
const R = require("../NalandaSource/field-rules.js")();
const move = (b, key) => {
  const bytes = JSON.stringify(b);
  const next = R.move(b, key);
  assert.equal(JSON.stringify(b), bytes, "A move mutated the inherited board");
  return next;
};
const walk = (b, keys) => keys.reduce(move, b);
const actions = (b) => {
  const children = [move(b, "wait")];
  b.parts.forEach((p, j) => {
    if (!p.growth) children.push(walk(b, ["s" + j, "guide"]));
    if (p.care) children.push(walk(b, ["s" + j, "tend"]));
  });
  return children;
};
const solvable = (b) =>
  b.done || (b.remaining > 0 && actions(b).some(solvable));
let handoffs = 0;
for (const r of [0, 1]) {
  const start = move(R.initial(3), "r" + r);
  for (const b of actions(start).flatMap(actions)) {
    assert.equal(b.phase, "mark");
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const inherited = walk(b, ["s" + i, "m" + j, "pass"]);
        assert.equal(inherited.marker, i);
        assert.equal(inherited.note, j);
        assert.equal(inherited.remaining, 3);
        assert.equal(inherited.parts[0].care, true);
        assert.deepEqual(inherited.parts.slice(1), b.parts.slice(1));
        assert(solvable(inherited));
        const rewound = walk(inherited, ["wait", "rewind"]);
        assert.deepEqual(rewound.parts, inherited.parts);
        assert.equal(rewound.remaining, 3);
        assert.equal(rewound.marker, i);
        handoffs++;
      }
  }
}
console.log(
  "All " +
    handoffs +
    " reachable handoffs have a solution in three turns or fewer.",
);
const paths = [
  [
    ["listen", "n2", "n0", "n1"],
    ["listen", "n1", "n3", "n0", "n2"],
  ],
  [
    ["swap", "flow", "swap", "flow"],
    ["flow", "swap", "flow"],
  ],
  [
    ["rest", "pull", "rest", "pull", "rest", "pull", "row"],
    ["rest", "rest", "pull", "rest", "rest", "pull", "row"],
  ],
  [
    ["r0", "guide", "wait", "pass", "s0", "tend"],
    ["tend", "wait"],
  ],
  [
    ["p1", "p2", "p1", "stop"],
    ["p1", "p0", "stop"],
  ],
  [
    ["right", "right", "right", "read"],
    ["left", "left", "read"],
  ],
];
for (let i = 0; i < 6; i++)
  for (const t of [0, 1]) {
    const trial = walk(R.initial(i, Boolean(t)), paths[i][t]);
    assert(trial.done, JSON.stringify(trial));
    assert.equal(trial.errors, 0);
    assert.equal(move(trial, "wait").done, true);
  }
assert(
  walk(R.initial(3), ["r1", "wait", "tend", "pass", "s0", "tend", "wait"]).done,
);
assert.equal(
  walk(R.initial(3), ["r0", "wait", "wait", "pass", "wait", "wait", "wait"])
    .errors,
  1,
);
assert.equal(walk(R.initial(0), ["listen", "n0", "n1", "n2"]).signal, 1);
assert.equal(walk(R.initial(1), ["flow"]).errors, 1);
assert.equal(walk(R.initial(4), ["p0"]).errors, 1);
console.log("All six practice boards and six transfer boards passed.");
