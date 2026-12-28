import { defineArrayMember, defineField, defineType } from "sanity";

export const treatment = defineType({
  name: "treatment",
  title: "Treatment",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "dentist",
      type: "reference",
      to: [{ type: "dentist" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: { list: ["checkup", "cleaning", "braces", "implants"] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "durationMinutes",
      title: "Length of one visit (minutes)",
      type: "number",
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: "visits",
      title: "Number of Visits",
      type: "number",
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: "priceFromInr",
      title: "Starting price (INR)",
      type: "number",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({
      name: "popular",
      title: "Show on the home page",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required().assetRequired(),
      fields: [
        defineField({
          name: "alt",
          title: "Describe the photo",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "steps",
      title: "What happens, step by step",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "treatmentStep",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "details", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
    defineField({
      name: "included",
      title: "Included in the price",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
});
