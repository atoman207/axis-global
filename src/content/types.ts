import type { InquiryBudget, InquiryCategory } from "@/data/inquiry";
import type { PlaceKey, ProjectSlug } from "@/data/projects";
import type { ServiceSlug } from "@/data/services";
import type { InquiryErrorCode } from "@/lib/inquiry-schema";

export interface Titled {
  title: string;
  text: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface ProjectCopy {
  sector: string;
  summary: string;
  overview: string;
  objectives: string[];
  challenge: string;
  solution: string;
  /** What was delivered. */
  scope: string[];
  architecture: { layer: string; detail: string }[];
  implementation: Titled[];
  /** What can be seen in the live product today. */
  outcome: string;
  /** Add figures only once the client has confirmed them in writing. */
  verifiedResults?: { value: string; label: string }[];
  lesson: string;
  alt: { cover: string; detail: string; mobile: string };
}

export interface ServiceCopy {
  title: string;
  /** One line used in overviews. */
  short: string;
  value: string;
  outcomes: string[];
  fit: string;
}

export interface Content {
  site: {
    tagline: string;
    description: string;
    independence: string;
    skipToContent: string;
    nav: {
      label: string;
      home: string;
      services: string;
      projects: string;
      leadership: string;
      collaboration: string;
      vision: string;
      contact: string;
      privacy: string;
      openMenu: string;
      closeMenu: string;
      menuTitle: string;
    };
    cta: {
      discuss: string;
      work: string;
      start: string;
      capabilities: string;
      partner: string;
      cto: string;
    };
    footer: { message: string; pages: string; company: string; registration: string; vat: string };
    places: Record<PlaceKey, string>;
    countries: Record<"JP" | "SG", string>;
    notFound: { title: string; text: string; back: string };
  };
  home: {
    meta: PageMeta;
    headline: string;
    subline: string;
    intro: string;
    map: {
      origin: string;
      caption: string;
      japan: string;
      singapore: string;
      listLabel: string;
      ring: string;
      alt: string;
    };
    about: { title: string; statement: string; text: string };
    work: { title: string; text: string };
    services: { title: string; text: string };
    collaboration: { title: string; text: string; points: Titled[] };
    cto: { title: string; statement: string; text: string; link: string };
    closing: { title: string; text: string };
  };
  services: {
    meta: PageMeta;
    title: string;
    intro: string;
    indexLabel: string;
    outcomesLabel: string;
    fitLabel: string;
    relatedLabel: string;
    closing: Titled;
    items: Record<ServiceSlug, ServiceCopy>;
  };
  projects: {
    meta: PageMeta;
    title: string;
    intro: string;
    platforms: Titled;
    websites: Titled;
    readCase: string;
    visit: string;
    newTab: string;
    labels: {
      overview: string;
      objectives: string;
      challenge: string;
      solution: string;
      scope: string;
      architecture: string;
      implementation: string;
      tech: string;
      results: string;
      resultsNote: string;
      lesson: string;
      sector: string;
      location: string;
      website: string;
      related: string;
      back: string;
    };
    closing: Titled;
    items: Record<ProjectSlug, ProjectCopy>;
  };
  leadership: {
    meta: PageMeta;
    title: string;
    intro: string;
    role: string;
    profile: { title: string; paragraphs: string[] };
    background: Titled;
    expertise: { title: string; text: string; items: (Titled & { project?: ProjectSlug })[] };
    philosophy: { title: string; items: Titled[] };
    achievements: { title: string; text: string; items: { project: ProjectSlug; text: string }[] };
    closing: Titled;
  };
  collaboration: {
    meta: PageMeta;
    title: string;
    intro: string;
    europe: { title: string; paragraphs: string[] };
    models: {
      title: string;
      text: string;
      columns: { model: string; when: string; how: string };
      items: { model: string; when: string; how: string }[];
    };
    agreements: { title: string; translation: string; text: string; items: Titled[] };
    values: { title: string; items: Titled[] };
    closing: Titled;
  };
  vision: {
    meta: PageMeta;
    title: string;
    intro: string;
    mission: Titled;
    belief: { title: string; paragraphs: string[] };
    values: { title: string; items: Titled[] };
    ambitions: { title: string; items: Titled[] };
    closing: Titled;
  };
  contact: {
    meta: PageMeta;
    title: string;
    intro: string;
    next: { title: string; steps: Titled[] };
    direct: string;
    form: {
      title: string;
      name: string;
      company: string;
      email: string;
      country: string;
      category: string;
      budget: string;
      message: string;
      messageHint: string;
      choose: string;
      submit: string;
      submitting: string;
      privacy: string;
      privacyLink: string;
      honeypot: string;
      errorSummary: string;
      categories: Record<InquiryCategory, string>;
      budgets: Record<InquiryBudget, string>;
      errors: Record<InquiryErrorCode, string>;
      failures: Record<"rate" | "unavailable" | "delivery", string>;
    };
    success: { title: string; text: string; work: string; another: string };
  };
  privacy: {
    meta: PageMeta;
    title: string;
    intro: string;
    sections: { title: string; paragraphs: string[] }[];
  };
}
