import { expect, test } from "@playwright/test";

// White theme (ADR 0003): white page, ink text, burgundy only for focus (labels, heading accent words).
test("white page, ink text, burgundy labels and accent words", async ({ page }) => {
  await page.goto("/");
  const color = (sel: string, prop = "color") =>
    page
      .locator(sel)
      .first()
      .evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

  expect(await color("html", "background-color")).toBe("rgb(255, 255, 255)");
  expect(await color("#courses", "background-color")).toBe("rgb(255, 255, 255)");
  expect(await color("#courses")).toBe("rgb(20, 20, 20)");
  expect(await color(".crs-label")).toBe("rgb(90, 6, 24)");
  expect(await color("#faq h2 em")).toBe("rgb(90, 6, 24)");
});
