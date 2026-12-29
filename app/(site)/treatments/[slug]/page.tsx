import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { TreatmentDetail, TreatmentOption } from "@/lib/types";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { treatmentBySlugQuery, treatmentOptionsQuery } from "@/sanity/queries";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

function getTreatment(slug: string) {
  return client.fetch<TreatmentDetail | null>(treatmentBySlugQuery, { slug });
}

export async function generateStaticParams() {
  const options = await client.fetch<TreatmentOption[]>(treatmentOptionsQuery);
  return options.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getTreatment(slug);
  if (!item) return {};
  return {
    title: item.title,
    description:
      item.summary ?? `Learn about ${item.title} at Sparklebeam Dental.`,
  };
}

export default async function TreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getTreatment(slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/treatments"
        className="text-sm font-medium text-teal-700 hover:underline"
      >
        ← Back to treatments
      </Link>

      <div className="mt-6 overflow-hidden rounded-xl bg-teal-50">
        <Image
          src={urlFor(item.image).width(1200).height(800).url()}
          alt={item.image.alt}
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 768px"
          className="aspect-[3/2] w-full object-cover"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-full bg-teal-50 px-3 py-1 font-medium capitalize text-teal-800">
          {item.category}
        </span>
        <span className="text-slate-600">{item.durationMinutes} minutes</span>
        <span className="font-semibold text-slate-900">
          Starting from ₹{item.priceFromInr.toLocaleString("en-IN")}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {item.title}
      </h1>

      {item.summary && (
        <p className="mt-3 text-base leading-7 text-slate-600">
          {item.summary}
        </p>
      )}

      <p className="mt-4 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Dentist:</span>{" "}
        {item.dentist}
      </p>

      {item.steps && item.steps.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900">
            What happens during your visit
          </h2>
          <ol className="mt-4 space-y-4">
            {item.steps.map((step, index) => (
              <li
                key={step._key}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <p className="font-semibold text-slate-900">
                  {index + 1}. {step.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {step.details}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {item.included && item.included.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900">
            What is included
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
            {item.included.map((includedItem) => (
              <li key={includedItem}>{includedItem}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
        >
          Request appointment
        </Link>
      </div>
    </article>
  );
}
