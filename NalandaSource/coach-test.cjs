const { _electron } = require("playwright-core");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const out = path.join(__dirname, "evidence");
fs.mkdirSync(out, { recursive: true });
const unavailable = process.argv.includes("--manual");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "Scrolls-coach-"));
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
      SCROLLS_WINDOWED: "1",
      SCROLLS_PROOF_OFFLINE: "1",
      SCROLLS_LOCAL_HINTS: unavailable ? "0" : "1",
      SCROLLS_TOUR: "1",
    },
  });
  const w = await app.firstWindow();
  const shot = (n) =>
    w.screenshot({
      path: path.join(out, (unavailable ? "manual-" : "coach-") + n + ".jpg"),
      quality: 87,
    });
  const click = (a) =>
    w
      .locator('[data-do="' + a + '"]')
      .first()
      .click();
  const button = (id) => w.locator('[data-act="' + id + '"]:visible').last();
  const act = async (id) => button(id).click({ noWaitAfter: true });
  const press = (k) => w.keyboard.press(k);
  const dialog = w.locator("#scrollCompanion dialog");
  const inspector = w.locator("#scrollCompanion aside");
  const notes = async (seq) => {
    for (const i of seq) await click("note" + (i - 1));
  };
  const wait = (ms) => w.waitForTimeout(ms);
  try {
    w.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    w.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 120));
    });
    w.setDefaultTimeout(14000);
    await w.waitForSelector("[data-do=listen]");
    await w.waitForFunction(
      async () => (await window.chotu.status()).initialized,
      null,
      { timeout: 100000 },
    );
    console.log("Worker", await w.evaluate(() => window.chotu.status()));
    await wait(350);
    await shot("start");
    await click("listen");
    await w.waitForSelector("[data-do=note0]");
    await notes([1, 2, 3]);
    await dialog.waitFor();
    await shot("practice");
    console.log("First practice", await dialog.innerText());
    if (unavailable) {
      assert.match(await dialog.innerText(), /unavailable/i);
      await act("close");
      await notes([1, 3, 2]);
      await w.waitForFunction(() =>
        document.body.innerText.includes("Round 2"),
      );
      assert.deepEqual(errors, []);
      console.log("Manual fallback playable");
      return;
    }
    assert.match(await dialog.innerText(), /OpenVINO/i);
    await act("standard");
    assert.match(await dialog.innerText(), /fixed help/i);
    await act("intel");
    await button("play").waitFor();
    await press("F8");
    assert.match(await dialog.innerText(), /Model input/);
    await shot("trace");
    await press("F8");
    await dialog.locator(".ask summary").click();
    await act("focus1");
    await button("play").waitFor();
    assert.match(await dialog.innerText(), /Match the carving/);
    await act("tap2");
    assert.match(await dialog.innerText(), /Good ear/);
    await act("focus2");
    await button("play").waitFor();
    assert.match(await dialog.innerText(), /Trace the rhythm/);
    await dialog.locator("input").fill("Which animal matches the sound?");
    await press("Enter");
    await button("play").waitFor();
    assert.match(await dialog.innerText(), /Match the carving/);
    await act("tap2");
    await act("close");
    await press("F8");
    await inspector.waitFor();
    await shot("inspector");
    console.log(await inspector.innerText());
    await act("bench");
    await w.getByText("Successful calls").waitFor();
    console.log(await dialog.innerText());
    assert.match(await dialog.innerText(), /20 \/ 20/);
    await shot("benchmark");
    await act("close");
    await press("F8");
    await notes([1, 3, 2]);
    await wait(1450);
    await w.waitForSelector("[data-do=note0]", { timeout: 15000 });
    await notes([1, 1, 1, 1]);
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /Last successful practice/);
    await act("close");
    await press("F7");
    await shot("passport");
    for (let i = 0; i < 6; i++) {
      await act("card" + i);
      if (i === 3) await shot("bridge-card");
      await act("quiz");
      await act("answer" + [1, 0, 2, 0, 1, 2][i]);
      await act("passport");
    }
    assert.match(await dialog.innerText(), /6 \/ 6/);
    await act("card3");
    assert.equal(await button("quiz").count(), 0);
    await act("passport");
    await act("close");
    await act("next");
    await w.waitForSelector("body[data-scene=meghalaya]");
    await wait(500);
    await shot("bridge");
    await click("use");
    for (const k of ["d", "w", "s", "s", "w", "d"]) await press(k);
    await w.waitForSelector("body[data-scene=meghalaya][data-state=portal]");
    await shot("bridge-solved");
    await press("F7");
    await dialog.waitFor();
    await act("close");
    await act("next");
    await w.waitForSelector("#skyQuest article button");
    await shot("run");
    await press("Enter");
    await wait(650);
    await press("ArrowLeft");
    await press("Space");
    await act("next");
    await shot("report");
    const text = await dialog.innerText();
    console.log(text);
    assert.match(text, /6 \/ 6/);
    assert.match(text, /Hampi · Meghalaya · Nalanda/);
    assert.equal(
      await w.evaluate(() => localStorage.getItem("scrolls.hampi.preview.1")),
      null,
    );
    await act("close");
    await wait(300);
    assert(await w.locator("#skyQuest article").isHidden());
    await press("F6");
    await act("stop0");
    await w.waitForSelector("[data-do=listen]");
    await press("F8");
    await act("standard");
    await press("F8");
    await press("r");
    await w.waitForSelector("[data-do=note0]");
    const count = () =>
      w.evaluate(
        () =>
          JSON.parse(sessionStorage.getItem("scrolls.judge.session.v5")).count,
      );
    const before = await count();
    await notes([1, 2, 3]);
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /fixed help/i);
    assert.equal(await count(), before);
    await act("close");
    await notes([1, 2, 3]);
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /Repeated/);
    assert.equal(await count(), before);
    await act("intel");
    await button("play").waitFor();
    assert.equal(await count(), before + 1);
    await act("close");
    await press("F8");
    await act("reset");
    await press("F8");
    await w.waitForSelector("[data-do=note0]");
    assert.equal(await button("practice").count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      "PASS · all tour stops, practice, comparison, history, passport, report, save isolation",
    );
  } catch (e) {
    console.log((await w.locator("body").innerText()).slice(0, 350));
    await shot("error");
    throw e;
  } finally {
    await app.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
