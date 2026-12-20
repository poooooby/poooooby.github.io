import { defineConfig } from "astro/config";

// A GitHub Pages user site: served from the domain's root.
export default defineConfig({
  site: "https://poooooby.github.io",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
});
