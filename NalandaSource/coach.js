// Desktop companion. All interactive surfaces live outside the game's redraw area.
(() => {
  /*WORKSHOPS*/
  const local = window.chotu;
  const tour = !!local?.tour;
  const sessionKey = "scrolls.judge.session.v5";
  const saveKey = "scrolls.judge.r5";
  const blank = () => ({
    step: 0,
    ai: true,
    learned: -1,
    count: 0,
    total: 0,
    last: null,
    results: {},
    viewed: [],
    solved: 0,
    misses: 0,
    rehearsals: 0,
    visited: [],
    devices: {},
    comparisons: 0,
    trail: [],
    failed: 0,
    overrides: 0,
    attemptsAfterPractice: 0,
    solvedAfterPractice: 0,
  });
  let state = blank();
  if (tour) {
    try {
      Object.assign(
        state,
        JSON.parse(sessionStorage.getItem(sessionKey)) || {},
      );
    } catch {}
    const stages = [
      { stage: "pillars" },
      { stage: "meghalaya", mountain: 1 },
      { stage: "konark", sun: 22 },
    ];
    const save = {
      version: 1,
      round: 3,
      quiet: false,
      slow: false,
      mute: false,
      scroll: state.step > 0,
      rivers: true,
      roots: true,
      light: true,
      strings: true,
      strength: true,
      ...stages[state.step],
    };
    localStorage.setItem(saveKey, JSON.stringify(save));
    localStorage.setItem(saveKey + ".01", "seen");
    localStorage.setItem(saveKey + ".onlineHints", "off");
  }
  const persist = () => {
    if (tour)
      try {
        sessionStorage.setItem(sessionKey, JSON.stringify(state));
      } catch {}
  };
  const host = document.createElement("div");
  host.id = "scrollCompanion";
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>/*COACH_STYLE*/</style>
    <nav aria-label="Chotu controls"></nav>
    <aside hidden aria-label="AI inspector"></aside>
    <dialog aria-label="Chotu journal"></dialog>`;
  document.body.append(host);
  const $ = (s) => root.querySelector(s),
    nav = $("nav"),
    drawer = $("aside"),
    modal = $("dialog");
  const escape = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const button = (id, label, cls = "") =>
    `<button type="button" data-act="${id}" class="${cls}">${label}</button>`;
  const tag = (s) => `<small>${s}</small>`;
  const row = (s) => `<div class="row">${s}</div>`;
  const names = ["Elephant", "Peacock", "Lion", "Bull"];
  const strategy = ["Match the carving", "Trace the rhythm"];
  const fixed = "Listen again, then repeat the entire melody in order.";
  const mode = () => (state.ai ? "Intel AI" : "Standard");
  const fmt = (n) => (Number.isFinite(n) ? n.toFixed(2) + " ms" : "—");
  const metric = (a, b) =>
    `<div class="metric"><span>${a}</span><b>${escape(b)}</b></div>`;
  const stepName = ["Hampi", "Meghalaya", "Nalanda"];
  const regionForScene = {
    pillars: 0,
    warden: 0,
    wheels: 0,
    bazaar: 0,
    escape: 0,
    patrol: 0,
    echo: 0,
    dholavira: 1,
    kerala: 2,
    meghalaya: 3,
    abhaneri: 4,
    konark: 5,
  };
  let api,
    status = {},
    event = null,
    pending = false,
    generation = 0,
    sample = null,
    practice = null;
  let page = "",
    paused = false,
    runnerPause = false,
    timer = 0,
    checkIndex = 0,
    running = false;
  let section = "",
    activeRound = 0,
    lastPlayed = -1,
    traceOpen = false,
    measuring = false;
  const ready = () =>
    status.device
      ? status.device + (status.initialized ? "" : " · probing others")
      : status.initialized
        ? "Unavailable"
        : "Warming up";
  let healthTimer = 0;
  const noteSeq = (a) => a.join(" · ");
  const update = () => {
    toolbar();
    inspector();
  };
  const field = createWorkshops({
    state: () => state,
    show,
    choose,
    setMode,
    button,
    tag,
    escape,
    image: (i) => image(i),
    persist,
    root,
    note: (n) => api.note(n),
    hostInfo: () => status,
    refresh: (id, i) => (id === "card" ? card(i) : passport()),
  });
  function toolbar() {
    if (!api) return;
    const scene = document.body.dataset.scene;
    const visible =
      tour ||
      (scene === "meghalaya" && document.body.dataset.state === "portal") ||
      ["pillars", "title"].includes(scene) ||
      document.body.dataset.state === "pause" ||
      !drawer.hidden;
    nav.hidden = !visible;
    nav.classList.toggle("center", tour && state.step > 0);
    const onBridge =
      scene === "meghalaya" &&
      document.body.dataset.state === "portal" &&
      document.body.dataset.part === "1";
    const controls = [
      tour
        ? button("stops", `${state.step + 1}/3 · ${stepName[state.step]}`)
        : "",
      button("inspect", "F8 · " + mode(), drawer.hidden ? "" : "on"),
      button("passport", "F7 · Passport"),
      onBridge || (scene === "meghalaya" && tour)
        ? button("lab3", "Pass the bridge", "on")
        : document.body.dataset.state === "pause" &&
            regionForScene[scene] != null
          ? button("lab" + regionForScene[scene], "Workshop", "on")
          : "",
      sample && scene === "pillars"
        ? button("practice", "Practice", "gold")
        : "",
      tour
        ? button(
            "next",
            state.step < 2 ? stepName[state.step + 1] + " ›" : "Report ›",
            "gold",
          )
        : "",
    ].join("");
    if (nav.innerHTML !== controls) nav.innerHTML = controls;
  }
  function inspector() {
    if (drawer.hidden) return;
    const entry = event || state.last;
    drawer.innerHTML = `<header>${tag("CHOTU   /   LIVE INSPECTOR")}${button("inspect", "Close ×")}</header>
      <h2>On-device coaching</h2>
      ${modeButtons()}
      <p class="sub">${state.ai ? "OpenVINO GenAI · TinyBERT reranker" : "Fixed guidance · no gameplay inference"}</p>
      ${metric("Host", status.cpu || "Checking…")}
      ${metric("Local worker", ready())}
      <details><summary>Hardware &amp; runtime</summary>
       <p class="sub">OpenVINO GenAI · ${escape(status.runtime || "—")}<br>${escape(status.revision || "No model loaded")}</p>
       ${(status.available || []).map((d) => metric(d.id, d.name)).join("")}
       ${Object.entries(status.scores || {})
         .map(([id, t]) => metric(id + " · warmup median", fmt(t)))
         .join("")}
       ${status.failed?.length ? metric("Unavailable", status.failed.join(", ")) : ""}
       <p class="sub">Eligible targets are probed on first use. Warmup scores may be cached. The latest decision shows the worker configured for that call.</p></details>
      ${metric("Web requests", status.blocked ? "Renderer blocked" : "No block confirmed")}
      ${metric("Rank calls completed", state.count)}
      ${metric("Mean rank time", fmt(state.count ? state.total / state.count : null))}
      ${state.ai && tour ? (status.initialized && status.device ? button("bench", "Test local AI · 20 calls") + button("study", "Compare 60 questions") : status.initialized ? '<p class="sub">No model worker. Fixed help remains playable.</p>' : '<p class="sub">Device selection is running. The checks will appear when it finishes.</p>') : ""}
      <div class="trace">${tag(pending ? "RANKING…" : entry ? "LATEST EVENT" : "WAITING FOR PLAY")}
      ${
        entry
          ? `<p>${escape(entry.input)}</p><strong>↳ ${escape(entry.output)}</strong>
        ${metric("Source", entry.source)}${metric("Rerank call", fmt(entry.ms))}${metric("Round trip", fmt(entry.trip))}`
          : "<p>Play a wrong melody or ask Chotu from the pause menu.</p>"
      }</div>
      ${sample ? button("practice", "Compare this same attempt", "gold") : ""}
      ${section === "pillars" && api.canReset() ? button("reset", "Replay this round") : ""}
      ${state.trail.length ? button("history", "View decision history") : ""}
      <p class="sub">Rules check play. OpenVINO ranks two authored choices. Times exclude warmup. F8 closes.</p>`;
  }
  function modeButtons() {
    return row(
      button("standard", "Standard", !state.ai ? "on" : "") +
        button("intel", "Intel AI", state.ai ? "on" : ""),
    );
  }
  async function health() {
    clearTimeout(healthTimer);
    try {
      status = (await local?.status?.()) || { initialized: true };
    } catch {
      status = { initialized: true };
    }
    inspector();
    if (!status.initialized) healthTimer = setTimeout(health, 600);
    if (
      status.device &&
      sample &&
      state.ai &&
      !pending &&
      !practice &&
      !sample.retried &&
      page === "practice"
    ) {
      sample.retried = true;
      void rankSample();
    }
  }
  // Explicit diagnostic only. Keep these calls out of gameplay and learning totals.
  async function benchmark() {
    if (measuring || pending || !state.ai || !tour) return;
    measuring = true;
    show(
      "bench",
      "<h1>Local AI check</h1><p>Running a balanced set of 20 practice requests…</p>",
    );
    const times = [],
      devices = new Set();
    let matched = 0;
    try {
      for (let i = 0; i < 20; i++) {
        if (page !== "bench") return;
        const reply = await local.choose({
          puzzle: "practice",
          round: 3,
          tier: 0,
          attempts: [[1, 2, 3]],
          learned: -1,
          question: "",
          focus: 1 + (i % 2),
        });
        if (!reply || !Number.isFinite(reply.inferenceMs)) break;
        times.push(reply.inferenceMs);
        devices.add(reply.device);
        if (reply.variant === i % 2) matched++;
      }
    } catch {
    } finally {
      measuring = false;
    }
    if (page !== "bench") return;
    times.sort((a, b) => a - b);
    const result = {
      count: times.length,
      matched,
      devices: [...devices].join(", "),
      median: times.length === 20 ? (times[9] + times[10]) / 2 : null,
      p95: times.length === 20 ? times[18] : null,
    };
    state.check = result;
    persist();
    show(
      "bench",
      `<h1>Local AI check</h1><p>${escape(status.cpu || "")}</p>
      ${metric("Successful calls", times.length + " / 20")}
      ${metric("OpenVINO worker", result.devices || "No completed call")}
      ${metric("Median rerank time", fmt(result.median))}
      ${metric("95th percentile", fmt(result.p95))}
      ${metric("Expected exercise selected", matched + " / " + times.length)}
      <p>${times.length === 20 ? "Two preset questions, ten trials each on the same missed melody." : "Wait for the local worker to finish warming up, then try again."}</p>
      <p class="sub">Timing covers only the model call. This checks the two demonstration prompts, not general accuracy. Diagnostic calls are excluded from gameplay totals.</p>
      ${row(button("bench", "Run again") + button("close", "Back to play", "gold"))}`,
    );
  }
  function evidence() {
    const f = state.field || {};
    return {
      edition: "R8",
      mode: tour ? "tour" : "campaign",
      runtime: "OpenVINO GenAI",
      host: status.cpu,
      runtimeVersion: status.runtime,
      modelRevision: status.revision,
      eligible: status.order,
      reportedDevices: status.available,
      workerTargets: state.devices,
      rendererWebBlock: !!status.blocked,
      successfulGameplayCalls: state.count,
      failedOrUnavailable: state.failed,
      meanRerankMs: state.count ? state.total / state.count : null,
      modeChangesOnSameInput: state.comparisons,
      practiceCompletions: state.rehearsals,
      melodiesSolved: state.solved,
      nextAttemptsAfterPractice: state.attemptsAfterPractice,
      nextAttemptsSolved: state.solvedAfterPractice,
      manualSwitches: state.overrides + (f.switches || 0),
      firstRecallByRegion: state.results,
      completedWorkshops: f.solved || {},
      firstTransferByRegion: f.transfer || {},
      workshopCorrections: f.attempts || {},
      workshopSuccessAfterCue: f.assisted || 0,
      bridge:
        f.books?.["3-0"]?.marker != null
          ? {
              destination: f.books["3-0"].route === 0 ? "orchard" : "school",
              marker: f.books["3-0"].marker + 1,
              advice: ["guide", "tend", "wait"][f.books["3-0"].note],
              moves: f.books["3-0"].turns,
              finished: f.books["3-0"].done,
            }
          : null,
      regions: fieldLessons.map((x) => x.place),
      recentDecisions: state.trail,
      quickCheck: state.check,
      comparison: state.study,
      note: "Session observations only. Two synthetic question benchmarks are separate from gameplay. No player questions are exported.",
    };
  }
  function historyPage() {
    const f = state.field || {};
    show(
      "history",
      `<h1>Decision history</h1><p class="sub">Latest 15 decisions · text typed by the player is omitted.</p>
      ${row(button("export", "Save evidence · JSON", "gold") + button("report", "Session report") + (state.study ? button("results", "View comparison") : ""))}
      <p role="status" class="feedback"></p>
      ${metric("Unsuccessful requests", state.failed)}
      ${metric("Exercises switched by player", state.overrides + (f.switches || 0))}
      ${
        state.trail
          .map(
            (
              e,
              i,
            ) => `<div class="trace">${tag(state.trail.length - i + "   /   " + escape(e.source))}<p>${escape(e.input)} → <strong>${escape(e.output)}</strong></p>
        <span class="sub">Model · ${fmt(e.ms)} &nbsp; Round trip · ${fmt(e.trip)}</span></div>`,
          )
          .join("") || "<p>Ask Chotu a question to see a decision.</p>"
      }`,
    );
  }
  async function exportEvidence() {
    const feedback = $("dialog .feedback");
    try {
      const saved = await local?.saveEvidence?.(
        JSON.stringify(evidence(), null, 2),
      );
      if (feedback)
        feedback.textContent = saved
          ? "Saved locally."
          : saved === false
            ? "Save cancelled."
            : "Open the desktop build to export.";
    } catch {
      if (feedback)
        feedback.textContent = "Could not save. Choose a writable folder.";
    }
  }
  function comparison() {
    const { summaries, devices } = state.study,
      s = summaries.at(-1);
    show(
      "studyResults",
      `<h1>What fits the question?</h1>
    <p>60 authored questions. Each model request runs twice with the choices reversed. Only the first answer counts.</p>
    <table><thead><tr><th>Region</th><th>Move only</th><th>Keywords</th><th>Model</th></tr></thead><tbody>
    ${summaries.map((x, i) => `<tr><td>${fieldLessons[i]?.place || "Total"}</td><td>${x.observed}/${x.count}</td><td>${x.keyword}/${x.count}</td><td>${x.model}/${x.count}</td></tr>`).join("")}</tbody></table>
    ${metric("Worker targets", devices || "Unavailable")}${metric("Changed with order", s.flips)}${metric("Incomplete pairs", s.failures)}${metric("Median / p95 model time", fmt(s.median) + " / " + fmt(s.p95))}
    <p class="sub">The question set and keyword list were written together. This is a repeatable engineering comparison, not independent evidence of player benefit. Both recommendations can be overridden.</p>
    ${row(button("history", "Evidence", "gold") + button("study", "Run again"))}`,
    );
  }
  let diagnosticID = 0;
  async function study() {
    if (measuring || pending || !tour || !state.ai) return;
    const id = ++diagnosticID;
    measuring = true;
    show(
      "study",
      '<h1>Comparing recommendations</h1><p role="status" class="progress">Checking the local worker…</p><progress value="0" max="60"></progress>',
    );
    try {
      const result = await evaluateCases(
        testQuestions,
        async (payload) => {
          const r = await local.choose(payload);
          return r?.version === lessonHash ? r : null;
        },
        (n, total) => {
          if (page !== "study" || id !== diagnosticID) return false;
          $(".progress").textContent =
            "Question " + (n + 1) + " of " + total + " · both candidate orders";
          $("progress").value = n + 1;
          return true;
        },
      );
      if (page === "study" && id === diagnosticID && result) {
        state.study = {
          ...result,
          devices: [
            ...new Set(result.rows.map((x) => x.device).filter(Boolean)),
          ].join(", "),
        };
        persist();
        comparison();
      }
    } catch {
      if (page === "study")
        show(
          "studyError",
          "<h2>The worker did not finish. Retry after warmup.</h2>",
        );
    } finally {
      measuring = false;
    }
  }
  // One call is counted only after a successful worker response. Discard stale visual updates.
  let requestNo = 0;
  async function choose(payload) {
    if (!state.ai || !local?.choose) return null;
    const ticket = ++requestNo,
      version = generation,
      start = performance.now();
    pending = true;
    inspector();
    let result = null;
    try {
      result = await local.choose(payload);
    } catch {}
    const trip = performance.now() - start;
    if (
      result &&
      (![0, 1].includes(result.variant) ||
        !Number.isFinite(result.inferenceMs) ||
        result.inferenceMs < 0 ||
        !/^(CPU|GPU|NPU)(\.\d+)?$/.test(result.device) ||
        (payload.puzzle === "field" &&
          (result.version !== lessonHash || result.region !== payload.region)))
    )
      result = null;
    if (result) {
      state.count++;
      state.total += result.inferenceMs;
      state.devices[result.device] = (state.devices[result.device] || 0) + 1;
      status.device = result.device;
      persist();
    }
    if (version !== generation || ticket !== requestNo) return null;
    pending = false;
    if (!result) state.failed++;
    const isPractice = payload.puzzle === "practice";
    const workshop =
      payload.puzzle === "field" ? fieldLessons[payload.region] : null;
    const input = workshop
      ? workshop.place +
        " · " +
        (payload.question
          ? "Custom question"
          : payload.focus
            ? workshop.prompts[payload.focus - 1]
            : workshop.observations[payload.signal])
      : isPractice
        ? sample?.description +
          ["", " · animal question", " · beat question"][payload.focus] +
          (payload.question ? " · custom question" : "")
        : payload.evidence
          ? payload.evidence.code + " · seen " + payload.evidence.count + "×"
          : payload.task || "Hampi · melody hint";
    const output = result
      ? workshop
        ? workshop.labels[result.variant]
        : isPractice
          ? strategy[result.variant]
          : "Hint candidate " + (result.variant + 1)
      : "Fixed help available";
    event = {
      input: input || "Practice",
      output,
      source: result ? "OpenVINO · " + result.device : "Worker unavailable",
      ms: result?.inferenceMs,
      trip,
    };
    // Store no custom question or raw player text between stops.
    state.last = { ...event };
    state.trail = [event, ...state.trail].slice(0, 15);
    persist();
    if (!result && status.initialized && local?.status) {
      // A busy worker is not a new warmup. Never automatically loop on a rejected request.
      local
        .status()
        .then((s) => {
          if (s) {
            status = s;
            inspector();
          }
        })
        .catch(() => {});
    }
    inspector();
    return result;
  }
  function setMode(ai, fromWorkshop = false) {
    if (ai === state.ai) return;
    state.ai = ai;
    generation++;
    pending = false;
    lastPlayed = -1;
    event = {
      input: "Mode changed",
      output: ai ? "Waiting for a decision" : "Fixed guidance",
      source: mode(),
    };
    state.last = event;
    practice = null;
    if (sample || fromWorkshop) state.comparisons++;
    api.invalidate();
    persist();
    update();
    if (sample && !fromWorkshop) void rankSample();
  }
  function miss(target, notes, previous) {
    if (lastPlayed >= 0) state.attemptsAfterPractice++;
    const attempts = [...previous, notes].slice(-2).map((a) => [...a]);
    const repeated =
      attempts.length > 1 && String(attempts[0]) === String(notes);
    const order = String([...target].sort()) === String([...notes].sort());
    const wrong = target.findIndex((v, i) => v !== notes[i]);
    sample = {
      target: [...target],
      attempts,
      wrong,
      repeated,
      focus: 0,
      question: "",
      learned: state.learned,
      description:
        (repeated ? "Repeated · " : "") +
        (order ? "Notes out of order" : "Different carving") +
        " · " +
        noteSeq(notes),
    };
    activeRound = target.length;
    lastPlayed = -1;
    state.misses++;
    toolbar();
    queueMicrotask(() => {
      if (sample) void rankSample();
    });
  }
  async function rankSample() {
    generation++;
    practice = null;
    clearInterval(timer);
    const current = sample;
    if (!current) return;
    const token = generation;
    if (!state.ai) {
      pending = false;
      event = {
        input: current.description,
        output: fixed,
        source: "Standard · fixed",
      };
      state.last = event;
    } else {
      const { target, attempts, repeated, learned, focus, question } = current;
      const call = choose({
        puzzle: "practice",
        round: target.length,
        attempts,
        tier: Number(repeated),
        learned,
        focus,
        question,
      });
      if (page === "practice") practiceView();
      const result = await call;
      if (token !== generation || sample !== current) return;
      if (result)
        practice = {
          variant: result.variant,
          ms: result.inferenceMs,
          device: result.device,
          query: result.query,
        };
    }
    persist();
    update();
    if (
      page === "practice" ||
      (tour &&
        !page &&
        section === "pillars" &&
        document.body.dataset.state === "active")
    )
      practiceView();
  }
  function solved(round) {
    if (sample && activeRound === round && lastPlayed >= 0) {
      state.learned = lastPlayed;
      state.attemptsAfterPractice++;
      state.solvedAfterPractice++;
    }
    state.solved++;
    persist();
    resetPractice();
  }
  function resetPractice() {
    generation++;
    pending = false;
    sample = null;
    practice = null;
    lastPlayed = -1;
    activeRound = 0;
    if (page === "practice") closePage();
    update();
  }
  function show(kind, body) {
    if (kind !== "field" && field.active()) field.stop();
    clearInterval(timer);
    if (!modal.open) {
      api.clear();
      if (document.querySelector("#skyQuest article[hidden]")) {
        window.dispatchEvent(
          new KeyboardEvent("keydown", { code: "Escape", key: "Escape" }),
        );
        runnerPause = !!document.querySelector(
          "#skyQuest article:not([hidden])",
        );
      } else paused = api.pause();
    }
    page = kind;
    modal.dataset.page = kind;
    modal.innerHTML = `<header>${tag(tour ? "THE SIX LOST SCROLLS   /   FIELD JOURNAL" : "THE SIX LOST SCROLLS   /   CHOTU")}${button("close", "Back to play ×")}</header>${body}`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    (
      modal.querySelector(
        ".field-actions button,.options button,.grid button",
      ) ||
      modal.querySelector(".gold") ||
      modal.querySelector("button")
    )?.focus({
      preventScroll: true,
    });
  }
  function closePage() {
    diagnosticID++;
    if (page === "practice" && pending) {
      generation++;
      pending = false;
    }
    if (field.active()) {
      field.stop();
      generation++;
      pending = false;
    }
    clearInterval(timer);
    page = "";
    modal.close();
    modal.replaceChildren();
    if (paused) api.resume();
    if (runnerPause)
      document.querySelector("#skyQuest article:not([hidden]) button")?.click();
    paused = runnerPause = false;
    api.clear();
    update();
  }
  function practiceView() {
    if (!sample) return;
    const { description, learned, focus, question } = sample;
    const source = practice
      ? (practice.selected != null && practice.selected !== practice.variant
          ? "Player override · "
          : "OpenVINO · ") +
        practice.device +
        " · " +
        fmt(practice.ms)
      : pending
        ? "Ranking…"
        : state.ai
          ? status.initialized
            ? "Worker unavailable · fixed help"
            : "Warming up · fixed help"
          : "Standard · fixed help";
    show(
      "practice",
      `
      <h1>Hear the difference</h1>
      <p>${description}</p>
      <div class="split">${modeButtons()}${tag(source)}</div>
      <div class="trace">
       ${
         !practice
           ? `<h2>${pending ? "Chotu is listening…" : fixed}</h2>`
           : `<h2>${strategy[practice.variant]}</h2><p>${practice.variant ? "Watch the pulse, then tap the melody from memory." : "Listen to the first missed note. Find the animal on its pillar."}</p>
         <div class="pulse" aria-live="polite"></div>
         ${row(names.map((n, i) => button("tap" + i, i + 1 + " · " + n)).join(""))}
         <p class="feedback"></p>`
       }
       ${row((practice ? button("play", "Replay cue") + button("alternative", "Switch exercise") : state.ai && !pending ? button("retryAI", "Retry local AI") : "") + button("close", "Try the real pillars ›", "gold"))}
      </div>
      ${
        state.ai
          ? `<details class="ask" ${focus || question ? "open" : ""}><summary>Ask Chotu about this same attempt</summary>
        ${row(button("focus1", "Which animal?", focus === 1 ? "on" : "") + button("focus2", "What order?", focus === 2 ? "on" : ""))}
        <form><input aria-label="Question for Chotu" maxlength="100" placeholder="Ask about the melody…" value="${escape(question)}">${button("ask", "Ask")}</form>
        <p class="sub">English · processed locally · no personal details</p></details>`
          : ""
      }
      <details class="why" ${traceOpen ? "open" : ""}><summary>F8 · How Chotu chose</summary>
        ${
          practice
            ? `<p>Model input · ${escape(practice.query)}</p>
          <p>TinyBERT ranked two exercises. The game checked your notes and plays the selected exercise.</p>
          ${metric("Model selected", strategy[practice.selected ?? practice.variant])}${metric("Playing", strategy[practice.variant])}
          ${metric("OpenVINO worker", practice.device)}${metric("Rerank call", fmt(practice.ms))}
          ${metric("Host", status.cpu || "Checking…")}`
            : "<p>Fixed guidance uses no model result.</p>"
        }
      </details>
      <p class="sub">Same notes in both modes. Practice never changes your score.${learned < 0 ? "" : " Last successful practice · " + strategy[learned] + "."}</p>`,
    );
    $(".why").ontoggle = (e) => {
      traceOpen = e.currentTarget.open;
    };
    if (practice) startCue();
  }
  let cursor = 0,
    locked = false;
  function startCue() {
    if (!practice || !sample) return;
    clearInterval(timer);
    cursor = 0;
    locked = false;
    const pulse = $(".pulse"),
      feedback = $(".feedback");
    feedback.textContent = "";
    const { target, wrong, repeated } = sample;
    if (!practice.variant) {
      const n = target[wrong];
      api.note(n);
      pulse.textContent =
        "Beat " +
        (wrong + 1) +
        " · " +
        (repeated ? names[n - 1] : "Pillar " + n);
      return;
    }
    locked = true;
    pulse.innerHTML = target.map((_, i) => "<b>·</b>").join("");
    let i = 0;
    const tick = () => {
      if (i) pulse.children[i - 1].className = "";
      if (i === target.length) {
        clearInterval(timer);
        locked = false;
        if (!repeated) for (const b of pulse.children) b.textContent = "·";
        feedback.textContent = "Your turn. Tap the notes below.";
        return;
      }
      const b = pulse.children[i];
      b.textContent = target[i];
      b.className = "lit";
      api.note(target[i++]);
    };
    tick();
    timer = setInterval(tick, repeated ? 1100 : 820);
  }
  function tap(n) {
    if (locked || !sample || !practice) return;
    const rhythm = practice.variant === 1,
      target = sample.target;
    const i = rhythm ? cursor : sample.wrong;
    const feedback = $(".feedback");
    api.note(n);
    if (n !== target[i]) {
      feedback.textContent =
        "Beat " + (i + 1) + " needs a different carving. Try again.";
      return;
    }
    if (rhythm) {
      $(".pulse").children[cursor++].textContent = n;
      if (cursor < target.length) {
        feedback.textContent = "Keep going…";
        return;
      }
    }
    locked = true;
    lastPlayed = practice.variant;
    state.rehearsals++;
    persist();
    feedback.textContent = "Good ear. Try the real pillars when you’re ready.";
  }
  // PASSPORT

  const cards = [
    [
      "Hampi",
      "hampi/chariot",
      "Which feature links the temple courtyard to Meera’s melody?",
      ["A row of sundials", "Musical pillars", "A seasonal stream"],
      1,
    ],
    [
      "Dholavira",
      "dholavira/rann",
      "What helped residents manage the seasonal water supply?",
      ["Reservoirs and drains", "Carved wheels", "A fleet of boats"],
      0,
    ],
    [
      "Alappuzha",
      "kerala/regatta",
      "Why sing vanchipattu in a snake boat?",
      ["To count laps", "To mark the river depth", "To synchronize strokes"],
      2,
    ],
    [
      "Meghalaya",
      "meghalaya/gorge",
      "What does the game’s instant magic compress?",
      [
        "Years of guiding living fig roots",
        "An evening of weaving reeds",
        "A single monsoon flood",
      ],
      0,
    ],
    [
      "Abhaneri",
      "abhaneri/baori",
      "Why did people gather at Chand Baori?",
      ["To launch boats", "For water and cooler air", "To measure the sun"],
      1,
    ],
    [
      "Konark",
      "konark/solar",
      "Which temple detail can also mark time?",
      ["The courtyard gate", "The stone horses", "The carved wheels"],
      2,
    ],
  ];
  const image = (i) => 'url("assets/' + cards[i][1] + '.webp")';
  function score() {
    const values = Object.values(state.results);
    return values.length
      ? values.filter(Boolean).length + " / " + values.length
      : "No answers yet";
  }
  function passport() {
    show(
      "passport",
      `<h1>Living Heritage Passport</h1>
      <p>Read a page, try its workshop, then tackle a new layout without hints.</p>
      <div class="grid">${cards
        .map(
          ([name], i) => `<button data-act="card${i}" style='--art:${image(i)}'>
        ${tag("0" + (i + 1) + "   /   " + (i in state.results ? (state.results[i] ? "CORRECT" : "REVIEW") : state.viewed.includes(i) ? "READ" : "DISCOVER"))}
        <b>${name}</b>${state.field?.solved?.[i] ? '<span class="seal">◆ Workshop complete</span>' : ""}</button>`,
        )
        .join("")}</div>
      <div class="split"><span>First answers · ${score()}</span>${button("report", "Session report ›", "gold")}</div>`,
    );
  }
  function card(i, phase = "read") {
    checkIndex = i;
    if (!state.viewed.includes(i)) state.viewed.push(i);
    persist();
    const [name, , q, answers, correct] = cards[i],
      data = api.houses[i].lobby;
    const quiz = phase === "quiz",
      done = i in state.results;
    show(
      "card",
      `<div class="cover" style='--art:${image(i)}'>${tag("HERITAGE   /   0" + (i + 1))}<h1>${name}</h1></div>
      ${
        quiz
          ? `<h2>${q}</h2><div class="options">${answers.map((a, j) => button("answer" + j, a)).join("")}</div>`
          : `${done ? tag(state.results[i] ? "FIRST TRY   /   CORRECT" : "FIRST TRY   /   REVIEW") + "<h2>" + answers[correct] + "</h2>" : ""}
       <p>${escape(data.card)}</p>
       <p class="sub">${i === 3 ? "Root Call is fictional. " : i === 0 ? "Listen in the game. Never strike historic stone. " : ""}
       Source · <a target="_blank" rel="noopener" href="${escape(data.source)}">${new URL(data.source).hostname} ↗</a></p>`
      }
      ${row(button("passport", "All regions") + (!quiz ? button("lab" + i, i === 3 ? "Pass the bridge" : "Play workshop", "on") : "") + (!quiz && !done ? button("quiz", "Test my recall ›", "gold") : done ? button("report", "View report", "gold") : ""))}`,
    );
  }
  function report() {
    show(
      "report",
      `<h1>Your field notes</h1>
      ${tag("SESSION   /   " + (tour ? "GUIDED TOUR" : "CAMPAIGN"))}
      <div class="columns"><div><h2>Chotu</h2>
        ${metric("Completed rankings", state.count)}
        ${metric(
          "Device calls",
          Object.entries(state.devices)
            .map(([k, v]) => k + " × " + v)
            .join(", ") || "—",
        )}
        ${metric("Mean rank time", fmt(state.count ? state.total / state.count : null))}
        ${metric("Same-board mode changes", state.comparisons)}
        ${metric("Next melody solved", state.attemptsAfterPractice ? state.solvedAfterPractice + " / " + state.attemptsAfterPractice : "No retries")}
        ${metric("Practice successes", state.rehearsals)}
        ${metric("Melodies solved", state.solved)}
        ${state.check ? metric("20-call check · p95", fmt(state.check.p95)) : ""}
      </div><div><h2>Heritage</h2>
        ${metric("Pages read", state.viewed.length + " / 6")}
        ${metric("Correct on first try", score())}
        ${metric("Workshops solved", Object.keys(state.field?.solved || {}).length + " / 6")}
        ${metric("New layouts · first try", Object.keys(state.field?.transfer || {}).length ? Object.values(state.field.transfer).filter(Boolean).length + " / " + Object.keys(state.field.transfer).length : "Not tried")}
        ${cards.map(([name], i) => (i in state.results ? metric(name, state.results[i] ? "Correct" : "Review") : "")).join("")}
        <p class="sub">Recall and new layouts are scored separately. A new layout has no Chotu cues.</p>
      </div></div>
      <p class="sub">${tour ? "Stops visited · " + state.visited.map((i) => stepName[i]).join(" · ") : "This session only"} · Coaching is local. Timing covers model calls only.</p>
      ${row(button("passport", "Visit passport", "gold") + button("history", "Evidence") + (tour ? button("stops", "Tour stops") + button("restart", "New tour") : "") + button("close", "Return to game"))}`,
    );
  }
  function stops() {
    show(
      "stops",
      `<h1>Explore AI Experience</h1><p>Three playable checkpoints · separate from your campaign.</p>
      <div class="options">${button("stop0", "01   ·   Hampi — hear Chotu adapt")}
      ${button("stop1", "02   ·   Meghalaya — grow the living bridge")}
      ${button("lab3", "Two keepers · Pass the bridge", "on")}
      ${button("stop2", "03   ·   Nalanda — run to the library")}</div>
      <p>In Hampi, press R to listen. Try 1, 2, 3 to swap two sounds. Compare the same attempt in Standard and Intel AI modes.</p>
      ${row(button("passport", "Passport") + button("report", "Session report", "gold"))}`,
    );
  }
  function go(step) {
    if (step > 2) return report();
    generation++;
    state.step = step;
    persist();
    local.reloadTour();
  }
  function act(id) {
    if (!api) return;
    if (/^lab[0-5]$/.test(id)) return field.start(+id.at(-1));
    if (id.startsWith("field-")) return field.handle(id.slice(6));
    if (id === "study") return void study();
    if (id === "results" && state.study) return comparison();
    if (id === "export") return void exportEvidence();
    if (id === "alternative" && practice) {
      practice.selected ??= practice.variant;
      practice.variant = 1 - practice.variant;
      state.overrides++;
      lastPlayed = -1;
      persist();
      return practiceView();
    }
    if (id === "history") return historyPage();
    if (id === "inspect") {
      drawer.hidden = !drawer.hidden;
      if (!drawer.hidden) void health();
      update();
      return;
    }
    if (id === "bench") return void benchmark();
    if (id === "retryAI") return void rankSample();
    if (id === "close") return closePage();
    if (id === "intel" || id === "standard") return setMode(id === "intel");
    if (id === "reset") {
      if (api.reset()) {
        resetPractice();
        event = null;
        state.last = null;
        persist();
        inspector();
      }
      return;
    }
    if (id === "practice") return practiceView();
    if (id === "play") return startCue();
    if (id.startsWith("tap")) return tap(Number(id.at(-1)) + 1);
    if (id.startsWith("focus") || id === "ask") {
      if (pending || !sample) return;
      sample.question = id === "ask" ? $("input").value.trim() : "";
      sample.focus = id === "ask" ? 0 : Number(id.at(-1));
      lastPlayed = -1;
      return void rankSample();
    }
    if (id === "passport") return passport();
    if (id === "quiz") return card(checkIndex, "quiz");
    if (id.startsWith("answer")) {
      if (!(checkIndex in state.results))
        state.results[checkIndex] = Number(id.at(-1)) === cards[checkIndex][4];
      return card(checkIndex);
    }
    if (id.startsWith("card")) return card(Number(id.at(-1)));
    if (id === "report") return report();
    if (!tour) return;
    if (id === "stops") return stops();
    if (id.startsWith("stop")) return go(Number(id.at(-1)));
    if (id === "next") return go(state.step + 1);
    if (id === "restart") {
      state = blank();
      go(0);
    }
  }
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (!modal.open) b.blur();
    act(b.dataset.act);
  });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    act("ask");
  });
  modal.addEventListener("cancel", (e) => {
    e.preventDefault();
    closePage();
  });
  window.addEventListener(
    "keydown",
    (e) => {
      if (modal.open) {
        e.stopImmediatePropagation();
        if (
          e.key === "F8" &&
          (page === "practice" || (page === "field" && $(".why"))) &&
          !e.repeat
        ) {
          e.preventDefault();
          const why = $(".why");
          why.open = !why.open;
          if (why.open) why.scrollIntoView({ block: "nearest" });
          else modal.scrollTop = 0;
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          closePage();
        } else if (
          e.key === "Enter" &&
          e.composedPath()[0]?.tagName === "INPUT"
        ) {
          e.preventDefault();
          act(page === "field" ? "field-ask" : "ask");
        } else if (
          page === "practice" &&
          practice &&
          e.composedPath()[0]?.tagName !== "INPUT" &&
          /^[1-4]$/.test(e.key) &&
          !e.repeat
        )
          tap(+e.key);
        return;
      }
      if (e.key === "F8" || e.key === "F7" || (e.key === "F6" && tour)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!e.repeat)
          act(
            e.key === "F8" ? "inspect" : e.key === "F7" ? "passport" : "stops",
          );
      }
    },
    true,
  );
  window.addEventListener(
    "keyup",
    (e) => {
      if (modal.open) e.stopImmediatePropagation();
    },
    true,
  );
  function bind(hooks) {
    api = hooks;
    health();
    toolbar();
    new MutationObserver(toolbar).observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scene", "data-state"],
    });
    if (!tour) return;
    let attempts = 0;
    const readyTimer = setInterval(() => {
      if (++attempts > 400) {
        clearInterval(readyTimer);
        return;
      }
      if (!running) {
        const start = document.querySelector('[data-do="continue"]');
        if (!start) return;
        running = true;
        start.click();
      }
      const scene = document.body.dataset.scene;
      if (scene !== ["pillars", "meghalaya", "konark"][state.step]) return;
      if (state.step === 2) {
        const skip = document.querySelector('[data-do="skip"]');
        if (!skip) return;
        skip.click();
      }
      clearInterval(readyTimer);
      if (!state.visited.includes(state.step)) state.visited.push(state.step);
      persist();
      toolbar();
      if (state.step === 0) {
        const tip = document.createElement("div");
        tip.className = "tip";
        tip.textContent = "R to listen   ·   Try 1, 2, 3 to hear Chotu adapt";
        root.append(tip);
        setTimeout(() => tip.remove(), 8000);
        const remove = () => {
          if (document.body.dataset.state !== "ready") tip.remove();
        };
        const observer = new MutationObserver(() => {
          remove();
          if (!tip.isConnected) observer.disconnect();
        });
        observer.observe(document.body, {
          attributes: true,
          attributeFilter: ["data-state"],
        });
      }
    }, 80);
  }
  window.scrollCoach = {
    tour,
    bind,
    choose,
    miss,
    solved,
    fixed,
    passport,
    get ai() {
      return state.ai;
    },
    scene(id) {
      section = id;
      resetPractice();
    },
  };
})();
