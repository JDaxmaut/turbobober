// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import node from "@astrojs/node";

import vue from "@astrojs/vue";

// https://astro.build/config
export default defineConfig({
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Geist",
        cssVariable: "--font-geist-sans",
        subsets: ["latin"],
      },
      {
        provider: fontProviders.google(),
        name: "Geist Mono",
        cssVariable: "--font-geist-mono",
        subsets: ["latin"],
      },
    ],
  },
  vite: {
    // Shared env lives in the repo root
    envDir: "../..",
    server: {
			host: '0.0.0.0',
			port: 4321,
			allowedHosts: true,
    },
		preview: {
			host: '0.0.0.0',
			port: 4321,
			allowedHosts: true,
		},
    plugins: [
      tailwindcss(),
      paraglideVitePlugin({
        project: "./project.inlang",
        outdir: "./src/paraglide",
        disableAsyncLocalStorage: true,
        strategy: ["url", "cookie", "baseLocale"],
      }),
    ],
  },

  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [vue()],
});
