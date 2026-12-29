import type { Metadata } from "next";
import Link from "next/link";
import TreatmentCard from "@/components/TreatmentCard";
import type { Dentist, TreatmentCardData } from "@/lib/types";
import { client } from "@/sanity/client";
import { dentistsQuery, popularTreatmentsQuery } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Sparklebeam Dental",
  description:
    "Gentle, everyday dental care at Sparklebeam Dental. Browse popular treatments, meet our dentists, and request an appointment.",
};

export const revalidate = 60;

export default async function HomePage() {
  const [popularTreatments, dentists] = await Promise.all([
    client.fetch<TreatmentCardData[]>(popularTreatmentsQuery),
    client.fetch<Dentist[]>(dentistsQuery),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-12">
      <section className="flex flex-col items-start gap-6 py-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Sparklebeam Dental
        </h1>
        <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
          Gentle, everyday dental care designed to keep your smile healthy and
          bright.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/appointment"
            className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Request appointment
          </Link>
          <Link
            href="/treatments"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-700"
          >
            View treatments
          </Link>
        </div>
      </section>

      {popularTreatments.length > 0 && (
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Popular treatments
            </h2>
            <Link
              href="/treatments"
              className="text-sm font-medium text-teal-700 hover:underline"
            >
              See all treatments →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularTreatments.map((treatment) => (
              <TreatmentCard key={treatment.slug} item={treatment} />
            ))}
          </div>
        </section>
      )}

      {dentists.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Meet our dentists
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dentists.map((dentist) => (
              <article
                key={dentist._id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {dentist.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal-700">
                  {dentist.speciality}
                </p>
                {dentist.bio && (
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {dentist.bio}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
