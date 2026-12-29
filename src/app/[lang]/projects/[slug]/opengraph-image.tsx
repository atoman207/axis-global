import { contentByLocale } from "@/content";
import { findProject } from "@/data/projects";
import { isLocale } from "@/i18n/config";
import { ogSize, renderShareImage } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project by AXIS Globalworks";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const { home, projects } = contentByLocale[isLocale(lang) ? lang : "en"];
  const project = findProject(slug);
  return project
    ? renderShareImage(project.name, projects.items[project.slug].summary)
    : renderShareImage(home.headline, home.subline);
}
