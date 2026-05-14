import type { Locale, SiteContent } from "./types";
import { siteContentEn } from "./locales/en";
import { siteContentMs } from "./locales/ms";

const byLocale: Record<Locale, SiteContent> = {
  ms: siteContentMs,
  en: siteContentEn,
};

export function getSiteContent(locale: string): SiteContent {
  return byLocale[locale as Locale] ?? siteContentMs;
}

export function getAllLocales(): Locale[] {
  return ["ms", "en"];
}

export type { Locale, SiteContent };
