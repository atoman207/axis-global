import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { JsonLd } from "@/components/site/json-ld";
import { MotionProvider } from "@/components/site/motion";
import { company } from "@/config/company";
import { locales } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { schibsted } from "@/lib/font";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    metadataBase: new URL(company.url),
    title: { default: company.name, template: `%s | ${company.name}` },
    description: site.description,
    applicationName: company.name,
    formatDetection: { telephone: false },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [locale, { site }] = await Promise.all([getLocale(), getContent()]);

  return (
    <html lang={locale} className={schibsted.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        <a
          href="#content"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-navy px-5 py-3 font-semibold text-white focus-visible:translate-y-0"
        >
          {site.skipToContent}
        </a>
        <MotionProvider>
          <Header />
          <main id="content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <JsonLd
          data={{
            "@type": "Organization",
            "@id": `${company.url}/#organization`,
            name: company.name,
            ...(company.legalName && { legalName: company.legalName }),
            url: company.url,
            logo: `${company.url}/logo.png`,
            slogan: site.tagline,
            description: site.description,
            areaServed: ["NL", "Europe", "Worldwide"],
            ...(company.email && { email: company.email }),
            ...(company.phone && { telephone: company.phone }),
            ...(company.vatNumber && { vatID: company.vatNumber }),
            ...(company.linkedin && { sameAs: [company.linkedin] }),
          }}
        />
      </body>
    </html>
  );
}
