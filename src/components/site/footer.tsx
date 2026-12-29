import Link from "next/link";
import { company, hasCompanyDetails } from "@/config/company";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { Logo } from "./logo";

/** Only facts that have been filled in under config/company.ts are shown. */
export function CompanyDetails({ labels }: { labels: { registration: string; vat: string } }) {
  return (
    <address className="space-y-1 not-italic">
      <p>{company.legalName ?? company.name}</p>
      {company.address?.map((line) => (
        <p key={line}>{line}</p>
      ))}
      {company.email && (
        <p>
          <a className="underline underline-offset-4 hover:no-underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </p>
      )}
      {company.phone && (
        <p>
          <a
            className="underline underline-offset-4 hover:no-underline"
            href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
          >
            {company.phone}
          </a>
        </p>
      )}
      {company.registrationNumber && (
        <p>
          {labels.registration}: {company.registrationNumber}
        </p>
      )}
      {company.vatNumber && (
        <p>
          {labels.vat}: {company.vatNumber}
        </p>
      )}
      {company.linkedin && (
        <p>
          <a className="underline underline-offset-4 hover:no-underline" href={company.linkedin}>
            LinkedIn
          </a>
        </p>
      )}
    </address>
  );
}

export async function Footer() {
  const [locale, { site }] = await Promise.all([getLocale(), getContent()]);
  const links = [
    ["/", site.nav.home],
    ["/services", site.nav.services],
    ["/projects", site.nav.projects],
    ["/leadership", site.nav.leadership],
    ["/collaboration", site.nav.collaboration],
    ["/vision", site.nav.vision],
    ["/contact", site.nav.contact],
    ["/privacy", site.nav.privacy],
  ] as const;

  return (
    <footer className="on-navy bg-navy text-on-navy [--logo-route:var(--signal-light)]">
      <div className="shell axis-grid gap-y-12 pt-16 pb-10 lg:pt-24">
        <div className="col-span-full text-white lg:col-span-4">
          <Logo />
        </div>
        <p className="col-span-full text-statement font-medium text-white lg:col-span-8">{site.footer.message}</p>

        <nav aria-label={site.footer.pages} className="col-span-full lg:col-span-5 lg:col-start-5">
          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
            {links.map(([path, label]) => (
              <li key={path}>
                <Link
                  href={localePath(locale, path)}
                  className="inline-block py-1.5 hover:text-white hover:underline hover:underline-offset-4"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {hasCompanyDetails && (
          <div className="col-span-full pt-1.5 lg:col-span-3">
            <CompanyDetails labels={{ registration: site.footer.registration, vat: site.footer.vat }} />
          </div>
        )}

        <p className="col-span-full border-t border-navy-line pt-6 text-[0.9375rem]">{site.independence}</p>
      </div>
    </footer>
  );
}
