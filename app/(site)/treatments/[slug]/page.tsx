import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { treatments } from "@/data/treatments";

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/treatments"
        className="text-sm font-medium text-teal-700 hover:underline"
      >
        ← Back to treatments
      </Link>

      <div className="relative mt-6 h-56 w-full overflow-hidden rounded-xl bg-teal-100 sm:h-72">
        {treatment.image.src ? (
          <Image
            src={treatment.image.src}
            alt={treatment.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={treatment.image.alt}
            className="flex h-full w-full items-center justify-center px-6 text-center text-base font-medium text-teal-800"
          >
            {treatment.title}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-full bg-teal-50 px-3 py-1 font-medium capitalize text-teal-800">
          {treatment.category}
        </span>
        <span className="text-slate-600">{treatment.durationMinutes} minutes</span>
        <span className="font-semibold text-slate-900">
          Starting from ₹{treatment.priceFromInr.toLocaleString("en-IN")}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {treatment.title}
      </h1>

      <p className="mt-3 text-base leading-7 text-slate-600">
        {treatment.summary}
      </p>

      <p className="mt-4 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Dentist:</span>{" "}
        {treatment.dentist}
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">
          What happens during your visit
        </h2>
        <ol className="mt-4 space-y-4">
          {treatment.steps.map((step, index) => (
            <li
              key={step.title}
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

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">
          What is included
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
          {treatment.included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <Link
          href={`/appointment?treatment=${treatment.slug}`}
          className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
        >
          Request appointment
        </Link>
      </div>
    </article>
  );
}
