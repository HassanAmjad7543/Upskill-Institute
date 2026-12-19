import { expect, test } from "@playwright/test";

// Regression: after a reload the hero heading started animating, vanished about a second later and
// played again. While the page's JavaScript started up, the motion setting was briefly written as
// "none", which removed the CSS animation, then "full", which restarted it.
test("each hero letter animates once and the motion setting is never wrongly 'none'", async ({ page }) => {
  // The loading screen is tested on its own (loader.spec.ts); skip it so the hero starts at load.
  await page.addInitScript(() => sessionStorage.setItem("ldr", "1"));
  await page.addInitScript(() => {
    const w = window as unknown as { __starts: number; __motion: string[] };
    w.__starts = 0;
    w.__motion = [];
    document.addEventListener("animationstart", (e) => {
      if ((e.target as Element).closest?.("#hero-title")) w.__starts++;
    });
    // Old and new values: "none" can be set and replaced within one task.
    new MutationObserver((ms) =>
      ms.forEach((m) =>
        w.__motion.push(m.oldValue ?? "", (m.target as Element).getAttribute("data-motion") ?? ""),
      ),
    ).observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-motion"],
      attributeOldValue: true,
    });
  });
  await page.goto("/");
  await page.waitForTimeout(3500);
  const seen = await page.evaluate(() => {
    const w = window as unknown as { __starts: number; __motion: string[] };
    return {
      starts: w.__starts,
      motion: w.__motion,
      animated: document.querySelectorAll("#hero-title [style*='--i']").length,
    };
  });
  expect(seen.motion).not.toContain("none");
  // One start per letter, plus the three icons and their three trails.
  expect(seen.starts).toBe(seen.animated + 6);
});
