"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" tabIndex={-1} className="flex min-h-[70svh] items-center bg-paper py-24">
      <div
        className="mx-auto w-full max-w-7xl border-l-4 border-primary px-6 sm:pl-10"
        role="alert"
      >
        <p className="eyebrow mb-4 text-primary">Temporary interruption</p>
        <h1 className="display max-w-2xl text-[clamp(2.5rem,6vw,4.75rem)] text-ink">
          This page could not finish loading.
        </h1>
        <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
          The site may be waiting on its content service. Try the page again, or
          return home while the connection recovers.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="action-primary">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <Link href="/" className="action-secondary">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
