import { defineField, defineType } from "sanity";

export const dentist = defineType({
  name: "dentist",
  title: "Dentist",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "speciality",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "bio", type: "text", rows: 3 }),
  ],
});
