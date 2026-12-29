import type { Metadata } from "next";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { CompanyDetails } from "@/components/site/footer";
import { company } from "@/config/company";
import { countryCodes } from "@/data/inquiry";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { contact }] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/contact", contact.meta);
}

export default async function ContactPage() {
  const [locale, { site, contact }] = await Promise.all([getLocale(), getContent()]);

  const names = new Intl.DisplayNames([locale], { type: "region" });
  const countries = countryCodes
    .map((code) => ({ code, name: names.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  return (
    <div className="shell axis-grid gap-y-14 pt-14 pb-(--section) lg:pt-24">
      <header className="col-span-full">
        <h1 className="max-w-[16ch] text-title">{contact.title}</h1>
        <p className="mt-6 max-w-xl text-lead">{contact.intro}</p>
      </header>

      <div className="order-2 col-span-full lg:order-none lg:col-span-4 lg:pr-8">
        <h2 className="text-heading">{contact.next.title}</h2>
        <ol className="mt-6">
          {contact.next.steps.map((step, index) => (
            <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-4 pb-7 last:pb-0">
              <span aria-hidden className="relative flex justify-center">
                {index < contact.next.steps.length - 1 && <span className="absolute top-9 -bottom-7 w-px bg-input" />}
                <span className="flex size-9 items-center justify-center bg-navy font-semibold text-white">
                  {index + 1}
                </span>
              </span>
              <div className="pt-1">
                <h3 className="text-lg leading-snug">{step.title}</h3>
                <p className="mt-1 text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {(company.email || company.phone) && (
          <div className="mt-10 border-t pt-6">
            <h2 className="text-lg">{contact.direct}</h2>
            <div className="mt-2">
              <CompanyDetails labels={{ registration: site.footer.registration, vat: site.footer.vat }} />
            </div>
          </div>
        )}
      </div>

      <div className="col-span-full lg:col-span-8">
        <InquiryForm
          text={contact.form}
          success={contact.success}
          countries={countries}
          links={{ privacy: localePath(locale, "/privacy"), projects: localePath(locale, "/projects") }}
        />
      </div>
    </div>
  );
}
