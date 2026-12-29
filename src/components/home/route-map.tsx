"use client";

import Link from "next/link";
import { useState } from "react";
import type { PlaceKey } from "@/data/projects";
import { cn } from "@/lib/utils";

export interface MapPlace {
  key: PlaceKey;
  name: string;
  x: number;
  y: number;
  distance: string;
  projects: { href: string; name: string }[];
}

interface RouteMapProps {
  places: MapPlace[];
  /** Distance rings: radius in map units and its label. */
  rings: { radius: number; label: string }[];
  text: { origin: string; caption: string; japan: string; singapore: string; listLabel: string; alt: string };
}

// Text inside the drawing scales with it, so the size in map units depends on
// how wide the map is: full width up to lg, half the screen from there on.
const labelSize = "text-[40px] sm:text-[26px] lg:text-[34px] xl:text-[28px] 2xl:text-[23px]";
const labelClass = cn("map-label fill-white font-semibold", labelSize);
const scaleClass = "fill-on-navy text-[34px] sm:text-[22px] lg:text-[29px] xl:text-[24px] 2xl:text-[20px]";

/**
 * The world as seen from Amsterdam. On this projection (azimuthal equidistant)
 * a straight line from the centre is the shortest route, at its true length.
 */
export function RouteMap({ places, rings, text }: RouteMapProps) {
  const [active, setActive] = useState<PlaceKey | null>(null);
  const activePlace = places.find((place) => place.key === active);

  return (
    <figure className="on-navy flex h-full flex-col bg-navy text-on-navy">
      <div className="relative aspect-[1320/985] overflow-hidden lg:aspect-auto lg:min-h-0 lg:flex-1">
        <svg
          viewBox="-140 -880 1320 985"
          className="block h-full w-full overflow-visible"
          role="img"
          aria-label={text.alt}
        >
          {/* The land runs on past the frame, so it fills a panel of any shape. */}
          <image href="/map/land-from-amsterdam.svg" x="-1300" y="-1300" width="2600" height="2600" />

          <g className="stroke-navy-line" fill="none" strokeWidth="1.5">
            {rings.map((ring) => (
              <circle key={ring.radius} r={ring.radius} />
            ))}
          </g>
          <path d="M-1300 0H2600M0 -1600V1300" className="stroke-on-navy" strokeWidth="1.5" opacity="0.55" />
          {rings.map((ring, index) => (
            <g key={ring.radius}>
              <path d={`M${ring.radius} -8V8`} className="stroke-on-navy" strokeWidth="2" />
              <text
                x={ring.radius}
                y="54"
                textAnchor="middle"
                // The first label would touch "Amsterdam" on a phone.
                className={cn(scaleClass, index === 0 && "max-sm:hidden")}
              >
                {ring.label}
              </text>
            </g>
          ))}

          {places.map((place, index) => {
            const muted = active !== null && active !== place.key;
            return (
              <g
                key={place.key}
                style={{ "--delay": `${0.25 + index * 0.14}s` } as React.CSSProperties}
                className={cn("transition-opacity duration-200", muted && "opacity-25")}
              >
                <path
                  d={`M0 0L${place.x} ${place.y}`}
                  pathLength={1}
                  className="route-line stroke-signal-light transition-[stroke-width] duration-200"
                  strokeWidth={active === place.key ? 6 : 3}
                  fill="none"
                />
                <rect x={place.x - 8} y={place.y - 8} width="16" height="16" className="route-end fill-white" />
              </g>
            );
          })}

          <rect x="-11" y="-11" width="22" height="22" className="fill-white" />
          <text x="-11" y="56" className={cn("fill-white font-semibold", labelSize)}>
            {text.origin}
          </text>

          <text x="612" y="-738" className={cn(labelClass, active === "singapore" && "opacity-25")}>
            {activePlace && activePlace.key !== "singapore" ? activePlace.name : text.japan}
          </text>
          <text
            x="1039"
            y="-172"
            textAnchor="middle"
            className={cn(labelClass, active && active !== "singapore" && "opacity-25")}
          >
            {text.singapore}
          </text>
        </svg>
      </div>

      <figcaption className="border-t border-navy-line px-(--gutter) pt-5 pb-6 lg:px-8">
        <p className="text-[0.9375rem]">{text.caption}</p>
        <ul aria-label={text.listLabel} className="mt-2" onMouseLeave={() => setActive(null)}>
          {places.map((place) => (
            <li
              key={place.key}
              onMouseEnter={() => setActive(place.key)}
              onFocus={() => setActive(place.key)}
              onBlur={() => setActive(null)}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-navy-line py-2 last:border-0 sm:grid-cols-[8.5rem_1fr_auto]"
            >
              <span className="font-semibold text-white">{place.name}</span>
              <span className="order-last col-span-full sm:order-none sm:col-span-1">
                {place.projects.map((project, index) => (
                  <span key={project.href}>
                    {index > 0 && ", "}
                    <Link href={project.href} className="hover:text-white hover:underline hover:underline-offset-4">
                      {project.name}
                    </Link>
                  </span>
                ))}
              </span>
              <span className="text-right whitespace-nowrap">{place.distance}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
