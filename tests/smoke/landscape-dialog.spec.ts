import { test, expect } from "@playwright/test";

const LANDSCAPE = { width: 844, height: 390 };
const PORTRAIT = { width: 390, height: 844 };

test.use({ viewport: LANDSCAPE, isMobile: true, hasTouch: true });

test.describe("the portrait-mode dialog on a phone", { tag: "@smoke" }, () => {
  test.beforeEach(async ({ page }) => {
    await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
  });

  test("shows sideways, closes with a tap, and stays closed for the visit", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const dialog = page.getByRole("dialog", { name: "Please Switch to Portrait Mode" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator("#main-content")).toBeFocused();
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
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(menu).toBeVisible();
    await expect(menuClose).toBeFocused();
  });
});
