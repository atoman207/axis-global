"use client";

import { m } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
}

/**
 * Prerendering sees the internal path (/en/services), the browser the public
 * one (/services). Comparing without the prefix keeps both in agreement.
 */
function withoutLocale(path: string) {
  const [, first, ...rest] = path.split("/");
  return locales.some((locale) => locale === first) ? `/${rest.join("/")}` : path;
}

export function useIsCurrent() {
  const pathname = withoutLocale(usePathname());
  return (href: string) => {
    const target = withoutLocale(href);
    return pathname === target || (target !== "/" && pathname.startsWith(`${target}/`));
  };
}

export function NavLinks({ items, label }: { items: NavItem[]; label: string }) {
  const isCurrent = useIsCurrent();
  return (
    <nav aria-label={label} className="hidden h-full lg:block">
      <ul className="flex h-full items-stretch gap-7 xl:gap-9">
        {items.map((item) => {
          const current = isCurrent(item.href);
          return (
            <li key={item.href} className="relative flex">
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex items-center text-base font-medium transition-colors hover:text-signal",
                  current ? "text-navy" : "text-foreground",
                )}
              >
                {item.label}
              </Link>
              {current && (
                <m.span
                  layoutId="current-page"
                  aria-hidden
                  className="absolute inset-x-0 -bottom-px h-[3px] bg-signal"
                  transition={{ duration: 0.45, ease: [0.65, 0, 0.2, 1] }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
