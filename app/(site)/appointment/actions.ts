"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { getSupabase } from "@/lib/supabase";

// Vercel's clock is in UTC, so ask for today's date in India. Gives YYYY-MM-DD.
function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

const requestSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^\+?[0-9]{10,13}$/, "Enter a valid phone number")),
  treatment: z.string().min(1, "Choose a treatment").max(100),
  preferredDate: z.iso
    .date("Choose a date")
    .refine((date) => date >= todayInIndia(), "Choose today or a later date"),
});

type Fields = "name" | "phone" | "treatment" | "preferredDate";

export interface RequestState {
  errors?: Partial<Record<Fields, string[]>>;
  formError?: string;
  values?: Record<Fields, string>;
}

export async function requestAppointment(
  _previous: RequestState,
  formData: FormData,
): Promise<RequestState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    treatment: String(formData.get("treatment") ?? ""),
    preferredDate: String(formData.get("preferredDate") ?? ""),
  };

  const result = requestSchema.safeParse(values);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  const { name, phone, treatment, preferredDate } = result.data;
  const { error } = await getSupabase()
    .from("appointment_requests")
    .insert({ name, phone, treatment, preferred_date: preferredDate });
  if (error) {
    console.error("appointment: insert failed", error.code, error.message);
    return { formError: "We could not send that. Please try again.", values };
  }

  redirect("/appointment/thank-you");
}
