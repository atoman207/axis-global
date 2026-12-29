import type { ReactNode } from "react";

/** Opening of every page except the homepage. */
export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <header className="shell axis-grid gap-y-8 pt-14 pb-(--section) lg:pt-24">
      <h1 className="col-span-full max-w-[16ch] text-title lg:col-span-10">{title}</h1>
      <div className="col-span-full lg:col-span-7 lg:col-start-5">
        <p className="max-w-2xl text-lead">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}
