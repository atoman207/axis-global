import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/site/motion";
import type { Project } from "@/data/projects";
import { localePath } from "@/i18n/config";
import { getContent, getLocale } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { ProjectImage } from "./project-media";

interface ProjectRowProps {
  project: Project;
  /** Wide: text left of the axis, image right of it. Compact: image above text. */
  layout?: "wide" | "compact";
  headingLevel?: "h2" | "h3";
}

export async function ProjectRow({ project, layout = "wide", headingLevel: Heading = "h3" }: ProjectRowProps) {
  const [locale, { projects }] = await Promise.all([getLocale(), getContent()]);
  const copy = projects.items[project.slug];
  const wide = layout === "wide";

  return (
    <article className={cn("group relative", wide ? "axis-grid gap-y-6" : "flex flex-col gap-6")}>
      <div
        className={cn(wide && "col-span-full lg:col-span-4 lg:flex lg:flex-col lg:justify-between", !wide && "order-2")}
      >
        <div className="max-w-sm">
          <Heading className="text-heading">
            <Link
              href={localePath(locale, `/projects/${project.slug}`)}
              className="after:absolute after:inset-0 after:z-10"
            >
              {project.name}
            </Link>
          </Heading>
          <p className="mt-1 font-medium text-signal">{copy.sector}</p>
          <p className="mt-4">{copy.summary}</p>
        </div>
        <p aria-hidden className="mt-5 flex items-center gap-2 font-semibold text-navy group-hover:text-signal">
          {projects.readCase}
          <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </p>
      </div>
      <Reveal className={cn(wide ? "col-span-full lg:col-span-8" : "order-1")}>
        <ProjectImage
          slug={project.slug}
          view="cover"
          alt={copy.alt.cover}
          sizes={
            wide
              ? "(min-width: 96rem) 60rem, (min-width: 64rem) 64vw, 100vw"
              : "(min-width: 96rem) 45rem, (min-width: 48rem) 48vw, 100vw"
          }
          className="transition-colors duration-300 group-hover:border-signal"
        />
      </Reveal>
    </article>
  );
}
