import type { Metadata } from "next";
import { Check } from "lucide-react";
import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { JsonLd } from "@/components/site/json-ld";
import { PageHeader } from "@/components/site/page-header";
import { ServiceIndex } from "@/components/site/service-index";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/config/company";
import { projects } from "@/data/projects";
import { serviceSlugs, type ServiceSlug } from "@/data/services";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { services }] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/services", services.meta);
}

export default async function ServicesPage() {
  const [locale, { site, services }] = await Promise.all([getLocale(), getContent()]);
  const href = (path: string) => localePath(locale, path);
  const examples = (slug: ServiceSlug) =>
    projects.filter((project) => (project.services as readonly ServiceSlug[]).includes(slug)).slice(0, 3);

  return (
    <>
      <PageHeader title={services.title} intro={services.intro}>
        <Link href={href("/contact")} className={buttonVariants({ size: "lg" })}>
          {site.cta.start}
        </Link>
      </PageHeader>

      <div className="shell axis-grid pb-(--section)">
        <div className="hidden lg:col-span-4 lg:block">
          <ServiceIndex
            label={services.indexLabel}
            items={serviceSlugs.map((slug) => ({ id: slug, title: services.items[slug].title }))}
          />
        </div>
        <div className="col-span-full lg:col-span-8">
          {serviceSlugs.map((slug) => {
            const item = services.items[slug];
            const related = examples(slug);
            return (
              <section key={slug} id={slug} className="border-t pt-8 pb-14 lg:pb-20" aria-labelledby={`${slug}-title`}>
                <h2 id={`${slug}-title`} className="text-heading">
                  {item.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lead">{item.value}</p>
                <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-lg">{services.outcomesLabel}</h3>
                    <ul className="mt-3 space-y-2.5">
                      {item.outcomes.map((outcome) => (
                        <li key={outcome} className="flex gap-3">
                          <Check aria-hidden className="mt-1 size-5 shrink-0 text-signal" strokeWidth={2.5} />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg">{services.fitLabel}</h3>
                    <p className="mt-3">{item.fit}</p>
                    {related.length > 0 && (
                      <>
                        <h3 className="mt-7 text-lg">{services.relatedLabel}</h3>
                        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                          {related.map((project) => (
                            <li key={project.slug}>
                              <Link href={href(`/projects/${project.slug}`)} className="text-link">
                                {project.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <Closing
        title={services.closing.title}
        text={services.closing.text}
        action={{ href: "/contact", label: site.cta.discuss }}
        second={{ href: "/projects", label: site.cta.work }}
      />
      <JsonLd
        data={{
          "@type": "ItemList",
          itemListElement: serviceSlugs.map((slug, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: services.items[slug].title,
              description: services.items[slug].value,
              url: absoluteUrl(href(`/services#${slug}`)),
              provider: { "@id": `${company.url}/#organization` },
            },
          })),
        }}
      />
    </>
  );
}
