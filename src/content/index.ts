import "server-only";
import type { Locale } from "@/i18n/config";
import { en } from "./en";
import type { Content } from "./types";

export const contentByLocale: Record<Locale, Content> = { en };
