import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SITE_ROUTES } from "@/lib/seo";
import sitemap from "./sitemap";

const APP_DIR = join(process.cwd(), "src", "app", "[locale]");
/** Routes that are not pages: the catch-all exists to 404, and api has no page at all. */
const NOT_PAGES = new Set(["[...rest]", "api"]);

describe("sitemap (E7)", () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it("should list the Portuguese URL of every route", () => {
    for (const { path } of SITE_ROUTES) {
      expect(urls).toContain(`https://stoneoneti.com${path || "/"}`);
    }
  });

  it("should list no English URL for a Portuguese-only route", () => {
    for (const { path, ptOnly } of SITE_ROUTES) {
      if (ptOnly) {
        expect(urls).not.toContain(`https://stoneoneti.com/en${path}`);
      }
    }
  });

  it("should carry no language alternates on a Portuguese-only entry", () => {
    const ptOnly = SITE_ROUTES.filter((route) => route.ptOnly);

    for (const { path } of ptOnly) {
      const entry = entries.find((e) => e.url === `https://stoneoneti.com${path}`);
      expect(entry?.alternates).toBeUndefined();
    }
  });

  it("should list nothing that is not in the table", () => {
    const known = SITE_ROUTES.flatMap(({ path, ptOnly }) =>
      ptOnly
        ? [`https://stoneoneti.com${path || "/"}`]
        : [`https://stoneoneti.com${path || "/"}`, `https://stoneoneti.com/en${path}`],
    );

    expect(new Set(urls)).toEqual(new Set(known));
  });
});

describe("routes against the filesystem (E7)", () => {
  /** Every directory under [locale] that actually renders a page. */
  const pageDirs = readdirSync(APP_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !NOT_PAGES.has(entry.name))
    .filter((entry) => existsSync(join(APP_DIR, entry.name, "page.tsx")))
    .map((entry) => `/${entry.name}`);

  it("should have a page.tsx for every route in the table", () => {
    for (const { path } of SITE_ROUTES) {
      if (path === "") continue; // the home page is [locale]/page.tsx, not a directory
      expect(existsSync(join(APP_DIR, path, "page.tsx"))).toBe(true);
    }
  });

  it("should have a table entry for every page on disk", () => {
    // The half the sitemap test cannot see: a page created and never registered.
    const known = new Set(SITE_ROUTES.map((route) => route.path));
    for (const dir of pageDirs) {
      expect(known.has(dir)).toBe(true);
    }
  });
});
