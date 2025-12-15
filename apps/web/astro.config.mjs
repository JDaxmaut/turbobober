// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import node from "@astrojs/node";

import vue from "@astrojs/vue";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      tailwindcss(),
      paraglideVitePlugin({
        project: "./project.inlang",
        outdir: "./src/paraglide",
				disableAsyncLocalStorage: true,
				strategy: ['url', 'cookie']
      }),
    ],
  },

  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [vue()],
});

