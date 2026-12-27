import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Sparklebeam Dental
      </h1>
      <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
        Gentle, everyday dental care designed to keep your smile healthy and
        bright.
      </p>
      <Link
        href="/treatments"
        className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
      >
        View treatments
      </Link>
    </section>
  );
}
