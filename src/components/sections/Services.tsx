import {
  ArrowUpRight,
  CalendarCheck,
  Database,
  Gauge,
  LayoutGrid,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-grid";
import { siteConfig, type ServiceItem } from "@/config/site";

const serviceIcons: Record<ServiceItem["icon"], React.ReactNode> = {
  layout: <LayoutGrid className="h-5 w-5" aria-hidden="true" />,
  gauge: <Gauge className="h-5 w-5" aria-hidden="true" />,
  calendar: <CalendarCheck className="h-5 w-5" aria-hidden="true" />,
  "shopping-bag": <ShoppingBag className="h-5 w-5" aria-hidden="true" />,
  database: <Database className="h-5 w-5" aria-hidden="true" />,
  shield: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
};

/**
 * Services section with 6 INR-priced offerings using Cult UI / 21st.dev
 * spotlight cards and Motion Primitives staggered entrances.
 */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
              <span className="h-px w-6 bg-[var(--accent)]" aria-hidden="true" />
              Services &amp; Starting Rates
            </span>
            <h2
              id="services-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
            >
              Focused Web Builds Engineered for Business Enquiries
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Transparent starting pricing in INR for businesses across Neemrana,
            Delhi NCR, Jaipur, and remote clients worldwide.
          </p>
        </InView>

        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => (
            <StaggerItem key={service.id} className="h-full">
              <SpotlightCard className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                      {serviceIcons[service.icon]}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[var(--fg)]">
                      {service.title}
                    </h3>
                    <p className="font-mono-tech mt-1 text-sm font-semibold text-[var(--accent-bright)]">
                      {service.startingPrice}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    {service.description}
                  </p>
                </div>

                <div className="border-t border-[var(--border)] pt-3.5">
                  <p className="text-xs text-[var(--muted)]">
                    <span className="font-medium text-[var(--fg)]">
                      Best for:{" "}
                    </span>
                    {service.idealFor}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <InView
          delay={0.1}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div>
            <p className="font-display text-base font-semibold text-[var(--fg)]">
              Not sure which package fits your business?
            </p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Share your goals and get a fixed-scope recommendation within 24
              hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#contact">
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={siteConfig.contact.whatsappUrl}
              variant="secondary"
              shimmer={false}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle
                className="h-4 w-4 text-[var(--accent-bright)]"
                aria-hidden="true"
              />
              Chat on WhatsApp
            </MagneticButton>
          </div>
        </InView>
      </div>
    </section>
  );
}
