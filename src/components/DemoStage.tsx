import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Locale, SiteCopy } from "../i18n";

interface DemoStageProps {
  copy: SiteCopy["home"]["demo"];
  locale: Locale;
}

export default function DemoStage({ copy, locale }: DemoStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mountSrc, setMountSrc] = useState<string | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      iframeRef.current?.contentWindow?.postMessage(
        { type: "tuulik-demo:set-theme", theme: current },
        "*",
      );
    };

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mountSrc) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;
    let observer: IntersectionObserver | null = null;
    let cancelled = false;

    const scheduleMount = () => {
      if (cancelled || mountSrc) return;
      const mount = () => {
        if (cancelled) return;
        const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
        setMountSrc(`/app-demo/?lang=${locale}&theme=${theme}&embed=1`);
      };

      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };

      if (typeof win.requestIdleCallback === "function") {
        idleHandle = win.requestIdleCallback(mount, { timeout: 900 });
      } else {
        timeoutHandle = window.setTimeout(mount, 300);
      }
    };

    const startObserving = () => {
      if (!mq.matches || observer) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            scheduleMount();
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(el);
    };

    startObserving();

    const handleMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        startObserving();
      }
    };
    mq.addEventListener("change", handleMqChange);

    return () => {
      cancelled = true;
      mq.removeEventListener("change", handleMqChange);
      observer?.disconnect();
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleHandle !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [locale, mountSrc]);

  const handleIframeLoad = () => {
    setIframeLoaded(true);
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

  const handleRestartTour = () => {
    if (!iframeLoaded) return;
    iframeRef.current?.contentWindow?.postMessage({ type: "tuulik-demo:start-tour" }, "*");
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className="mx-auto max-w-[1200px] rounded-[20px] border border-hairline bg-surface overflow-hidden"
        style={{ boxShadow: "var(--shadow-window)" }}
      >
        {/* Minimal Window Title Bar (44px) */}
        <div className="flex h-11 items-center justify-between gap-3 border-b border-hairline bg-surface px-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
              <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            </div>
            <span className="text-[13px] font-medium text-ink truncate">{copy.windowTitle}</span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-hairline bg-canvas px-2.5 py-0.5 text-[11.5px] text-ink-secondary shrink-0">
              {copy.sampleBadge}
            </span>
          </div>

          <button
            type="button"
            onClick={handleRestartTour}
            disabled={!iframeLoaded}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-3 py-1 text-[12px] font-medium text-ink transition-colors hover:bg-subtle disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.restartTour}</span>
          </button>
        </div>

        {/* Stage Viewport */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-canvas overflow-hidden">
          <img
            src={`/demo/poster-${locale}-light.jpg`}
            alt={copy.posterAlt}
            width={2400}
            height={1350}
            decoding="async"
            fetchPriority="high"
            className="only-light block h-full w-full object-cover object-top"
          />
          <img
            src={`/demo/poster-${locale}-dark.jpg`}
            alt={copy.posterAlt}
            width={2400}
            height={1350}
            decoding="async"
            className="only-dark block h-full w-full object-cover object-top"
          />

          {mountSrc && (
            <iframe
              ref={iframeRef}
              src={mountSrc}
              title={copy.windowTitle}
              onLoad={handleIframeLoad}
              className={`hidden lg:block absolute inset-0 h-full w-full border-0 bg-canvas transition-opacity duration-300 ${
                iframeLoaded ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          )}
        </div>
      </div>

      <p className="lg:hidden text-center text-[14px] text-ink-secondary">{copy.desktopOnlyNote}</p>
    </div>
  );
}
