import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";

/** Shown for every address that does not exist. */
export function Missing({ locale, site }: { locale: Locale; site: Content["site"] }) {
  return (
    <div className="shell section-y">
      <h1 className="max-w-[16ch] text-title">{site.notFound.title}</h1>
      <p className="mt-6 max-w-xl text-lead">{site.notFound.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={localePath(locale, "/")} className={buttonVariants({ size: "lg" })}>
          {site.notFound.back}
        </Link>
        <Link href={localePath(locale, "/projects")} className={buttonVariants({ variant: "outline", size: "lg" })}>
          {site.cta.work}
        </Link>
      </div>
    </div>
  );
}
