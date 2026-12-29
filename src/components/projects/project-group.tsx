import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { ProjectRow } from "./project-row";

interface ProjectGroupProps {
  title: string;
  text: string;
  projects: readonly Project[];
  /** Pairs places two projects side by side. A last single one gets the full width. */
  layout?: "rows" | "pairs";
  /** Shown under the list, for example a link to all projects. */
  children?: ReactNode;
}

export function ProjectGroup({ title, text, projects, layout = "rows", children }: ProjectGroupProps) {
  const paired = layout === "pairs" ? projects.length - (projects.length % 2) : 0;
  return (
    <section className="shell pb-(--section)">
      <div className="axis-grid mb-12 gap-y-4 lg:mb-16">
        <h2 className="col-span-full text-title lg:col-span-8 lg:col-start-5">{title}</h2>
        <p className="col-span-full max-w-xl text-lead lg:col-span-8 lg:col-start-5">{text}</p>
      </div>
      <div className="space-y-16 lg:space-y-24">
        {paired > 0 && (
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-y-20">
            {projects.slice(0, paired).map((project) => (
              <ProjectRow key={project.slug} project={project} layout="compact" />
            ))}
          </div>
        )}
        {projects.slice(paired).map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
      {children && (
        <div className="axis-grid mt-12 lg:mt-16">
          <div className="col-span-full lg:col-span-8 lg:col-start-5">{children}</div>
        </div>
      )}
    </section>
  );
}
