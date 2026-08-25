// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import partytown from "@astrojs/partytown";

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: "https://joaograca.dev",
  integrations: [sitemap(), partytown()],
  image: {
    service: passthroughImageService(),
  },
});
