import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile final call: note shows, course chips scroll sideways in three rows", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#talk-to-advisor");
  await sec.scrollIntoViewIfNeeded();
  await expect(sec.locator(".fca-note")).toBeVisible();
  await expect(sec.locator(".fc-swipe")).toBeVisible();
  // offsetWidth: the button's layout width, before its entrance animation scales it.
  expect(await sec.locator(".fc-wa").evaluate((el) => (el as HTMLElement).offsetWidth)).toBe(350);

  const row = sec.locator(".fc-courses");
  const tops = await row
    .locator(".fc-chip")
    .evaluateAll((els) => [...new Set(els.map((el) => Math.round(el.getBoundingClientRect().top)))]);
  expect(tops).toHaveLength(3);
  const scroll = await row.evaluate((el) => ({ sw: el.scrollWidth, cw: el.clientWidth }));
  expect(scroll.sw).toBeGreaterThan(scroll.cw);
  const prog = await sec.locator(".fca-prog").boundingBox();
  expect(prog!.height).toBeLessThan(40);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("mobile footer: contact one line each, cup in the contact corner, wordmark inside the screen", async ({
  page,
}) => {
  await page.goto("/");
  const ft = page.locator("#contact");
  await ft.scrollIntoViewIfNeeded();
  // Let the footer's icons finish popping in before measuring them.
  await page.waitForTimeout(2000);
  for (const box of await ft
    .locator("nav[aria-label='Contact'] .ftd-l")
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect))) {
    expect(box.height).toBeLessThan(40);
    expect(box.right).toBeLessThanOrEqual(370);
  }
  // The cup sits in the top-right corner of Contact, between FAQ and the Contact label.
  const label = await ft.locator("nav[aria-label='Contact'] .ftd-k").boundingBox();
  const cup = await ft.locator(".ico-cup").evaluate((el) => {
    const r = (el as HTMLElement).getBoundingClientRect();
    return { right: r.right, mid: r.top + r.height / 2 };
  });
  expect(cup.right).toBeLessThanOrEqual(372);
  expect(cup.right).toBeGreaterThan(340);
  expect(cup.mid).toBeLessThan(label!.y + label!.height);

  await page.waitForTimeout(500);
  const right = await ft
    .locator(".ftd-word span")
    .evaluateAll((els) => Math.max(...els.map((el) => el.getBoundingClientRect().right)));
  expect(right).toBeLessThanOrEqual(370);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
