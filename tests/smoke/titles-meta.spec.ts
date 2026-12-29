import { test, expect } from "@playwright/test";
import { smokeRoutes } from "./routes";

// Every page a visitor (or a search engine) can land on has its own <title> and
// meta description, and no two pages share either. This is the rule the
// cockpit's nightly browser audit holds the live site to ("page titles or meta
// descriptions missing or duplicated"): /privacy shipped with no description,
// or with the site default that the home page also carries, because it is a
// code route with no Prismic meta fields, and only the cockpit noticed
// (reddoor-workspace P1-160). It reads the server-rendered head, which is what
// a crawler sees, so it needs no hydration wait.

const pages = smokeRoutes.filter((r) => (r.expectStatus ?? 200) === 200);

// One whole <meta> tag. A quoted value is read to its closing quote, because
// Svelte does not escape `>` inside one: "3 > 2" is a legal description.
const META_TAG = /<meta(?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*\s*\/?>/gi;

/** "Projects" and "projects " are the same title to a search engine. */
const normalised = (value: string) => value.trim().replace(/\s+/g, " ").toLowerCase();

function headOf(html: string) {
  const title = /<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1]?.trim() ?? "";
  const tag = (html.match(META_TAG) ?? []).find((t) => /\sname="description"/i.test(t)) ?? "";
  const description = /\scontent="([^"]*)"/i.exec(tag)?.[1]?.trim() ?? "";
  return { title, description };
}

test(
  "the reader takes a description whole, and compares titles as a reader would",
  {
    tag: "@smoke",
  },
  () => {
    const html =
      '<head><title> Lofts </title><meta name="viewport" content="width=device-width">' +
      '<meta property="og:description" content="not this one">' +
      '<meta content="Units with 3 > 2 baths" name="description"/></head>';
    expect(headOf(html)).toEqual({ title: "Lofts", description: "Units with 3 > 2 baths" });
    expect(headOf('<meta name="description" content="3 > 2">').description).toBe("3 > 2");
    expect(headOf("<title>x</title>").description).toBe("");
    expect(normalised("projects ")).toBe(normalised("Projects"));
    expect(normalised("Projects")).not.toBe(normalised("Project"));
  },
);

test(
  "every page has a title and a meta description, and no two pages share either",
  { tag: "@smoke" },
  async ({ request }) => {
    const titles = new Map<string, string>();
    const descriptions = new Map<string, string>();
    const problems: string[] = [];
    for (const route of pages) {
      const response = await request.get(route.path);
      expect(response.status(), `HTTP status for ${route.path}`).toBe(200);
      const { title, description } = headOf(await response.text());
      if (!title) problems.push(`${route.path}: empty title`);
      if (!description) problems.push(`${route.path}: missing meta description`);
      for (const [kind, value, seen] of [
        ["title", title, titles],
        ["description", description, descriptions],
      ] as const) {
        if (!value) continue;
        const other = seen.get(normalised(value));
        if (other) problems.push(`duplicate ${kind} "${value}": ${other} + ${route.path}`);
        else seen.set(normalised(value), route.path);
      }
    }
    expect(
      pages.map((r) => r.path),
      "pages checked",
    ).toContain("/privacy");
    expect(problems).toEqual([]);
  },
);
