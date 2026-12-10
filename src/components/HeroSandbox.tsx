import { useEffect, useRef, useState } from "react";
import { BellRing, Compass, Maximize2, MailCheck, VolumeX } from "lucide-react";
import type { Locale, SiteCopy } from "../i18n";

interface HeroSandboxProps {
  copy: SiteCopy["sandbox"];
  locale: Locale;
  demoHref: string;
}

type TierKey = "instant" | "digest" | "silent";

const TIER_META: Record<
  TierKey,
  {
    icon: typeof BellRing;
    dotClass: string;
    pillClass: string;
  }
> = {
  instant: {
    icon: BellRing,
    dotClass: "bg-instant",
    pillClass: "bg-instant-soft text-instant",
  },
  digest: {
    icon: MailCheck,
    dotClass: "bg-digest",
    pillClass: "bg-digest-soft text-digest",
  },
  silent: {
    icon: VolumeX,
    dotClass: "bg-silent",
    pillClass: "bg-silent-soft text-silent",
  },
};

export default function HeroSandbox({ copy, locale, demoHref }: HeroSandboxProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeTier, setActiveTier] = useState<TierKey>("instant");

  useEffect(() => {
    const syncTheme = () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      setTheme(current);
      iframeRef.current?.contentWindow?.postMessage(
        { type: "tuulik-demo:set-theme", theme: current },
        "*",
      );
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const handleStartTour = () => {
    iframeRef.current?.contentWindow?.postMessage({ type: "tuulik-demo:start-tour" }, "*");
  };

  const handleIframeLoad = () => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    iframeRef.current?.contentWindow?.postMessage(
      { type: "tuulik-demo:set-theme", theme: current },
      "*",
    );
    iframeRef.current?.contentWindow?.postMessage(
      { type: "tuulik-demo:set-lang", lang: locale },
      "*",
    );
  };

  const tier = copy.tiers[activeTier];
  const tierMeta = TIER_META[activeTier];
  const initialSrc = `/app-demo/?lang=${locale}&theme=${theme}&embed=1`;

  return (
    <div
      className="rounded-[20px] border border-hairline bg-surface overflow-hidden"
      style={{ boxShadow: "var(--shadow-window)" }}
    >
      {/* Window Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtle/55 px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
          </div>
          <span className="text-[12px] font-medium text-ink-secondary truncate">
            {copy.windowTitle}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
            <span>{copy.daemonBadge}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleStartTour}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-brand-fill px-3 py-1 text-[11.5px] font-medium text-brand-on hover:bg-brand-hover transition-colors cursor-pointer"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.startTourBtn}</span>
          </button>

          <a
            href={demoHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1 text-[11.5px] font-medium text-ink-secondary no-underline hover:border-strong hover:text-ink transition-colors"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>{copy.fullscreenBtn}</span>
          </a>
        </div>
      </div>

      {/* Desktop / Tablet Real @tuulik/web Embedded Sandbox */}
      <div className="hidden md:block bg-canvas">
        <iframe
          ref={iframeRef}
          src={initialSrc}
          title={copy.windowTitle}
          onLoad={handleIframeLoad}
          className="block w-full h-[640px] border-0 bg-canvas"
          loading="eager"
        />
      </div>

      {/* Mobile Compact Preview + Fullscreen CTA */}
      <div className="md:hidden bg-surface p-4 space-y-4 text-left">
        <div
          className="grid grid-cols-3 gap-1.5 rounded-xl border border-hairline bg-subtle/60 p-1.5"
          role="tablist"
          aria-label={copy.queuesLabel}
        >
          {(["instant", "digest", "silent"] as const).map((key) => {
            const item = copy.tiers[key];
            const meta = TIER_META[key];
            const Icon = meta.icon;
            const selected = key === activeTier;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTier(key)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-medium cursor-pointer transition-colors ${
                  selected ? "bg-surface text-ink shadow-sm" : "text-ink-secondary"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} aria-hidden="true" />
                <Icon className="h-3 w-3" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${tierMeta.pillClass}`}
            >
              {tier.badge}
            </span>
            <span className="font-mono text-[10.5px] text-ink-muted">{tier.ruleLabel}</span>
          </div>
          <div className="divide-y divide-hairline rounded-xl border border-hairline bg-canvas/50">
            {tier.messages.map((msg, idx) => (
              <div key={`${activeTier}-${idx}`} className="p-3 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-semibold text-ink truncate">{msg.from}</span>
                  <span className="font-mono text-[10.5px] text-ink-muted">{msg.time}</span>
                </div>
                <div className="text-[12.5px] font-medium text-ink">{msg.subject}</div>
                <div className="text-[11.5px] text-ink-secondary">{msg.snippet}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-hairline bg-subtle/40 p-3.5 flex flex-col gap-2.5">
          <p className="text-[12px] text-ink-secondary m-0">{copy.mobileLaunchHint}</p>
          <a href={demoHref} className="btn-primary py-2 text-[13px] no-underline w-full">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.fullscreenBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
