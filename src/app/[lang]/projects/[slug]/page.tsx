import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Architecture } from "@/components/projects/architecture";
import { ProjectImage } from "@/components/projects/project-media";
import { ProjectRow } from "@/components/projects/project-row";
import { Closing } from "@/components/site/closing";
import { JsonLd } from "@/components/site/json-ld";
import { Reveal } from "@/components/site/motion";
import { PairList, Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { findProject, projects, relatedProjects } from "@/data/projects";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const [{ slug }, locale, content] = await Promise.all([params, getLocale(), getContent()]);
  const project = findProject(slug);
  if (!project) return {};
  const copy = content.projects.items[project.slug];
  return pageMetadata(
    locale,
    `/projects/${slug}`,
    { title: `${project.name}: ${copy.sector}`, description: copy.summary },
    { path: `/projects/${slug}`, alt: `${project.name}. ${copy.summary}` },
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.9375rem] text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-semibold text-navy">{children}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const [{ slug }, locale, { site, projects: content }] = await Promise.all([params, getLocale(), getContent()]);
  const project = findProject(slug);
  if (!project) notFound();

  const copy = content.items[project.slug];
  const { labels } = content;
  const href = (path: string) => localePath(locale, path);
  const country = site.countries[project.country];
  const place = project.place ? site.places[project.place] : null;

  return (
    <>
      <article>
        <header className="shell pt-8 lg:pt-12">
          <Link
            href={href("/projects")}
            className="inline-flex items-center gap-2 py-2 font-semibold text-navy hover:text-signal"
          >
            <ArrowLeft aria-hidden className="size-5" />
            {labels.back}
          </Link>
          <div className="axis-grid mt-8 gap-y-6 lg:mt-12">
            <h1 className="col-span-full text-title">{project.name}</h1>
            <p className="col-span-full max-w-2xl text-statement font-medium text-navy lg:col-span-8 lg:col-start-5">
              {copy.summary}
            </p>
            <dl className="col-span-full grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:col-span-8 lg:col-start-5">
              <Fact label={labels.sector}>{copy.sector}</Fact>
              <Fact label={labels.location}>{place && place !== country ? `${place}, ${country}` : country}</Fact>
              <Fact label={labels.website}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener"
                  className="text-link inline-flex items-center gap-1"
                >
                  {new URL(project.url).hostname}
                  <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only">({content.newTab})</span>
                </a>
              </Fact>
            </dl>
          </div>
          <div className="mt-12 lg:mt-16">
            <ProjectImage
              slug={project.slug}
              view="cover"
              alt={copy.alt.cover}
              sizes="(min-width: 96rem) 88rem, 100vw"
              priority
            />
          </div>
        </header>

        <Section lead title={labels.overview}>
          <p className="max-w-3xl text-statement text-navy">{copy.overview}</p>
        </Section>

        <Section title={labels.objectives}>
          <ul className="max-w-3xl">
            {copy.objectives.map((objective) => (
              <li key={objective} className="border-b py-4 text-lead first:pt-0 last:border-0 last:pb-0">
                {objective}
              </li>
            ))}
          </ul>
        </Section>

        <Section title={labels.challenge}>
          <p className="max-w-2xl text-lead">{copy.challenge}</p>
          <h3 className="mt-12 text-heading">{labels.solution}</h3>
          <p className="mt-4 max-w-2xl text-lead">{copy.solution}</p>
        </Section>

        <div className="shell axis-grid items-start gap-y-8 pb-(--section)">
          <Reveal className="col-span-full sm:col-span-1 sm:max-w-none lg:col-span-4">
            <ProjectImage
              slug={project.slug}
              view="mobile"
              alt={copy.alt.mobile}
              sizes="(min-width: 64rem) 20rem, 60vw"
              className="max-w-[15rem] sm:max-w-[18rem]"
            />
          </Reveal>
          <Reveal className="col-span-full sm:col-span-3 lg:col-span-8">
            <ProjectImage
              slug={project.slug}
              view="detail"
              alt={copy.alt.detail}
              sizes="(min-width: 96rem) 60rem, (min-width: 64rem) 64vw, 100vw"
            />
          </Reveal>
        </div>

        <Section title={labels.scope}>
          <ul className="grid max-w-3xl gap-x-10 sm:grid-cols-2">
            {copy.scope.map((item) => (
              <li key={item} className="border-b py-3.5">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section lead title={labels.architecture} tone="mist">
          <Architecture layers={copy.architecture} />
          <h3 className="mt-12 text-lg">{labels.tech}</h3>
          <p className="mt-2 max-w-2xl">{project.tech.join(", ")}</p>
        </Section>

        <Section lead title={labels.implementation}>
          <PairList items={copy.implementation} />
        </Section>

        <Section title={labels.results} text={copy.verifiedResults ? undefined : labels.resultsNote}>
          <p className="max-w-3xl text-statement font-medium text-navy">{copy.outcome}</p>
          {copy.verifiedResults && (
            <dl className="mt-10 grid gap-8 sm:grid-cols-3">
              {copy.verifiedResults.map((result) => (
                <div key={result.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-muted-foreground">{result.label}</dt>
                  <dd className="text-title font-semibold text-navy">{result.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <h3 className="mt-12 text-xl">{labels.lesson}</h3>
          <p className="mt-2 max-w-2xl text-lead">{copy.lesson}</p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            className={`${buttonVariants({ variant: "outline" })} mt-9`}
          >
            {content.visit}
            <ArrowUpRight aria-hidden className="size-5" />
            <span className="sr-only">({content.newTab})</span>
          </a>
        </Section>
      </article>

      <section className="shell pb-(--section)">
        <h2 className="mb-10 text-heading">{labels.related}</h2>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {relatedProjects(project.slug).map((related) => (
            <ProjectRow key={related.slug} project={related} layout="compact" />
          ))}
        </div>
      </section>

      <Closing
        title={content.closing.title}
        text={content.closing.text}
        action={{ href: "/contact", label: site.cta.discuss }}
      />

      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.nav.projects, item: absoluteUrl(href("/projects")) },
            { "@type": "ListItem", position: 2, name: project.name, item: absoluteUrl(href(`/projects/${slug}`)) },
          ],
        }}
      />
    </>
  );
}
