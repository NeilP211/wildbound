// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static, image-optimized site. No SSR/backend. The Vite Tailwind plugin gives
// us Tailwind v4 with CSS-first design tokens (see src/styles/global.css).
export default defineConfig({
  site: "https://neilp211.github.io",
  base: "/wildbound",
  trailingSlash: "ignore",
  vite: {
    plugins: [tailwindcss()],
  },
});
