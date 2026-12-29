import type { ServiceSlug } from "./services";

/**
 * Facts about each project that do not change with the language.
 * The written case study lives in `src/content/<locale>/projects.ts`.
 *
 * To add a project: add an entry here, add its text to each locale, and put
 * cover.webp, detail.webp (16:10) and mobile.webp in /public/projects/<slug>.
 *
 * `tech` lists only what can be confirmed from the live product.
 */
interface ProjectFacts {
  slug: string;
  name: string;
  url: string;
  kind: "platform" | "website";
  /** Key of a place in `places`, or null when the location is not published. */
  place: PlaceKey | null;
  country: "JP" | "SG";
  tech: readonly string[];
  services: readonly ServiceSlug[];
}

export type PlaceKey = "tokyo" | "osaka" | "ishikawa" | "singapore";

/**
 * Map positions on an azimuthal equidistant projection centred on Amsterdam:
 * one unit is 10 km, and every straight line from the centre is the shortest
 * route. `km` is the great-circle distance from Amsterdam.
 */
export const places: Record<PlaceKey, { x: number; y: number; km: number }> = {
  tokyo: { x: 539, y: -757, km: 9288 },
  ishikawa: { x: 551, y: -722, km: 9080 },
  osaka: { x: 580, y: -716, km: 9215 },
  singapore: { x: 1039, y: -144, km: 10492 },
};

export const projects = [
  {
    slug: "labnote",
    name: "Labnote",
    url: "https://labnote.site/",
    kind: "platform",
    place: null,
    country: "JP",
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase", "OpenAI Realtime API", "WebRTC", "Stripe"],
    services: ["ai-engineering", "saas-platforms", "api-integration"],
  },
  {
    slug: "retouch-salon",
    name: "Retouch Salon",
    url: "https://retouch.salon/",
    kind: "platform",
    place: "osaka",
    country: "JP",
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase", "Stripe"],
    services: ["saas-platforms", "custom-software", "process-automation"],
  },
  {
    slug: "the-kitchen-connection",
    name: "The Kitchen Connection",
    url: "https://thekitchenconnection.net/",
    kind: "platform",
    place: "singapore",
    country: "SG",
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    services: ["saas-platforms", "web-applications", "mvp-consulting"],
  },
  {
    slug: "wh-sanchoku",
    name: "WH Sanchoku",
    url: "https://wh-sanchoku.com/",
    kind: "website",
    place: "tokyo",
    country: "JP",
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase", "Nginx"],
    services: ["web-applications", "custom-software"],
  },
  {
    slug: "retouch-news",
    name: "Retouch News",
    url: "https://retouch.news/",
    kind: "website",
    place: "osaka",
    country: "JP",
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    services: ["web-applications", "api-integration"],
  },
  {
    slug: "i-m-service",
    name: "I-M Service",
    url: "https://i-m-service.com/",
    kind: "website",
    place: "ishikawa",
    country: "JP",
    tech: ["Next.js", "React", "Tailwind CSS", "LINE"],
    services: ["web-applications"],
  },
  {
    slug: "baji-gakuin",
    name: "Baji Gakuin",
    url: "https://bajigakuin.net/",
    kind: "website",
    place: "tokyo",
    country: "JP",
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    services: ["web-applications"],
  },
  {
    slug: "aircon-clean-navi",
    name: "Aircon Clean Navi",
    url: "https://aircon-cleannavi.com/",
    kind: "website",
    place: "tokyo",
    country: "JP",
    tech: ["Next.js", "React", "LINE"],
    services: ["web-applications", "process-automation"],
  },
] as const satisfies readonly ProjectFacts[];

export type Project = (typeof projects)[number];
export type ProjectSlug = Project["slug"];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Other projects, those sharing the most services first. */
export function relatedProjects(slug: ProjectSlug, count = 2): Project[] {
  const current = findProject(slug);
  if (!current) return [];
  const own: readonly ServiceSlug[] = current.services;
  const overlap = (project: Project) => project.services.filter((service) => own.includes(service)).length;
  return projects
    .filter((project) => project.slug !== slug)
    .toSorted((a, b) => overlap(b) - overlap(a))
    .slice(0, count);
}
