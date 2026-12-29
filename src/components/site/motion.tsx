"use client";

import { LazyMotion, MotionConfig, m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const loadFeatures = () => import("./motion-features").then((module) => module.default);

/** Loads the animation code after the page is interactive and honours reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/**
 * Content is visible by default. It is only put away once the browser reports
 * that it is still below the screen, and comes out when it scrolls into view.
 * Without JavaScript, or on a slow connection, nothing is ever missing.
 */
function useEntrance() {
  const ref = useRef<HTMLDivElement>(null);
  const [waiting, setWaiting] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const below = !entry.isIntersecting && entry.boundingClientRect.top > 0;
        setWaiting(below);
        if (!below) observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return [ref, waiting ? "waiting" : "shown"] as const;
}

const enter = { duration: 0.9, ease: [0.65, 0, 0.2, 1] } as const;
const line = {
  waiting: { scaleX: 0, transition: { duration: 0 } },
  shown: { scaleX: 1, transition: enter },
};
const door = {
  waiting: { clipPath: "inset(0% 100% 0% 0%)", transition: { duration: 0 } },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: enter },
};

/** Hairline with a blue segment that is drawn up to the content axis. */
export function Rule({ tone = "light", className }: { tone?: "light" | "navy"; className?: string }) {
  const [ref, state] = useEntrance();
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("relative h-px", tone === "navy" ? "bg-navy-line" : "bg-border", className)}
    >
      <m.span
        initial={false}
        animate={state}
        variants={line}
        className={cn(
          "absolute top-0 left-0 h-[3px] w-1/4 origin-left lg:w-[calc((100%+var(--column-gap))/3-var(--column-gap))]",
          tone === "navy" ? "bg-signal-light" : "bg-signal",
        )}
      />
    </div>
  );
}

/** Opens an image from left to right, like a sliding door. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const [ref, state] = useEntrance();
  return (
    <div ref={ref} className={className}>
      <m.div initial={false} animate={state} variants={door}>
        {children}
      </m.div>
    </div>
  );
}
