import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: [
      "dist/**",
      ".astro/**",
      ".agents/**",
      ".wrangler/**",
      "demo/**",
      "public/app-demo/**",
      "**/*.astro",
      "src/data/releases.json",
    ],
  },
  lint: {
    ignorePatterns: [
      "dist/**",
      ".astro/**",
      ".agents/**",
      ".wrangler/**",
      "demo/**",
      "public/app-demo/**",
      "**/*.astro",
      "src/data/releases.json",
    ],
  },
});
