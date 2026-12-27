import TreatmentCard from "@/components/TreatmentCard";
import { treatments } from "@/data/treatments";

export default function TreatmentsPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Treatments
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Explore our everyday dental care options. Choose any treatment to see
          how the visit works and what is included.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {treatments.map((treatment) => (
          <TreatmentCard key={treatment.slug} treatment={treatment} />
        ))}
      </div>
    </section>
  );
}
