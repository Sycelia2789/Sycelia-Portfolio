// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const base = process.env.PUBLIC_BASE_PATH ?? "/";
const site = process.env.PUBLIC_SITE_URL ?? "https://sycelia.fr";

export default defineConfig({
  base,
  output: "static",
  site,
  // Styles go into the page itself, so the first paint does not wait for a stylesheet request.
  build: { inlineStylesheets: "always" },
  // sitemap-index.xml for search engines; the 404 page is left out.
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
});
