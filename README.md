# CanVision Immigration & Consultancy – Website

**Your Future. Our Guidance. · One Consultancy. Worldwide Opportunities.**

A five-page website built with **Next.js 15 (App Router), TypeScript and Tailwind CSS 4**.

| Page | URL |
|---|---|
| Home | `/` |
| About Us | `/about` |
| Our Services | `/services` (each service has its own section, e.g. `/services#student-visas`) |
| Destinations | `/destinations` plus a page per country: `/destinations/canada`, `/australia`, `/usa`, `/new-zealand`, `/uk`, `/europe` |
| Contact Us | `/contact` |
| Book an Appointment | `/appointment` |
| Immigration Tools | `/tools` (all tools listed below) |
| Immigration Glossary | `/glossary` |
| Privacy Policy / Terms | `/privacy-policy`, `/terms` |

**Tools and calculators**

| Tool | URL |
|---|---|
| Canada CRS Calculator (grid effective 3 Nov 2026) | `/tools/canada-crs-calculator` |
| Canada FSW 67-Point Calculator | `/tools/canada-fsw-calculator` |
| Canada PNP Assessment | `/tools/canada-pnp-assessment` |
| Australia Skilled Points (189/190/491) | `/tools/australia-points-calculator` |
| New Zealand SMC 6-Point Calculator | `/tools/new-zealand-points-calculator` |
| UK Skilled Worker Eligibility | `/tools/uk-visa-calculator` |
| USA Visa Assessments (5 routes, no points) | `/tools/usa-visa-assessment` |
| Germany Opportunity Card Points | `/tools/germany-opportunity-card` |
| CLB Calculator (IELTS General, PTE Core, CELPIP) | `/tools/clb-calculator` |
| French CLB Calculator (TEF Canada, TCF Canada) | `/tools/french-clb-calculator` |
| Processing Time Checker (official sources) | `/tools/processing-times` |
| Smart Document Checklist (31 lists) | `/tools/document-checklists` |
| Find Your Immigration Pathway | `/tools/pathway-finder` |
| Visa Refusal Analysis | `/tools/visa-refusal-analysis` |
| Visa Interview Practice | `/tools/interview-practice` |
| SOP & Study Plan Assistant | `/tools/sop-assistant` |

Other features: sticky header with Destinations and Tools dropdowns, mobile menu, consultation form and appointment booking that email your inbox, CanVision AI Assistant on every page, a cursor airplane with a soft highlight (desktop only), entrance animations, FAQ accordions, floating call button, optional WhatsApp button, back-to-top button, cookie consent (only when analytics is on), SEO metadata, sitemap, robots.txt and structured data.

---|---|
| Home | `/` |
| About Us | `/about` |
| Our Services | `/services` (each service has its own section, e.g. `/services#student-visas`) |
| Destinations | `/destinations` (e.g. `/destinations#canada`) |
| Contact Us | `/contact` (form at `#enquiry`, booking at `#book`) |
| Privacy Policy / Terms | `/privacy-policy`, `/terms` |

Features: sticky header with mobile menu, consultation form and appointment booking that email your inbox, CanVision AI Assistant on every page, visa pre-assessment, FAQ accordions, floating call button, optional WhatsApp button, back-to-top button, cookie consent (only when analytics is on), SEO metadata, sitemap, robots.txt and structured data.

---

## 1. Project folder structure

```
canvision-website/
├── app/                      Pages (one folder = one URL)
│   ├── layout.tsx            Shared layout, fonts, SEO defaults, business schema
│   ├── globals.css           Brand colours, fonts, buttons (design tokens)
│   ├── page.tsx              Home
│   ├── about/page.tsx        About Us
│   ├── services/page.tsx     Our Services + pre-assessment
│   ├── destinations/page.tsx Destinations
│   ├── contact/page.tsx      Contact Us, consultation form, booking, map
│   ├── privacy-policy/       Privacy Policy
│   ├── terms/                Terms & Conditions
│   ├── not-found.tsx         404 page
│   ├── sitemap.ts            → /sitemap.xml
│   ├── robots.ts             → /robots.txt
│   ├── icon.png, apple-icon.png   Browser and phone icons
│   └── api/
│       ├── contact/route.ts      Sends consultation requests by email
│       ├── appointment/route.ts  Sends appointment requests by email
│       └── chat/route.ts         CanVision AI Assistant
├── components/               Reusable building blocks (Header, Footer, cards, forms…)
├── lib/
│   ├── site.ts               ★ Business details, phone, email, social links, testimonials
│   ├── content.ts            ★ All services, destinations, FAQs, values text
│   ├── validation.ts         Form rules and dropdown options
│   ├── chatKnowledge.ts      AI Assistant instructions and built-in answers
│   ├── mailer.ts             Email sending
│   └── rateLimit.ts          Basic anti-spam limit
├── tests/rules.test.ts       Calculator tests (npm test)
├── public/
│   ├── logo.png              Your logo
│   ├── og-image.png          Image shown when the site is shared on WhatsApp/Facebook
│   └── images/               Put your photos here
├── .env.example              Settings template (copy to .env.local)
└── package.json
```

---

## 2. Install and run

You need **Node.js 18.18 or newer** (download from nodejs.org).

```bash
cd canvision-website
npm install
cp .env.example .env.local      # then fill in the values (see sections 6–8)
npm run dev                     # open http://localhost:3000
```

To check the production build:

```bash
npm run build
npm start
```

---

## 3. Before you go live – checklist

1. **Phone country code** – in `lib/site.ts`, `phoneE164` is set to `+17782581111` because 778 is a Canadian area code. If the number is Indian, change it (e.g. `+91XXXXXXXXXX`). This controls Call buttons and WhatsApp.
2. **WhatsApp** – set `whatsappEnabled: true` only if that number is on WhatsApp.
3. **Street address** – add `street` and `postalCode` in `lib/site.ts`. The Google Map then appears on the Contact page automatically.
4. **Office hours** – add them to `hours` in `lib/site.ts` to show them on the Contact page.
5. **Social media** – paste your profile URLs into `social` in `lib/site.ts`. Empty ones show as "coming soon".
6. **Email** – configure the SMTP settings (section 6). Without them, forms show an honest message asking visitors to call or email instead.
7. **Legal pages** – `app/privacy-policy/page.tsx` and `app/terms/page.tsx` are general templates. Have them reviewed by a lawyer.
8. **Licences** – the site deliberately makes no licence or authorisation claims. In Punjab, immigration consultants and travel agents may need a licence under the Punjab Travel Professionals (Regulation) Act. If you hold one, add the details to `licenceText` in `lib/site.ts`; it will appear in the footer.
9. **Content accuracy** – review `lib/content.ts` against the official government websites linked on the Destinations page. Immigration rules change often.

---

## 4. Changing text and images

**Business details** (phone, email, address, tagline, social links): edit `lib/site.ts`.

**Services, destinations, FAQs, values, steps**: edit `lib/content.ts`. Each item has plain text fields such as `title`, `summary`, `points`.

**Page-specific text** (hero headings, introductions): edit the page file in `app/…/page.tsx`. Text sits between the HTML-like tags.

**Colours and fonts**: edit the `@theme` block at the top of `app/globals.css`. Fonts are loaded in `app/layout.tsx`.

**Logo**: replace `public/logo.png` (keep the same name). For the browser icon, replace `app/icon.png`. A higher-resolution logo (at least 600 px wide) will look sharper.

**Photos**: the site shows branded illustrations until you add photos.

1. Put JPG/WebP files in `public/images/` (e.g. `public/images/destinations/canada.jpg`). Landscape, at least 1600 px wide.
2. In `lib/content.ts`, set the `image` field on that service or destination, e.g. `image: '/images/destinations/canada.jpg'`.
3. Update `imageAlt` to describe the photo (important for SEO and accessibility).

Use only photos you own or have a licence for (e.g. Unsplash, Pexels or paid stock).

**Testimonials**: add genuine reviews, with the client's permission, to `testimonials` in `lib/site.ts`. The section stays hidden on the live site while the list is empty. During `npm run dev` you will see clearly labelled samples, which never appear in production.

---

## 5. Domain and hosting

### Option A: Cloudflare Workers (set up in this project)

The site runs on Cloudflare Workers through Cloudflare's OpenNext adapter (`@opennextjs/cloudflare`). The settings are in `wrangler.jsonc` and `open-next.config.ts`.

1. Upload this folder to a **GitHub** repository (or GitLab).
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Import a repository**, pick the repository and use:
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
   - Node.js 20 or newer
3. Add every value from `.env.example` in **two places** in the Worker's *Settings*:
   - **Build variables and secrets**: values that start with `NEXT_PUBLIC_` are baked in at build time, so they must be here.
   - **Variables and secrets** (runtime): `SMTP_*`, `CONTACT_TO_EMAIL`, `ANTHROPIC_API_KEY`, `SUPABASE_*`, `CASE_MANAGER_USERS`, `SESSION_SECRET` and the rest. Choose *Secret* for passwords and keys.
4. Deploy. You get a free `canvision-website.<your-account>.workers.dev` address.
5. **Connect your domain**: if the domain's DNS is already on Cloudflare, open the Worker → *Settings → Domains & Routes → Add → Custom domain* and add `canvisionimmigration.com` and `www.canvisionimmigration.com`. HTTPS is automatic.
6. Set `NEXT_PUBLIC_SITE_URL` to your final address and redeploy.

Deploying from your own computer instead: `npm install`, `npx wrangler login`, then `npm run deploy`. Test locally in Cloudflare's runtime with `npm run preview` (copy `.dev.vars.example` to `.dev.vars` and add your settings).

Things to know on Cloudflare:
- **Case tracker needs Supabase.** Workers have no writable disk, so `data/cases.json` cannot be used. Set `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` (section 16).
- **Email** works with Gmail SMTP on port 465 or 587 (port 25 is blocked on Cloudflare). Nodemailer 10 is used because it supports Workers.
- **Images** are served without Next.js resizing (`images.unoptimized`), which is fine for the logos this site uses.
- **Spam limiter** is in memory, so each Cloudflare instance counts separately. For stronger protection, add a Cloudflare *Rate limiting rule* for `/api/*` in the dashboard.
- Cloudflare's guides now suggest *vinext* for brand-new Next.js apps. OpenNext remains the supported path for an existing app like this one.

### Option B: Vercel

1. Create a free account on **github.com** and upload this folder as a new repository.
2. Go to **vercel.com** → *Add New Project* → import the repository. Vercel detects Next.js automatically.
3. In *Project → Settings → Environment Variables*, add every value from `.env.example` (SMTP, AI key, etc.).
4. Click **Deploy**. You get a free `*.vercel.app` address.
5. **Connect your domain**: buy a domain (e.g. from GoDaddy, Namecheap or Google Domains partners). In Vercel → *Settings → Domains*, add `canvisionimmigration.com` and `www.canvisionimmigration.com`, then copy the DNS records Vercel shows into your domain provider's DNS settings. HTTPS is set up automatically.
6. Set `NEXT_PUBLIC_SITE_URL` to your final address and redeploy.

Other hosts that run Next.js (Cloudflare Workers as above, Netlify, Render, a VPS with `npm run build && npm start`) also work. Basic shared hosting that only serves HTML files will **not** run the forms or the AI Assistant.

---

## 6. Contact form and appointment booking

Both forms validate input in the browser and again on the server, include spam protection, and show a success message **only after the email has actually been sent**.

Using the business Gmail account:

1. Turn on 2-Step Verification: Google Account → Security.
2. Create an **App password**: Google Account → Security → 2-Step Verification → App passwords. Copy the 16-character password.
3. Set these environment variables:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=canvisionimmigration@gmail.com
SMTP_PASS=your-16-character-app-password
CONTACT_TO_EMAIL=canvisionimmigration@gmail.com
```

4. Redeploy, submit a test enquiry, and check the inbox (and spam folder).

Any other SMTP provider works too (Zoho Mail, Brevo, Amazon SES, your domain email): use its host, port, username and password.

Appointment requests arrive as emails. Your team confirms each one by phone or email; the website tells visitors this. Available time slots and closed days are set in `appointmentSlots` and `closedWeekdays` in `lib/site.ts`.

---

## 7. CanVision AI Assistant

The chat button appears on every page.

- **Without an API key** it answers using built-in, pre-written answers (`lib/chatKnowledge.ts`) and links to the right pages and official government websites.
- **With an API key** it uses Claude (Anthropic) for natural conversation, following strict rules: general information only, no guarantees, no invented rules, no requests for sensitive documents, and links to official sources.

To turn on AI answers:

1. Create an account at **console.anthropic.com**, add billing, and create an API key.
2. Set `ANTHROPIC_API_KEY=your-key` in your environment variables.
3. Optional: `CHAT_MODEL` chooses the model (default `claude-haiku-5-5`, the fastest and lowest-cost option).
4. Redeploy.

The key stays on the server and is never sent to visitors' browsers. If the AI service is unavailable, the assistant automatically falls back to built-in answers.

To change the assistant's behaviour or knowledge, edit `SYSTEM_PROMPT` and the answers in `lib/chatKnowledge.ts`.

---

## 8. SEO setup

Already included: unique titles and descriptions for every page, canonical URLs, Open Graph sharing image, heading structure, image alt text, `sitemap.xml`, `robots.txt`, and structured data for your business (`ProfessionalService`) and FAQs.

**Google Search Console**

1. Go to search.google.com/search-console → *Add property* → URL prefix → your domain.
2. Choose *HTML tag* verification. Copy only the code inside `content="…"`.
3. Set `NEXT_PUBLIC_GSC_VERIFICATION=that-code` and redeploy, then click *Verify*.
4. Under *Sitemaps*, submit `sitemap.xml`.

**Google Analytics (optional)**

1. Create a GA4 property at analytics.google.com and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` and redeploy.
3. A cookie banner then appears, and analytics loads only after a visitor clicks Accept.

**Local SEO for Tarn Taran**

- Create and verify a **Google Business Profile** with the same name, phone and address as the website, and link it to your site.
- Add the full street address in `lib/site.ts` so it appears in the structured data.
- Ask genuine clients to leave Google reviews.

No website can be guaranteed a first-page Google ranking. Results depend on competition, content quality, reviews and time.

---

## 9. Important legal note

The website content avoids guarantees of visas, residency, jobs or admissions, avoids claims of licences or government authorisation, and states that decisions are made by government authorities. Please keep it that way when editing, and only advertise regulated immigration representation services if you hold the required authorisation.

---

## 10. Calculators: keeping the rules up to date

Every calculator reads its scores and thresholds from a file in `lib/rules/`:

| File | Rules |
|---|---|
| `canada-crs.ts` | Express Entry CRS grid (including the 3 November 2026 high-wage points) |
| `canada-fsw.ts` | Federal Skilled Worker selection grid |
| `clb.ts` | IRCC tables: IELTS General, PTE Core, CELPIP, TEF Canada, TCF Canada |
| `australia-points.ts` | Points table for subclasses 189, 190, 491 |
| `nz-smc.ts` | New Zealand Skilled Migrant Category points |
| `uk-skilled-worker.ts` | UK Skilled Worker points and salary thresholds |
| `germany-opportunity-card.ts` | Germany Opportunity Card points |

Each file has a `meta` block with the rules version, the `lastVerified` date and the official source links. These show on the calculator page. When a government changes its rules:

1. Open the official source linked in `meta.sources`.
2. Update the numbers in the file.
3. Change `lastVerified` to today's date and update `version`.
4. Run `npm test`. Update the expected values in `tests/rules.test.ts` if the rules changed on purpose.

Rules checked on 5 November 2026. Two changed recently: Canada's CRS (3 November 2026) and the UK Skilled Worker rules (RQF 6 from July 2025, B2 English from January 2026). Australia has announced a points test reform but had not published new values at the time of checking.

## 11. Checklists, country pages, glossary and interview questions

- **Document checklists:** `lib/checklists.ts`. Each item is `required`, `conditional`, `supporting` or `optional`. Add `when: 'family' | 'refusal' | 'minor' | 'sponsored'` to show an item only when the visitor answers yes to that question. Update `lastUpdated` after changes.
- **Country pages:** `lib/countries.ts`.
- **Processing time links:** `lib/processing.ts`. We link to official tools and never publish our own times. Update `lastChecked` after checking the links.
- **Glossary:** `lib/glossary.ts`.
- **Interview questions:** `lib/interviewQuestions.ts`.

## 12. AI writing and interview feedback

The SOP Assistant's "Improve grammar & clarity" button and AI interview feedback use the same `ANTHROPIC_API_KEY` as the AI Assistant, through `app/api/ai-assist`. Both are instructed never to invent facts or promise outcomes. Without a key, interview practice gives basic automatic feedback and the SOP Assistant still builds, edits and downloads drafts.

Voice answers in interview practice use the browser's speech recognition (supported in Chrome and Edge).

## 13. Cursor airplane

A small airplane follows the mouse on desktop computers. It turns off automatically on phones and tablets, and for visitors who have "reduce motion" turned on. To switch it off for everyone, set `cursorPlane: false` in `lib/site.ts`.

## 14. Still to build (needs a database and admin login)

These features need somewhere to store data and a secure admin login, which this version does not include yet:

- Admin dashboard (manage bookings, availability, enquiries, content, testimonials, calendar)
- Live calendar availability, double-booking prevention, rescheduling, cancellation and reminder emails
- Google Calendar integration
- University & College Finder, Scholarship Finder, Study Cost Estimator and Deadline Calendar. These also need verified data from institutions and governments, which must be added by your team rather than invented.

Today, bookings and enquiries are delivered to your email inbox. A typical next step is a hosted database such as Supabase or Neon with an admin login.

## 15. Testing

- `npm test` checks every calculator against worked examples from the official points tables.
- During this build, every page was compiled and rendered, checked at phone width for layout overflow, and all internal links were checked. The forms, booking, calculators, checklist, assistant and new tools were tested in a browser.
- `npm install` and `next build` could not be run in the build environment, so run `npm run build` once before deploying.

## 16. Case tracker and case manager

**For clients – `/track`:** clients enter their CanVision case number (e.g. `CV-2026-0001`) and the last 4 digits of the phone number they registered with. Both must match. They see their first name, service, country, an 8-stage progress timeline, the next step, a message from your team and a link to the official government tracker. Phone digits and staff names are never sent to the browser. Repeated wrong attempts are blocked for 10 minutes.

**For staff – `/admin/cases`:** sign in, then:
- **New Case** creates a client and gives the next case number automatically (`CV-<year>-0001`, `0002`…). Give that number to the client.
- **Update** changes the stage, the client's next step, the team message, the government tracker link and client details. Each save records who updated it and when, and the client's tracker changes immediately.
- Search by case number, name, service or country, and filter by stage.

This page is not linked publicly and is hidden from search engines.

### Setting it up

1. **Staff logins** – add to your environment variables:
   ```
   CASE_MANAGER_USERS=Aman:a-long-unique-password,Gurpreet:another-long-password
   SESSION_SECRET=<a random string of at least 24 characters>
   ```
   Add or remove a case manager by editing `CASE_MANAGER_USERS` and redeploying.
2. **Database (recommended, required on Vercel)** – create a free project at supabase.com, open *SQL Editor*, paste the contents of `supabase/cases.sql` and click *Run*. Then add:
   ```
   SUPABASE_URL=https://<your-project>.supabase.co
   SUPABASE_SERVICE_KEY=<service_role key from Project Settings > API>
   ```
   The service key stays on the server only. The table has public access switched off.
3. **Without Supabase** – cases are stored in `data/cases.json` on your server. This works only on hosting with a writable disk (a VPS), not on Vercel. `data/cases.example.json` shows the format. The real file is excluded from Git.
4. **Testing** – set `CASE_TRACKER_DEMO=true` to allow the sample case `CV-DEMO-0001` with phone digits `1111` on the live site. Turn it off after testing.

The stages are defined in `lib/caseStages.ts` (and the database check in `supabase/cases.sql`). If you rename a stage, update both.
