import type { Metadata } from "next";
import { Logo } from "@/components/site/logo";
import { Missing } from "@/components/site/missing";
import { contentByLocale } from "@/content";
import { defaultLocale } from "@/i18n/config";
import { schibsted } from "@/lib/font";
import "./globals.css";

const { site } = contentByLocale[defaultLocale];

export const metadata: Metadata = { title: `${site.notFound.title} | AXIS Globalworks` };

/** Complete document for unknown addresses. The normal layout needs a language, which these do not have. */
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} className={schibsted.variable}>
      <body className="antialiased">
        <header className="border-b">
          <div className="shell flex h-(--header) items-center text-navy">
            <Logo />
          </div>
        </header>
        <main>
          <Missing locale={defaultLocale} site={site} />
        </main>
      </body>
    </html>
  );
}
