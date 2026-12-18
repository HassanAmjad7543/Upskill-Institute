import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile courses show both notes and the swipe dots follow the cards", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#courses");
  await sec.scrollIntoViewIfNeeded();
  for (const sel of [".cdood-l", ".cdood-r"]) {
    const box = await sec.locator(sel).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  }
  const dots = sec.locator(".crs-dots span");
  await expect(dots).toHaveCount(5);
  await expect(dots.nth(0)).toHaveClass(/on/);
  await sec.locator(".crs-grid").evaluate((el) => el.scrollTo({ left: el.scrollWidth }));
  await expect(dots.nth(4)).toHaveClass(/on/);
});

test("mobile how it works draws its own winding road with steps left and right", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#how-it-works");
  await expect(sec.locator("svg.road-desk")).toBeHidden();
  await expect(sec.locator("svg.road-phone")).toBeVisible();

  const tiles = await sec.locator(".blk .tile").evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    }),
  );
  expect(tiles).toHaveLength(4);
  // Left, right, left, right: the icons sit on the road's points at x 60 and 330.
  [60, 330, 60, 330].forEach((x, i) => expect(Math.abs(tiles[i] - x)).toBeLessThan(4));

  // Notes are readable and stay on screen.
  for (const box of await sec
    .locator(".pill")
    .evaluateAll((els) =>
      els.map((el) => ({ ...el.getBoundingClientRect().toJSON(), fs: getComputedStyle(el).fontSize })),
    )) {
    expect(box.fs).toBe("13px");
    expect(box.left).toBeGreaterThanOrEqual(0);
    expect(box.right).toBeLessThanOrEqual(390);
  }

  // Scrolling through draws the phone road.
  const ink = sec.locator("svg.road-phone .ink");
  await sec.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().bottom + window.scrollY));
  await expect
    .poll(async () =>
      parseFloat(await ink.evaluate((el) => (el as SVGPathElement).style.strokeDashoffset || "1")),
    )
    .toBeLessThan(0.05);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
