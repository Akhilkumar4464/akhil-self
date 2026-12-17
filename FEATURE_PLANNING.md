# Feature Planning — Akhil Sharma Studio Website

This document specifies every section, user flow, interactive behavior, copywriting rule, and verification milestone for building the **Akhil Sharma** freelance web development studio website.

---

## 1. Conversion Strategy & User Journey

### Primary Objective
Convert business owners and startup founders (clinics, gyms, coaching centers, real estate agents, restaurants/cafes, local e-commerce, SaaS founders) into qualified leads via **two consistent actions**:
1. **Get a Free Quote** (`#contact`)
2. **Chat on WhatsApp** (`https://wa.me/917014386107`)

### Copywriting & Integrity Rules
- **Tone**: Simple, confident, benefit-focused, and direct.
- **Strict Honesty**: Only cite verified metrics and real experience provided in the project spec:
  - *3 live projects • 4 internships • Lighthouse 90+ builds*
  - *GetYourDestination*: Mobile Lighthouse `54 → 85`
  - *DataVision-AI*: Desktop Lighthouse `93 / 100 / 100 / 100`
  - *SkillBridge*: Desktop Lighthouse `99 Performance / 100 Best Practices`
  - *Experience*: B.Tech CSE student with hands-on experience at Codeunia, Zidio Development, SaiKet Systems, and Code-A-Nova.
- **Zero Fabrication**: No invented client logos, inflated revenue claims, or fake testimonials.
- **Section Closure**: Every section ends with a clear CTA (e.g., `"Get a Free Quote"`, `"Request a quote"`, or `"Chat on WhatsApp"`).
- **Local SEO Integration**: Naturally mention web development services in **Neemrana, Rajasthan**, **Delhi NCR**, and **Jaipur**, alongside **remote delivery worldwide**.

---

## 2. Full Section-by-Section Feature Specification

### 1. Sticky Navbar
- **Library Mapping**: **HeroUI** (`Navbar` / mobile `Drawer` patterns) + **Motion Primitives** subtle active-link transition.
- **Elements**:
  - Left: Brand logo/wordmark using `BRAND_NAME` (`Akhil Sharma`) linking to `#top`.
  - Center/Right: Section links (`Services`, `Work`, `Process`, `Pricing`, `About`, `FAQ`).
  - Actions: Primary `"Get a Free Quote"` button (`#contact`) + WhatsApp quick link.
  - Mobile (`< md`): Accessible hamburger button toggling a slide-down/drawer menu with keyboard escape support, focus styling, and full-width `"Get a Free Quote"` + `"Chat on WhatsApp"` buttons.
- **Visual Style**: Translucent glassmorphic bar on scroll (`backdrop-blur-md`) with hairline bottom border.

### 2. Hero Section (`#top`)
- **Library Mapping**: **Eldora UI** (animated gradient/glow background, magnetic/shimmer primary CTA) + **Motion Primitives** (clean text & trust-strip entrance).
- **Content**:
  - Eyebrow badge: Location + availability indicator (e.g., *Neemrana, Rajasthan • Available for Delhi NCR, Jaipur & Remote Worldwide*).
  - Strong `<h1>` headline focused on business outcomes (speed, credibility, enquiries).
  - One-line value proposition (`BRAND_NAME` tagline: *"Fast, modern websites and web apps for growing businesses"*).
  - Dual CTAs:
    - Primary: **Get a Free Quote** (magnetic button -> `#contact`)
    - Secondary: **View My Work** (`#work`)
  - Small Trust Strip: `"3 live projects • 4 internships • Lighthouse 90+ builds"`
- **Motion**: Subtle animated radial gradient/glow background + smooth staggered hero entrance (respecting `prefers-reduced-motion`).

### 3. Services Section (`#services`)
- **Library Mapping**: **21st.dev** / **Cult UI** sleek interactive cards with **Motion Primitives** staggered reveal.
6 responsive cards (`1 col` mobile -> `2 col` tablet -> `3 col` desktop) with Lucide icons, clear business benefit copy, and INR starting prices:

| Service | Starting Price | Target Use Case |
| --- | --- | --- |
| Landing page / business website | **from ₹10,000** | Clinics, gyms, coaching centers, restaurants, local services |
| Website redesign + speed optimization | **from ₹15,000** | Slow or outdated sites needing modern UI & Core Web Vitals boost |
| Booking / enquiry system | **from ₹15,000** | Appointment scheduling, lead forms, WhatsApp/email alerts |
| E-commerce store | **from ₹30,000** | Local brands selling online with catalog, cart, and checkout |
| Admin dashboard / SaaS MVP | **from ₹40,000** | Startups & businesses needing custom portals, auth, and APIs |
| Monthly maintenance & support | **from ₹3,000/month** | Updates, backups, uptime checks, speed & security upkeep |

- **Section CTA**: `"Not sure what fits your business? Get a Free Quote →"`

### 4. Why Work With Me (`#why-me`)
- **Library Mapping**: **Motion Primitives** (`AnimatedNumber` counter for Lighthouse `54 → 85`) + **Cult UI** clean highlight cards.
- **5 Core Pillars** presented with crisp icons and an animated proof highlight:
  1. **Proven Speed Optimization**: Real-world performance work — took a live app from **54 to 85 mobile Lighthouse** (with animated counter visualization).
  2. **SEO-Ready Builds**: Semantic HTML, clean metadata, `sitemap.xml`, `robots.txt`, and local JSON-LD schema out of the box.
  3. **Mobile-First Engineering**: Designed for `360px` smartphones up to `1440px+` desktops where most local customers browse.
  4. **Clear Communication**: Direct developer-to-client updates without agency layers or jargon.
  5. **Post-Launch Support**: Smooth handover plus optional ongoing care after launch.
- **Section CTA**: `"Get a Free Quote"` / `"Chat on WhatsApp"`

### 5. Featured Work / Case Studies (`#work`)
- **Library Mapping**: **Cult UI** (sleek, AI/product-focused interactive case-study cards) + **Eldora UI** (visual hover borders & Live/GitHub action buttons).
3 structured case-study cards following the **Problem → Solution → Result** narrative, each featuring **Live Demo** and **GitHub** buttons with clearly marked URL placeholders in `src/config/site.ts`:

1. **GetYourDestination**
   - *Stack*: `React`, `Node.js`, `MongoDB`, `Gemini`
   - *Format*: Problem → Solution → Result
   - *Verified Result*: Improved **Mobile Lighthouse score from 54 → 85**
   - *Links*: `[PLACEHOLDER_LIVE_URL]` | `[PLACEHOLDER_GITHUB_URL]`
2. **DataVision-AI**
   - *Stack*: `Next.js 14`, `TypeScript`, `OpenAI`
   - *Format*: Problem → Solution → Result (Ingests Excel/CSV/PDF/DOCX, 5 chart types, exports to PDF/DOCX/PNG/SVG)
   - *Verified Result*: **Desktop Lighthouse 93 / 100 / 100 / 100**
   - *Links*: `[PLACEHOLDER_LIVE_URL]` | `[PLACEHOLDER_GITHUB_URL]`
3. **SkillBridge**
   - *Stack*: `Next.js 16`, `MongoDB`
   - *Format*: Problem → Solution → Result (Freelance marketplace with role-based JWT auth, 7 REST routes, 4 models)
   - *Verified Result*: **Desktop Lighthouse 99 Performance, 100 Best Practices**
   - *Links*: `[PLACEHOLDER_LIVE_URL]` | `[PLACEHOLDER_GITHUB_URL]`

- **Section CTA**: `"Want results like these for your business? Get a Free Quote →"`

### 6. Process Section (`#process`)
- **Library Mapping**: **21st.dev** registry stepper + **Motion Primitives** scroll-linked step reveal.
4 animated sequential steps with clear deliverables:
1. **Discovery Call** — Understand your business goals, audience, and timeline (15-min call or WhatsApp chat).
2. **Design & Proposal** — Wireframe direction, fixed scope, transparent INR quote, and delivery milestones.
3. **Build & Review** — Clean Next.js development with staging preview links for your feedback.
4. **Launch & Support** — Production deployment on Vercel, SEO checks, analytics setup, and post-launch support.
- **Section CTA**: `"Start Step 1 — Book a Free Discovery Call / Get a Quote"`

### 7. Pricing Packages (`#pricing`)
- **Library Mapping**: **21st.dev** pricing card layout + **Eldora UI** highlighted tier border/CTA.
3 transparent comparison cards + `"Request a quote"` CTA on each:
- **Starter** — Ideal for single-page business websites & high-converting landing pages (starting from ₹10,000). Includes mobile-first UI, WhatsApp/contact integration, basic SEO setup, Vercel deployment.
- **Business** (Highlighted) — Ideal for growing businesses needing multi-page sites, booking/enquiry systems, or speed redesigns (starting from ₹15,000). Includes custom UI, MongoDB + email enquiry pipeline, local SEO + JSON-LD, analytics.
- **Custom** — Ideal for e-commerce stores, SaaS MVPs, and custom admin dashboards (starting from ₹30,000–₹40,000+). Includes auth, database architecture, API integrations, custom workflows.
- **Section CTA**: `"Request a quote"` per tier + `"Need custom scope? Chat on WhatsApp"`

### 8. Tech Stack (`#tech-stack`)
- **Library Mapping**: **Cult UI** / **Motion Primitives** animated icon grid & subtle hover transitions.
Animated icon grid showcasing production tools:
- `React`, `Next.js`, `TypeScript`, `Node.js`, `MongoDB`, `Tailwind CSS`, `Vercel`, `OpenAI / Gemini APIs`
- Brief business-friendly subtitle explaining why these matter (speed, reliability, scalability).
- **Section CTA**: `"Have a project in mind? Get a Free Quote"`

### 9. About (`#about`)
- Short, honest bio highlighting:
  - B.Tech CSE student & Full-Stack Developer based in **Neemrana, Rajasthan**
  - Hands-on industry internship experience across **Codeunia**, **Zidio Development**, **SaiKet Systems**, and **Code-A-Nova**
  - Focus on practical, fast web builds for businesses in Neemrana, Delhi NCR, Jaipur, and remote clients globally
- **Section CTA**: `"Let's work together — Get a Free Quote"`

### 10. Testimonials (Shipped Hidden)
- Build `<Testimonials />` component cleanly with typed interface (`author`, `role`, `business`, `quote`) and placeholder entries marked `TODO`.
- **Gate strictly behind `siteConfig.features.showTestimonials` (`false` by default / `NEXT_PUBLIC_SHOW_TESTIMONIALS !== "true"`)** so nothing renders in the DOM or UI until real client feedback is added.

### 11. FAQ Accordion (`#faq`)
- **Library Mapping**: **HeroUI** `Accordion` (built-in WAI-ARIA keyboard navigation & smooth expand/collapse).
Accessible keyboard-navigable accordion (`aria-expanded`, `aria-controls`) covering:
1. **Project timelines** (typical turnaround: 1–2 weeks for landing pages, 2–4+ weeks for custom web apps)
2. **Payment terms** (e.g., 50% upfront to start, 50% on completion before final handover)
3. **Revisions** (structured feedback rounds during design & staging review)
4. **Hosting & domain** (guidance on domain purchase + free/low-cost Vercel hosting & MongoDB setup)
5. **What I need from you** (business overview, logo/brand assets if any, text/photos, and reference examples)
6. **Post-launch support** (bug-fix window after launch + optional ₹3,000/month maintenance plan)
- **Section CTA**: `"Still have questions? Chat on WhatsApp or Get a Free Quote"`

### 12. Contact Section (`#contact`) + Floating WhatsApp
- **Library Mapping**: **HeroUI** (`Input`, `Select`, `Textarea`, `Button` with accessible validation states) + **Eldora UI** / **Motion Primitives** CTA & floating WhatsApp entrance.
- **Form Fields**:
  - `Name` (required)
  - `Phone / WhatsApp` (required)
  - `Email` (required)
  - `Business Type` dropdown (`Clinic / Healthcare`, `Gym / Fitness`, `Coaching / Education`, `Real Estate`, `Restaurant / Cafe`, `Local E-commerce`, `Startup / SaaS`, `Other`)
  - `Budget Range` dropdown (`₹10,000 – ₹15,000`, `₹15,000 – ₹30,000`, `₹30,000 – ₹50,000`, `₹50,000+`, `Monthly Maintenance (₹3,000/mo)`)
  - `Project Details` textarea (required)
  - Hidden `website` honeypot field (`tabIndex={-1}`, `aria-hidden="true"`, offscreen)
- **UX States**: Inline Zod validation errors, disabled loading spinner on submit, accessible `role="status"` success confirmation with quick WhatsApp fallback, clear error recovery state.
- **Direct Call / Chat Options**:
  - `"Book a free 15-min call"` button (configurable Cal.com / Calendly placeholder URL)
  - `"Chat on WhatsApp"` button + persistent **Floating WhatsApp Button** (`https://wa.me/917014386107`)

### 13. Footer
- `BRAND_NAME` wordmark & short local/remote summary (`Neemrana, Rajasthan • Delhi NCR • Jaipur • Remote Worldwide`)
- Quick anchor links (`Services`, `Work`, `Pricing`, `About`, `FAQ`, `Contact`)
- Social & direct links (GitHub, LinkedIn, Portfolio, Email, WhatsApp)
- Copyright line (`© {year} {BRAND_NAME}. All rights reserved.`)

---

## 3. Animation Blueprint (Powered by Selected Libraries)

All animations run on GPU-composited properties (`transform`, `opacity`) inside `<MotionConfig reducedMotion="user">` with zero heavy bouncing or spinning:

| Library | Animated Components & Effects Used | Sections |
| --- | --- | --- |
| **Eldora UI** | Animated gradient/grid glow background, subtle parallax layer, magnetic/shimmer CTA buttons, spotlight tier border | Hero, Pricing, CTAs |
| **Motion Primitives** | `TextEffect` headline reveal, `InView` scroll reveals, `AnimatedNumber` Lighthouse counters (`54 → 85`), `AnimatedBackground` active nav/tab indicator | Navbar, Hero, Why Work With Me, Tech Stack |
| **Cult UI** | Interactive hover-reveal / expandable case-study cards, sleek glowing card borders, interactive grid cards | Services, Featured Work, Tech Stack |
| **HeroUI** | Smooth spring-animated `Accordion` expand/collapse, mobile `Drawer` slide-in, accessible `Select` dropdown & form focus transitions | Navbar (Mobile), FAQ, Contact Form |
| **21st.dev** | Animated step connector/timeline progression, staggered comparison card entrances | Process, Pricing |

---

## 4. 6-Step Build & Verification Roadmap

Documentation (`README.md`, `PRODUCT_ARCHITECTURE.md`, `FEATURE_PLANNING.md`) is complete. Product implementation is divided into **6 incremental steps**, each verified before moving to the next:

| Step | Scope | Deliverables & Verification |
| --- | --- | --- |
| **Step 1: Project Scaffold, Design Tokens & Libraries** | Initialize Next.js (App Router, TypeScript, Tailwind CSS v4), self-hosted `next/font`, `.env.example`, `src/config/site.ts` (`BRAND_NAME` + placeholders), Obsidian Carbon + Signal Emerald tokens, `<MotionConfig reducedMotion="user">`, HeroUI v3 setup, and `src/components/ui/` primitives (`Eldora UI`, `Motion Primitives`, `Cult UI`, `21st.dev`) | Runnable app shell, unified studio palette, clean ESLint & TypeScript compile |
| **Step 2: Layout Shell, Navigation & Hero** | Sticky `Navbar` (HeroUI mobile drawer, `Motion Primitives` active indicator, Quote CTA), animated `Hero` (`Eldora UI` architectural backdrop, `Motion Primitives` `TextEffect`, magnetic CTAs, trust strip), `Footer`, and `FloatingWhatsApp` | Responsive `360px–1440px+` shell with keyboard navigation & reduced-motion support |
| **Step 3: Services & Why Work With Me** | `Services` (6 INR-priced cards with `Cult UI` / `21st.dev` hover & staggered reveal) and `WhyWorkWithMe` (5 pillars + `Motion Primitives` `AnimatedNumber` Lighthouse `54 → 85` counter + CTAs) | Smooth scroll-triggered animations & verified counter behavior |
| **Step 4: Case Studies, Process & Pricing** | `FeaturedWork` (`Cult UI` interactive Problem → Solution → Result cards for `GetYourDestination`, `DataVision-AI`, `SkillBridge` + placeholder URLs), `Process` (`21st.dev` 4-step animated timeline), and `Pricing` (Starter / Business / Custom with `Eldora UI` tier highlight) | Interactive cards, accessible links, consistent single-accent styling |
| **Step 5: Tech Stack, About, FAQ & Lead-Capture API** | `TechStack` animated grid, `About` bio, hidden `Testimonials` (`NEXT_PUBLIC_SHOW_TESTIMONIALS=false`), `HeroUI` `Accordion` `FAQ`, plus MongoDB `Enquiry` model, Zod validation, honeypot + rate limit, Resend/Nodemailer, `/api/contact`, and `Contact` form | End-to-end validated quote submission, spam protection & email/DB error handling |
| **Step 6: SEO, Performance Audit & Vercel Prep** | Per-page metadata, Open Graph + Twitter cards, `sitemap.ts`, `robots.ts`, `ProfessionalService` JSON-LD, `next/image` & `next/dynamic` below-the-fold optimization, Vercel Analytics, `tsc --noEmit` + `npm run build` | Zero build/lint/type errors, Lighthouse 95+ readiness, final Vercel & placeholder checklist |

---

## 5. Acceptance Checklist (Full Product Completion Criteria)

- [ ] `BRAND_NAME` defined once in `src/config/site.ts` and referenced across Navbar, Hero, JSON-LD, and Footer
- [ ] Bespoke Obsidian Carbon (`#060709`) + Signal Emerald (`#10B981`) theme with WCAG AA/AAA contrast (no generic dark/light toggle)
- [ ] Single consistent accent color + WCAG AA contrast in both themes
- [ ] `prefers-reduced-motion` disables/simplifies Framer Motion animations cleanly
- [ ] Testimonials component exists in code and is hidden by default (`NEXT_PUBLIC_SHOW_TESTIMONIALS=false`)
- [ ] `/api/contact` validates input, catches honeypot bots, enforces rate limit, saves to MongoDB, and sends email notification
- [ ] All project Live Demo / GitHub URLs and assets marked clearly as placeholders for replacement
- [ ] Production build (`npm run build`) and type-check (`tsc --noEmit`) pass with zero errors
