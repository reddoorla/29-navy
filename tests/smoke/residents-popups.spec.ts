import { test, expect, type Page } from "@playwright/test";
// Playwright runs this file as native ESM in Node, where JSON imports require
// the explicit attribute (see tests/smoke/routes.ts).
import prismicConfig from "../../prismic.config.json" with { type: "json" };

const isPlaceholderRepo = prismicConfig.repositoryName === "your-prismic-repo-name";

/** The Residents tiles that open a popup. */
const TRIGGER = '#Residents a[aria-haspopup="dialog"]';
const triggers = (page: Page) => page.locator(TRIGGER);
const openDialog = (page: Page) => page.locator('[role="dialog"]:visible');

test.describe("the Residents popups", { tag: "@smoke" }, () => {
  test.skip(isPlaceholderRepo, "no CMS content: / is a 404");

  test.beforeEach(async ({ page, request }) => {
    const html = await (await request.get("/")).text();
    test.skip(!html.includes('aria-haspopup="dialog"'), "no tile opens a popup in Prismic");
    await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
  });

  // The whole tile lights up on hover, so the whole tile has to answer a click,
  // not only the words in the middle of it (#63).
  test("a click in the corner of a tile opens its popup", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const tile = page
      .locator(".div-block-9", { has: page.locator('a[aria-haspopup="dialog"]') })
      .first();
    await expect(openDialog(page)).toHaveCount(0);
    await tile.click({ position: { x: 4, y: 4 } });
    await expect(openDialog(page)).toHaveCount(1);
  });

  // The popups are laid out by height, and on a short screen the sticky nav
  // used to cover the X (#163).
  for (const [width, height] of [
    [844, 390],
    [568, 320],
    [390, 664],
    [320, 568],
    [320, 460],
    [568, 232],
    [1280, 800],
  ]) {
    test(`every popup's X can be reached at ${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width: width!, height: height! });
      await page.goto("/", { waitUntil: "networkidle" });
      const tiles = triggers(page);
      const count = await tiles.count();
      expect(count, "tiles that open a popup").toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        await tiles.nth(i).click();
        const dialog = openDialog(page);
        await expect(dialog).toHaveCount(1);
        const name = await dialog.getAttribute("aria-labelledby");
        // A real click at the X's centre: it fails if anything lies over it or
        // it is wholly off the screen.
        await dialog
          .getByRole("button", { name: "Close" })
          .click({ timeout: 3000 })
          .catch((e: Error) => {
            throw new Error(`${name}: ${e.message}`);
          });
        await expect(openDialog(page)).toHaveCount(0);
      }
    });
  }
});
