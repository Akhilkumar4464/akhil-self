import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/config/site";

/**
 * Step 4 build: Navbar, Hero, Services, Why Work With Me, Featured Work,
 * Process, Pricing, Footer, and Floating WhatsApp.
 * Tech Stack, About, hidden Testimonials, FAQ, and Contact + API mount in Step 5.
 */
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Services />
        <WhyWorkWithMe />
        <FeaturedWork />
        <Process />
        <Pricing />

        {/* Temporary anchor targets for Step 5 */}
        <section
          id="about"
          className="mx-auto max-w-6xl border-b border-[var(--border)] px-4 py-12 sm:px-6"
        >
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
            Coming in Step 5
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Tech Stack grid, About bio, hidden Testimonials component, FAQ
            accordion, and the MongoDB + Email Contact Form will mount here
            next.
          </p>
        </section>

        <section
          id="contact"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-12 sm:px-6"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--fg)]">
              Ready to discuss your website or web app?
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Direct WhatsApp response from {siteConfig.brandName} while the
              full quote form is added in Step 5.
            </p>
          </div>
          <MagneticButton href={siteConfig.contact.whatsappUrl}>
            Chat on WhatsApp
          </MagneticButton>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
