import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");

test("is built for the GitHub Pages base path", () => {
  expect(html).toContain('href="/portfolio/favicon.svg"');
  expect(html).toMatch(/url\(\/portfolio\/_astro\/switzer-500[^)]*\.woff2\)/);
});

test("renders every section", () => {
  for (const id of ["top", "work", "experience", "contact"]) {
    expect(html).toContain(`id="${id}"`);
  }
});

test("lists the public projects with working links", () => {
  for (const repo of ["FileLens", "Hop", "tv-launcher", "Spectra"]) {
    expect(html).toContain(`https://github.com/danielsacosta/${repo}`);
  }
});

test("does not link to repositories that are not public", () => {
  for (const repo of ["BrewRelay", "Morphix", "MediCore", "RifaApp", "KabanQ"]) {
    expect(html).not.toContain(`github.com/danielsacosta/${repo}`);
  }
});
