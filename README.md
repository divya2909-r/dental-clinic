Sparklebeam Dental is a demo website for a made-up dental clinic where patients can browse treatments, enter their details, and request an appointment.

**Live link**
[https://dental-clinic-murex-five.vercel.app](https://dental-clinic-murex-five.vercel.app) — the live address where anyone can open the website from anywhere.



> * **Next.js:** Works as the back office — it builds pages, checks appointment forms, and handles requests.
>
>   * **Sanity:** A content management system (CMS) where staff can update treatments, dentists, and prices without changing code.
>   * **Supabase:** Acts as a locked cabinet that stores private patient appointment requests so only the back office (and the project owner) can access them.
>   * **Vercel:** Deploys and hosts the live website and updates it automatically after every `git push`



> **How to run it locally**
>
> 1. Run `npm install`
> 2. Create `.env.local` with these four environment variable names (and your own values):
>
>    * `NEXT_PUBLIC_SANITY_PROJECT_ID`
>    * `NEXT_PUBLIC_SANITY_DATASET`
>    * `SUPABASE_URL`
>    * `SUPABASE_SECRET_KEY`
> 3. Run `npm run dev` and open `http://localhost:3000`
>

**How I used AI and checked it**
I used AI by giving it step-by-step prompts and plans, and I checked its work by running the site in the terminal, testing every page and form in the browser, and verifying GitHub, Sanity, and Supabase myself.

**What was hard**
Setting up the `SUPABASE_URL` was hard because an extra path at the end caused an error when submitting the appointment form, and I had to debug it using the server logs and restart the dev server.

**What I would improve next**
I would add Sanity webhooks (on-demand revalidation) so published price and treatment changes update immediately instead of waiting for the 60-second timer













This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
