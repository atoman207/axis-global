export const serviceSlugs = [
  "ai-engineering",
  "custom-software",
  "saas-platforms",
  "web-applications",
  "process-automation",
  "api-integration",
  "mvp-consulting",
  "engineering-partnership",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];
