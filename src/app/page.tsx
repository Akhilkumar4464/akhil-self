import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/config/site";

/**
 * Step 3 build: Navbar, Hero, Services, Why Work With Me, Footer, and Floating WhatsApp.
 * Featured Work, Process, Pricing, Tech Stack, About, FAQ, and Contact mount in Steps 4–5.
 */
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Services />
        <WhyWorkWithMe />

        {/* Temporary anchor targets for Steps 4–5 */}
        <section
          id="work"
          className="mx-auto max-w-6xl border-b border-[var(--border)] px-4 py-12 sm:px-6"
        >
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
            Coming in Steps 4–5
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Featured Work (3 case studies), Process, Pricing, Tech Stack, About,
            FAQ, and the MongoDB + Email Quote Form will mount here next.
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
