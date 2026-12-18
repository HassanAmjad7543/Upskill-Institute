import { expect, test } from "@playwright/test";

// Regression: on phones the hero and arch band froze for seconds after load while How it works
// measured where its steps sit on the road. With the CPU slowed 4x, no single task may block the
// page for a second or more.
test("loading the homepage never blocks the main thread for a second", async ({ page, context }) => {
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const w = window as unknown as { __longest: number };
    w.__longest = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) w.__longest = Math.max(w.__longest, e.duration);
    }).observe({ type: "longtask", buffered: true });
  });
  await page.goto("/", { waitUntil: "load" });
  await page.waitForTimeout(5000);
  const longest = await page.evaluate(() => (window as unknown as { __longest: number }).__longest);
  expect(longest).toBeLessThan(1000);
});

// The step positions are stored in content/how-it-works.ts instead of being measured on load.
// This recomputes them in the browser (closest point on the road, sampled every 3 units) and
// checks that the stored numbers still match the roads.
test("stored step positions match the roads", async ({ page }) => {
  await page.goto("/");
  const drift = await page.evaluate(() => {
    const blocks = [...document.querySelectorAll<HTMLElement>("#how-it-works .blk")];
    const check = (sel: string, key: "at" | "atPhone") => {
      const ink = document.querySelector<SVGPathElement>(`#how-it-works ${sel} .ink`)!;
      const L = ink.getTotalLength();
      return blocks.map((b) => {
        const x = Number(b.dataset[key === "at" ? "x" : "px"]);
        const y = Number(b.dataset[key === "at" ? "y" : "py"]);
        let best = Infinity;
        let bestL = 0;
        for (let l = 0; l <= L; l += 3) {
          const p = ink.getPointAtLength(l);
          const d = (p.x - x) ** 2 + (p.y - y) ** 2;
          if (d < best) {
            best = d;
            bestL = l;
          }
        }
        return Math.abs(bestL / L - Number(b.dataset[key]));
      });
    };
    return [...check("svg.road-desk", "at"), ...check("svg.road-phone", "atPhone")];
  });
  for (const d of drift) expect(d).toBeLessThan(0.002);
});
