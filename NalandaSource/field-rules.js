// Board state is plain data. A turn returns a fresh state, so the same board
// can be passed to another player, compared across modes or rolled back.
function createFieldRules() {
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const segments = (a) => a.map((x) => ({ growth: Math.abs(x), care: x < 0 }));
  const complete = (parts) => parts.every((p) => p.growth === 2 && !p.care);
  const routeName = ["Orchard", "School"];
  const animals = ["Elephant", "Peacock", "Lion", "Bull"];
  const dirs = [
    "North",
    "North-east",
    "East",
    "South-east",
    "South",
    "South-west",
    "West",
    "North-west",
  ];
  function initial(region, transfer = false, route = 0) {
    const base = {
      region,
      transfer,
      route,
      done: false,
      turn: 0,
      signal: 0,
      errors: 0,
      message: "",
    };
    const get = (a, b) => (transfer ? b : a);
    switch (region) {
      case 0:
        return {
          ...base,
          melody: get([2, 0, 1], [1, 3, 0, 2]),
          played: [],
          phase: "listen",
        };
      case 1:
        return {
          ...base,
          water: get([1, 3], [4, 2]),
          capacities: get([7, 6], [7, 8]),
          streams: get(
            [
              [1, 3],
              [3, 2],
            ],
            [
              [1, 3],
              [3, 2],
            ],
          ),
          cross: false,
        };
      case 2:
        return {
          ...base,
          beats: get([0, 1, 0, 1, 0, 1], [0, 0, 1, 0, 0, 1]),
          strokes: [],
        };
      case 3:
        return {
          ...base,
          parts: segments(
            transfer ? [2, 1, -2] : route ? [2, -1, 1] : [2, 0, 1],
          ),
          phase: transfer ? "inherit" : "choose",
          remaining: 2,
          selected: transfer ? 2 : 1,
          marker: null,
          note: 0,
          turns: [],
          season: 0,
        };
      case 4:
        return {
          ...base,
          level: get(3, 2),
          path: [get(0, 2)],
          direction: get(1, -1),
        };
      case 5:
        return { ...base, sun: get(7, 2), spoke: 0 };
      default:
        throw Error("Invalid region");
    }
  }
  function pass(b) {
    const after = clone(b);
    after.parts[0].care = true;
    after.phase = "inherit";
    after.remaining = 3;
    after.marker = b.selected;
    after.season++;
    after.message =
      "The first section has aged. Read the message, then decide what the crossing needs.";
    after.inherited = clone(after);
    return after;
  }
  function move(before, key) {
    const b = clone(before);
    const fail = (signal, message) => {
      b.signal = signal;
      b.message = message;
      b.errors++;
      return b;
    };
    const finish = (message) => {
      b.done = true;
      b.message = message;
      return b;
    };
    const i = Number(key.slice(1));
    if (before.done) return b;
    b.message = "";
    switch (b.region) {
      case 0: {
        if (key === "listen") {
          b.phase = "play";
          b.played = [];
          return b;
        }
        if (b.phase !== "play" || !["n0", "n1", "n2", "n3"].includes(key))
          return before;
        b.played.push(i);
        if (b.played.length < b.melody.length) return b;
        b.turn++;
        if (String(b.played) === String(b.melody))
          return finish(
            "The echoes align. You matched the timbres and their order.",
          );
        const order =
          String([...b.played].sort()) === String([...b.melody].sort());
        b.played = [];
        b.phase = "listen";
        return fail(
          +order,
          order
            ? "All the right animals, in a different order."
            : "One of those animals was silent. Compare the voices.",
        );
      }
      case 1: {
        if (key === "swap") {
          b.cross = !b.cross;
          return b;
        }
        if (key !== "flow") return before;
        const loads = b.streams[b.turn].slice();
        if (b.cross) loads.reverse();
        const next = b.water.map((v, j) => v + loads[j]);
        const overflow = next.findIndex((v, j) => v > b.capacities[j]);
        if (overflow >= 0) {
          b.turn = 0;
          b.water = initial(1, b.transfer).water;
          b.cross = false;
          return fail(
            1,
            "The " +
              (overflow ? "east" : "west") +
              " tank spilled. The rains have rewound. Check both bursts.",
          );
        }
        b.turn++;
        b.water = next;
        if (b.turn === b.streams.length)
          return finish(
            "Both reservoirs are full. Every unit of rain was stored.",
          );
        const gaps = b.capacities.map((n, j) => n - b.water[j]);
        if (
          String(gaps.slice().sort()) !==
          String(b.streams[b.turn].slice().sort())
        ) {
          b.turn = 0;
          b.water = initial(1, b.transfer).water;
          b.cross = false;
          return fail(
            0,
            "The next burst cannot fit through either route. Rewind and redirect the first stream.",
          );
        }
        b.message = "First rain stored. Check the gates for the second burst.";
        b.signal = 1;
        return b;
      }
      case 2: {
        if (key === "undo") {
          b.strokes.pop();
          return b;
        }
        if (key === "rest" || key === "pull") {
          if (b.strokes.length < b.beats.length)
            b.strokes.push(Number(key === "pull"));
          return b;
        }
        if (key !== "row" || b.strokes.length !== b.beats.length) return before;
        b.turn++;
        const missed = b.strokes.findIndex((v, j) => v !== b.beats[j]);
        if (missed === -1)
          return finish("The crew pulls as one. Your answer fits the call.");
        b.strokes = [];
        return fail(
          b.beats[missed],
          "Out of step on beat " + (missed + 1) + ". Compose another response.",
        );
      }
      case 3: {
        if (b.phase === "choose" && ["r0", "r1"].includes(key)) {
          const next = initial(3, false, i);
          next.phase = "grow";
          next.signal = i;
          return next;
        }
        if (b.phase === "choose") return before;
        if (["s0", "s1", "s2"].includes(key)) {
          b.selected = i;
          return b;
        }
        if (b.phase === "mark") {
          if (["m0", "m1", "m2"].includes(key)) {
            b.note = i;
            return b;
          }
          if (key === "pass") return pass(b);
          return before;
        }
        if (key === "rewind" && b.phase === "inherit")
          return b.transfer ? initial(3, true) : clone(b.inherited);
        if (b.remaining === 0) return before;
        const part = b.parts[b.selected];
        if (key === "guide") {
          if (part.growth)
            return fail(
              part.care ? 1 : 0,
              "A guide is already present here. Look for the dotted gap.",
            );
          part.growth = 1;
          b.message = "A young root follows the guide. It still needs time.";
        } else if (key === "tend") {
          if (!part.care)
            return fail(
              1,
              "This section is healthy. Find the ring marked with an exclamation point.",
            );
          part.care = false;
          b.message =
            "The strand has been tended. Young roots still need time.";
        } else if (key === "wait") {
          let changed = 0;
          for (const p of b.parts)
            if (p.growth === 1 && !p.care) {
              p.growth = 2;
              changed++;
            }
          b.season++;
          b.message = changed
            ? "Guided roots grew thicker."
            : "Time passed. A gap or neglected root cannot grow on its own.";
        } else return before;
        b.turn++;
        b.remaining--;
        b.turns.push([key, b.selected]);
        b.signal = b.parts.some((p) => !p.growth)
          ? 0
          : Number(b.parts.some((p) => p.care));
        if (b.phase === "grow" && b.remaining === 0) {
          b.phase = "mark";
          b.selected = b.parts.findIndex((p) => p.care || p.growth < 2);
          if (b.selected < 0) b.selected = 0;
        }
        if (b.phase === "inherit" && complete(b.parts))
          return finish(
            b.transfer
              ? "A different bend, the same responsibility."
              : "The crossing is open. Both generations left something for the next.",
          );
        if (!b.remaining && b.phase === "inherit")
          return fail(
            b.signal,
            "The crossing still needs time or care. Rewind to the handoff and try a different plan.",
          );
        return b;
      }
      case 4: {
        if (key === "stop") {
          if (b.turn === b.level)
            return finish("You followed the terraces to the waterline.");
          return fail(1, "The water is still below this landing.");
        }
        if (!["p0", "p1", "p2"].includes(key)) return before;
        if (b.turn === b.level)
          return fail(
            1,
            "Another flight would lead into the pool. Stay on the dry landing.",
          );
        const col = b.path.at(-1);
        if (i !== col + b.direction)
          return fail(
            0,
            "The next staircase does not connect to that landing.",
          );
        b.turn++;
        b.path.push(i);
        if (i === 2 || i === 0) b.direction *= -1;
        b.signal = Number(b.turn === b.level);
        return b;
      }
      case 5: {
        if (key === "left" || key === "right") {
          b.spoke = (b.spoke + (key === "left" ? 7 : 1)) % 8;
          return b;
        }
        if (key !== "read") return before;
        b.turn++;
        return b.spoke === (b.sun + 4) % 8
          ? finish("The marker lines up with the shadow.")
          : fail(
              b.spoke === b.sun ? 0 : 1,
              "The shadow extends away from the light. Rotate the marker and check again.",
            );
      }
    }
  }
  return { initial, move, routeName, animals, dirs, complete };
}
if (typeof module !== "undefined") module.exports = createFieldRules;
