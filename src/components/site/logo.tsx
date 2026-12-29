/**
 * Two axes and a route: the same drawing as the map on the homepage.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <path d="M9 2v28M2 23h28" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <path d="M9 23 25 7" stroke="var(--logo-route, var(--signal))" strokeWidth="2.5" fill="none" />
      <rect x="21.5" y="3.5" width="7" height="7" fill="var(--logo-route, var(--signal))" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-[1.1875rem] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">
      <LogoMark className="size-8" />
      AXIS Globalworks
    </span>
  );
}
