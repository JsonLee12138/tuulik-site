import { en } from "./en";
import type { Locale, SiteCopy } from "./types";
import { zh } from "./zh";

export type { Locale, SiteCopy };

export const LOCALES: readonly Locale[] = ["en", "zh"] as const;

export const NON_DEFAULT_LOCALES: readonly Exclude<Locale, "en">[] = ["zh"] as const;

const DICTIONARIES: Record<Locale, SiteCopy> = {
  en,
  zh,
};

export function getCopy(locale: Locale): SiteCopy {
  return DICTIONARIES[locale] ?? en;
}

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "zh";
}

export function localePath(locale: Locale, subpath = ""): string {
  const clean = subpath.replace(/^\/+/, "").replace(/\/+$/, "");
  const prefix = locale === "en" ? "" : `/${locale}`;
  if (!clean) {
    return prefix ? `${prefix}/` : "/";
  }
  return `${prefix}/${clean}/`;
}
