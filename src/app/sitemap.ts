import type { MetadataRoute } from "next";
import { publicPaths } from "@/data/routes";
import { localePath, locales } from "@/i18n/config";
import { absoluteUrl, languageAlternates } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
