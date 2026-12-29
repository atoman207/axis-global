"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Table of contents that follows the reader down the page. */
export function ServiceIndex({ items, label }: { items: { id: string; title: string }[]; label: string }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      // A thin band in the upper third decides which section is being read.
      { rootMargin: "-30% 0px -69% 0px" },
    );
    for (const { id } of items) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-[calc(var(--header)+2rem)] max-w-xs">
      <ul>
        {items.map((item) => {
          const active = item.id === current;
          return (
            <li key={item.id} className="relative border-l">
              {active && (
                <m.span
                  layoutId="current-service"
                  aria-hidden
                  className="absolute inset-y-0 -left-px w-[3px] bg-signal"
                  transition={{ duration: 0.35, ease: [0.65, 0, 0.2, 1] }}
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "block py-2 pl-5 leading-snug transition-colors hover:text-signal",
                  active ? "font-semibold text-navy" : "text-muted-foreground",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
