// Geometry for the six field journal activities. Drawings use the same state as the controls.
function drawField(b, assist, rules) {
  const gold = "#ffda87",
    green = "#93f2c6",
    aqua = "#7ce2ff",
    dim = "#759590",
    ink = "#051f28",
    paper = "#fff5d6";
  const path = (d, c, w = 3, extra = "") =>
    `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const line = (x, y, xx, yy, ...rest) =>
    path("M" + x + " " + y + " L" + xx + " " + yy, ...rest);
  const disk = (x, y, r, stroke, fill = ink, w = 2, extra = "") =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
  const label = (x, y, text, c = paper, size = 16) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="700" text-anchor="middle" style="paint-order:stroke;stroke:#061e24;stroke-width:3px">${text}</text>`;
  const box = (x, y, w, h, c, fill = ink, rx = 8) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  let s = "",
    alt = "";
  switch (b.region) {
    case 0: {
      alt = "Four voice markers and " + b.melody.length + " beats.";
      const marks = ["#ffc85a", "#66f2d4", "#9cd2ff", "#f499c9"];
      s = each(4, (i) => {
        const x = 105 + 143 * i,
          c = marks[i];
        return (
          `<g data-pillar="${i}">` +
          box(x - 39, 59, 78, 118, gold, "#593a27") +
          box(x - 47, 49, 94, 16, gold, "#b3763b") +
          box(x - 47, 168, 94, 17, gold, "#b3763b") +
          disk(x, 110, 28, c, ink, 3) +
          each(5, (j) =>
            line(
              x - 16 + 8 * j,
              110 - 5 - ((i + j * 3) % 11),
              x - 16 + 8 * j,
              115 + ((i + j * 3) % 11),
              c,
              3,
            ),
          ) +
          label(x, 158, i + 1, gold) +
          label(x, 209, rules.animals[i], assist === 0 ? green : paper, 17) +
          "</g>"
        );
      });
      s += each(b.melody.length, (i) => {
        const x = 320 + (i - (b.melody.length - 1) / 2) * 84,
          n = b.played[i] ?? (assist === 1 ? b.melody[i] : null);
        return (
          disk(x, 251, 21, n === null ? dim : marks[n]) +
          label(x, 257, n === null ? "·" : n + 1)
        );
      });
      break;
    }
    case 1: {
      const remaining = b.capacities.map((n, i) => n - b.water[i]),
        streams = b.streams[Math.min(1, b.turn)];
      alt =
        "West and east have " +
        remaining.join(" and ") +
        " spaces. Streams bring " +
        streams.join(" and ") +
        ".";
      s =
        each(2, (i) => {
          const x = i ? 485 : 155,
            dest = b.cross ? 640 - x : x;
          const d = `M${x} 57 C${x} 106 ${dest} 83 ${dest} 132`;
          return (
            path(d, ink, 19) +
            path(d, i ? green : aqua, 10) +
            path(d, paper, 3, 'class="flow" stroke-dasharray="3 15"') +
            label(
              x,
              41,
              "Stream " + (i + 1) + "   +" + streams[i],
              i ? green : aqua,
              19,
            ) +
            (assist === 0 ? label(dest, 124, "From " + (i + 1), gold, 14) : "")
          );
        }) +
        each(2, (i) => {
          const x = i ? 485 : 155,
            h = 100 / b.capacities[i];
          return (
            box(x - 94, 137, 188, 108, gold, "#072a35") +
            each(b.capacities[i], (j) =>
              box(
                x - 88,
                241 - (j + 1) * h,
                176,
                h - 3,
                "none",
                j < b.water[i]
                  ? "#1b93ab"
                  : assist === 1
                    ? "#765832"
                    : "#143f49",
                2,
              ),
            ) +
            label(
              x,
              198,
              assist === 1
                ? remaining[i] + " free"
                : b.water[i] + " / " + b.capacities[i],
              paper,
              22,
            ) +
            label(x, 269, (i ? "East" : "West") + " reservoir", gold)
          );
        });
      break;
    }
    case 2: {
      alt =
        "Boat song. " +
        b.beats.map((n) => (n ? "response" : "call")).join(", ") +
        ".";
      s = path(
        "M29 104 Q148 192 527 128 L595 49 Q577 183 501 182 L150 182 Q70 162 29 104Z",
        gold,
        4,
        'style="fill:#603d27"',
      );
      s += each(7, (i) => {
        const x = 130 + i * 58,
          y = 123 + 13 * Math.sin(i * 0.51);
        return (
          disk(x, y - 39, 12, gold, "#854631") +
          line(x - 3, y - 22, x - 12, y + 12, i % 2 ? green : gold, 19) +
          line(x - 5, y - 13, x + 20, y - 6, "#f0a767", 8) +
          `<g class="oar" style="transform-origin:${x + 20}px ${y - 6}px">` +
          line(x + 10, y - 22, x + 56, y + 57, paper, 4) +
          line(x + 47, y + 43, x + 57, y + 59, gold, 10) +
          "</g>"
        );
      });
      s += each(4, (i) =>
        path(
          "M40 " +
            (181 + i * 6) +
            " Q180 " +
            (180 - i * 2) +
            " 355 " +
            (185 + i * 5) +
            " T590 184",
          aqua,
          1.4,
        ),
      );
      s += each(b.beats.length, (i) => {
        const x = 90 + i * 92,
          n = b.strokes[i],
          hi = assist === 1 && b.beats[i];
        return (
          `<g data-beat="${i}">` +
          box(x - 40, 211, 80, 58, hi ? gold : dim, hi ? "#704625" : ink) +
          label(
            x,
            233,
            b.beats[i] ? "Answer" : "Call",
            assist === 0 ? (b.beats[i] ? green : gold) : paper,
            15,
          ) +
          label(x, 255, n === undefined ? "·" : n ? "Pull" : "Rest", gold, 15) +
          "</g>"
        );
      });
      break;
    }
    case 3: {
      const y = b.route ? 181 : 142;
      alt = b.parts
        .map(
          (p, i) =>
            "Span " +
            (i + 1) +
            ", " +
            ["gap", "young", "mature"][p.growth] +
            (p.care ? ", needs care" : ""),
        )
        .join(". ");
      s =
        path(
          "M0 110 L42 120 84 " + (y - 3) + " 63 250 0 287Z",
          dim,
          2,
          'style="fill:#123c31"',
        ) +
        path(
          "M640 80 L594 94 556 " + (y - 3) + " 570 246 640 287Z",
          dim,
          2,
          'style="fill:#123c31"',
        );
      s += each(2, (i) => {
        const x = i ? 597 : 43,
          sign = i ? -1 : 1;
        return (
          path(
            `M${x} ${y + 48} q${-32 * sign} -65 0 -126 t0 -77`,
            "#72452b",
            26,
          ) +
          each(6, (j) =>
            path(
              `M${x + sign * (j - 2) * 4} ${y - 110} q${sign * (j - 4) * 13} 54 ${sign * (j * 9 - 10)} 127`,
              "#b68e50",
              3,
            ),
          ) +
          each(7, (j) =>
            disk(
              x + sign * (j * 13 - 13),
              25 + Math.sin(j) * 19,
              34,
              dim,
              j % 2 ? "#164539" : "#2d6248",
              0,
            ),
          )
        );
      });
      s += each(3, (i) => {
        const p = b.parts[i],
          x = 84 + i * 157,
          cx = x + 78,
          c = p.care ? gold : p.growth === 2 ? green : p.growth ? aqua : paper;
        let v = path(
          `M${x} ${y} q78 22 157 0`,
          dim,
          3,
          'stroke-dasharray="5 9"',
        );
        if (p.growth) {
          const n = p.growth === 1 ? 2 : 8;
          v += each(n, (k) =>
            path(
              `M${x} ${y + (k - 3) * 2} C${x + 50} ${y + 23 - k * 3} ${x + 102} ${y + k * 4 - 2} ${x + 157} ${y + (3 - k) * 2}`,
              p.growth === 1
                ? green
                : ["#482f1b", "#a17a43", "#ecbd68", "#654225"][k % 4],
              p.growth === 1 ? 3 : 5,
              'class="strand"',
            ),
          );
          if (p.growth === 2)
            v += each(10, (j) =>
              line(
                x + j * 15 + 6,
                y - 5 + Math.sin(0.31 * j) * 12,
                x + j * 15 + 10,
                y + 9 + Math.sin(0.31 * j) * 12,
                "#dfbc73",
                2,
              ),
            );
          v += path(
            `M${cx} ${y + 3} q-7 -27 -21 -25 Q${cx - 20} ${y} ${cx} ${y + 3} q19 -4 17 -23 q-16 3 -17 23`,
            green,
            2,
            'style="fill:#39885a"',
          );
        }
        if (assist === 0 && p.growth < 2)
          v += path(
            `M${x} ${y - 16} h147 l-12 -7 m12 7 l-12 7`,
            aqua,
            4,
            'class="flow" stroke-dasharray="6 6"',
          );
        if (assist === 1 && p.care)
          v += disk(cx, y + 7, 40, gold, "none", 4, 'stroke-dasharray="5 6"');
        v +=
          line(cx, y - 13, cx, y - 38, c, 1) +
          disk(
            cx,
            y - 55,
            18,
            c,
            b.selected === i ? "#856331" : ink,
            b.selected === i ? 4 : 1.5,
          ) +
          label(cx, y - 49, i + 1 + (p.care ? " !" : ""), paper, 16);
        v += label(
          cx,
          y + 50,
          p.care ? "Needs care" : ["Gap", "Young", "Mature"][p.growth],
          c,
        );
        if (b.marker === i) v += label(cx, y - 86, "✦  Note", gold, 14);
        return v;
      });
      s += label(
        318,
        31,
        b.transfer ? "The far bend" : rules.routeName[b.route] + " crossing",
        paper,
        20,
      );
      if (b.done)
        s +=
          `<g class="crossing">` +
          disk(85, y - 30, 7, gold, gold) +
          path(`M85 ${y - 21}v10m-7 11 7-11 7 11`, gold, 5) +
          "</g>";
      break;
    }
    case 4: {
      const cols = [142, 320, 498],
        top = 53,
        dy = 52;
      alt =
        "The pool begins below landing " +
        b.level +
        ". Your current landing is " +
        b.turn +
        ".";
      const yy = top + b.level * dy + 11;
      s =
        box(40, yy, 560, 271 - yy, "#62ced2", "#0b6c79bb", 3) +
        each(4, (i) =>
          path(
            `M52 ${yy + 7 + i * 11} q38 -6 93 0 t100 0 t112 0 t117 0 t106 0`,
            aqua,
            1,
          ),
        );
      for (let d = 0; d <= b.level; d++) {
        const y = top + d * dy;
        if (d < b.level)
          for (const [from, to] of d === 0
            ? b.transfer
              ? [
                  [2, 1],
                  [1, 0],
                ]
              : [
                  [0, 1],
                  [1, 2],
                ]
            : d === 1
              ? b.transfer
                ? [
                    [1, 0],
                    [2, 1],
                  ]
                : [
                    [1, 2],
                    [0, 1],
                  ]
              : [
                  [2, 1],
                  [1, 0],
                ]) {
            const active =
              b.path[d] === from && (assist === 0 || b.path[d + 1] === to);
            s += path(
              "M" +
                cols[from] +
                " " +
                y +
                (" h" + (cols[to] - cols[from]) / 7 + " v" + dy / 7).repeat(7),
              active ? green : "#c29259",
              active ? 6 : 4,
            );
          }
        s += each(
          3,
          (i) =>
            disk(
              cols[i],
              y,
              14,
              b.path[d] === i ? green : gold,
              b.path[d] === i ? "#197965" : ink,
            ) + label(cols[i], y + 5, ["L", "C", "R"][i], paper, 13),
        );
        s += label(69, y + 5, d === 0 ? "Rim" : "L" + d, dim, 14);
      }
      s += label(
        320,
        yy + 28,
        assist === 1 ? "Stop at L" + b.level : "Waterline",
        paper,
        17,
      );
      break;
    }
    case 5: {
      const x = 320,
        y = 145;
      const xy = (j, r) => [
        x + r * Math.sin((j * Math.PI) / 4),
        y - r * Math.cos((j * Math.PI) / 4),
      ];
      alt =
        "Sun to the " +
        rules.dirs[b.sun] +
        ". Your marker points " +
        rules.dirs[b.spoke] +
        ".";
      s =
        disk(x, y, 115, gold, "#502f20c9", 5) +
        disk(x, y, 98, "#c18144", "none", 3);
      s += each(32, (i) => disk(...xy(i / 4, 106), 3, "none", gold));
      s += each(
        8,
        (i) =>
          line(x, y, ...xy(i, 95), "#d19455", 10) +
          line(x, y, ...xy(i, 95), "#f1c174", 3),
      );
      const sun = xy(b.sun, 165),
        shade = xy(b.sun + 4, 95);
      s +=
        disk(...sun, 19, gold, "#f6b642", 4) +
        each(12, (i) =>
          line(
            ...[
              sun[0] + 24 * Math.sin(i * 0.524),
              sun[1] + 24 * Math.cos(i * 0.524),
            ],
            sun[0] + 32 * Math.sin(i * 0.524),
            sun[1] + 32 * Math.cos(i * 0.524),
            gold,
            2,
          ),
        );
      if (assist === 0)
        s += line(...sun, x, y, gold, 4, 'stroke-dasharray="7 5" class="flow"');
      if (assist === 1 || b.done)
        s +=
          line(x, y, ...shade, "#07181e", 17) +
          line(x, y, ...shade, paper, 2, 'stroke-dasharray="3 6"');
      s +=
        line(x, y, ...xy(b.spoke, 105), green, 6) +
        disk(...xy(b.spoke, 105), 9, paper, green) +
        disk(x, y, 14, gold, ink, 4);
      s +=
        label(104, 251, "Marker", green, 14) +
        label(104, 272, rules.dirs[b.spoke], paper, 17);
      break;
    }
  }
  return `<svg viewBox="0 0 640 288" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}
