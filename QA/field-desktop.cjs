// Exercise the shipped UI through a temporary user profile. No game state injection.
const { _electron } = require("playwright-core"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const out = path.resolve("NalandaSource/evidence/field");
fs.mkdirSync(out, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "Scrolls-field-"));
const errors = [];
(async () => {
  const app = await _electron.launch({
    executablePath: path.resolve("Six Lost Scrolls/Game/SixLostScrolls.exe"),
    args: [
      "--disable-renderer-backgrounding",
      "--disable-backgrounding-occluded-windows",
      "--user-data-dir=" + profile,
    ],
    env: {
      ...process.env,
      SCROLLS_TOUR: "1",
      SCROLLS_WINDOWED: "1",
      SCROLLS_PROOF_OFFLINE: "1",
      SCROLLS_LOCAL_HINTS: "1",
    },
  });
  const w = await app.firstWindow();
  w.setDefaultTimeout(12000);
  await require("./focus.cjs")(w);
  const dialog = w.locator("#scrollCompanion dialog");
  const button = (id) => w.locator('[data-act="' + id + '"]:visible').last();
  const click = (id) => button(id).click();
  const act = (id) => click("field-" + id);
  const key = (k) => w.keyboard.press(k);
  const wait = (n) => w.waitForTimeout(n);
  const shot = async (name) => {
    await wait(180);
    await w.screenshot({ path: path.join(out, name + ".jpg"), quality: 88 });
  };
  const read = () =>
    w.evaluate(() =>
      JSON.parse(sessionStorage.getItem("scrolls.judge.session.v5")),
    );
  const carousel = async (i) => {
    await click("card" + i);
    await click("lab" + i);
    await dialog.locator(".land svg").waitFor();
  };
  const actAll = async (arr) => {
    for (const a of arr) {
      await act(a);
      if (a === "listen") await dialog.getByText(/Your turn/).waitFor();
    }
  };
  try {
    w.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    w.on("console", (m) => {
      if (m.type() === "error")
        console.log("Console error", m.text().slice(0, 160));
    });
    await w.waitForSelector("[data-do=listen]");
    await w.waitForFunction(
      async () => (await window.chotu.status()).initialized,
      null,
      { timeout: 100000 },
    );
    const status = await w.evaluate(() => window.chotu.status());
    console.log(status);
    await key("F8");
    await click("study");
    await dialog.locator("table").waitFor();
    const { study } = await read();
    console.log("Model comparison", study.summaries.at(-1));
    assert.equal(study.summaries.at(-1).failures, 0);
    await shot("comparison");
    await click("close");
    await key("F8");
    await key("F7");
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
        ["s1", "guide", "wait", "s0", "m1", "pass", "s0", "tend"],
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
    for (const i of [3, 1, 4, 5, 2, 0]) {
      await carousel(i);
      if (i === 3) {
        await shot("choice");
        await act("r0");
      }
      const original = (await read()).field.books[i + "-0"];
      for (let j = 0; j < 2; j++) {
        await act("q" + j);
        await button("field-other").waitFor();
        assert.equal((await read()).last.source.startsWith("OpenVINO"), true);
        const now = (await read()).field.books[i + "-0"];
        assert.deepEqual(original, now);
        const selected = (await read()).last.output;
        assert.equal(selected, require("../chotu/lessons.json")[i].labels[j]);
        if (i === 3 && j === 0) await shot("root-guidance");
      }
      await act("other");
      await shot("field-" + i);
      await act("standard");
      assert.match(await dialog.innerText(), /Fixed guidance/);
      await act("intel");
      await button("field-other").waitFor();
      if (i === 3) {
        await dialog.locator("input").fill("How do I help the young root?");
        await key("Enter");
        await button("field-other").waitFor();
        await actAll(paths[i][0].slice(0, 6));
        await shot("inherited");
        await key("Escape");
        await key("F7");
        await carousel(3);
        assert.equal((await read()).field.books["3-0"].marker, 0);
        await act("q1");
        await button("field-other").waitFor();
        await shot("care");
        await actAll(paths[i][0].slice(6));
      } else await actAll(paths[i][0]);
      await button("field-transfer").waitFor();
      await act("transfer");
      assert.equal(await button("field-q0").count(), 0);
      const calls = (await read()).count;
      await actAll(paths[i][1]);
      assert.equal((await read()).field.transfer[i], true);
      assert.equal(calls, (await read()).count);
      await act("passport");
      console.log("PASS region", i);
    }
    await click("report");
    await shot("report");
    await click("history");
    await shot("history");
    const dest = path.join(out, "session.json");
    await app.evaluate(({ dialog }, file) => {
      dialog.showSaveDialog = async () => ({ filePath: file, canceled: false });
    }, dest);
    await click("export");
    await dialog.getByText("Saved locally.").waitFor();
    const data = JSON.parse(fs.readFileSync(dest, "utf8"));
    assert.equal(Object.keys(data.firstTransferByRegion).length, 6);
    assert.equal(
      JSON.stringify(data).includes("How do I help the young root?"),
      false,
    );
    assert.equal(JSON.stringify(data).includes(profile), false);
    await click("close");
    await key("F7");
    await carousel(3);
    await act("again");
    await act("r1");
    await actAll(["wait", "tend", "s1", "m2", "pass", "wait", "wait", "wait"]);
    await button("field-other").waitFor();
    await act("rewind");
    await actAll(["s0", "tend", "wait"]);
    await button("field-transfer").waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "PASS · 12 activities, both routes, model calls, same board, rewind, local export",
    );
  } catch (e) {
    console.log((await w.locator("body").innerText()).slice(0, 190));
    console.log(
      (await dialog.innerText({ timeout: 1000 }).catch(() => "")).slice(0, 500),
    );
    await shot("error");
    throw e;
  } finally {
    await app.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
