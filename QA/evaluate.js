// The labels stay outside the worker. A reversed pair checks positional bias, never a second vote.
async function evaluateCases(fixture, choose, progress = () => true) {
  const { cases, rules } = fixture;
  const rows = [];
  const bins = [...rules.map(() => []), []];
  for (const [id, { region, question, label, signal }] of cases.entries()) {
    if (!progress(id, cases.length)) return null;
    const hits = rules[region].map(
      (pattern) =>
        (question.match(new RegExp("\\b(?:" + pattern + ")", "gi")) || [])
          .length,
    );
    const keyword = hits[0] === hits[1] ? signal : Number(hits[1] > hits[0]);
    const request = {
      puzzle: "field",
      region,
      signal,
      focus: 0,
      repeat: false,
      learned: -1,
      question,
    };
    const first = await choose({ ...request, reverse: false });
    const reverse = await choose({ ...request, reverse: true });
    const row = {
      id: id + 1,
      region,
      question,
      label,
      signal,
      keyword,
      model: first?.variant ?? null,
      reversed: reverse?.variant ?? null,
      ms: first?.inferenceMs ?? null,
      device: first?.device ?? null,
    };
    rows.push(row);
    bins[region].push(row);
    bins.at(-1).push(row);
  }
  const summaries = bins.map((items) => {
    const correct = (key) => items.filter((x) => x[key] === x.label).length;
    const times = items
      .map((x) => x.ms)
      .filter(Number.isFinite)
      .sort((a, b) => a - b);
    const n = times.length;
    return {
      count: items.length,
      completed: n,
      observed: correct("signal"),
      keyword: correct("keyword"),
      model: correct("model"),
      flips: items.filter(
        (x) => x.model != null && x.reversed != null && x.model !== x.reversed,
      ).length,
      failures: items.filter((x) => x.model == null || x.reversed == null)
        .length,
      median: n
        ? (times[Math.floor((n - 1) / 2)] + times[Math.floor(n / 2)]) / 2
        : null,
      p95: n ? times[Math.ceil(0.95 * n) - 1] : null,
    };
  });
  return { rows, summaries };
}
if (typeof module !== "undefined") module.exports = evaluateCases;
