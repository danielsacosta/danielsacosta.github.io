import { defineConfig } from "astro/config";

// User site on GitHub Pages, served from the root:
// https://danielsacosta.github.io/
export default defineConfig({
  site: "https://danielsacosta.github.io",
  base: "/",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
});
