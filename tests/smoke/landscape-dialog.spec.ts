import { test, expect } from "@playwright/test";

const LANDSCAPE = { width: 844, height: 390 };
const PORTRAIT = { width: 390, height: 844 };

test.use({ viewport: LANDSCAPE, isMobile: true, hasTouch: true });

test.describe("the portrait-mode dialog on a phone", { tag: "@smoke" }, () => {
  test.beforeEach(async ({ page }) => {
    await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
  });

  test("shows sideways, closes with a tap, and stays closed for the visit", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const dialog = page.getByRole("dialog", { name: "Please Switch to Portrait Mode" });
    await expect(dialog).toBeVisible();
    const close = dialog.getByRole("button", { name: "Close" });
    await expect(close.locator("svg")).toBeVisible();
    await close.tap();
    await expect(dialog).toHaveCount(0);
    const main = page.locator("#main-content");
    await expect(main).toBeFocused();
    // Focus lands on the whole page's container; a ring there frames the page.
    await expect(main).toHaveCSS("outline-style", "none");
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    await page.setViewportSize(PORTRAIT);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
    await page.setViewportSize(LANDSCAPE);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
    await expect(dialog).toHaveCount(0);

    await page.goto("/privacy", { waitUntil: "networkidle" });
    await expect(dialog).toHaveCount(0);
  });

  test("closes on Escape over the open menu, which stays open and keeps focus", async ({
    page,
  }) => {
    await page.setViewportSize(PORTRAIT);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open menu" }).tap();
    const menu = page.getByRole("dialog", { name: "Menu" });
    const menuClose = menu.getByRole("button", { name: "Close menu" });
    await expect(menuClose).toBeFocused();

    await page.setViewportSize(LANDSCAPE);
    const dialog = page.getByRole("dialog", { name: "Please Switch to Portrait Mode" });
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    await dialog.getByRole("button", { name: "Close" }).click({ trial: true });
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(menu).toBeVisible();
    await expect(menuClose).toBeFocused();
  });

  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    test(`a double tap on the close control does not reach the link behind it (motion: ${reducedMotion})`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion });
      // Stretch the closing (Svelte makes what is leaving inert), so the second
      // tap always lands during it.
      await page.addInitScript(() => {
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (keyframes, options) {
          const stretch = (this as HTMLElement).inert && typeof options === "object";
          return animate.call(
            this,
            keyframes,
            stretch ? { ...options, duration: Number(options.duration) * 5 } : options,
          );
        };
      });
      await page.goto("/", { waitUntil: "networkidle" });
      const close = page.locator('[aria-labelledby="landscape-heading"] button');
      await close.tap();
      await close.tap({ force: true, timeout: 5000 });
      await expect(close).toHaveCount(0);
      expect(new URL(page.url()).hash).toBe("");
    });
  }

  test("closing the menu sideways, where its button is hidden, keeps focus on the page", async ({
    page,
  }) => {
    await page.setViewportSize(PORTRAIT);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open menu" }).tap();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu.getByRole("button", { name: "Close menu" })).toBeFocused();

    await page.setViewportSize(LANDSCAPE);
    const dialog = page.getByRole("dialog", { name: "Please Switch to Portrait Mode" });
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(dialog).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await expect(page.locator("#main-content")).toBeFocused();
  });

  test("does not lose focus when the menu button it came from is hidden sideways", async ({
    page,
  }) => {
    await page.setViewportSize(PORTRAIT);
    await page.goto("/", { waitUntil: "networkidle" });
    const burger = page.getByRole("button", { name: "Open menu" });
    await burger.tap();
    await page.getByRole("button", { name: "Close menu" }).tap();
    await expect(burger).toBeFocused();

    await page.setViewportSize(LANDSCAPE);
    const dialog = page.getByRole("dialog", { name: "Please Switch to Portrait Mode" });
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(page.locator("#main-content")).toBeFocused();
  });
});
