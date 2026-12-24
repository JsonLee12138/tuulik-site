import { useEffect, useMemo } from "react";
import { CompassIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { normalizeSupportedLocale, setAppLanguage, type SupportedLocale } from "@/lib/i18n";
import { requestOnboardingTourReplay } from "@/lib/onboarding-tour";
import { useTheme } from "@/lib/theme";

interface DemoTourBridgeProps {
  onLocaleChange?: (locale: SupportedLocale) => void;
}

function getTourLabel(language: string): string {
  if (language.startsWith("zh")) return "开始交互导览";
  if (language.startsWith("ja")) return "インタラクティブガイド";
  if (language.startsWith("ko")) return "인터랙티브 가이드";
  return "Interactive Tour";
}

export function DemoTourBridge({ onLocaleChange }: DemoTourBridgeProps) {
  const { i18n } = useTranslation();
  const { setPreference } = useTheme();

  const isEmbedded = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return new URLSearchParams(window.location.search).get("embed") === "1";
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const payload = event.data as { type?: string; theme?: string; lang?: string } | null;
      if (!payload || typeof payload !== "object" || !payload.type) {
        return;
      }
      if (payload.type === "tuulik-demo:set-theme") {
        if (payload.theme === "dark" || payload.theme === "light") {
          setPreference(payload.theme);
        }
      } else if (payload.type === "tuulik-demo:set-lang") {
        if (payload.lang) {
          const next = normalizeSupportedLocale(payload.lang);
          setAppLanguage(next);
          onLocaleChange?.(next);
        }
      } else if (payload.type === "tuulik-demo:start-tour") {
        requestOnboardingTourReplay();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [onLocaleChange, setPreference]);

  if (isEmbedded) {
    return null;
  }

  const label = getTourLabel(i18n.resolvedLanguage ?? i18n.language ?? "en");

  return (
    <button
      type="button"
      onClick={() => requestOnboardingTourReplay()}
      className="fixed right-4 bottom-8 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
    >
      <CompassIcon className="size-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
