export type TreatmentCategory = "checkup" | "cleaning" | "braces" | "implants";

export type TreatmentImage = {
  src: string;
  alt: string;
};

export type TreatmentStep = {
  title: string;
  details: string;
};

export type Treatment = {
  title: string;
  slug: string;
  category: TreatmentCategory;
  dentist: string;
  durationMinutes: number;
  priceFromInr: number;
  summary: string;
  image: TreatmentImage;
  steps: TreatmentStep[];
  included: string[];
};
