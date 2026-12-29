import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Request received",
  description: "Your appointment request has been received by Sparklebeam Dental.",
};

export default function ThankYouPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Request received</h1>
      <p className="mt-4 text-base leading-7 text-slate-600">
        Thank you for contacting Sparklebeam Dental. Your appointment request
        has been received — please note that your appointment is not confirmed
        yet until the clinic team gets in touch.
      </p>
      <p className="mt-3 text-sm text-slate-500">
        This is a demo website for a made-up dental clinic.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-900"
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
    </section>
  );
}
