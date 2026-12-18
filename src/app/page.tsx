import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";

/**
 * Full studio landing page assembling all 13 sections.
 * Testimonials ships hidden until NEXT_PUBLIC_SHOW_TESTIMONIALS=true.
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
