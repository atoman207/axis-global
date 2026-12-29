import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { localePath } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

interface ClosingProps {
  title: string;
  text: string;
  action: { href: string; label: string };
  second?: { href: string; label: string };
}

/** Last block of every page: one clear next step. */
export async function Closing({ title, text, action, second }: ClosingProps) {
  const locale = await getLocale();
  return (
    <section className="bg-mist">
      <div className="shell axis-grid section-y gap-y-8">
        <h2 className="col-span-full max-w-[18ch] text-title lg:col-span-10">{title}</h2>
        <div className="col-span-full lg:col-span-7 lg:col-start-5">
          <p className="max-w-xl text-lead">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={localePath(locale, action.href)} className={buttonVariants({ size: "lg" })}>
              {action.label}
            </Link>
            {second && (
              <Link
                href={localePath(locale, second.href)}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                {second.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
