import Image from "next/image";
import Link from "next/link";
import type { Treatment } from "@/lib/types";

export default function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <Link
      href={`/treatments/${treatment.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative h-44 w-full bg-teal-50">
        {treatment.image.src ? (
          <Image
            src={treatment.image.src}
            alt={treatment.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={treatment.image.alt}
            className="flex h-full w-full items-center justify-center bg-teal-100 px-4 text-center text-sm font-medium text-teal-800"
          >
            {treatment.title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium">
          <span className="rounded-full bg-teal-50 px-2.5 py-1 capitalize text-teal-800">
            {treatment.category}
          </span>
          <span className="text-slate-500">{treatment.durationMinutes} min</span>
        </div>

        <h2 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700">
          {treatment.title}
        </h2>

        <p className="flex-1 text-sm leading-6 text-slate-600">
          {treatment.summary}
        </p>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
          <span className="font-semibold text-slate-900">
            From ₹{treatment.priceFromInr.toLocaleString("en-IN")}
          </span>
          <span className="font-medium text-teal-700 group-hover:underline">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
}
