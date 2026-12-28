import type { SanityImageSource } from "@sanity/image-url";

export type Category = "checkup" | "cleaning" | "braces" | "implants";

export interface TreatmentCardData {
  title: string;
  slug: string;
  category: Category;
  dentist: string;
  durationMinutes: number;
  priceFromInr: number;
  summary: string | null;
  image: SanityImageSource & { alt: string };
}

export interface TreatmentDetail extends TreatmentCardData {
  steps: { _key: string; title: string; details: string }[] | null;
  included: string[] | null;
}

export interface TreatmentOption {
  title: string;
  slug: string;
}

export interface Dentist {
  _id: string;
  name: string;
  speciality: string;
  bio: string | null;
}
