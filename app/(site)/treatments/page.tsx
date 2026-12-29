import type { Metadata } from "next";
import Link from "next/link";
import TreatmentCard from "@/components/TreatmentCard";
import type { Category, TreatmentCardData } from "@/lib/types";
import { client } from "@/sanity/client";
import { treatmentsQuery } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Browse checkups, teeth cleaning, braces, and dental implants at Sparklebeam Dental.",
};

const categories: { value: Category; label: string }[] = [
  { value: "checkup", label: "Checkup" },
  { value: "cleaning", label: "Cleaning" },
  { value: "braces", label: "Braces" },
  { value: "implants", label: "Implants" },
];

export default async function TreatmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawCategory = Array.isArray(params.category)
    ? params.category[0]
    : params.category;
  const activeCategory = rawCategory?.trim().toLowerCase() || "";

  const treatments = await client.fetch<TreatmentCardData[]>(
    treatmentsQuery,
    {},
    { next: { revalidate: 60 } },
  );

  const filteredTreatments = activeCategory
    ? treatments.filter((treatment) => treatment.category === activeCategory)
    : treatments;

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Treatments
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Explore our everyday dental care options. Choose a category or open
          any treatment to see how the visit works and what is included.
        </p>
      </div>

      <nav
        aria-label="Filter treatments by category"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href="/treatments"
          aria-current={activeCategory === "" ? "page" : undefined}
          className={
            activeCategory === ""
              ? "rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
              : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-teal-700 hover:text-teal-700"
          }
        >
          All
        </Link>
        {categories.map((category) => {
          const isActive = activeCategory === category.value;
          return (
            <Link
              key={category.value}
              href={`/treatments?category=${category.value}`}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
                  : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-teal-700 hover:text-teal-700"
              }
            >
              {category.label}
            </Link>
          );
        })}
      </nav>

      {filteredTreatments.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTreatments.map((treatment) => (
            <TreatmentCard key={treatment.slug} item={treatment} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-base font-medium text-slate-900">
            No treatments found for &ldquo;{activeCategory}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Choose another category above or view all available treatments.
          </p>
          <Link
            href="/treatments"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Show all treatments
          </Link>
        </div>
      )}
    </section>
  );
}
