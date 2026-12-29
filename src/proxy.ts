import { NextResponse, type NextRequest } from "next/server";
import { publicPaths } from "@/data/routes";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * Public URLs carry no prefix for the default language. Internally every page
 * lives under app/[lang], so unprefixed requests are rewritten to it.
 *
 * Unknown addresses go to a path that matches no route, which returns the
 * global 404 page. Leaving it to notFound() inside a page would be too late:
 * pages start from a prerendered shell, and that is sent with status 200.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [, first] = url.pathname.split("/");

  if (first === defaultLocale) {
    url.pathname = url.pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const locale = isLocale(first) ? first : defaultLocale;
  const path = isLocale(first) ? url.pathname.slice(locale.length + 1) || "/" : url.pathname;

  if (!publicPaths.includes(path)) {
    url.pathname = `/${locale}/not-found`;
    return NextResponse.rewrite(url);
  }

  url.pathname = `/${locale}${path === "/" ? "" : path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, generated share images and anything with a file extension.
  matcher: ["/((?!_next/|api/|.*opengraph-image|.*\\.[a-z0-9]+$).*)"],
};
