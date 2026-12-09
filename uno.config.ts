import { defineConfig, presetWebFonts, presetWind4, transformerDirectives } from "unocss";

export default defineConfig({
  presets: [
    presetWind4(),
    presetWebFonts({
      timeouts: {
        warning: 2000,
        failure: 10000,
      },
      fonts: {
        sans: [
          {
            name: "Inter",
            provider: "fontsource",
            weights: ["400", "500", "600", "700"],
          },
          {
            name: '"PingFang SC"',
            provider: "none",
          },
          {
            name: '"Hiragino Sans GB"',
            provider: "none",
          },
          {
            name: '"Microsoft YaHei"',
            provider: "none",
          },
          {
            name: "system-ui",
            provider: "none",
          },
        ],
        display: [
          {
            name: "Newsreader",
            provider: "fontsource",
            weights: ["400", "500", "600"],
          },
          {
            name: '"PingFang SC"',
            provider: "none",
          },
          {
            name: '"Hiragino Sans GB"',
            provider: "none",
          },
          {
            name: '"Microsoft YaHei"',
            provider: "none",
          },
          {
            name: "Georgia",
            provider: "none",
          },
        ],
        mono: [
          {
            name: "JetBrains Mono",
            provider: "fontsource",
            weights: ["400", "500", "600"],
          },
          {
            name: "ui-monospace",
            provider: "none",
          },
        ],
      },
    }),
  ],
  transformers: [transformerDirectives()],
  theme: {
    colors: {
      canvas: "var(--bg-canvas)",
      surface: "var(--bg-surface)",
      subtle: "var(--bg-subtle)",
      elevated: "var(--bg-elevated)",
      code: "var(--bg-code)",
      hairline: "var(--border-subtle)",
      strong: "var(--border-default)",
      ink: {
        DEFAULT: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
      },
      brand: {
        fill: "var(--brand-fill)",
        hover: "var(--brand-hover)",
        on: "var(--brand-on)",
      },
      breeze: {
        DEFAULT: "var(--accent-breeze)",
        soft: "var(--accent-breeze-soft)",
      },
      instant: {
        DEFAULT: "var(--tier-instant)",
        soft: "var(--tier-instant-soft)",
      },
      digest: {
        DEFAULT: "var(--tier-digest)",
        soft: "var(--tier-digest-soft)",
      },
      silent: {
        DEFAULT: "var(--tier-silent)",
        soft: "var(--tier-silent-soft)",
      },
      safe: {
        DEFAULT: "var(--status-safe)",
        soft: "var(--status-safe-soft)",
      },
    },
  },
  shortcuts: {
    "card-paper":
      "bg-surface border border-hairline rounded-2xl min-w-0 max-w-full shadow-[var(--shadow-card)]",
    "btn-primary":
      "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-medium rounded-full bg-brand-fill text-brand-on hover:bg-brand-hover transition-colors cursor-pointer select-none",
    "btn-secondary":
      "inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-medium rounded-full bg-surface text-ink border border-strong hover:bg-subtle transition-colors cursor-pointer select-none",
    "pill-tag":
      "inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium rounded-full border border-hairline bg-surface text-ink-secondary",
    tabular: "font-mono [font-variant-numeric:tabular-nums]",
  },
});
