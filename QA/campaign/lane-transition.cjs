module.exports = async function visit(page, index) {
  await page.waitForSelector("body[data-scene=lane]");
  await page.keyboard.press("m");
  if(index<6)await page.click("[data-do=atlas"+index+"]");
  if(index===7)await page.click("[data-do=atlas6]");
  await page.click("[data-do=warp" + index + "]");
  await page.keyboard.press("e");
  await page.click("[data-do=door]");
  await page.waitForSelector("body:not([data-scene=lane])");
};
