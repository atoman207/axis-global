import type { Metadata } from "next";
import { CompanyDetails } from "@/components/site/footer";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { privacy }] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/privacy", privacy.meta);
}

export default async function PrivacyPage() {
  const { site, privacy } = await getContent();
  return (
    <>
      <PageHeader title={privacy.title} intro={privacy.intro} />
      {privacy.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          <div className="max-w-2xl space-y-5 text-lead">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>
      ))}
      <Section title={site.footer.company}>
        <CompanyDetails labels={{ registration: site.footer.registration, vat: site.footer.vat }} />
      </Section>
    </>
  );
}
