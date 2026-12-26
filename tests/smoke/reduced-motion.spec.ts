import { test, expect, type Page } from "@playwright/test";
import { smokeRoutes } from "./routes";

// Nothing on a page moves for a visitor who asked for less motion. app.css has
// one global reset for it, and some elements (the hero's dots) have no rule of
// their own, so losing the reset brings their motion back (#63). It has to zero
// delays too: a delay left in place is "nothing happens, then it pops".

/** Every element, or generated box, that would take over 1ms to get anywhere. */
const movers = (page: Page) =>
  page.evaluate(() => {
    const ms = (list: string) =>
      Math.max(...list.split(",").map((t) => parseFloat(t) * (t.trim().endsWith("ms") ? 1 : 1000)));
    const found: string[] = [];
    for (const el of document.querySelectorAll("body, body *"))
      for (const pseudo of [undefined, "::before", "::after"]) {
        const css = getComputedStyle(el, pseudo);
        const transition = ms(css.transitionDuration) > 1 || ms(css.transitionDelay) > 1;
        const animation =
          css.animationName !== "none" &&
          (ms(css.animationDuration) > 1 || ms(css.animationDelay) > 1);
        if (transition || animation)
          found.push(`${el.tagName.toLowerCase()}.${el.getAttribute("class")}${pseudo ?? ""}`);
      }
    return found;
  });

for (const route of smokeRoutes.filter((r) => (r.expectStatus ?? 200) === 200))
  test(
    `nothing on ${route.path} is timed under reduced motion`,
    { tag: "@smoke" },
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route.path);
      // Nothing here has a delay of its own today, so add what a later slice might.
      await page.evaluate(() => {
        const late = document.createElement("p");
        late.style.cssText = "transition: color 1s 300ms; animation: late 1s 300ms infinite";
        document.body.append(late);
      });
      expect(await movers(page)).toEqual([]);
    },
  );

test("the check above sees motion where there is some", { tag: "@smoke" }, async ({ page }) => {
  await page.setContent(
    `<style>a { transition: color 1ms 300ms } b::after { content: ""; animation: x 2s } @keyframes x {}</style><a></a><b></b><i></i>`,
  );
  expect(await movers(page)).toEqual(["a.null", "b.null::after"]);
});
