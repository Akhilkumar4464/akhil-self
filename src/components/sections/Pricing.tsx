import { ArrowUpRight, BadgeIndianRupee, Check, MessageCircle } from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-grid";
import { siteConfig } from "@/config/site";

/**
 * Pricing Packages section (Starter / Business / Custom) using 21st.dev
 * comparison layout + Eldora UI highlighted tier accent.
 */
export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
              <BadgeIndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
              Pricing Packages
            </span>
            <h2
              id="pricing-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
            >
              Clear Packages for Every Stage of Growth
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Every project receives a fixed-price proposal after a quick
            discovery chat. Monthly maintenance plans are available from
            ₹3,000/month.
          </p>
        </InView>

        <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteConfig.pricingPackages.map((tier) => {
            const isHighlighted = "highlighted" in tier && Boolean(tier.highlighted);
            return (
              <StaggerItem key={tier.id} className="h-full">
                <SpotlightCard
                  highlighted={isHighlighted}
                  className="flex h-full flex-col justify-between gap-7"
                >
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                          {tier.name}
                        </h3>
                        {isHighlighted && (
                          <span className="font-mono-tech rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-bright)]">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <p className="font-display text-2xl font-bold tracking-tight text-[var(--accent-bright)] sm:text-3xl">
                        {tier.price}
                      </p>

                      <p className="text-sm leading-relaxed text-[var(--muted)]">
                        {tier.subtitle}
                      </p>
                    </div>

                    <div className="border-t border-[var(--border)] pt-5">
                      <p className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                        What&apos;s Included
                      </p>
                      <ul className="space-y-2.5 text-sm text-[var(--muted)]">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      href="#contact"
                      variant={isHighlighted ? "primary" : "secondary"}
                      shimmer={isHighlighted}
                      className="w-full"
                    >
                      {tier.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Section Closing CTA */}
        <InView
          delay={0.1}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div>
            <p className="font-display text-base font-semibold text-[var(--fg)]">
              Need a custom feature set or ongoing monthly care?
            </p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Tell me what you want to build and get a tailored quote with zero
              obligation.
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
