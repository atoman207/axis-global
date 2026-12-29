import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RouteMap } from "@/components/home/route-map";
import { ProjectGroup } from "@/components/projects/project-group";
import { Closing } from "@/components/site/closing";
import { Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { places, projects, type PlaceKey } from "@/data/projects";
import { serviceSlugs } from "@/data/services";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { home }] = await Promise.all([getLocale(), getContent()]);
  return { ...pageMetadata(locale, "/", home.meta), title: { absolute: home.meta.title } };
}

const placeOrder: PlaceKey[] = ["tokyo", "osaka", "ishikawa", "singapore"];

export default async function HomePage() {
  const [locale, { site, home, services }] = await Promise.all([getLocale(), getContent()]);
  const number = new Intl.NumberFormat(locale);
  const href = (path: string) => localePath(locale, path);

  return (
    <>
      <section className="grid lg:min-h-[min(calc(100svh-var(--header)),56rem)] lg:grid-cols-12">
        <div className="flex flex-col justify-center px-(--gutter) py-14 lg:col-span-6 lg:py-16 2xl:pl-[max(var(--gutter),calc((100vw-96rem)/2+var(--gutter)))]">
          <h1 className="text-display">{home.headline}</h1>
          <p className="mt-5 text-statement font-semibold text-signal">{home.subline}</p>
          <p className="mt-7 max-w-xl text-lead">{home.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={href("/contact")} className={buttonVariants({ size: "lg" })}>
              {site.cta.discuss}
            </Link>
            <Link href={href("/projects")} className={buttonVariants({ variant: "outline", size: "lg" })}>
              {site.cta.work}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <RouteMap
            places={placeOrder.map((key) => ({
              key,
              name: site.places[key],
              x: places[key].x,
              y: places[key].y,
              // Rounded: a region is not a point, so exact kilometres would mislead.
              distance: `${number.format(Math.round(places[key].km / 100) * 100)} km`,
              projects: projects
                .filter((project) => project.place === key)
                .map((project) => ({ href: href(`/projects/${project.slug}`), name: project.name })),
            }))}
            rings={[250, 500, 750, 1000].map((radius) => ({
              radius,
              label: number.format(radius * 10) + (radius === 1000 ? " km" : ""),
            }))}
            text={home.map}
          />
        </div>
      </section>

      <Section lead title={home.about.title}>
        <p className="max-w-3xl text-statement font-medium text-navy">{home.about.statement}</p>
        <p className="mt-6 max-w-2xl text-lead">{home.about.text}</p>
      </Section>

      <ProjectGroup {...home.work} projects={projects.filter(({ kind }) => kind === "platform")}>
        <Link href={href("/projects")} className={buttonVariants({ variant: "outline" })}>
          {site.cta.work}
        </Link>
      </ProjectGroup>

      <Section
        lead
        tone="mist"
        sticky
        title={home.services.title}
        text={home.services.text}
        aside={
          <Link href={href("/services")} className={buttonVariants({ variant: "outline" })}>
            {site.cta.capabilities}
          </Link>
        }
      >
        <ul className="border-t border-input/60">
          {serviceSlugs.map((slug) => (
            <li key={slug} className="border-b border-input/60">
              <Link
                href={href(`/services#${slug}`)}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-5 lg:py-6"
              >
                <span>
                  <span className="block text-xl font-semibold tracking-[-0.01em] text-navy transition-colors group-hover:text-signal lg:text-[1.375rem]">
                    {services.items[slug].title}
                  </span>
                  <span className="mt-1 block max-w-prose text-muted-foreground">{services.items[slug].short}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-6 text-navy transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-signal"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="on-navy bg-navy text-on-navy">
        <div className="shell section-y">
          <h2 className="max-w-[20ch] text-title">{home.collaboration.title}</h2>
          <p className="mt-6 max-w-xl text-lead">{home.collaboration.text}</p>
          <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {home.collaboration.points.map((point) => (
              <li key={point.title} className="border-t border-on-navy/60 pt-5">
                <h3 className="text-xl tracking-[-0.01em]">{point.title}</h3>
                <p className="mt-2">{point.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link
              href={href("/contact?topic=partnership")}
              className={buttonVariants({ variant: "inverse", size: "lg" })}
            >
              {site.cta.partner}
            </Link>
            <Link href={href("/collaboration")} className={buttonVariants({ variant: "outline-inverse", size: "lg" })}>
              {site.nav.collaboration}
            </Link>
          </div>
        </div>
      </section>

      <Section lead title={home.cto.title}>
        <p className="max-w-3xl text-statement font-medium text-navy">{home.cto.statement}</p>
        <p className="mt-6 max-w-2xl text-lead">{home.cto.text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link href={href("/contact")} className={buttonVariants()}>
            {site.cta.cto}
          </Link>
          <Link href={href("/leadership")} className="text-link font-semibold">
            {home.cto.link}
          </Link>
        </div>
      </Section>

      <Closing
        title={home.closing.title}
        text={home.closing.text}
        action={{ href: "/contact", label: site.cta.discuss }}
      />
    </>
  );
}
