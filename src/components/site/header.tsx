import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLinks, type NavItem } from "./nav-links";

export async function Header() {
  const [locale, { site }] = await Promise.all([getLocale(), getContent()]);
  const href = (path: string) => localePath(locale, path);

  const items: NavItem[] = [
    { href: href("/services"), label: site.nav.services },
    { href: href("/projects"), label: site.nav.projects },
    { href: href("/leadership"), label: site.nav.leadership },
    { href: href("/collaboration"), label: site.nav.collaboration },
    { href: href("/vision"), label: site.nav.vision },
  ];
  const contact: NavItem = { href: href("/contact"), label: site.nav.contact };

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="shell flex h-(--header) items-center justify-between gap-6">
        <Link href={href("/")} className="text-navy" aria-label={`AXIS Globalworks, ${site.nav.home}`}>
          <Logo />
        </Link>
        <NavLinks items={items} label={site.nav.label} />
        <Link href={contact.href} className={cn(buttonVariants({ size: "sm" }), "hidden lg:inline-flex")}>
          {site.cta.discuss}
        </Link>
        <MobileMenu
          items={[...items, contact]}
          cta={{ href: contact.href, label: site.cta.discuss }}
          text={{
            title: site.nav.menuTitle,
            open: site.nav.openMenu,
            close: site.nav.closeMenu,
            nav: site.nav.label,
          }}
        />
      </div>
    </header>
  );
}
