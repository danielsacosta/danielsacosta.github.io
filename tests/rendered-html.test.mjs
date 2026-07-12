import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the DevOps portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Daniel Santiago — DevOps \/ Platform Engineering/i);
  assert.match(html, /See selected work/i);
  assert.match(html, /TypeScript/i);
  assert.match(html, /AWS/i);
  assert.match(html, /CI\/CD/i);
  assert.match(html, /contact-form/i);
  assert.match(html, /DIRECT COMPOSE/i);
  assert.match(html, /Gmail/i);
  assert.match(html, /Outlook/i);
  assert.match(html, /mailto:santiagoacosta1013@gmail.com/i);
  assert.doesNotMatch(html, /data-netlify|form-name|Choose a channel|Your email|name="subject"|name="message"/i);
  assert.match(html, /project-grid/i);
  assert.doesNotMatch(html, /project-inspector|selected \/ 01/i);
  assert.match(html, /BrewRelay/i);
  assert.match(html, /Morphix/i);
  assert.match(html, /MediCore/i);
  assert.match(html, /DevOps Jr/i);
  assert.match(html, /FinMaq \| Financiamos su máquina/i);
  assert.match(html, /Mobile Developer/i);
  assert.match(html, /Payments Way Solutions SAS/i);
  assert.match(html, /Rational Software COL/i);
  assert.match(html, /Full Stack Developer/i);
  assert.doesNotMatch(html, /Programador full stack/i);
  assert.doesNotMatch(html, /delivery topology|trace \/ live|ticker-track|closing-orbit/i);
  assert.doesNotMatch(html, /site-footer|React · TypeScript · Vite · Bun/i);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview|react-loading-skeleton/i);
});

test("keeps the experience interactive and accessible", async () => {
  const html = await (await render()).text();
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(html, /aria-label="Filter projects"/i);
  assert.match(html, /aria-live="polite"/i);
  assert.match(html, /aria-controls="site-navigation"/i);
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
