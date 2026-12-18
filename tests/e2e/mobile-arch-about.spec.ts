import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile arch band shows the middle of the curve, about twice as big", async ({ page }) => {
  await page.goto("/");
  const wrap = page.locator("#arch-band");
  await wrap.scrollIntoViewIfNeeded();

  const svg = await wrap.locator("svg").boundingBox();
  // 1440/866 of the screen wide, shifted left by 290/866 of it.
  expect(Math.round(svg!.width)).toBe(Math.round((390 * 1440) / 866));
  expect(Math.round(svg!.x)).toBe(Math.round((-390 * 290) / 866));

  const box = await wrap.boundingBox();
  expect(Math.round(box!.height)).toBe(Math.round((390 * 265) / 866));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("mobile about keeps its doodles on screen", async ({ page }) => {
  await page.goto("/");
  await page.locator("#about").scrollIntoViewIfNeeded();
  for (const box of await page
    .locator("#about [class*='doodle']")
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect))) {
    expect(box.left).toBeGreaterThanOrEqual(0);
    expect(box.right).toBeLessThanOrEqual(390);
  }
});
