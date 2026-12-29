import { projects } from "./projects";

/**
 * Every public page, without a language prefix. The sitemap is built from this
 * list, and the proxy answers 404 for anything that is not on it.
 * Add new pages here.
 */
export const publicPaths: readonly string[] = [
  "/",
  "/services",
  "/projects",
  "/leadership",
  "/collaboration",
  "/vision",
  "/contact",
  "/privacy",
  ...projects.map(({ slug }) => `/projects/${slug}`),
];
