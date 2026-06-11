# Uprising Nutrition & Training — Website

A fast, fully responsive marketing site for Uprising (Next.js App Router + Tailwind CSS).
Works on mobile, tablet, and desktop. No backend required for the MVP.

Pages: **Home · Pricing · Schedule · Resources**

---

## Run it locally

```bash
cd uprising-web
npm install
npm run dev
```

Open http://localhost:3000

---

## Deploy to Vercel (≈3 minutes)

1. Push this repo to GitHub (see below or it may already be done).
2. Go to **vercel.com → Add New → Project** and import the GitHub repo.
3. Vercel auto-detects Next.js. Click **Deploy**. Done — you get a live URL.
4. (Optional) Add your custom domain under the project's **Domains** tab.

---

## Everything you can edit WITHOUT touching layout code

All content lives in **`lib/data.js`**. Open it and edit the labeled sections:

| What | Where in `lib/data.js` |
|------|------------------------|
| **Stripe payment links** | `STRIPE_LINKS` — paste the URLs from your Stripe dashboard |
| **Google Calendar embed** | `CALENDAR_EMBED_SRC` — paste your calendar's embed `src` |
| **Address / hours / socials** | `CONTACT` |
| **Membership plans & prices** | `PLANS` |
| **Class schedule grid** | `WEEK` |
| **Recent workouts (WODs)** | `WODS` |
| **Approved products** | `PRODUCTS` |
| **Testimonials** | `REVIEWS` |

Photos live in **`public/assets/`** — replace a file with one of the same name to swap it.

---

## The 3 integrations to finish (each is no-code / paste-a-link)

### 1) Stripe payments — **Payment Links**
- In Stripe: **Products → Payment Links → New**. Create one link per plan
  (Twice a Week $105/mo, Unlimited $125/mo, Drop-In $20 one-time).
- Paste each URL into `STRIPE_LINKS` in `lib/data.js`.
- The pricing buttons now open real Stripe-hosted checkout. No backend needed.

### 2) Google Calendar — **the live schedule**
- In Google Calendar → **Settings → [your calendar] → Integrate calendar**
  → copy the **Embed code** `src` URL.
- Paste it into `CALENDAR_EMBED_SRC` in `lib/data.js`.
- Now anyone can edit classes in Google and the site updates automatically.

### 3) Forms — **Free First Workout + newsletter** (currently stubbed)
- The booking modal and newsletter show a success state but don't send anywhere yet.
- Easiest options: **Formspree** (paste a form action URL) or **Vercel/Netlify Forms**.
- See `components/FreeWorkoutModal.js` (`handleSubmit`) for where to wire it.

---

## Tech
- Next.js 14 (App Router, JavaScript)
- Tailwind CSS 3
- Google Fonts via `next/font` (Archivo + Barlow)
- Brand: orange `#EC5526`, charcoal `#14110F`, warm white `#FAF7F3`

## Still TODO (marked with `[ ... ]` in the site)
- Real gym story + coach bios (Home → About)
- Confirmed address, hours, social links
- Real WODs, challenge details, and product links
