import { defineConfig } from "astro/config";

// Published on GitHub Pages as a project site:
// https://danielsacosta.github.io/portfolio/
export default defineConfig({
  site: "https://danielsacosta.github.io",
  base: "/portfolio",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
});
