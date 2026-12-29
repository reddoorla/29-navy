import { test, expect, type Page } from "@playwright/test";
// Playwright runs this file as native ESM in Node, where JSON imports require
// the explicit attribute (see tests/smoke/routes.ts).
import prismicConfig from "../../prismic.config.json" with { type: "json" };

// Two images on "/" carry a size as an HTML attribute, and a rule or an
// attribute lost beside them renders the image wrong with every other test
// green: jsdom lays nothing out, and a distorted box shifts nothing. Neither
// test holds a size. A designer may resize either image and both stay green.
//
// Nightly, not @smoke: both read rendered boxes, which CLAUDE.md keeps out of
// the gate, and both wait on images from the live CMS.

const isPlaceholderRepo = prismicConfig.repositoryName === "your-prismic-repo-name";
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

/** Scroll every shown image into view and wait for it, since all are lazy. */
async function loadShownImages(page: Page) {
  const shown = page.locator("img:visible");
  const count = await shown.count();
  for (let i = 0; i < count; i++) {
    const img = shown.nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
        message: `image ${i} loaded`,
        timeout: 15_000,
      })
      .toBe(true);
  }
  return shown;
}

for (const viewport of VIEWPORTS) {
  const size = `${viewport.width}×${viewport.height}`;

  test.describe(size, () => {
    test.skip(isPlaceholderRepo, "no CMS content: / is a 404");
    test.use({ viewport });

    // #66: the phone aerial's width/height attributes reserve its box, and
    // without `height: auto` they also set its height: 390×1350 on a phone. Two
    // rules supply it, the component's own and Tailwind's preflight, so this
    // turns red when both are lost or either is overridden.
    test(`no image on / is stretched at ${size}`, async ({ page }) => {
      await page.goto("/", { waitUntil: "load" });
      const shown = await loadShownImages(page);
      const images = await shown.evaluateAll((els) =>
        (els as HTMLImageElement[])
          // Any other object-fit keeps the picture's own proportions in the box.
          .filter((el) => getComputedStyle(el).objectFit === "fill")
          .map((el) => {
            const box = el.getBoundingClientRect();
            const css = getComputedStyle(el);
            const px = (v: string) => parseFloat(v) || 0;
            const width =
              box.width -
              px(css.paddingLeft) -
              px(css.paddingRight) -
              px(css.borderLeftWidth) -
              px(css.borderRightWidth);
            const height =
              box.height -
              px(css.paddingTop) -
              px(css.paddingBottom) -
              px(css.borderTopWidth) -
              px(css.borderBottomWidth);
            return {
              src: el.currentSrc,
              stretch: width / height / (el.naturalWidth / el.naturalHeight),
            };
          }),
      );
      expect(images.length, "images measured").toBeGreaterThan(0);
      for (const { src, stretch } of images) {
        expect(Math.abs(stretch - 1), `${src} drawn ${stretch}× its own ratio`).toBeLessThan(0.01);
      }
    });

    // #70: the logo's width attribute is the only thing that sizes it. Without
    // it the logo fills the phone's slider edge to edge, and takes 0.54 of a
    // desktop's. The limits leave a designer room to resize the mark.
    test(`the hero logo stays a mark on the photograph at ${size}`, async ({ page }) => {
      await page.goto("/", { waitUntil: "load" });
      await loadShownImages(page);
      const logo = page.locator("._29-navy-logo-hero img");
      const widthOf = (selector: string) =>
        page
          .locator(selector)
          .first()
          .evaluate((el) => el.getBoundingClientRect().width);
      await expect(logo).toBeVisible();
      const share = (await widthOf("._29-navy-logo-hero img")) / (await widthOf(".w-slider"));
      expect(share, "logo width as a share of the slider").toBeGreaterThan(0);
      expect(share, "logo width as a share of the slider").toBeLessThan(
        viewport.width < 768 ? 0.9 : 0.5,
      );
    });
  });
}
