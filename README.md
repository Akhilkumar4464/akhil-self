# Akhil Sharma — Freelance Web Development Studio

> **"Fast, modern websites and web apps for growing businesses"**

A conversion-focused, production-ready business website and lead-capture platform for **Akhil Sharma**, a Frontend & Full-Stack Developer (`React.js`, `Next.js`, `Node.js`) based in **Neemrana, Rajasthan, India**, serving **Delhi NCR**, **Jaipur**, and **clients worldwide (remote)**.

This repository is planned in documentation-first stages:

| Document | Purpose |
| --- | --- |
| [README.md](./README.md) | Product foundation, brand configuration, tech stack, setup, Vercel deployment, and placeholder checklist |
| [PRODUCT_ARCHITECTURE.md](./PRODUCT_ARCHITECTURE.md) | Technical architecture, folder structure, Server/Client boundaries, MongoDB schema, `/api/contact` security, SEO/JSON-LD, and motion/theming design |
| [FEATURE_PLANNING.md](./FEATURE_PLANNING.md) | Full feature specification for all 13 sections, conversion funnel, copywriting guardrails, build phases, and QA/Lighthouse acceptance criteria |

---

## 1. Product Foundation & Goal

### Target Audience
- Small business owners & local service businesses (clinics, gyms, coaching centers, real estate agents, restaurants/cafes)
- Startups & founders needing an MVP or SaaS admin dashboard
- Local and growing e-commerce businesses

### Core Conversion Goal
Every section on the site guides visitors toward **one primary conversion action**:
1. **Get a Free Quote** (scrolls to / opens the validated enquiry form backed by MongoDB + email alerts)
2. **Chat on WhatsApp** (`https://wa.me/917014386107` via floating action button & secondary CTAs)

### Brand Identity (Single-Source Configuration)
All brand details are centralized in a single config module (`src/config/site.ts`) so `BRAND_NAME` and contact details can be updated in one place:

- **`BRAND_NAME`**: `Akhil Sharma`
- **Tagline**: `Fast, modern websites and web apps for growing businesses`
- **Role**: `Frontend & Full-Stack Developer (React.js, Next.js, Node.js)`
- **Location**: `Neemrana, Rajasthan, India` (Serving `Delhi NCR`, `Jaipur`, and `Worldwide, Remote`)
- **Phone / WhatsApp**: `+91 7014386107` (`https://wa.me/917014386107`)
- **Email**: `akhilsharma774230@gmail.com`
- **GitHub**: `https://github.com/akhilkumar4464`
- **LinkedIn**: `https://linkedin.com/in/akhilkumar4464`
- **Existing Portfolio**: `https://next-portfolio-ten-blue.vercel.app`

---

## 2. Tech Stack

| Layer | Choice | Purpose |
| --- | --- | --- |
| **Framework** | Next.js (App Router) + TypeScript | SSR/SSG, metadata API, `sitemap.ts`, `robots.ts`, API routes |
| **Styling** | Tailwind CSS v4 + `next/font` (`Plus Jakarta Sans` + `GeistSans` + `GeistMono`) | Dedicated Obsidian Carbon (`#060709`) studio theme with Signal Emerald (`#10B981`) accent (no generic toggle) |
| **UI Component System** | **HeroUI** (npm) + **shadcn CLI / 21st.dev** registry (`Cult UI`, `Eldora UI`) | Polished accessible form/accordion patterns + sleek interactive cards & marketing sections |
| **Animations** | Framer Motion + **Motion Primitives** | Minimal Apple-like transitions, scroll-reveal, parallax, glow backgrounds, magnetic buttons, counters (with `prefers-reduced-motion`) |
| **Database** | MongoDB + Mongoose | Persist validated quote/contact enquiries with connection caching |
| **Email Alerts** | Resend (primary) or Nodemailer (SMTP) | Instant email notification on new quote submission |
| **Analytics** | Vercel Analytics (or Plausible) | Privacy-friendly conversion & traffic tracking |
| **Hosting** | Vercel | Edge delivery, automatic HTTPS, environment management |

---

## 3. Planned Repository Structure

```text
akhil-self/
├── README.md
├── PRODUCT_ARCHITECTURE.md
├── FEATURE_PLANNING.md
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── public/
│   └── projects/                 # [PLACEHOLDER] SVG previews (replace with real screenshots)
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Fonts, Open Graph/Twitter metadata, Analytics, JSON-LD
│   │   ├── page.tsx              # Composes all 13 sections + lazy-loaded below-the-fold islands
│   │   ├── globals.css           # Obsidian Carbon & Signal Emerald tokens, focus-visible styles
│   │   ├── icon.svg              # Studio SVG favicon (replace or add favicon.ico if preferred)
│   │   ├── opengraph-image.tsx   # Dynamic 1200x630 Open Graph / Twitter card image
│   │   ├── sitemap.ts            # Dynamic XML sitemap
│   │   ├── robots.ts             # Crawler directives
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts      # POST quote handler (Zod + honeypot + rate limit + MongoDB + email)
│   ├── config/
│   │   └── site.ts               # Single source of truth for BRAND_NAME, links, pricing, projects, FAQs
│   ├── lib/
│   │   ├── mongodb.ts            # Cached Mongoose connection for serverless functions
│   │   ├── mailer.ts             # Resend / Nodemailer email notification wrapper
│   │   ├── rate-limit.ts         # IP-based rate limiter for /api/contact
│   │   ├── utils.ts              # Tailwind class merge helper
│   │   └── validations/
│   │       └── contact.ts        # Shared Zod schema for client & server validation
│   ├── models/
│   │   └── Enquiry.ts            # Mongoose schema for quote/contact submissions
│   └── components/
│       ├── seo/                  # ProfessionalService JSON-LD structured data
│       ├── ui/                   # Copy-paste / shadcn CLI primitives (Cult UI, Motion Primitives, Eldora UI, 21st.dev)
│       ├── layout/               # Navbar, Footer, FloatingWhatsApp (HeroUI + custom)
│       ├── motion/               # Reduced-motion-aware MotionConfigProvider
│       └── sections/             # Hero, Services, WhyWorkWithMe, FeaturedWork, Process,
│                                 # Pricing, TechStack, About, Testimonials (hidden), FAQ, Contact
```

---

## 4. Environment Variables (`.env.example`)

When scaffolding the application in Step 2, configure these variables in `.env.local` (local) and Vercel Project Settings (production):

```env
# Site
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_WHATSAPP_NUMBER=917014386107
NEXT_PUBLIC_BOOK_CALL_URL=https://cal.com/your-handle/15min

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/studio_db?retryWrites=true&w=majority

# Email Notifications (choose Resend OR SMTP/Nodemailer)
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=Studio Enquiries <onboarding@resend.dev>
CONTACT_TO_EMAIL=akhilsharma774230@gmail.com

# Optional SMTP fallback (if EMAIL_PROVIDER=nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=akhilsharma774230@gmail.com
SMTP_PASS=your-app-password

# Feature Flags
NEXT_PUBLIC_SHOW_TESTIMONIALS=false
```

---

## 5. Deployment Plan (Vercel)

1. **Provision MongoDB Atlas**: Create a free M0 cluster, create a database user, allow access (`0.0.0.0/0` or Vercel integration), and copy `MONGODB_URI`.
2. **Configure Email Delivery**: Verify a domain or sender in Resend (recommended for serverless reliability) and copy `RESEND_API_KEY`, or configure Gmail App Password for Nodemailer.
3. **Push to GitHub**: Commit the project to `Akhilkumar4464/akhil-self` (`main` branch).
4. **Import in Vercel**: Connect the repository in Vercel, add all environment variables from `.env.example`, and deploy.
5. **Post-Deploy Verification**:
   - Submit a test quote on the live URL and verify both MongoDB document creation and email arrival.
   - Run mobile & desktop Lighthouse audits (target: **95+** across Performance, Accessibility, Best Practices, SEO).
   - Validate JSON-LD via Google Rich Results Test and Open Graph tags via social preview debugger.

---

## 6. Placeholder Checklist (To Replace Before Launch)

- [ ] **Project Live Demo & GitHub URLs** in `src/config/site.ts` for `GetYourDestination`, `DataVision-AI`, and `SkillBridge`
- [ ] **Project Preview Images** in `public/projects/` (replace placeholder `.svg` graphics with real app screenshots)
- [ ] **Booking Link** (`NEXT_PUBLIC_BOOK_CALL_URL`, e.g., Cal.com or Calendly 15-min discovery call link)
- [ ] **Custom Open Graph Image / Favicon** (dynamic `src/app/opengraph-image.tsx` and `src/app/icon.svg` are ready out of the box — replace or add `public/og-image.png` / `public/favicon.ico` if you want bespoke raster artwork)
- [ ] **Real Client Testimonials** (keep `NEXT_PUBLIC_SHOW_TESTIMONIALS=false` until real, verified client reviews exist — never publish placeholder reviews)
- [ ] **Custom Domain & Canonical URL** (`NEXT_PUBLIC_SITE_URL`)
