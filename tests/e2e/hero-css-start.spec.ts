import { expect, test } from "@playwright/test";

// Regression: on phones the hero heading and the arch band waited 1–2 s for the page's JavaScript
// before animating (and flashed when it arrived). They are CSS now, so they start with the first
// paint even when no script has run.
test("hero heading and arch band animate without any JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const running = await page.evaluate(() => {
    const names = (sel: string) =>
      document
        .getAnimations()
        .filter((a) => (a.effect as KeyframeEffect | null)?.target?.closest(sel))
        .map((a) => (a as CSSAnimation).animationName);
    return { heading: names("#hero-title"), arch: names("#arch-band") };
  });
  expect(running.heading.length).toBeGreaterThan(20);
  expect(running.arch.length).toBeGreaterThan(0);
  await expect(page.getByRole("heading", { level: 1, name: /Learn to cook, bake and serve/ })).toBeVisible();
  await context.close();
});

test("reduced motion: the heading and band are still, fully shown", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const count = await page.evaluate(
    () =>
      document.getAnimations().filter((a) => {
        const t = (a.effect as KeyframeEffect | null)?.target;
        return t?.closest("#hero-title") || t?.closest("#arch-band .draw, #arch-band [class*='draw']");
      }).length,
  );
  expect(count).toBe(0);
  await context.close();
});
