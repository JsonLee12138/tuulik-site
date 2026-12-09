# tuulik-site

Official website, download hub, changelog, privacy policy, and terms of service for [Tuulik](https://github.com/JsonLee12138/Tuulik) — a quiet, privacy-first, cross-platform AI email client and headless Rust background daemon.

Live at: https://tuulik.jsonlee12138.com

## Stack

- [Astro](https://astro.build/) + [React](https://react.dev/) islands
- [UnoCSS](https://unocss.dev/) (`presetWind4` + `presetWebFonts`)
- [Cloudflare Workers](https://workers.cloudflare.com/) via `@astrojs/cloudflare` + `wrangler`
- [Lenis](https://lenis.darkroom.engineering/) smooth scrolling
- [Vite+](https://viteplus.dev/) (`vp check`) + Node built-in `node --test`

## Commands

```sh
pnpm install
pnpm run dev
pnpm run build    # Syncs GitHub releases into src/data/releases.json & builds Astro
pnpm run check    # Runs astro check && vp check
pnpm test         # Runs unit & built-output SEO tests
```
