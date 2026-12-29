import type { Metadata } from "next";
import { Closing } from "@/components/site/closing";
import { PageHeader } from "@/components/site/page-header";
import { PairList, Section } from "@/components/site/section";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { vision }] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/vision", vision.meta);
}

export default async function VisionPage() {
  const { site, vision } = await getContent();

  return (
    <>
      <PageHeader title={vision.title} intro={vision.intro} />

      <section className="on-navy bg-navy">
        <div className="shell axis-grid section-y gap-y-8">
          <h2 className="col-span-full text-heading lg:col-span-4">{vision.mission.title}</h2>
          <p className="col-span-full text-heading font-medium text-white lg:col-span-8">{vision.mission.text}</p>
        </div>
      </section>

      <Section lead title={vision.belief.title}>
        <div className="max-w-2xl space-y-6 text-lead">
          {vision.belief.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section title={vision.values.title}>
        <PairList items={vision.values.items} />
      </Section>

      <Section title={vision.ambitions.title}>
        <ul className="max-w-3xl space-y-10">
          {vision.ambitions.items.map((item) => (
            <li key={item.title}>
              <h3 className="text-statement">{item.title}</h3>
              <p className="mt-2 max-w-2xl text-lead">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Closing
        title={vision.closing.title}
        text={vision.closing.text}
        action={{ href: "/contact", label: site.cta.discuss }}
        second={{ href: "/collaboration", label: site.nav.collaboration }}
      />
    </>
  );
}
