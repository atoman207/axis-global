import { contentByLocale } from "@/content";
import { isLocale } from "@/i18n/config";
import { ogSize, renderShareImage } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "AXIS Globalworks. Connecting the World Through Technology.";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { home } = contentByLocale[isLocale(lang) ? lang : "en"];
  return renderShareImage(home.headline, home.subline);
}
