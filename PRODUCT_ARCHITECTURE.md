# Product Architecture — Akhil Sharma Studio Website

This document defines the technical architecture for the freelance web development studio website so that every implementation decision supports **Lighthouse 95+ mobile scores**, **clean maintainability**, **spam-resistant lead capture**, and **local + global SEO**.

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    Visitor["Visitor (Mobile / Desktop)"] --> Edge["Vercel Edge Network & CDN"]
    Edge --> App["Next.js App Router (RSC + Client Islands)"]
    App --> Analytics["Vercel Analytics"]
    Visitor -->|"Submit Quote Form"| API["POST /api/contact"]
    API -->|"1. Honeypot & IP Rate Limit"| Guard["Anti-Spam & Zod Validation"]
    Guard -->|"2. Persist Lead"| Mongo["MongoDB Atlas (Mongoose)"]
    Guard -->|"3. Notify Owner"| Mailer["Resend / Nodemailer"]
    Visitor -->|"Click WhatsApp CTA"| WA["wa.me/917014386107"]
```

### Architectural Principles
1. **Server-First Rendering (RSC by Default)**: Keep `src/app/page.tsx` and static content sections as Server Components. Only interactive leaves (navbar mobile drawer, theme toggle, Framer Motion wrappers, FAQ accordion, contact form) use `"use client"`.
2. **Centralized Brand & Content Config**: `src/config/site.ts` holds `BRAND_NAME`, contact channels, navigation items, service tiers, case studies, pricing packages, bio, and FAQs. Zero hardcoded brand strings scattered across JSX.
3. **Progressive & Lazy Below-the-Fold Hydration**: Above-the-fold Hero + Navbar load immediately with minimal JS; heavy interactive sections below the fold (e.g., Contact form, FAQ, Tech Stack grid) can be code-split via `next/dynamic` while keeping semantic HTML SSR-rendered for SEO.
4. **Zero Fake Metrics / Zero Fake Social Proof**: Testimonials exist in the codebase behind `SHOW_TESTIMONIALS = false` (`NEXT_PUBLIC_SHOW_TESTIMONIALS`) and are not rendered to production visitors until real reviews are added.

---

## 2. Folder & Module Architecture

```text
src/
├── app/
│   ├── layout.tsx               # Root layout: next/font, dark-default ThemeProvider, JSON-LD, Analytics
│   ├── page.tsx                 # Main landing page assembling sections 1–13
│   ├── globals.css              # Tailwind directives, CSS custom properties (surface/accent tokens)
│   ├── sitemap.ts               # Generates /sitemap.xml with canonical URL
│   ├── robots.ts                # Generates /robots.txt allowing indexing & pointing to sitemap
│   └── api/
│       └── contact/
│           └── route.ts         # POST handler: rate limit -> honeypot -> Zod -> MongoDB -> email
├── config/
│   └── site.ts                  # Single source of truth: BRAND_NAME, services, caseStudies, packages, faqs
├── lib/
│   ├── mongodb.ts               # Global cached Mongoose connection (prevents connection exhaustion in serverless)
│   ├── mailer.ts                # Unified sendEnquiryEmail() supporting Resend API or Nodemailer SMTP
│   ├── rate-limit.ts            # Sliding-window IP rate limiter (e.g., 5 requests / 15 min per IP)
│   └── validations/
│       └── contact.ts           # Zod schema shared by React form & API route
├── models/
│   └── Enquiry.ts               # Mongoose model: name, phone, email, businessType, budgetRange, details, metadata
└── components/
    ├── ui/                      # Registry / copy-paste primitives (Cult UI, Motion Primitives, Eldora UI, 21st.dev)
    ├── layout/
    │   ├── Navbar.tsx           # Sticky header, logo, section links, ThemeToggle, Quote CTA, mobile menu
    │   ├── Footer.tsx           # Quick links, social links, location, dynamic copyright with BRAND_NAME
    │   ├── ThemeProvider.tsx    # Dark-default theme state + HeroUIProvider synced with localStorage & <html> class
    │   ├── ThemeToggle.tsx      # Accessible sun/moon toggle with aria-label
    │   └── FloatingWhatsApp.tsx # Fixed bottom-right WhatsApp button (wa.me/917014386107)
    ├── motion/
    │   ├── MotionConfigProvider.tsx # Wraps app with <MotionConfig reducedMotion="user">
    │   ├── Reveal.tsx           # Motion Primitives / Framer Motion viewport reveal (viewport={{ once: true }})
    │   ├── StaggerGroup.tsx     # Staggered children container for service/case-study cards
    │   ├── MagneticButton.tsx   # Eldora UI / Motion Primitives pointer-follow CTA (disabled on touch/reduced-motion)
    │   └── AnimatedCounter.tsx  # Motion Primitives numeric count-up (e.g., Lighthouse 54 -> 85)
    └── sections/
        ├── Hero.tsx
        ├── Services.tsx
        ├── WhyWorkWithMe.tsx
        ├── FeaturedWork.tsx
        ├── Process.tsx
        ├── Pricing.tsx
        ├── TechStack.tsx
        ├── About.tsx
        ├── Testimonials.tsx     # Gated by siteConfig.features.showTestimonials === true
        ├── FAQ.tsx
        └── Contact.tsx
```

---

## 3. Data & API Architecture (`/api/contact`)

### Mongoose Model (`src/models/Enquiry.ts`)
| Field | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `name` | `String` | Required, trimmed, 2–80 chars | Client full name |
| `phone` | `String` | Required, trimmed, 7–20 chars | Phone / WhatsApp number |
| `email` | `String` | Required, lowercase, valid email | Client reply address |
| `businessType` | `String` | Enum / Required | Clinic, Gym, Coaching Center, Real Estate, Restaurant/Cafe, Local E-commerce, Startup/SaaS, Other |
| `budgetRange` | `String` | Enum / Required | `< ₹15,000`, `₹15,000 – ₹30,000`, `₹30,000 – ₹50,000`, `₹50,000+`, `Monthly Maintenance` |
| `details` | `String` | Required, 10–2000 chars | Project goals, timeline, notes |
| `sourceIpHash` | `String` | Optional, SHA-256 hashed IP | Abuse auditing without raw PII IP storage |
| `status` | `String` | Default `"new"` | `"new" \| "contacted" \| "archived"` |
| `createdAt` / `updatedAt` | `Date` | `timestamps: true` | Auto-managed by Mongoose |

### Request Lifecycle (`POST /api/contact`)
1. **Parse & Content-Type Check**: Reject non-JSON payloads (`400`).
2. **Honeypot Check**: Hidden field `website` (or `companyUrl`) must be empty. If populated, return a silent `200 OK` fake-success to waste bot cycles without hitting DB or sending emails.
3. **Rate Limiting**: Enforce IP-based limit (e.g., max 5 submissions per 15 minutes; return `429 Too Many Requests` with `Retry-After`). Note: in serverless, use in-memory LRU as baseline with optional Upstash Redis upgrade path if traffic scales.
4. **Schema Validation (Zod)**: Validate & sanitize all fields; return structured field-level errors (`422` / `400`).
5. **Persist to MongoDB**: Connect via cached `connectToDatabase()` (`global.mongoose` singleton) and create `Enquiry` document.
6. **Send Owner Notification**: Trigger `sendEnquiryEmail()` via Resend (or Nodemailer). Log email errors cleanly without failing lead persistence if DB write already succeeded (or return clear warning telemetry).
7. **Response**: Return `201 Created` with `{ success: true, message: "Thanks! Your quote request has been received." }`.

---

## 4. Design System & Motion Architecture

### Color & Surface Tokens
- **Default Theme**: Dark mode (`<html class="dark">` by default, toggleable to light mode with zero flash via inline init script or `next-themes`).
- **Neutral Base**: Slate / Zinc scale (`#09090B` background, `#111115` elevated cards, `#FAFAFA` primary text in dark mode; `#FFFFFF` / `#F8FAFC` surfaces with `#0F172A` text in light mode).
- **Single Accent Color**: Indigo (`#6366F1` / `indigo-500` in dark mode, `#4F46E5` / `indigo-600` in light mode for WCAG AA contrast). Used consistently for primary CTAs, active nav highlights, focus rings, and subtle radial glow accents.
- **Surfaces**: Rounded cards (`rounded-2xl`), hairline borders (`border-white/10` dark / `border-slate-200` light), soft shadows, and restrained glassmorphism on the sticky navbar (`backdrop-blur-md`).

### Typography (`next/font`)
- **Display / Headings**: `Plus Jakarta Sans` or `Space Grotesk` (`variable: "--font-display"`)
- **Body / UI**: `Inter` or `Geist` (`variable: "--font-sans"`)
- Loaded via `next/font/google` (or `geist/font`) with `display: "swap"` to eliminate FOIT/CLS.

### UI & Motion Library Integration Strategy
To achieve a modern, high-craft UI without bloating the mobile JS bundle or breaking style consistency, libraries are divided by responsibility:

| Library | Integration Method | Role in Architecture |
| --- | --- | --- |
| **Eldora UI** | Copy-paste / `shadcn` CLI (`src/components/ui/`) | Marketing & portfolio visuals: Hero ambient glow/grid backgrounds, magnetic/shimmer CTAs, bold visual accents |
| **Motion Primitives** | Copy-paste / `shadcn` CLI (`src/components/ui/`) | Minimal, Apple-like micro-interactions: `AnimatedNumber` (Lighthouse `54 → 85`), smooth text/disclosure transitions, staggered reveals |
| **Cult UI** | Copy-paste / `shadcn` CLI (`src/components/ui/`) | Sleek interactive cards & AI/SaaS aesthetic: interactive case-study cards (`GetYourDestination`, `DataVision-AI`, `SkillBridge`) & tech grid |
| **HeroUI** | Modular npm (`@heroui/react` / tree-shaken component imports) | Accessible structured UI patterns: FAQ `Accordion`, Contact `Input` / `Select` / `Textarea`, `Chip` badges, `Drawer` / `Navbar` primitives |
| **21st.dev** | `shadcn` CLI registry (`src/components/ui/`) | Selective registry picks for high-converting pricing comparison cards, process timeline stepper, and trust strip patterns |

**Architectural Guardrails for Multi-Library Consistency:**
- **Single Design Token Layer**: All copied primitives (`Cult UI`, `Motion Primitives`, `Eldora UI`, `21st.dev`) and HeroUI theme tokens are mapped to the same Tailwind CSS variables (neutral slate/zinc surfaces + single Indigo accent `#6366F1` / `#4F46E5`) so components never look mismatched.
- **Bundle Discipline (Lighthouse 95+)**: Copy-paste components contain zero extra runtime dependencies beyond Framer Motion and Tailwind. HeroUI components are imported modularly inside `"use client"` leaf islands (e.g., FAQ and Contact form) or lazy-loaded below the fold with `next/dynamic`.
- **Accessibility & Motion Safety**: Every animated primitive must inherit `<MotionConfig reducedMotion="user">` and preserve keyboard focus rings (`focus-visible`).

### Framer Motion Guidelines
- Global `<MotionConfig reducedMotion="user">` wraps the entire app.
- Allowed animations:
  - GPU-composited `transform` and `opacity` transitions only (prevents layout thrashing and preserves Lighthouse Performance).
  - Subtle hero ambient gradient glow, smooth scroll-reveal (`viewport={{ once: true, amount: 0.2 }}`), subtle parallax accents, magnetic primary CTAs on pointer devices, animated Lighthouse counters (`54 → 85`), and staggered grid entrances.
- Disallowed animations: heavy bouncing, continuous spinning, or blocking splash screens.

---

## 5. SEO, Local SEO & Structured Data Architecture

### Metadata & Discovery
- **Per-Page Metadata** in `layout.tsx` / `page.tsx`: Title template, compelling local + remote description, canonical URL (`metadataBase`), Open Graph (`1200x630`), and Twitter summary-large-image cards.
- **`src/app/sitemap.ts`**: Outputs canonical homepage URL with `lastModified` and `priority: 1.0`.
- **`src/app/robots.ts`**: Allows all user agents (`Allow: /`), disallows `/api/`, and references `/sitemap.xml`.

### JSON-LD Structured Data (`<script type="application/ld+json">`)
Embedded in `layout.tsx` using `ProfessionalService` (subtype of `LocalBusiness`):
- `name`: `BRAND_NAME` (`Akhil Sharma`)
- `description`: Tagline + services summary
- `url`, `telephone`: `+91 7014386107`, `email`: `akhilsharma774230@gmail.com`
- `address`: `Neemrana, Rajasthan, India`
- `areaServed`: `["Neemrana", "Rajasthan", "Delhi NCR", "Jaipur", "Worldwide"]`
- `sameAs`: GitHub, LinkedIn, existing Vercel portfolio
- `priceRange`: `₹10,000 - ₹40,000+`

---

## 6. Performance & Accessibility Budgets

| Metric | Target | Architectural Enforcer |
| --- | --- | --- |
| **Lighthouse Performance (Mobile)** | **95+** | RSC-first architecture, `next/image` with explicit sizes, `next/font`, zero heavy 3rd-party JS, GPU-only motion |
| **Lighthouse Accessibility** | **95+** | Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), one `<h1>`, keyboard-accessible accordion & mobile menu, `focus-visible` outlines, WCAG AA contrast |
| **Lighthouse Best Practices** | **95+** | HTTPS, CSP-friendly JSON-LD, no console errors, validated external links (`rel="noopener noreferrer"`) |
| **Lighthouse SEO** | **95+** | Meta tags, `robots.txt`, `sitemap.xml`, descriptive anchor text, alt attributes on all images |
| **Responsive Range** | `360px – 1440px+` | Mobile-first Tailwind grid, `overflow-x-hidden` safe layout, `44px` minimum touch targets |
