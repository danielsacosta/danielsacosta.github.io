import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readBuiltPage() {
  return readFile(new URL("../dist/index.html", import.meta.url), "utf8");
}

test("builds the Vite application shell", async () => {
  const html = await readBuiltPage();
  assert.match(html, /<div id="root"><\/div>/i);
  assert.match(html, /Daniel Santiago — DevOps \/ Platform Engineering/i);
  assert.match(html, /src="\/assets\/index-[^"]+\.js"/i);
  assert.match(html, /favicon\.svg/i);
});

test("keeps the portfolio content and styles in the Vite source", async () => {
  const html = await readFile(new URL("../src/pages-layer/home/ui/HomePage.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const contact = await readFile(new URL("../src/widgets/contact-section/ui/ContactSection.tsx", import.meta.url), "utf8");
  const siteConfig = await readFile(new URL("../src/shared/config/site.ts", import.meta.url), "utf8");
  assert.match(html, /ContactSection/);
  assert.match(contact, /Gmail/i);
  assert.match(contact, /Outlook/i);
  assert.match(siteConfig, /santiagoacosta1013@gmail.com/i);
  assert.doesNotMatch(contact, /data-netlify|form-name|Your email|name="subject"|name="message"/i);
  assert.match(css, /prefers-reduced-motion/i);
  assert.match(css, /--background:\s*#08090B/i);
  assert.match(css, /--surface:\s*#111318/i);
  assert.match(css, /--foreground:\s*#F4F4F0/i);
  assert.match(css, /--muted:\s*#8B8E96/i);
  assert.match(css, /--line:\s*#30343D/i);
  assert.match(css, /--signal:\s*#285CFF/i);
  const favicon = await readFile(new URL("../public/favicon.svg", import.meta.url), "utf8");
  assert.match(favicon, /#F4F4F0/gi);
  assert.doesNotMatch(favicon, /#D8FF47|#A79BFF/i);
});
