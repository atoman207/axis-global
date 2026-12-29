import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Rule } from "./motion";

interface SectionProps {
  title: string;
  /** Short text under the title. */
  text?: ReactNode;
  /** Extra content under the text, such as a link. */
  aside?: ReactNode;
  tone?: "white" | "mist" | "navy";
  /** Keeps the title in view while the content scrolls. */
  sticky?: boolean;
  /** Adds space above, for the first section after a change of background. */
  lead?: boolean;
  id?: string;
  children: ReactNode;
}

const tones = { white: "bg-white", mist: "bg-mist", navy: "on-navy bg-navy text-on-navy" };

/** Title in the first four columns, content hanging from the axis at column five. */
export function Section({ title, text, aside, tone = "white", sticky, lead, id, children }: SectionProps) {
  return (
    <section id={id} className={cn(tones[tone], lead && "pt-(--section)")}>
      <div className="shell">
        <Rule tone={tone === "navy" ? "navy" : "light"} />
        <div className="axis-grid gap-y-10 pt-8 pb-(--section) lg:pt-10">
          <div className="col-span-full lg:col-span-4">
            <div className={cn("max-w-md", sticky && "lg:sticky lg:top-[calc(var(--header)+2.5rem)]")}>
              <h2 className="text-heading">{title}</h2>
              {text && <p className={cn("mt-4", tone !== "navy" && "text-muted-foreground")}>{text}</p>}
              {aside && <div className="mt-6">{aside}</div>}
            </div>
          </div>
          <div className="col-span-full lg:col-span-8 lg:pt-1">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Title and text pairs, two columns wide. */
export function PairList({
  items,
  tone = "light",
}: {
  items: { title: string; text: string }[];
  tone?: "light" | "navy";
}) {
  return (
    <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="text-xl tracking-[-0.01em]">{item.title}</h3>
          <p className={cn("mt-2 max-w-prose", tone === "light" && "text-muted-foreground")}>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
