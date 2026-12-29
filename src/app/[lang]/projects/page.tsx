import type { Metadata } from "next";
import { ProjectGroup } from "@/components/projects/project-group";
import { Closing } from "@/components/site/closing";
import { PageHeader } from "@/components/site/page-header";
import { projects } from "@/data/projects";
import { getContent, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, content] = await Promise.all([getLocale(), getContent()]);
  return pageMetadata(locale, "/projects", content.projects.meta);
}

export default async function ProjectsPage() {
  const { site, projects: copy } = await getContent();

  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />

      <ProjectGroup {...copy.platforms} projects={projects.filter(({ kind }) => kind === "platform")} />
      <ProjectGroup {...copy.websites} projects={projects.filter(({ kind }) => kind === "website")} layout="pairs" />

      <Closing
        title={copy.closing.title}
        text={copy.closing.text}
        action={{ href: "/contact", label: site.cta.start }}
      />
    </>
  );
}
