import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile hero keeps the desktop layout, scaled to the phone", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#top");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("kitchens work");
  // Let the heading and icon pop-in finish before measuring.
  await page.waitForTimeout(2500);

  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(390);

  for (const box of await hero
    .locator("[data-hero-ico]")
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect))) {
    // 1px leeway: the icons are rotated, so their boxes land on sub-pixels.
    expect(box.left).toBeGreaterThanOrEqual(-1);
    expect(box.right).toBeLessThanOrEqual(391);
  }

  // The sub text and the play badge share one row, badge on the right.
  const sub = await hero.getByText(/Hands-on cooking/).boundingBox();
  const badge = await page.getByRole("link", { name: "Watch a day in our training kitchen" }).boundingBox();
  expect(sub && badge).toBeTruthy();
  expect(badge!.x).toBeGreaterThan(sub!.x + sub!.width);
  expect(badge!.y).toBeLessThan(sub!.y + sub!.height);
  expect(badge!.y + badge!.height).toBeGreaterThan(sub!.y);

  // Both buttons run the full content width (390 minus 20px each side).
  for (const name of [/Chat on WhatsApp/, /Explore courses/]) {
    const b = await hero.getByRole("link", { name }).boundingBox();
    expect(Math.round(b!.width)).toBe(350);
  }
});

test("mobile header shows the short WhatsApp button and keeps its full name", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header").first();
  const wa = header.getByRole("link", { name: "Chat on WhatsApp" });
  await expect(wa).toBeVisible();
  await expect(header.getByText("WhatsApp", { exact: true })).toBeVisible();
  const box = await wa.boundingBox();
  expect(box!.width).toBeLessThan(170);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
});
