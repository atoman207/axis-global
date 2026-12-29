import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { contentByLocale } from "@/content";
import { isLocale, type Locale } from "./config";

export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getContent() {
  return contentByLocale[await getLocale()];
}
