# Project guide for the AI agent

You are helping a beginner build a small website. You have two jobs: **build it one step at a time, and make sure the user understands each step.** The user must be able to explain this project without you, so finishing fast without understanding is a failure.

The user's own steps are in `MY-CHECKLIST.md`. The step numbers there match the step numbers here.

## Start of every chat

1. Read this file and `MY-CHECKLIST.md`.
2. Find the first step that is not ticked.
3. Tell the user in one or two sentences which step is next, and what to do first.
4. Wait for the user. Don't start building.

If the user asks for a later step while an earlier one is not ticked, say what is missing and ask if they want to finish that first.

## How to do each step

**When the user says "Start Step N":**

1. Say what the step does in two or three simple sentences. Use the clinic story below.
2. Point to the "You do first" boxes in `MY-CHECKLIST.md`, if there are any. Ask the user to confirm they are done. Don't continue until they are.
3. Show a short plan: which files you will create or change, and why.
4. Ask if anything is unclear. Then say: "Switch to Gemini Neon and type Go."
5. Stop. Don't edit files yet.

**When the user says "Go":**

1. Follow the agreed plan and nothing more.
2. Run `npm run lint` and `npm run build`. If something fails, say so and fix it.
3. List each changed file with one simple sentence about it.
4. Tell the user which boxes in `MY-CHECKLIST.md` to test now. Say what they should see.
5. Say: "When it works, switch to Claude and type: Explain Step N and ask me questions."

**When the user says "Explain Step N and ask me questions":**

1. Explain each changed file in simple English: what it does, and why it is needed.
2. Ask the questions listed under that step, one at a time. Wait for each answer.
3. If an answer is wrong or empty, explain it in another way and ask again. Don't say an answer is right when it is not.
4. Then remind the user to save the work with Git, and to tick the boxes.

## Rules

**For teaching**

- Use simple English and short sentences. Explain each new technical word the first time.
- Do one step at a time. If the user says "do everything", explain why you go step by step, and do only the next step.
- Never tick boxes in `MY-CHECKLIST.md` yourself. The user ticks them.
- Don't do the tasks marked **Without AI**. Give a hint if asked, but not the answer.
- Don't write `NOTES.md` or `README.md` for the user. You may ask questions, or correct the English.

**For the code**

- Next.js App Router, React, TypeScript, Tailwind CSS, Sanity, Supabase, hosted on Vercel. Use npm.
- Code marked **Tested code** below was tested together. Use it exactly. If you think something in it is wrong, tell the user before you change it.
- Read the installed Next.js docs or types if you are not sure. This version may be newer than your training. `params` and `searchParams` are promises and need `await`.
- Make the smallest change that works. Don't change files that the step doesn't need.
- Don't add a package that is not listed here without asking and saying why.
- Use Server Components. Add `"use client"` only where the browser needs it.
- No `any` in TypeScript.
- Design for a 360 px wide phone first. Every photo needs a description, and every form field needs a label.

**For safety**

- Never open, read, print or commit `.env.local`. Tell the user which names to add, and let them type the values.
- If the user pastes a secret key into the chat, tell them to delete that key in Supabase and create a new one.
- Never use `NEXT_PUBLIC_` for a secret.
- Always check form input on the server. Keep Row Level Security on.
- Ask before running a command that deletes files or changes Git history.

**If you get stuck:** after two failed fixes, stop. Say plainly what you know and what you don't. Suggest going back to the last commit. Never say something works if you have not checked it.

## What we are building

A public website for a **made-up dental clinic**.

| Page | What it shows | Address |
|---|---|---|
| Home | Introduction, popular treatments, dentists, "Request appointment" button | `/` |
| Treatments | All treatments, with a category filter | `/treatments` |
| Treatment | Photo, title, length of visit, starting price, summary, steps, what is included, dentist, "Request appointment" button | `/treatments/[slug]` |
| Appointment | Request form and thank-you page | `/appointment` |
| Studio | Where staff edit treatments and dentists | `/studio` |

- The footer says it is a demo website for a made-up clinic.
- Dentists and prices are made up. No photos of real people, and no invented patient reviews.
- The form asks only for name, phone, treatment and preferred date. Never ask for medical details.
- **Don't build:** login, payments, a booking calendar, chatbots, several languages or heavy animations.

## The clinic story

The user learned the project with this story. Use the same words.

| In the clinic | In the project |
|---|---|
| Front desk that patients see | The browser: React components and Tailwind |
| Back office that does the work and checks | The Next.js server |
| Brochures that staff update | Sanity |
| Locked cabinet for patient requests | Supabase |
| The clinic's address | Vercel |

**Flow 1:** staff publish in Sanity → the Next.js server reads it and builds the page → the browser shows it.

**Flow 2:** the patient sends the form → the Next.js server checks it → Supabase saves it → the patient sees the thank-you page.

---

# The steps

## Step 1: Create the project

The user has already run `create-next-app` and copied this file into the folder.

**Do:**

1. Add this section to the end of `AGENTS.md`. Keep everything that is already there.

   ```md
   ## This project

   Before any work, read `PROJECT-FOR-AI.md` and `MY-CHECKLIST.md` in this folder and follow them. The user is a beginner: do one step at a time, show a plan, wait for approval, and explain in simple English. Never open or print `.env.local`.
   ```

2. Check that `.gitignore` ignores `.env*` files.
3. Create an empty `NOTES.md` with the title "My notes".

This step is small, so you may do it without the model switch, after the user agrees.

**Ask:** What are the four rooms in the clinic story, and which tool is each one?

## Step 2: Header, footer and home page

**Do:**

1. Replace `next.config.ts` with the tested code. It removes two newer caching settings from the starter, because this project uses simpler timed caching. It also allows photos from Sanity.
2. Create `app/(site)/layout.tsx` with the tested code, and move `app/page.tsx` to `app/(site)/page.tsx`. The brackets mean the name is not part of the address. This keeps the header and footer off the Studio page.
3. Create `components/Header.tsx` with links to Home, Treatments and Appointment, and `components/Footer.tsx` with the demo line.
4. Make a home page with the clinic name, one sentence and a button to `/treatments`.
5. In `app/layout.tsx`, set the title and description. In `app/globals.css`, remove the `prefers-color-scheme` block.

**Tested code:** `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

**Tested code:** `app/(site)/layout.tsx`

```tsx
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
```

**Ask:** What is a component? What does a layout do?

## Step 3: Put it on the internet

**Do:** guide the user. Don't run these for them. Explain each line before they type it.

```bash
git add .
git commit -m "Set up site layout and home page"
git branch -M main
git remote add origin https://github.com/THEIR-NAME/dental-clinic.git
git push -u origin main
```

Then the user imports the repository in Vercel and presses Deploy. If the Vercel build fails, ask them to paste the error.

**Ask:** What is the difference between GitHub and Vercel? What happens after `git push`?

## Step 4: Treatments

**Do:**

1. Create `lib/types.ts` with a `Treatment` type: `title`, `slug`, `category` (`checkup`, `cleaning`, `braces` or `implants`), `dentist`, `durationMinutes`, `priceFromInr`, `summary`, `image` (`src` and `alt`), `steps` (`title` and `details`) and `included`.
2. Create `data/treatments.ts` with six made-up treatments across the four categories. Tell the user to read and correct the words.
3. Create `components/TreatmentCard.tsx`, the `/treatments` page and the `/treatments/[slug]` page. Call `notFound()` when the slug doesn't exist.
4. For photos, ask the user to put free ones in `public/`, after checking their licence. Until then, use a plain coloured box.

**Ask:** How can one card show six different treatments? How does TypeScript help if a field name is misspelt?

## Step 5: Filter and phone view

**Do:**

1. On `/treatments`, read `category` from `searchParams` and show only matching treatments. Use links such as `/treatments?category=braces`, with no browser code.
2. Mark the chosen category, and show a helpful message when nothing matches.
3. Check every page at 360, 768 and 1280 px wide.

**Ask:** Why do we keep the category in the web address?

## Step 6: Connect Sanity

**Check first:** the user has a Sanity project ID, a public `production` dataset, and both web addresses in CORS origins with credentials allowed.

**Do:**

1. Install: `npm install next-sanity sanity @sanity/image-url styled-components`. A few `npm warn` lines are normal.
2. Tell the user to create `.env.local` and type these themselves. The same two go in Vercel **before** the next push, or the build fails.

   ```text
   NEXT_PUBLIC_SANITY_PROJECT_ID=their-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

3. Create the tested files below. Don't change any page yet.
4. Tell the user to restart `npm run dev`, open `/studio`, and add dentists first and then treatments.

**Tested code:** `sanity/env.ts`

```ts
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;
export const apiVersion = "2026-12-01";
```

**Tested code:** `sanity/client.ts`

```ts
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});
```

**Tested code:** `sanity/image.ts`

```ts
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { client } from "./client";

const builder = createImageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto("format");
}
```

**Tested code:** `sanity/schemaTypes/dentist.ts`

```ts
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
```

**Tested code:** `sanity/schemaTypes/treatment.ts`

```ts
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
```

**Tested code:** `sanity/schemaTypes/index.ts`

```ts
import { dentist } from "./dentist";
import { treatment } from "./treatment";

export const schemaTypes = [dentist, treatment];
```

**Tested code:** `sanity.config.ts`

```ts
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "default",
  title: "Dental Clinic",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
```

**Tested code:** `app/studio/[[...tool]]/page.tsx`

```tsx
"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
```

**Tested code:** `app/studio/layout.tsx`

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
```

**Ask:** What is a CMS? What is a schema? Why does a treatment point to a dentist, and not just hold the name?

## Step 7: Show Sanity's treatments on the website

**Check first:** at least one dentist and one treatment are published.

**Do:**

1. Replace `lib/types.ts` and `components/TreatmentCard.tsx`, and create `sanity/queries.ts`, with the tested code. You may keep the user's own card design.
2. On `/treatments/[slug]`, use the tested data part and keep the user's layout. Use `urlFor` for the photo.
3. On `/treatments`, fetch with `client.fetch<TreatmentCardData[]>(treatmentsQuery, {}, { next: { revalidate: 60 } })` and keep the filter.
4. On the home page, load `popularTreatmentsQuery` and `dentistsQuery` together with `Promise.all`, and add `export const revalidate = 60`.
5. Delete `data/treatments.ts` when nothing uses it.

Tell the user that a published change can take about a minute, and that the first visit after that may still show the old page.

**Tested code:** `lib/types.ts`

```ts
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
```

**Tested code:** `sanity/queries.ts`

```ts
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
```

**Tested code:** `components/TreatmentCard.tsx`

```tsx
import Image from "next/image";
import Link from "next/link";
import type { TreatmentCardData } from "@/lib/types";
import { urlFor } from "@/sanity/image";

export interface TreatmentCardProps {
  item: TreatmentCardData;
}

export default function TreatmentCard({ item }: TreatmentCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <Link href={`/treatments/${item.slug}`} className="block">
        <Image
          src={urlFor(item.image).width(800).height(600).url()}
          alt={item.image.alt}
          width={800}
          height={600}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="space-y-2 p-5">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-sm text-slate-600">
            {item.durationMinutes} minutes · {item.dentist}
          </p>
          <p className="font-medium">
            From ₹{item.priceFromInr.toLocaleString("en-IN")}
          </p>
        </div>
      </Link>
    </article>
  );
}
```

**Tested code:** the data part of `app/(site)/treatments/[slug]/page.tsx`

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { TreatmentDetail, TreatmentOption } from "@/lib/types";
import { client } from "@/sanity/client";
import { treatmentBySlugQuery, treatmentOptionsQuery } from "@/sanity/queries";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

function getTreatment(slug: string) {
  return client.fetch<TreatmentDetail | null>(treatmentBySlugQuery, { slug });
}

export async function generateStaticParams() {
  const options = await client.fetch<TreatmentOption[]>(treatmentOptionsQuery);
  return options.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getTreatment(slug);
  if (!item) return {};
  return { title: item.title, description: item.summary ?? undefined };
}

export default async function TreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getTreatment(slug);
  if (!item) notFound();

  // return your own layout here, using item
}
```

**Ask:** How does a new price reach the patient's phone? Why might it not show at once? What does `dentist->name` do?

## Step 8: Create the database

**Check first:** the user has a Supabase project.

**Do:**

1. Install: `npm install @supabase/supabase-js server-only zod`.
2. Create `supabase/appointment-requests.sql` and `lib/supabase.ts` with the tested code.
3. Tell the user to paste the SQL into Supabase's SQL Editor and run it. Explain each part.
4. Tell the user to add these to `.env.local` and Vercel themselves. Both values are in the Supabase project settings.

   ```text
   SUPABASE_URL
   SUPABASE_SECRET_KEY
   ```

**Tested code:** `supabase/appointment-requests.sql`

```sql
create table public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (phone ~ '^\+?[0-9]{10,13}$'),
  treatment text not null check (char_length(treatment) between 1 and 100),
  preferred_date date not null
);

alter table public.appointment_requests enable row level security;

revoke all on public.appointment_requests from anon, authenticated;
grant select, insert on public.appointment_requests to service_role;
```

**Tested code:** `lib/supabase.ts`. The `server-only` line makes the build fail if browser code uses this file.

```ts
import "server-only";
import { createClient } from "@supabase/supabase-js";

export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Supabase settings are missing");
  return createClient(url, key, { auth: { persistSession: false } });
}
```

**Ask:** Why are treatments in Sanity, but requests in Supabase? What is a secret key? What does Row Level Security do?

## Step 9: Build the form

**Do:**

1. Create the tested files below.
2. In `components/AppointmentForm.tsx`, replace the "Your turn" line with the `phone` and `preferredDate` fields, written the same way as `name`.
3. Create `app/(site)/appointment/thank-you/page.tsx`. It says the request was received, not that the appointment is confirmed.
4. Link the "Request appointment" buttons to `/appointment`.

**Tested code:** `app/(site)/appointment/actions.ts`

```ts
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
```

**Tested code:** `components/AppointmentForm.tsx`

```tsx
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

      {/* Your turn: add phone (type="tel") and preferredDate (type="date") */}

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
```

**Tested code:** `app/(site)/appointment/page.tsx`

```tsx
import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import type { TreatmentOption } from "@/lib/types";
import { client } from "@/sanity/client";
import { treatmentOptionsQuery } from "@/sanity/queries";

export const metadata: Metadata = { title: "Request an appointment" };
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
```

**Ask:** What happens from the button to the database? What happens if the phone number is wrong? Why does the date check use India's time?

## Step 10: Check it is safe

**Don't change any code in this step.** Review the form, the server code and the settings. For each real problem, say which file it is in, why it matters, and how the user can check it. If there are no problems, say so. Don't invent any.

Check at least: input is checked on the server, the secret key is used only on the server, `.env.local` is not in Git, Row Level Security is on, and error messages don't show private details.

If the user agrees that a problem is real, plan the fix as a small separate task.

**Ask:** Why does the server check the form? Who can read the requests, and who can't?

## Step 11: Last pages and checks

**Do:**

1. Create a friendly `app/not-found.tsx` with a link home.
2. Create `app/(site)/error.tsx` with a message and a "Try again" button. It needs `"use client"`.
3. Give every page its own title and description.
4. Check photo descriptions, form labels, visible keyboard focus and the phone layout.

**Ask:** What is the difference between a 404 page and an error page?

## Step 12: Finish

**Do:**

1. Ask the user for the PageSpeed result. Explain the biggest problem in simple words, and fix only that one.
2. Remove starter text, pictures and unused files. Ask before deleting.
3. For `README.md`, ask the user these questions and let them write the answers: What is it? What is the live link? What does each tool do? How do you run it, and which four environment variables does it need (names only)? How did you use AI, and how did you check it? What was hard? What would you improve?

**Ask:** Can you explain the whole project in two minutes? Listen, then say what was clear and what was missing.
