import type { Metadata } from "next";
import { company } from "@/config/company";
import type { PageMeta } from "@/content/types";
import { defaultLocale, localePath, locales, type Locale } from "@/i18n/config";

export function absoluteUrl(path: string) {
  return new URL(path, company.url).toString();
}

/** hreflang entries for one page. They appear by themselves once a second locale exists. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(localePath(locale, path))])),
    "x-default": absoluteUrl(localePath(defaultLocale, path)),
  };
}

const ogLocales: Record<Locale, string> = { en: "en_GB" };

export function pageMetadata(
  locale: Locale,
  path: string,
  meta: PageMeta,
  image?: { path: string; alt: string },
): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const images = [
    {
      url: absoluteUrl(`/${locale}${image?.path ?? ""}/opengraph-image`),
      width: 1200,
      height: 630,
      alt: image?.alt ?? "AXIS Globalworks. Connecting the World Through Technology.",
    },
  ];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: company.name,
      locale: ogLocales[locale],
      url,
      title: meta.title,
      description: meta.description,
      images,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images },
  };
}
