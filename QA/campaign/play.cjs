// Routes adapted from the original project's game tests. Only player actions advance the campaign.
const { _electron } = require("playwright-core"),
  path = require("node:path"),
  fs = require("node:fs"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const folder = path.resolve("NalandaSource/evidence/campaign");
fs.mkdirSync(folder, { recursive: true });
const chapters = [
  "journey",
  "desert",
  "kerala",
  "meghalaya",
  "abhaneri",
  "konark",
];
const begin = Number(process.argv[2] || 0),
  end = Number(process.argv[3] || 5);
const save = "scrolls.hampi.preview.1";
(async () => {
  const user = fs.mkdtempSync(path.join(os.tmpdir(), "ScrollsStory-"));
  const app = await _electron.launch({
    executablePath: path.resolve("Six Lost Scrolls/Game/SixLostScrolls.exe"),
    args: [
      "--user-data-dir=" + user,
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
    ],
    env: {
      ...process.env,
      SCROLLS_WINDOWED: "1",
      SCROLLS_LOCAL_HINTS: "1",
      SCROLLS_PROOF_OFFLINE: "1",
      SCROLLS_TOUR: "0",
    },
  });
  const p = await app.firstWindow(),
    errors = [];
  p.setDefaultTimeout(18500);
  await require("../focus.cjs")(p);
  const watched = [];
  await p.exposeFunction("recordFilm", id => watched.push(Number(id)));
  const monitor = () => document.addEventListener("ended", e => {
    if (e.target.closest?.("#storyFilm")) window.recordFilm(e.target.parentNode.dataset.clip);
  }, true);
  await p.addInitScript(monitor);
  await p.evaluate(monitor);
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  const shot = async (name) => {
    if (name === "error" || process.env.QA_SHOTS === "1")
      await p.screenshot({ path: path.join(folder, name + ".jpg") });
  };
  const wait = async (scene) => {
    await p.waitForSelector('body[data-scene="' + scene + '"]');
    console.log(scene);
  };
  const click = (a) =>
    p
      .locator('[data-do="' + a + '"]')
      .first()
      .click();
  const key = (k) => p.keyboard.press(k);
  try {
    await p.waitForSelector("body[data-scene]");
    await p.waitForTimeout(650);
    await key("Escape");
    await p.waitForSelector("[data-do=new]");
    if (begin > 0) {
      // Optional rerun of a previously reached chapter on a disposable profile.
      const prev = fs.readFileSync(
        path.join(folder, chapters[begin - 1] + ".json"),
        "utf8",
      );
      await p.evaluate(([k, v]) => localStorage.setItem(k, v), [save, prev]);
      await p.reload();
      await click("continue");
      await wait("lane");
    }
    for (let i = begin; i <= end; i++) {
      console.log("Playing", chapters[i]);
      await require("./" + chapters[i] + ".cjs")({
        p,
        click,
        key,
        wait,
        shot,
        errors,
      });
      const stored = await p.evaluate((k) => localStorage.getItem(k), save);
      const earned = JSON.parse(stored);
      assert.deepEqual(watched.splice(0), i === 5 ? [7, 8] : [i + 2]);
      for (const [slot, flag] of ["scroll","rivers","strength","roots","strings","light"].entries())
        assert.equal(!!earned[flag],slot<=i,chapters[i]+" · "+flag);
      fs.writeFileSync(path.join(folder, chapters[i] + ".json"), stored);
      assert.deepEqual(errors, []);
      console.log("PASS", chapters[i]);
    }
  } catch (e) {
    if (p.isClosed()) throw e;
    console.log(
      await p.evaluate(() => [
        document.body.innerText.slice(0, 280),
        { ...document.body.dataset },
      ]),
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
