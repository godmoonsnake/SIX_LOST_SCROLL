const { chromium } = require("playwright-core");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch(process.env.SCROLLS_CHROMIUM
    ? { executablePath: process.env.SCROLLS_CHROMIUM }
    : { channel: "chrome" });
  try {
    const page = await browser.newPage({ offline: true });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", req => {
      if (/^https?:/.test(req.url())) errors.push(req.url());
    });
    await page.goto(pathToFileURL("Six Lost Scrolls/Judge Desk.html").href);
    const file = page.locator("#file");
    await file.setInputFiles("NalandaSource/evidence/field/session.json");
    await page.locator("#evidence").waitFor();
    const evidence = await page.locator("#evidence").innerText();
    assert.match(evidence, /Question matching/);
    assert.match(evidence, /The bridge passed on/);
    assert.match(evidence, /30 \/ 60/);
    assert.match(evidence, /6 \/ 6/);
    for (const width of [1366, 390]) {
      await page.setViewportSize({ width, height: 768 });
      for (const id of ["technical", "demo", "lesson", "evidence"]) {
        await page.click("[data-tab=" + id + "]");
        assert.ok(await page.locator("#" + id).isVisible());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id + " at " + width);
      }
    }
    await file.setInputFiles({ name: "invalid.json", mimeType: "application/json", buffer: Buffer.from("{}") });
    await page.locator("#message.error").waitFor();
    assert.equal(await page.locator("#evidence").innerText(), evidence);
    assert.deepEqual(errors, []);
    await page.click("[data-tab=lesson]");
    const pdf = await page.pdf({ format: "A4", printBackground: true,
      margin: { top:"14mm", bottom:"14mm", left:"14mm", right:"14mm" },
      path: "NalandaSource/evidence/lesson.pdf" });
    assert.equal(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g).length, 1);
    console.log("PASS offline viewer, four tabs at two sizes, real export, invalid input and single-page A4 lesson");
    await page.goto(pathToFileURL("docs/R6-Prompt-Book.html").href);
    assert.equal(await page.locator("article").count(),54);
    await page.evaluate(async()=>{
      for(const img of document.images){img.loading="eager";await img.decode()}
      Object.defineProperty(navigator,"clipboard",{value:{writeText:t=>window.copied=t}});
    });
    await page.fill("input","A broken thread");
    assert.equal(await page.locator("article:visible").count(),1);
    await page.click("button:visible");
    assert.match(await page.evaluate(()=>window.copied),/gold thread snaps/);
    await page.fill("input","");
    await page.selectOption("select","s1");
    assert.equal(await page.locator("article:visible").count(),5);
    assert.deepEqual(errors,[]);
    console.log("PASS local prompt book, 54 artwork references, search, chapter filter and copy handler");
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
