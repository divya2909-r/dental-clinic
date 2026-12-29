import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import type { TreatmentOption } from "@/lib/types";
import { client } from "@/sanity/client";
import { treatmentOptionsQuery } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Request an appointment",
  description:
    "Send an appointment request to Sparklebeam Dental by choosing your treatment and preferred date.",
};
export const revalidate = 60;

export default async function AppointmentPage() {
  const treatments = await client.fetch<TreatmentOption[]>(
    treatmentOptionsQuery,
  );

  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Request an appointment</h1>
      <p className="mb-6">
        This is a demo website for a made-up clinic. Please don&apos;t enter
        real patient or medical details.
      </p>
      <AppointmentForm treatments={treatments} />
    </section>
  );
}
