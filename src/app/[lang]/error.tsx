"use client";

import { Button } from "@/components/ui/button";

/** Client component without access to the locale content, so the text is in English. */
export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="shell section-y">
      <h1 className="max-w-[18ch] text-title">Something went wrong on our side</h1>
      <p className="mt-6 max-w-xl text-lead">The page could not be loaded. Please try again.</p>
      <Button size="lg" className="mt-8" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
