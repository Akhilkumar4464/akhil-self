export const BRAND_NAME = "Akhil Sharma";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  startingPrice: string;
  description: string;
  idealFor: string;
  icon:
    | "layout"
    | "gauge"
    | "calendar"
    | "shopping-bag"
    | "database"
    | "shield";
}

export interface CaseStudyItem {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  result: string;
  metricsBadge: string;
  techStack: string[];
  // TODO: Replace placeholder preview graphics and URLs with live screenshots & deployment links.
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
  isPlaceholderUrls: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface TechItem {
  name: string;
  category: string;
  benefit: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  business: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917014386107";
const whatsappNumber = rawWhatsapp.replace(/\D/g, "");

export const siteConfig = {
  brandName: BRAND_NAME,
  tagline: "Fast, modern websites and web apps for growing businesses",
  role: "Frontend & Full-Stack Developer (React.js, Next.js, Node.js)",
  location: {
    city: "Neemrana",
    state: "Rajasthan",
    country: "India",
    display: "Neemrana, Rajasthan, India",
    serviceAreas: [
      "Neemrana",
      "Rajasthan",
      "Delhi NCR",
      "Jaipur",
      "Worldwide (Remote)",
    ],
  },
  contact: {
    phoneDisplay: "+91 7014386107",
    phoneHref: "tel:+917014386107",
    whatsappNumber,
    whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      "Hi Akhil, I'd like to discuss a website / web app project."
    )}`,
    email: "akhilsharma774230@gmail.com",
    emailHref: "mailto:akhilsharma774230@gmail.com",
    // TODO: Replace with your Cal.com or Calendly 15-min call link
    bookCallUrl:
      process.env.NEXT_PUBLIC_BOOK_CALL_URL ||
      "https://cal.com/your-handle/15min",
  },
  links: {
    github: "https://github.com/akhilkumar4464",
    linkedin: "https://linkedin.com/in/akhilkumar4464",
    portfolio: "https://next-portfolio-ten-blue.vercel.app",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://akhilsharma-studio.vercel.app",
  features: {
    // Ship hidden until real, verified client reviews exist (do not fabricate reviews)
    showTestimonials: process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS === "true",
  },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],
  hero: {
    badge: "Neemrana, Rajasthan • Delhi NCR, Jaipur & Remote Worldwide",
    headline: "Websites That Load Fast, Look Credible & Win More Enquiries.",
    subheadline:
      "Fast, modern websites and web apps for growing businesses — built with Next.js, TypeScript, and clean SEO foundations.",
    trustStrip: "3 live projects • 4 internships • Lighthouse 90+ builds",
  },
  services: [
    {
      id: "landing-business",
      title: "Landing Page / Business Website",
      startingPrice: "from ₹10,000",
      description:
        "High-converting single or multi-section site built to turn local and online visitors into direct WhatsApp and quote enquiries.",
      idealFor: "Clinics, gyms, coaching centers, restaurants & local services",
      icon: "layout",
    },
    {
      id: "redesign-speed",
      title: "Website Redesign + Speed Optimization",
      startingPrice: "from ₹15,000",
      description:
        "Modernize an outdated or sluggish site with mobile-first UI, Core Web Vitals optimization, and clean technical SEO.",
      idealFor: "Businesses losing mobile traffic due to slow load times",
      icon: "gauge",
    },
    {
      id: "booking-enquiry",
      title: "Booking / Enquiry System",
      startingPrice: "from ₹15,000",
      description:
        "Structured appointment or lead-capture flows with validation, database storage, and instant WhatsApp & email alerts.",
      idealFor: "Clinics, consultants, real estate agents & coaching institutes",
      icon: "calendar",
    },
    {
      id: "ecommerce",
      title: "E-Commerce Store",
      startingPrice: "from ₹30,000",
      description:
        "Fast product catalog, search & filters, smooth cart experience, and order management tailored for growing brands.",
      idealFor: "Local retail brands and D2C sellers going online",
      icon: "shopping-bag",
    },
    {
      id: "dashboard-saas",
      title: "Admin Dashboard / SaaS MVP",
      startingPrice: "from ₹40,000",
      description:
        "Full-stack React/Next.js web applications with role-based authentication, REST APIs, MongoDB, and AI integrations.",
      idealFor: "Startups launching an MVP or internal operations portal",
      icon: "database",
    },
    {
      id: "maintenance",
      title: "Monthly Maintenance & Support",
      startingPrice: "from ₹3,000/month",
      description:
        "Ongoing content updates, uptime & performance monitoring, dependency patches, and priority technical support.",
      idealFor: "Businesses wanting worry-free post-launch reliability",
      icon: "shield",
    },
  ] satisfies ServiceItem[],
  whyWorkWithMe: {
    highlightMetric: {
      before: 54,
      after: 85,
      label: "Mobile Lighthouse Score Improvement on a Live App",
    },
    pillars: [
      {
        title: "Real Speed Optimization",
        description:
          "I took a live full-stack app from 54 to 85 mobile Lighthouse performance — faster loads mean lower bounce rates and more enquiries.",
      },
      {
        title: "SEO-Ready From Day One",
        description:
          "Clean semantic HTML, per-page metadata, XML sitemaps, robots.txt, and LocalBusiness JSON-LD structured data built in.",
      },
      {
        title: "Mobile-First Engineering",
        description:
          "Crafted from 360px phones up to 1440px+ desktops so customers in Neemrana, Delhi NCR, Jaipur, and beyond get a frictionless experience.",
      },
      {
        title: "Clear, Direct Communication",
        description:
          "You work directly with the developer building your site — transparent timelines, plain-English updates, and zero agency handoff delays.",
      },
      {
        title: "Reliable Post-Launch Support",
        description:
          "Every build includes clean deployment on Vercel, handover guidance, and optional monthly care after launch.",
      },
    ],
  },
  caseStudies: [
    {
      id: "getyourdestination",
      title: "GetYourDestination",
      subtitle: "AI Interview-Prep Web Application",
      problem:
        "Candidates needed structured AI-guided interview practice, while the initial live build suffered from a 54 mobile Lighthouse score and heavy bundle weight.",
      solution:
        "Engineered a full-stack React, Node.js, and MongoDB platform integrated with Gemini API, then refactored asset loading and client bundles.",
      result:
        "Took the live application from 54 to 85 mobile Lighthouse score with smoother interactions on mid-range smartphones.",
      metricsBadge: "Mobile Lighthouse 54 → 85",
      techStack: ["React", "Node.js", "MongoDB", "Gemini API"],
      // TODO: Replace placeholder screenshot & URLs with live demo and GitHub repo URLs
      image: "/projects/getyourdestination.svg",
      imageAlt: "GetYourDestination AI interview-prep web application performance preview showing mobile Lighthouse 54 to 85",
      liveUrl: "https://example.com/getyourdestination-placeholder",
      githubUrl: "https://github.com/akhilkumar4464",
      isPlaceholderUrls: true,
    },
    {
      id: "datavision-ai",
      title: "DataVision-AI",
      subtitle: "AI Data Visualization Platform",
      problem:
        "Non-technical teams struggled to turn raw spreadsheets and documents into presentation-ready charts and reports quickly.",
      solution:
        "Built with Next.js 14, TypeScript, and OpenAI to ingest Excel, CSV, PDF, and DOCX files, generate 5 chart types, and export to PDF, DOCX, PNG, or SVG.",
      result:
        "Delivered crisp workflows backed by a 93/100/100/100 desktop Lighthouse audit across Performance, Accessibility, Best Practices, and SEO.",
      metricsBadge: "Desktop Lighthouse 93/100/100/100",
      techStack: ["Next.js 14", "TypeScript", "OpenAI"],
      // TODO: Replace placeholder screenshot & URLs with live demo and GitHub repo URLs
      image: "/projects/datavision-ai.svg",
      imageAlt: "DataVision-AI platform preview showing chart visualization and 93/100/100/100 desktop Lighthouse score",
      liveUrl: "https://example.com/datavision-ai-placeholder",
      githubUrl: "https://github.com/akhilkumar4464",
      isPlaceholderUrls: true,
    },
    {
      id: "skillbridge",
      title: "SkillBridge",
      subtitle: "Full-Stack Freelance Marketplace",
      problem:
        "Clients and freelancers needed a secure, role-separated platform for posting projects, managing proposals, and tracking engagements.",
      solution:
        "Architected with Next.js 16 and MongoDB featuring role-based JWT authentication, 7 structured REST API routes, and 4 Mongoose models.",
      result:
        "Achieved 99 Performance and 100 Best Practices on desktop Lighthouse while maintaining clean full-stack API separation.",
      metricsBadge: "Desktop Lighthouse 99 Perf • 100 Best Practices",
      techStack: ["Next.js 16", "MongoDB", "JWT Auth", "REST API"],
      // TODO: Replace placeholder screenshot & URLs with live demo and GitHub repo URLs
      image: "/projects/skillbridge.svg",
      imageAlt: "SkillBridge freelance marketplace preview showing 99 Performance and 100 Best Practices desktop Lighthouse scores",
      liveUrl: "https://example.com/skillbridge-placeholder",
      githubUrl: "https://github.com/akhilkumar4464",
      isPlaceholderUrls: true,
    },
  ] satisfies CaseStudyItem[],
  processSteps: [
    {
      step: "01",
      title: "Discovery Call",
      description:
        "A quick 15-minute call or WhatsApp chat to understand your business, target customers, and what success looks like.",
      deliverable: "Clear scope & goals",
    },
    {
      step: "02",
      title: "Design & Proposal",
      description:
        "You receive a clear wireframe direction, fixed INR quote, timeline, and milestone breakdown before any code starts.",
      deliverable: "Fixed quote & timeline",
    },
    {
      step: "03",
      title: "Build & Review",
      description:
        "I build your site with Next.js and share live staging links along the way so you can test on mobile and request refinements.",
      deliverable: "Live staging preview",
    },
    {
      step: "04",
      title: "Launch & Support",
      description:
        "Domain connection, Vercel deployment, Lighthouse & SEO verification, analytics setup, and post-launch support.",
      deliverable: "Live site + handover",
    },
  ] satisfies ProcessStep[],
  pricingPackages: [
    {
      id: "starter",
      name: "Starter",
      price: "from ₹10,000",
      subtitle: "Ideal for landing pages & local business presence",
      features: [
        "Mobile-first single-page website",
        "WhatsApp chat & enquiry CTA integration",
        "Dark / light ready modern UI",
        "On-page SEO metadata & sitemap",
        "Fast Vercel deployment & SSL",
      ],
      ctaLabel: "Request a quote",
    },
    {
      id: "business",
      name: "Business",
      price: "from ₹15,000",
      subtitle: "Best for growing businesses needing enquiries & speed",
      highlighted: true,
      features: [
        "Multi-section site or speed redesign",
        "Booking / quote form saved to MongoDB",
        "Instant email + WhatsApp lead flow",
        "Local SEO + JSON-LD structured data",
        "Analytics integration & Lighthouse tuning",
      ],
      ctaLabel: "Request a quote",
    },
    {
      id: "custom",
      name: "Custom",
      price: "from ₹30,000 – ₹40,000+",
      subtitle: "For e-commerce stores, dashboards & SaaS MVPs",
      features: [
        "Custom Next.js + Node.js / MongoDB architecture",
        "Role-based authentication & admin portal",
        "E-commerce catalog or AI API integration",
        "Custom REST APIs & third-party webhooks",
        "Priority launch support & documentation",
      ],
      ctaLabel: "Request a quote",
    },
  ] satisfies PricingTier[],
  techStack: [
    { name: "React", category: "Frontend", benefit: "Interactive UI" },
    { name: "Next.js", category: "Framework", benefit: "Speed & SEO" },
    { name: "TypeScript", category: "Language", benefit: "Type-safe reliability" },
    { name: "Node.js", category: "Backend", benefit: "Scalable APIs" },
    { name: "MongoDB", category: "Database", benefit: "Flexible data storage" },
    { name: "Tailwind CSS", category: "Styling", benefit: "Responsive design" },
    { name: "Vercel", category: "Hosting", benefit: "Global edge speed" },
    { name: "OpenAI / Gemini APIs", category: "AI", benefit: "Smart automation" },
  ] satisfies TechItem[],
  about: {
    heading: "Built With Engineering Discipline & Real Shipping Experience",
    bio: [
      "I'm Akhil Sharma, a B.Tech Computer Science & Engineering student and full-stack web developer based in Neemrana, Rajasthan, working with businesses across Delhi NCR, Jaipur, and remote clients worldwide.",
      "Across hands-on roles and internships at Codeunia, Zidio Development, SaiKet Systems, and Code-A-Nova, I've built production React, Next.js, Node.js, and MongoDB applications — focusing on fast mobile performance, clean code, and practical business outcomes.",
      "My goal is straightforward: give small businesses and growing startups the speed, polish, and lead-generation reliability usually reserved for expensive agencies, with direct communication from day one.",
    ],
    internships: [
      "Codeunia",
      "Zidio Development",
      "SaiKet Systems",
      "Code-A-Nova",
    ],
  },
  // Shipped HIDDEN by default via siteConfig.features.showTestimonials.
  // Replace only with real, verified client reviews before enabling.
  testimonialsPlaceholder: [
    {
      id: "placeholder-1",
      author: "[Placeholder Client Name]",
      role: "[Role / Title]",
      business: "[Business Name]",
      quote:
        "[Placeholder quote — keep NEXT_PUBLIC_SHOW_TESTIMONIALS=false until verified client feedback is collected.]",
    },
  ] satisfies TestimonialItem[],
  faqs: [
    {
      id: "timelines",
      question: "How long does it take to build a website?",
      answer:
        "A focused landing page or business website typically takes 5–10 days. Multi-page sites, booking systems, or speed redesigns take 2–3 weeks, while e-commerce stores and SaaS MVPs take 3–6 weeks depending on scope.",
    },
    {
      id: "payment",
      question: "What are your payment terms?",
      answer:
        "Projects usually follow a simple 50% upfront milestone to lock in your slot and begin design/development, with the remaining 50% due upon staging review approval before final domain launch and handover.",
    },
    {
      id: "revisions",
      question: "How many revisions are included?",
      answer:
        "Two structured revision rounds are included during the design and staging review phases so we can refine copy, layout, and interactions without scope surprises.",
    },
    {
      id: "hosting-domain",
      question: "Do you handle hosting and domain setup?",
      answer:
        "Yes. I help you register or connect your own domain (so you keep 100% ownership) and deploy on Vercel with automatic HTTPS, alongside MongoDB Atlas setup when your site needs a database.",
    },
    {
      id: "client-inputs",
      question: "What do you need from me to get started?",
      answer:
        "Just a brief overview of your business, your services/products, contact details, any existing logo or photos, and 1–2 websites whose style you like. If you don't have copy yet, I can help structure clear, benefit-focused text.",
    },
    {
      id: "post-launch",
      question: "What happens after the website launches?",
      answer:
        "Every build includes a post-launch check-in window to catch any edge-case issues after going live. For ongoing updates, content changes, and uptime/performance monitoring, optional monthly support starts from ₹3,000/month.",
    },
  ] satisfies FaqItem[],
  contactForm: {
    businessTypes: [
      "Clinic / Healthcare",
      "Gym / Fitness",
      "Coaching Center / Education",
      "Real Estate",
      "Restaurant / Cafe",
      "Local E-Commerce",
      "Startup / SaaS",
      "Other Business",
    ],
    budgetRanges: [
      "₹10,000 – ₹15,000",
      "₹15,000 – ₹30,000",
      "₹30,000 – ₹50,000",
      "₹50,000+",
      "Monthly Maintenance (₹3,000/mo)",
    ],
  },
} as const;
