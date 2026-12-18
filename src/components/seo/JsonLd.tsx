import { siteConfig } from "@/config/site";

/**
 * Emits ProfessionalService / LocalBusiness JSON-LD structured data
 * covering Neemrana, Rajasthan, Delhi NCR, Jaipur, and remote global clients.
 */
export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    description: `${siteConfig.tagline}. Web development in Neemrana, Rajasthan, Delhi NCR, Jaipur, and remote worldwide.`,
    url: siteConfig.siteUrl,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    priceRange: "₹10,000 - ₹40,000+",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Neemrana" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Place", name: "Delhi NCR" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "Place", name: "Worldwide" },
    ],
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.portfolio,
    ],
    makesOffer: siteConfig.services.map((service) => ({
      "@type": "Offer",
      name: service.title,
      description: service.description,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
