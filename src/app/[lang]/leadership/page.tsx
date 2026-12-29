import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { PageHeader } from "@/components/site/page-header";
import { PairList, Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/config/company";
import { findProject } from "@/data/projects";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { leadership }] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/leadership", leadership.meta);
}

export default async function LeadershipPage() {
  const [locale, { site, leadership }] = await Promise.all([getLocale(), getContent()]);
  const href = (path: string) => localePath(locale, path);
  const { cto } = company;

  return (
    <>
      <PageHeader title={leadership.title} intro={leadership.intro}>
        <Link href={href("/contact")} className={buttonVariants({ size: "lg" })}>
          {site.cta.cto}
        </Link>
      </PageHeader>

      <Section
        title={cto.name ?? leadership.profile.title}
        text={leadership.role}
        aside={
          (cto.portrait || cto.linkedin) && (
            <>
              {cto.portrait && (
                <Image
                  src={cto.portrait}
                  alt={cto.name ?? leadership.role}
                  width={640}
                  height={800}
                  className="h-auto w-full max-w-xs"
                />
              )}
              {cto.linkedin && (
                <a href={cto.linkedin} className="text-link mt-4 inline-block">
                  LinkedIn
                </a>
              )}
            </>
          )
        }
      >
        <div className="max-w-3xl space-y-6">
          {leadership.profile.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "text-statement font-medium text-navy" : "text-lead"}>
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section title={leadership.background.title}>
        <p className="max-w-2xl text-lead">{leadership.background.text}</p>
        <p className="mt-5 max-w-2xl border-l-[3px] border-signal pl-5">{site.independence}</p>
      </Section>

      <Section lead title={leadership.expertise.title} text={leadership.expertise.text} tone="mist" sticky>
        <ul className="border-t border-input/60">
          {leadership.expertise.items.map((item) => {
            const project = item.project && findProject(item.project);
            return (
              <li key={item.title} className="grid gap-x-10 gap-y-2 border-b border-input/60 py-6 md:grid-cols-2">
                <h3 className="text-xl tracking-[-0.01em]">{item.title}</h3>
                <div>
                  <p>{item.text}</p>
                  {project && (
                    <Link href={href(`/projects/${project.slug}`)} className="text-link mt-2 inline-block">
                      {project.name}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <section className="on-navy bg-navy text-on-navy">
        <div className="shell axis-grid section-y gap-y-10">
          <h2 className="col-span-full text-title lg:col-span-4">{leadership.philosophy.title}</h2>
          <div className="col-span-full lg:col-span-8 lg:pt-3">
            <PairList items={leadership.philosophy.items} tone="navy" />
          </div>
        </div>
      </section>

      <Section
        lead
        title={leadership.achievements.title}
        text={leadership.achievements.text}
        aside={
          <Link href={href("/projects")} className="text-link font-semibold">
            {site.cta.work}
          </Link>
        }
      >
        <ul className="space-y-8">
          {leadership.achievements.items.map((item) => {
            const project = findProject(item.project);
            if (!project) return null;
            return (
              <li key={item.project} className="grid gap-x-10 gap-y-1 md:grid-cols-[16rem_1fr]">
                <h3 className="text-xl">
                  <Link href={href(`/projects/${project.slug}`)} className="text-link">
                    {project.name}
                  </Link>
                </h3>
                <p className="max-w-prose">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Closing
        title={leadership.closing.title}
        text={leadership.closing.text}
        action={{ href: "/contact", label: site.cta.cto }}
        second={{ href: "/services", label: site.cta.capabilities }}
      />
    </>
  );
}
