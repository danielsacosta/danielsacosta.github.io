import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");

test("is built for the site root", () => {
  expect(html).toContain('href="/favicon.svg"');
  expect(html).toMatch(/"\/_astro\/[^"]+\.webp/);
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

test("links to PixelVault, after bloqui", () => {
  expect(html).toContain("https://danielsacosta.github.io/PixelVault/");
  expect(html).toContain("https://github.com/danielsacosta/PixelVault");
  expect(html.indexOf('id="work"')).toBeLessThan(html.indexOf('id="pixelvault"'));
});
