import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");

test("is built for the GitHub Pages base path", () => {
  expect(html).toContain('href="/portfolio/favicon.svg"');
  expect(html).toMatch(/\/portfolio\/_astro\/[^"]+\.webp/);
});

test("renders every section", () => {
  for (const id of ["top", "work", "experience", "contact"]) {
    expect(html).toContain(`id="${id}"`);
  }
});

test("links to bloqui", () => {
  expect(html).toContain("https://bloqui.github.io/");
  expect(html).toContain("https://github.com/bloqui/bloqui.github.io");
});
