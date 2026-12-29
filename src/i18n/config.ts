/**
 * To add Dutch: add "nl" to `locales`, then add `src/content/nl`.
 * TypeScript lists every text that still needs a translation.
 */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

/** The default locale has no prefix (/services), others do (/nl/services). */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
