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
            name: '"Hiragino Sans"',
            provider: "none",
          },
          {
            name: '"Yu Gothic"',
            provider: "none",
          },
          {
            name: '"Apple SD Gothic Neo"',
            provider: "none",
          },
          {
            name: '"Malgun Gothic"',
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
            name: "Inter",
            provider: "fontsource",
            weights: ["400", "500", "600", "700"],
          },
          {
            name: '"PingFang SC"',
            provider: "none",
          },
          {
            name: '"Hiragino Sans"',
            provider: "none",
          },
          {
            name: '"Yu Gothic"',
            provider: "none",
          },
          {
            name: '"Apple SD Gothic Neo"',
            provider: "none",
          },
          {
            name: '"Malgun Gothic"',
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
    card: "bg-surface rounded-[28px] min-w-0 max-w-full",
    "btn-primary":
      "inline-flex items-center justify-center gap-2 h-11 px-6 text-[15px] font-medium rounded-full bg-brand-fill text-brand-on hover:bg-brand-hover transition-colors cursor-pointer select-none",
    "btn-secondary":
      "inline-flex items-center justify-center gap-2 h-11 px-6 text-[15px] font-medium rounded-full bg-transparent text-ink border border-strong hover:bg-subtle transition-colors cursor-pointer select-none",
    "btn-link": "text-ink underline-offset-4 hover:underline transition-colors",
    eyebrow: "text-[14px] font-semibold text-ink-secondary",
    "h-section":
      "text-[40px] sm:text-[56px] font-semibold tracking-[-0.035em] leading-[1.12] text-ink",
    tabular: "font-mono [font-variant-numeric:tabular-nums]",
  },
});
