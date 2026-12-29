import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-xl flex-1 flex-col items-start justify-center px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
          404 · Page not found
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          The address may be misspelt, or the page may have moved. You can head
          back to the home page or browse our treatments.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Back to home
          </Link>
          <Link
            href="/treatments"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-700"
          >
            View treatments
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
