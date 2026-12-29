"use client";

import Link from "next/link";

export default function SiteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-start px-4 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-red-700">
        Something went wrong
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        We couldn&apos;t load this page
      </h1>
      <p className="mt-3 text-base leading-7 text-slate-600">
        Please try again. If the problem keeps happening, you can return to the
        home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-700"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
