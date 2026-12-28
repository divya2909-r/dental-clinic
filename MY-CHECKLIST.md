 .

# My checklist

You will build a website for a made-up dental clinic. AI writes most of the code. You check it, test it and learn to explain it.

**Look only at today's part.** Do one step, tick it, then go to the next. To tick a box, change `[ ]` to `[x]`.

| Day                 | At the end of the day                 |
| ------------------- | ------------------------------------- |
| Tonight, Fri 25 Dec | Your tools and accounts are ready     |
| Day 1, Sat 26 Dec   | Your website is live                  |
| Day 2, Sun 27 Dec   | Staff can change a price without code |
| Day 3, Mon 28 Dec   | The appointment form works            |
| Day 4, Tue 29 Dec   | Everything is finished by 1 pm        |

## Do every step like this

1. Choose **Claude**. Type `Start Step 2` (use your step number). Read the plan and ask questions.
2. Choose **Gemini Neon**. Type `Go`. It writes the code. Look at the changes before you send another message, because that may accept them.
3. **Test it** with the "You should see" boxes.
4. Choose **Claude** again. Type `Explain Step 2 and ask me questions`. Answer in your own words.
5. **Save your work.** Type these in the terminal, one line at a time:

   ```bash
   git add .
   git commit -m "Say what you changed"
   git push
   ```

   `git push` works only after Step 3.

**Remember**

- Don't go on until you can explain the step.
- Never paste a password or secret key into the AI chat.
- If AI starts coding without a plan, type: `Stop. Read PROJECT-FOR-AI.md again and follow it.`
- Stuck for 45 minutes? Ask your mentor, and send the full error.

---

# Tonight (Fri 25 Dec): Get ready

**1. Install these**

- [X] [Node.js 24 LTS](https://nodejs.org/en/download): runs your website on your laptop
- [X] [Git](https://git-scm.com/downloads): saves versions of your code. Keep the default choices
- [X] [VS Code](https://code.visualstudio.com/download): where you see and edit your code

**2. Add AI to VS Code**

- [X] In VS Code, press `Ctrl+Shift+X` and search for **Google Antigravity**. Check that the publisher is **Google**, then press **Install**
- [X] Click the Antigravity icon on the left side, and sign in with your Google AI Pro account
- [X] Check that the model list shows **Claude** and **Gemini Neon**
- [X] In Antigravity's settings, set terminal commands to **Request Review**, so AI asks before it runs one

**3. Create these free accounts.** Create GitHub first. Then use it to sign in to the others, if you see that choice.

- [X] [GitHub](https://github.com/signup): keeps your code online
- [X] [Vercel](https://vercel.com): puts your website on the internet
- [X] [Sanity](https://www.sanity.io): where staff edit treatments
- [X] [Supabase](https://supabase.com): saves appointment requests

**4. Tell Git who you are.** Open a terminal and type these, with your own name and GitHub email:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

- [X] Done

**5. Start learning**

- [X] Open `Learn-how-the-website-works.html` in Chrome and go through the first two stories

---

# Day 1 (Sat 26 Dec): The website goes live

## Morning: understand it first

- [X] Finish the learning page
- [X] Draw the four rooms on paper, and write the tool for each
- [X] Explain the first two stories aloud, without looking

## Step 1: Create the project

- [X] Choose a made-up clinic name. Search for it, to be sure no real clinic uses it
- [X] Open a terminal in your Documents folder and type this. If it asks a question, type `y`

  ```bash
  npx create-next-app@latest dental-clinic --yes
  ```
- [X] In VS Code, choose **File → Open Folder** and open `dental-clinic`
- [X] Copy `MY-CHECKLIST.md` and `PROJECT-FOR-AI.md` into that folder. Use that copy from now on
- [X] Choose Claude and type: `Read PROJECT-FOR-AI.md, then start Step 1. My clinic name is ...`
- [X] Choose **Terminal → New Terminal**, and type `npm run dev`. Keep it running while you work

**You should see**

- [X] The starter page at `http://localhost:3000`. Only you can see this address

## Step 2: Header, footer and home page

- [X] Do the step with AI

**You should see**

- [X] Your clinic name, a sentence and a button to Treatments
- [X] The same header and footer on the page, with "demo website" in the footer

**Remember:** a **component** is one reusable piece of a page, such as the header.

## Step 3: Put it on the internet

- [X] On GitHub, press **New repository**. Name it `dental-clinic`, choose **Public**, and don't add any files
- [X] Copy its address
- [X] Choose Claude and type `Start Step 3`. It gives you the commands. Type them yourself
- [X] In Vercel, choose **Add New → Project**, choose `dental-clinic` and press **Deploy**

**You should see**

- [X] Your website on your phone, from the Vercel link. Send this link to your mentor

**Remember:** GitHub keeps your code. Vercel runs your website, and updates it after every `git push`.

## Step 4: Treatments

- [X] Do the step with AI
- [X] Read the six treatments in `data/treatments.ts` and correct the words
- [X] Put free photos in the `public` folder. [Pexels](https://www.pexels.com) has some. Check the licence

**You should see**

- [X] Six cards on `/treatments`, and each one opens its own page
- [X] "Not found" when you open `/treatments/abc`

**Remember:** the same card is used six times, each time with different information. That information is called **props**.

## Step 5: Filter and phone view

- [X] Do the step with AI

**You should see**

- [X] Only braces when you choose "braces", even after a refresh
- [X] Nothing moves sideways on your phone, after you save and push

**Remember:** the category is in the web address, so people can share it.

## Before you stop

- [X] **Without AI:** copy one treatment in `data/treatments.ts` and change its words
- [X] In `NOTES.md`, write one thing AI got wrong, how you noticed and how it was fixed

---

# Day 2 (Sun 27 Dec): Staff can edit treatments

## Step 6: Connect Sanity

**You do first**

- [X] Open [sanity.io/manage](https://www.sanity.io/manage) and create a project. If it shows commands to run, skip them
- [X] Check that it has a **public** dataset called `production`. If not, create it
- [X] In the **API** settings, find **CORS origins**. Add `http://localhost:3000` and your Vercel link, with no `/` at the end. Allow credentials for both
- [X] Copy the **project ID**

**Then**

- [X] Do the step with AI. Type your project ID into `.env.local` yourself
- [X] In Vercel, open **Settings → Environment Variables** and add the same two values. Do this **before** you push
- [X] Press `Ctrl+C` to stop `npm run dev`, then start it again
- [X] Open `http://localhost:3000/studio` and sign in
- [X] Add your dentists, then your six treatments. Press **Publish** on each one

**You should see**

- [X] All your dentists and treatments in the Studio

**Remember:** a **CMS** is a place where staff edit a website without code. Sanity is our CMS.

## Step 7: Show Sanity's treatments on the website

- [ ] Do the step with AI, then save and push
- [ ] Open the Studio on your **live** link (add `/studio`). Change one price and press **Publish**

**You should see**

- [ ] The new price on the live website. Wait one minute, then refresh twice

**Remember:** the server keeps each page for about 60 seconds, so a change is not instant.

## Before you stop

- [ ] **Without AI:** in `sanity/schemaTypes/treatment.ts`, copy the `durationMinutes` part. Name the copy `visits`, change its title to "Number of visits", and delete only `.required()` from it. Check that it shows in the Studio
- [ ] Write one AI mistake in `NOTES.md`

---

# Day 3 (Mon 28 Dec): Appointment form

## Step 8: Create the database

**You do first**

- [ ] In [Supabase](https://supabase.com/dashboard), create a free project. Choose a region near India. Keep the database password somewhere safe

**Then**

- [ ] Do the step with AI. It gives you some SQL, the language for databases
- [ ] In Supabase, open **SQL Editor**, paste it and press **Run**
- [ ] In the project settings, find the **project URL** and the **secret key**. Type both into `.env.local` yourself
- [ ] Add the same two values in Vercel

**You should see**

- [ ] An empty table called `appointment_requests` in the **Table Editor**

**Remember:** treatments are public, so they are in Sanity. Requests are private, so they are in Supabase. The **secret key** opens the database, so never share it.

## Step 9: Build the form

- [ ] Do the step with AI
- [ ] Stop and start `npm run dev`

**You should see** (use made-up names and numbers)

- [ ] Empty form: a message under every box
- [ ] Old date and phone number `123`: two messages, and your other answers stay
- [ ] Good form: the thank-you page, and one new row in Supabase

**Remember:** the browser sends the form, the **server** checks it, and Supabase saves it.

## Step 10: Check it is safe

- [ ] Stay on Claude and type `Start Step 10`. It only looks, and changes nothing
- [ ] For each problem, ask: `How can I check this myself?`

**You should see**

- [ ] No `.env.local` file on GitHub

**Remember:** people can skip your form and send data directly, so the server must always check.

## Step 11: Last pages and checks

- [ ] Do the step with AI

**You should see**

- [ ] A friendly page when you open a wrong address, such as `/hello`
- [ ] Every link, button and box works with only the `Tab` and `Enter` keys

## Before you stop

- [ ] **Without AI:** change the words "Enter your name" in `app/(site)/appointment/actions.ts`, and see it on the form
- [ ] Write one AI mistake in `NOTES.md`
- [ ] Send one test request on the **live** website

---

# Day 4 (Tue 29 Dec): Finish by 1 pm

## Step 12: Finish

- [ ] Finish any open steps. If something still doesn't work at 1 pm, remove its links from the website
- [ ] Test your live link on [PageSpeed Insights](https://pagespeed.web.dev), for mobile. Write the score in `NOTES.md`
- [ ] Do the step with AI, fix the biggest problem, and write the new score
- [ ] Write `README.md` in your own words. Claude will ask you questions to help
- [ ] Remove any starter words and pictures
- [ ] Explain the whole project aloud in two minutes

## Afternoon

- [ ] Open the two new files you were sent today

---

# If something goes wrong

Copy the full error to Claude and type: `Explain this in simple words. Don't change anything yet.`

| What you see                                    | Try this                                                           |
| ----------------------------------------------- | ------------------------------------------------------------------ |
| `npm` or `node` is not found                | Close the terminal and open a new one                              |
| `localhost:3000` doesn't open                 | Start `npm run dev` again                                        |
| Works on your laptop, but not on Vercel         | Check that all values are in Vercel, then press **Redeploy** |
| You changed `.env.local` and nothing happened | Stop and start `npm run dev`                                     |
| The Studio can't connect                        | Add that web address to CORS origins in Sanity                     |
| A treatment is missing                          | Open it in the Studio and press **Publish**                  |
| AI changed too much                             | Type: `Undo this step and make a smaller change`                 |
| Claude has reached its limit                    | Use Gemini to plan until Claude comes back                         |

Some buttons may have a slightly different name on your screen. If you can't find one, ask Claude.
