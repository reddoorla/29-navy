import { test, expect } from "@playwright/test";
// Playwright runs this file as native ESM in Node, where JSON imports require
// the explicit attribute (see tests/smoke/routes.ts).
import prismicConfig from "../../prismic.config.json" with { type: "json" };

const isPlaceholderRepo = prismicConfig.repositoryName === "your-prismic-repo-name";

// The hero's slides move by themselves, so there has to be a way to stop them
// (#54). These are real clicks: the logo's clear box and the arrows both share
// the button's corner, and on a wrapped nav it used to open below the fold.
test.describe("the hero's pause button", { tag: "@smoke" }, () => {
  test.skip(isPlaceholderRepo, "no CMS content: / is a 404");
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  for (const [width, height] of [
    [1280, 800],
    [1024, 768],
    [900, 1100],
    [800, 336],
    [390, 664],
    [320, 568],
  ])
    test(`is on the first screen and works at ${width}×${height}`, async ({ page }) => {
      await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
      await page.setViewportSize({ width: width!, height: height! });
      await page.goto("/", { waitUntil: "load" });
      test.skip((await page.locator(".w-slide").count()) < 2, "one slide, so nothing moves");

      const pause = page.getByRole("button", { name: "Pause slides" });
      const play = page.getByRole("button", { name: "Play slides" });
      await expect(pause).toBeInViewport({ ratio: 1 });
      await pause.click({ timeout: 3000 });
      await expect(play).toBeVisible();
      // The arrow steps the slides, and does not start them again.
      await page.locator(".w-icon-slider-right").click({ timeout: 3000 });
      await expect(play).toBeVisible();
      await play.click({ timeout: 3000 });
      await expect(pause).toBeVisible();
    });
});
