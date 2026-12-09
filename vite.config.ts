import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: [
      "dist/**",
      ".astro/**",
      ".agents/**",
      ".wrangler/**",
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
      "**/*.astro",
      "src/data/releases.json",
    ],
  },
});
