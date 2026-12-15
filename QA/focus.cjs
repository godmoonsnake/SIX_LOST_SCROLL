// Keep the unattended route in focus even when the desktop switches apps.
// Real pause / resume is exercised separately by test:windows.
module.exports = async function keepFocus(page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  // Electron also notifies the renderer directly on native window blur.
  // Match CDP focus for that signal only. Escape still pauses normally.
  await page.addInitScript(() => {
    window.addEventListener("scrolls-suspend", event => event.stopImmediatePropagation(), true);
  });
  await page.waitForSelector("body[data-scene]");
  await page.reload();
};
