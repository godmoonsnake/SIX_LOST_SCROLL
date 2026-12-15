function createWorkshops({
  state,
  show,
  choose,
  setMode,
  button,
  tag,
  escape,
  image,
  persist,
  root,
  note,
  hostInfo,
  refresh,
}) {
  const rules = createFieldRules();
  let board,
    help,
    active = false,
    asked = "",
    focus = 0,
    serial = 0,
    busy = false,
    pulse,
    playing = false,
    info = false;
  const $ = (id) => root.querySelector(id);
  const entry = () => fieldLessons[board.region];
  const act = (id, text, kind = "") => button("field-" + id, text, kind);
  const buttons = (labels, prefix, selected = -1) =>
    labels
      .map((name, i) => act(prefix + i, name, selected === i ? "on" : ""))
      .join("");
  const data = () =>
    (state().field ??= {
      books: {},
      attempts: {},
      solved: {},
      transfer: {},
      previous: {},
      switches: 0,
      assisted: 0,
    });
  const storage = () => board.region + "-" + Number(board.transfer);
  const save = () => {
    data().books[storage()] = board;
    persist();
  };
  function stop() {
    serial++;
    active = false;
    busy = false;
    playing = false;
    clearInterval(pulse);
  }
  function start(i, transfer = false, fresh = false, route = 0) {
    stop();
    asked = "";
    focus = 0;
    help = null;
    info = false;
    active = true;
    board =
      (!fresh && data().books[i + "-" + Number(transfer)]) ||
      rules.initial(i, transfer, route);
    if (
      i === 0 &&
      !board.done &&
      board.phase === "play" &&
      !board.played.length
    )
      board.phase = "listen";
    save();
    render();
  }
  function commands() {
    const b = board,
      key = (id, label) => act(id, label, "gold");
    if (b.done)
      return (
        (b.transfer ? "" : key("transfer", "Try another without help ›")) +
        act("again", "Play again") +
        act("card", "Heritage page")
      );
    switch (b.region) {
      case 0:
        return (
          act(
            "listen",
            b.phase === "listen" ? "Hear the call" : "Replay",
            b.phase === "listen" ? "gold" : "",
          ) + (b.phase === "play" ? buttons(rules.animals, "n") : "")
        );
      case 1:
        return (
          act("swap", b.cross ? "Straighten gates" : "Cross the gates") +
          key("flow", "Release rain " + (b.turn + 1))
        );
      case 2:
        return (
          (b.strokes.length < 6
            ? act("rest", "Rest") + act("pull", "Pull")
            : "") +
          (b.strokes.length ? act("undo", "Undo") : "") +
          (b.strokes.length === 6 ? key("row", "Launch boat ›") : "")
        );
      case 3: {
        if (b.phase === "choose")
          return (
            act("r0", "Orchard · guide a gap", "gold") +
            act("r1", "School · tend a strand")
          );
        const spans = buttons(["Span 1", "Span 2", "Span 3"], "s", b.selected);
        if (b.phase === "mark")
          return (
            spans +
            '<div class="break"></div>' +
            buttons(["Guide here", "Tend here", "Give it time"], "m", b.note) +
            key("pass", "Pass the bridge ›")
          );
        return (
          (b.remaining
            ? spans +
              '<div class="break"></div>' +
              act("guide", "Guide") +
              act("tend", "Tend") +
              act("wait", "Let time pass", "gold")
            : "") + (b.phase === "inherit" ? act("rewind", "Rewind") : "")
        );
      }
      case 4:
        return (
          buttons(["Left", "Centre", "Right"], "p") + key("stop", "Stop here")
        );
      case 5:
        return (
          act("left", "↶ Turn left") +
          act("right", "Turn right ↷") +
          key("read", "Check alignment")
        );
    }
  }
  function objective() {
    const b = board;
    if (b.done)
      return [
        b.transfer ? "New challenge complete" : "Journal sealed",
        b.message,
      ];
    switch (b.region) {
      case 0:
        return [
          "Echo the call",
          "Listen to the virtual pillars. Repeat their voices in order. The names and lights also show each beat.",
        ];
      case 1:
        return [
          "Store every drop",
          "Fill both tanks in two bursts. Cross the gates to swap where the streams go. " +
            (b.turn === 0
              ? "Next burst brings " + b.streams[1].join(" and ") + "."
              : "This is the last rain."),
        ];
      case 2:
        return [
          "Compose six beats",
          "In this invented rowing pattern, rest during the lead call. Pull together on every answer.",
        ];
      case 3: {
        if (b.phase === "choose")
          return [
            "Who will cross?",
            "Start a crossing for the next generation. The orchard has a gap. The school route needs care. Choose one, then leave a note for a second player or your future self.",
          ];
        if (b.phase === "mark")
          return [
            "Leave a message",
            "Mark a span and choose one piece of advice. Hand over the controls or take the next role yourself. The note is a suggestion.",
          ];
        return [
          b.transfer
            ? "A different river bend"
            : b.phase === "grow"
              ? "First generation"
              : "Next generation",
          (b.phase === "inherit" && !b.transfer
            ? "You inherited the original route. "
            : "") +
            "Guide a gap, tend a marked section or let time mature healthy young roots. " +
            (b.phase === "grow"
              ? "Leave a message after two turns."
              : "Finish with three healthy, mature spans."),
        ];
      }
      case 4:
        return [
          "Reach the pool",
          "Follow each connected staircase down. Choose the next landing, then stop at the last dry landing.",
        ];
      case 5:
        return [
          "Find the shadow",
          "A pin stands at the centre of this simplified wheel. Turn the green marker to where the pin casts its shadow.",
        ];
    }
  }
  const context = [
    "The real pillars are protected. Use only these imagined sounds.",
    "The city managed seasonal water. This two-tank puzzle is a simplified model.",
    "Vanchipattu helps rowers keep time. This exercise uses an invented rhythm.",
    "Khasi and Jaintia communities guide living roots over years. Turns and care symbols are fictional.",
    "Chand Baori gave people access to water. This is a puzzle layout.",
    "Konark inspired this shadow puzzle. The eight directions are schematic.",
  ];
  function status() {
    const b = board;
    if (b.done) return b.transfer ? "Unassisted challenge" : "Ready to pass on";
    if (b.region === 0)
      return b.played.length + " / " + b.melody.length + " echoes";
    if (b.region === 1)
      return (
        "Rain " + (b.turn + 1) + " / 2 · " + (b.cross ? "Crossed" : "Straight")
      );
    if (b.region === 2) return b.strokes.length + " / 6 strokes planned";
    if (b.region === 3)
      return b.phase === "choose"
        ? "Two routes"
        : b.phase === "mark"
          ? "Your advice"
          : b.remaining + " turns left · Season " + (1 + b.season);
    if (b.region === 4) return "Landing " + b.turn;
    return "Marker · " + rules.dirs[b.spoke];
  }
  function guidance() {
    const b = board,
      x = entry();
    if (b.done)
      return (
        `<h2>${b.transfer ? "A new perspective" : "Pass it on"}</h2><p>${context[b.region]}</p><p>${b.transfer ? (data().transfer[b.region] ? "First attempt · solved" : "Solved after practice") : "Try a different layout with no coaching. Your first attempt is recorded separately."}</p>` +
        act("passport", "All six places")
      );
    if (b.transfer)
      return `<h2>No hints this time</h2><p>Apply what you noticed to a new layout. Your first attempt counts once. You can keep trying.</p>${act("return", "Return to practice")}`;
    if (b.region === 3 && b.phase === "choose")
      return `<h2>A living crossing</h2><p>“You might never get to walk across this one.”</p><p>“Someone will.”</p><p class="sub">Meera and Bah Kyn · Chapter IV</p><div class="legacy-steps">1 &nbsp; Shape the path · 2 turns<br>2 &nbsp; Leave a note for the next keeper<br>3 &nbsp; Inherit the crossing · 3 turns</div>`;
    const fixedTip = [
      "Listen to the whole sequence once more.",
      "Check both reservoirs before releasing a stream.",
      "Match the crew to the song.",
      "Look at every span before deciding.",
      "Follow the steps to the water.",
      "Check the direction of the light.",
    ][b.region];
    const infoText = help
      ? `<div class="field-choice">${tag(help.manual ? "Your choice" : "OpenVINO · " + help.device + " · " + help.ms.toFixed(2) + " ms")}<h3>${x.labels[help.index]}</h3><p>${x.tips[help.index]}</p>
    ${act("other", "Try " + x.labels[1 - help.index])}</div>`
      : "";
    return `<div class="field-modes">${act("standard", "Standard", state().ai ? "" : "on")}${act("intel", "Intel AI", state().ai ? "on" : "")}</div>
    ${
      state().ai
        ? `${busy ? "<p>Choosing an exercise…</p>" : infoText || "<p>Ask Chotu for a visual cue on this board.</p>"}
      <div class="presets">${buttons(x.prompts, "q", focus - 1)}</div>
      <form class="field-form"><input maxlength="100" aria-label="Ask Chotu about this activity" value="${escape(asked)}" placeholder="Ask in English…">${act("ask", "Ask")}</form>
      ${
        help?.query
          ? `<details class="why" ${info ? "open" : ""}><summary>F8 · How Chotu chose</summary>
         <p>Input · ${escape(help.query)}</p><p>Selected · ${x.labels[help.selected]}<br>Alternative · ${x.labels[1 - help.selected]}</p>
         <p>${escape(hostInfo().cpu || "Local host")} · ${help.device} · ${help.ms.toFixed(2)} ms</p>
         ${help.manual ? "<p>You switched to the alternative.</p>" : ""}</details>`
          : `<p class="sub">${help ? "Local model unavailable. You can choose either cue." : "Local only · omit personal details."}</p>`
      }
       ${!help || help.manual ? act("auto", help ? "Retry Chotu" : "Use my last move") : ""}`
        : `<p>${fixedTip}</p><p class="sub">Fixed guidance. No gameplay inference. Switch modes to compare the identical board.</p>`
    }
    ${data().previous[b.region] != null ? '<p class="sub">Last successful cue · ' + x.labels[data().previous[b.region]] + "</p>" : ""}`;
  }
  function render() {
    if (!active) return;
    clearInterval(pulse);
    playing = false;
    const b = board,
      x = entry(),
      [title, goal] = objective();
    const noteText =
      b.region === 3 && b.marker != null
        ? `<div class="legacy">✦ &nbsp; Note on span ${b.marker + 1} · ${["Guide here", "Tend here", "Give it time"][b.note]}</div>`
        : "";
    const cue = b.transfer || !state().ai || b.done ? null : help?.index;
    const priorControl = root.activeElement?.dataset?.act;
    const position = $("dialog").scrollTop;
    show(
      "field",
      `<div class="field-head"><div>${tag(x.place + "  /  " + (b.transfer ? "Independent trial" : "Keeper’s workshop"))}<h1>${x.title}</h1></div>
      <div>${act("passport", "Passport")}${!b.done && !b.transfer ? act("again", "Restart") : ""}</div></div>
      <div class="field-layout"><div class="field-main">
        <div class="land" style='--art:${image(b.region)}'>${drawField(b, cue, rules)}${noteText}</div>
        <div class="mission"><div class="split"><h2>${title}</h2>${tag(status())}</div><p>${goal}</p>
        <div class="field-actions">${commands()}</div>
        <div class="feedback" role="status">${b.done ? "" : b.message}</div>
        </div></div>
        <div class="mentor">${tag(b.done ? "Keeper’s journal" : b.transfer ? "New layout" : "Chotu’s guidance")}${guidance()}</div>
      </div>
      ${!b.done ? '<p class="sub">' + context[b.region] + "</p>" : ""}`,
    );
    if ($(".why"))
      $(".why").ontoggle = (e) => {
        info = e.currentTarget.open;
      };
    if (priorControl?.startsWith("field-")) {
      const target = [...root.querySelectorAll("button")].find(
        (el) => el.dataset.act === priorControl,
      );
      if (target) target.focus({ preventScroll: true });
    }
    if (!b.done) $("dialog").scrollTop = position;
    const f = $(".field-form");
    if (f)
      f.onsubmit = (e) => {
        e.preventDefault();
        e.stopPropagation();
        void handle("ask");
      };
  }
  async function suggest() {
    if (!active || board.transfer || board.done || busy || !state().ai) return;
    const id = ++serial,
      x = board;
    busy = true;
    help = null;
    render();
    const reply = await choose({
      puzzle: "field",
      region: x.region,
      signal: x.signal,
      repeat: x.errors > 1,
      focus,
      question: asked,
      learned: data().previous[x.region] ?? -1,
    });
    if (id !== serial || !active || x !== board) return;
    busy = false;
    if (reply) {
      help = {
        index: reply.variant,
        selected: reply.variant,
        query: reply.query,
        device: reply.device,
        ms: reply.inferenceMs,
      };
    } else help = { index: x.signal, manual: true };
    render();
  }
  function play() {
    clearInterval(pulse);
    const tones = board.melody;
    let i = 0;
    playing = true;
    const step = () => {
      for (const el of root.querySelectorAll("[data-pillar]"))
        el.classList.remove("ringing");
      if (i >= tones.length) {
        clearInterval(pulse);
        playing = false;
        $(".field-main .feedback").textContent =
          "Your turn. Pick the voices in order.";
        return;
      }
      const n = tones[i++];
      note(n + 1);
      $('[data-pillar="' + n + '"]').classList.add("ringing");
      $(".field-main .feedback").textContent =
        "Beat " + i + " · " + rules.animals[n];
    };
    step();
    pulse = setInterval(step, help?.index === 1 ? 1220 : 820);
  }
  function handle(id) {
    if (!active) return;
    if (id === "again") return start(board.region, false, true);
    if (id === "transfer")
      return start(
        board.region,
        true,
        !!data().books[board.region + "-1"]?.done,
      );
    if (id === "return") return start(board.region, false, true);
    if (id === "passport" || id === "card") {
      const i = board.region;
      stop();
      refresh(id, i);
      return;
    }
    if (id === "standard" || id === "intel") {
      serial++;
      busy = false;
      help = null;
      setMode(id === "intel", true);
      render();
      if (state().ai) void suggest();
      return;
    }
    if (id === "other" && help) {
      help.index = 1 - help.index;
      help.manual = help.index !== help.selected;
      data().switches++;
      save();
      render();
      return;
    }
    if (["q0", "q1", "ask", "auto"].includes(id)) {
      if (busy) return;
      focus = id.startsWith("q") ? Number(id[1]) + 1 : 0;
      asked = id === "ask" ? $(".field-form input").value.trim() : "";
      return void suggest();
    }
    if (playing && id !== "listen") return;
    if (board.region === 0 && id[0] === "n") note(Number(id[1]) + 1);
    const prior = board,
      next = rules.move(board, id);
    if (next === prior) return;
    serial++;
    busy = false;
    board = next;
    const error = board.errors > prior.errors;
    const i = board.region;
    if (board.transfer) {
      if ((error || id === "rewind" || board.done) && !(i in data().transfer))
        data().transfer[i] = board.done && !error;
    } else if (board.done) {
      data().solved[i] = true;
      if (help) {
        data().previous[i] = help.index;
        data().assisted++;
      }
    } else if (error) data().attempts[i] = (data().attempts[i] || 0) + 1;
    if (id === "pass") {
      help = null;
      asked = "";
      focus = 0;
      info = false;
    }
    save();
    render();
    if (id === "listen") play();
    if ((error || id === "pass") && state().ai && !board.transfer) {
      asked = "";
      focus = 0;
      void suggest();
    }
  }
  return { start, handle, stop, active: () => active };
}
