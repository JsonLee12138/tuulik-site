// @env browser
import { useEffect, useLayoutEffect, useState } from "react";
import type { PricingCurrencyCode } from "../i18n/pricing-data";
import {
  FALLBACK_CURRENCY,
  currencyToRegion,
  isAutomatedUserAgent,
  normalizeCountryCode,
  normalizeCurrencyCode,
  resolveCurrencyFromTimeZone,
  resolvePricingCurrency,
  type PricingRegion,
} from "./pricing-region";

export const REGION_CACHE_KEY = "tuulik-region-country-v1";
export const REGION_EVENT = "tuulik:region-change";
const REGION_FETCH_TIMEOUT_MS = 2000;

export interface DetectedRegionState {
  currency: PricingCurrencyCode;
  region: PricingRegion;
}

let resolvedState: DetectedRegionState | null = null;
let inFlightPromise: Promise<DetectedRegionState> | null = null;

function readBrowserTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

function readBrowserLanguages(): readonly string[] {
  if (typeof navigator === "undefined") {
    return [];
  }
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    return navigator.languages;
  }
  return navigator.language ? [navigator.language] : [];
}

function readCachedCountry(): { hit: boolean; country: string | null } {
  try {
    const raw = window.sessionStorage.getItem(REGION_CACHE_KEY);
    if (!raw) {
      return { hit: false, country: null };
    }
    const parsed = JSON.parse(raw) as { country?: unknown } | null;
    if (parsed && typeof parsed === "object" && "country" in parsed) {
      return { hit: true, country: normalizeCountryCode(parsed.country) };
    }
  } catch {
    // Ignore storage access or parse errors
  }
  return { hit: false, country: null };
}

function writeCachedCountry(country: string | null): void {
  try {
    window.sessionStorage.setItem(REGION_CACHE_KEY, JSON.stringify({ country }));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function commitRegionToDom(state: DetectedRegionState, ready: boolean): void {
  if (typeof document === "undefined") {
    return;
  }
  const root = document.documentElement;
  root.dataset.currency = state.currency;
  root.dataset.region = state.region;
  if (ready) {
    root.dataset.regionReady = "true";
  }
  window.dispatchEvent(new CustomEvent<DetectedRegionState>(REGION_EVENT, { detail: state }));
}

export function readDetectedRegionFromDom(): DetectedRegionState {
  if (typeof document === "undefined") {
    return { currency: FALLBACK_CURRENCY, region: "global" };
  }
  const currency =
    normalizeCurrencyCode(document.documentElement.dataset.currency) ?? FALLBACK_CURRENCY;
  return { currency, region: currencyToRegion(currency) };
}

export async function resolveClientRegion(): Promise<DetectedRegionState> {
  if (typeof window === "undefined") {
    return { currency: FALLBACK_CURRENCY, region: "global" };
  }
  if (resolvedState) {
    return resolvedState;
  }
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    if (isAutomatedUserAgent(navigator.userAgent, navigator.webdriver)) {
      const state: DetectedRegionState = { currency: FALLBACK_CURRENCY, region: "global" };
      resolvedState = state;
      commitRegionToDom(state, true);
      return state;
    }

    const timeZone = readBrowserTimeZone();
    const languages = readBrowserLanguages();
    const tzCurrency = resolveCurrencyFromTimeZone(timeZone, languages);

    if (tzCurrency !== null) {
      const state: DetectedRegionState = {
        currency: tzCurrency,
        region: currencyToRegion(tzCurrency),
      };
      resolvedState = state;
      commitRegionToDom(state, true);
      return state;
    }

    const cached = readCachedCountry();
    if (cached.hit) {
      const currency = resolvePricingCurrency({
        ipCountry: cached.country,
        timeZone,
        languages,
      });
      const state: DetectedRegionState = { currency, region: currencyToRegion(currency) };
      resolvedState = state;
      commitRegionToDom(state, true);
      return state;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REGION_FETCH_TIMEOUT_MS);

    try {
      const response = await fetch("/api/region.json", {
        cache: "no-store",
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Region endpoint returned ${response.status}`);
      }
      const payload = (await response.json()) as { country?: unknown } | null;
      const country = normalizeCountryCode(payload?.country);
      writeCachedCountry(country);
      const currency = resolvePricingCurrency({ ipCountry: country, timeZone, languages });
      const state: DetectedRegionState = { currency, region: currencyToRegion(currency) };
      resolvedState = state;
      commitRegionToDom(state, true);
      return state;
    } catch {
      const currency = resolvePricingCurrency({ ipCountry: null, timeZone, languages });
      const state: DetectedRegionState = { currency, region: currencyToRegion(currency) };
      resolvedState = state;
      commitRegionToDom(state, true);
      return state;
    } finally {
      window.clearTimeout(timeoutId);
      inFlightPromise = null;
    }
  })();

  return inFlightPromise;
}

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useDetectedRegion(): DetectedRegionState & { ready: boolean } {
  // Always start on global/USD so SSR markup matches initial hydration without mismatch.
  const [state, setState] = useState<DetectedRegionState & { ready: boolean }>({
    currency: FALLBACK_CURRENCY,
    region: "global",
    ready: false,
  });

  useIsomorphicLayoutEffect(() => {
    const domState = readDetectedRegionFromDom();
    const isDomReady = document.documentElement.dataset.regionReady === "true";
    setState({ ...domState, ready: isDomReady });

    let active = true;
    const onRegionEvent = (event: Event) => {
      if (!active) return;
      const detail = (event as CustomEvent<DetectedRegionState>).detail;
      if (detail) {
        setState({ ...detail, ready: true });
      }
    };

    window.addEventListener(REGION_EVENT, onRegionEvent);
    resolveClientRegion().then((resolved) => {
      if (active) {
        setState({ ...resolved, ready: true });
      }
    });

    return () => {
      active = false;
      window.removeEventListener(REGION_EVENT, onRegionEvent);
    };
  }, []);

  return state;
}
