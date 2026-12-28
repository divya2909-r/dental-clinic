import { defineQuery } from "next-sanity";

const cardFields = `
  title,
  "slug": slug.current,
  category,
  "dentist": dentist->name,
  durationMinutes,
  priceFromInr,
  summary,
  image
`;

export const treatmentsQuery = defineQuery(
  `*[_type == "treatment"] | order(title asc) { ${cardFields} }`,
);

export const popularTreatmentsQuery = defineQuery(
  `*[_type == "treatment" && popular == true] | order(title asc)[0...3] { ${cardFields} }`,
);

export const treatmentBySlugQuery = defineQuery(
  `*[_type == "treatment" && slug.current == $slug][0] {
    ${cardFields},
    steps,
    included
  }`,
);

export const treatmentOptionsQuery = defineQuery(
  `*[_type == "treatment" && defined(slug.current)] | order(title asc) {
    title,
    "slug": slug.current
  }`,
);

export const dentistsQuery = defineQuery(
  `*[_type == "dentist"] | order(name asc) { _id, name, speciality, bio }`,
);
