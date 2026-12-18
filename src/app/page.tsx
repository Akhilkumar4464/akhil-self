import dynamic from "next/dynamic";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";

// Lazy-load heavy interactive client sections below the fold to minimize initial JS
const FAQ = dynamic(() =>
  import("@/components/sections/FAQ").then((mod) => mod.FAQ)
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((mod) => mod.Contact)
);
const FloatingWhatsApp = dynamic(() =>
  import("@/components/layout/FloatingWhatsApp").then(
    (mod) => mod.FloatingWhatsApp
  )
);

/**
 * Full studio landing page assembling all 13 sections with below-the-fold
 * dynamic chunking for optimal mobile Lighthouse Performance.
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
        <TechStack />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
