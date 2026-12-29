import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { Rule } from "@/components/site/motion";
import { PageHeader } from "@/components/site/page-header";
import { PairList, Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { collaboration }] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/collaboration", collaboration.meta);
}

export default async function CollaborationPage() {
  const [locale, { site, collaboration }] = await Promise.all([getLocale(), getContent()]);
  const { models, agreements } = collaboration;
  const partnerLink = localePath(locale, "/contact?topic=partnership");

  return (
    <>
      <PageHeader title={collaboration.title} intro={collaboration.intro}>
        <Link href={partnerLink} className={buttonVariants({ size: "lg" })}>
          {site.cta.partner}
        </Link>
      </PageHeader>

      <Section title={collaboration.europe.title}>
        <div className="max-w-3xl space-y-6">
          {collaboration.europe.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "text-statement font-medium text-navy" : "text-lead"}>
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <section className="shell pb-(--section)">
        <Rule />
        <div className="axis-grid gap-y-2 pt-8 pb-10 lg:pt-10">
          <h2 className="col-span-full text-heading lg:col-span-4">{models.title}</h2>
          <p className="col-span-full text-lead lg:col-span-8">{models.text}</p>
        </div>
        {/* Explicit roles keep this a table for screen readers when it stacks on small screens. */}
        <table role="table" className="block w-full text-left md:table">
          <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
            <tr role="row" className="border-b-2 border-navy">
              {[models.columns.model, models.columns.when, models.columns.how].map((column) => (
                <th
                  key={column}
                  role="columnheader"
                  scope="col"
                  className="py-3 pr-8 font-semibold text-navy last:pr-0 md:first:w-[calc((100%+var(--column-gap))/3)]"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block md:table-row-group">
            {models.items.map((item) => (
              <tr
                key={item.model}
                role="row"
                className="block border-b py-6 align-top first:border-t md:table-row md:py-0 md:first:border-t-0"
              >
                <th
                  role="rowheader"
                  scope="row"
                  className="block pr-8 text-xl font-semibold tracking-[-0.01em] text-navy md:table-cell md:py-6"
                >
                  {item.model}
                </th>
                <td role="cell" className="block pt-2 pr-8 md:table-cell md:py-6">
                  {item.when}
                </td>
                <td role="cell" className="block pt-2 text-muted-foreground md:table-cell md:py-6 md:text-foreground">
                  {item.how}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="on-navy bg-navy text-on-navy">
        <div className="shell axis-grid section-y gap-y-12">
          <div className="col-span-full">
            <h2 className="text-display">
              <span lang="nl">{agreements.title}</span>
            </h2>
            <p className="mt-4 text-lead">{agreements.translation}</p>
          </div>
          <p className="col-span-full text-statement font-medium text-white lg:col-span-4 lg:pr-10">
            {agreements.text}
          </p>
          <dl className="col-span-full lg:col-span-8 lg:col-start-5">
            {agreements.items.map((item) => (
              <div
                key={item.title}
                className="grid gap-x-8 gap-y-1 border-b border-navy-line py-5 first:border-t sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-lg font-semibold text-white">{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section lead title={collaboration.values.title}>
        <PairList items={collaboration.values.items} />
      </Section>

      <Closing
        title={collaboration.closing.title}
        text={collaboration.closing.text}
        action={{ href: "/contact?topic=partnership", label: site.cta.partner }}
        second={{ href: "/projects", label: site.cta.work }}
      />
    </>
  );
}
