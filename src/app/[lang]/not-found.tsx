import { Missing } from "@/components/site/missing";
import { getContent, getLocale } from "@/i18n/server";

export default async function NotFound() {
  const [locale, { site }] = await Promise.all([getLocale(), getContent()]);
  return <Missing locale={locale} site={site} />;
}
