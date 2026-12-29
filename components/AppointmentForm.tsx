"use client";

import { useActionState } from "react";
import {
  type RequestState,
  requestAppointment,
} from "@/app/(site)/appointment/actions";
import type { TreatmentOption } from "@/lib/types";

export interface AppointmentFormProps {
  treatments: TreatmentOption[];
}

const initialState: RequestState = {};

export default function AppointmentForm({ treatments }: AppointmentFormProps) {
  const [state, action, pending] = useActionState(
    requestAppointment,
    initialState,
  );

  return (
    <form action={action} noValidate className="space-y-5">
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          defaultValue={state.values?.name}
          aria-invalid={Boolean(state.errors?.name)}
          aria-describedby="name-error"
          className="block w-full rounded-lg border p-3"
        />
        <p id="name-error" className="text-sm text-red-700">
          {state.errors?.name?.[0]}
        </p>
      </div>

      <div>
        <label htmlFor="treatment">Treatment</label>
        {/* The key makes React keep the chosen option after an error */}
        <select
          key={state.values?.treatment}
          id="treatment"
          name="treatment"
          defaultValue={state.values?.treatment ?? ""}
          aria-invalid={Boolean(state.errors?.treatment)}
          aria-describedby="treatment-error"
          className="block w-full rounded-lg border p-3"
        >
          <option value="">Choose a treatment</option>
          {treatments.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>
        <p id="treatment-error" className="text-sm text-red-700">
          {state.errors?.treatment?.[0]}
        </p>
      </div>

      <div>
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={state.values?.phone}
          aria-invalid={Boolean(state.errors?.phone)}
          aria-describedby="phone-error"
          className="block w-full rounded-lg border p-3"
        />
        <p id="phone-error" className="text-sm text-red-700">
          {state.errors?.phone?.[0]}
        </p>
      </div>

      <div>
        <label htmlFor="preferredDate">Preferred date</label>
        <input
          id="preferredDate"
          name="preferredDate"
          type="date"
          defaultValue={state.values?.preferredDate}
          aria-invalid={Boolean(state.errors?.preferredDate)}
          aria-describedby="preferredDate-error"
          className="block w-full rounded-lg border p-3"
        />
        <p id="preferredDate-error" className="text-sm text-red-700">
          {state.errors?.preferredDate?.[0]}
        </p>
      </div>

      <p role="alert" className="text-red-700">
        {state.formError}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-teal-800 px-6 py-3 text-white disabled:opacity-60"
      >
        {pending ? "Sending…" : "Request appointment"}
      </button>
    </form>
  );
}
