import { ArrowUpRight, Terminal } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TextEffect } from "@/components/ui/text-effect";
import { siteConfig } from "@/config/site";

/**
 * Step 1 foundation shell verifying the bespoke Obsidian Carbon & Signal Emerald
 * studio theme, centralized BRAND_NAME config, and animation primitives.
 * Sections 1–13 will be assembled incrementally in Steps 2–6.
 */
export default function HomePage() {
  return (
    <AuroraBackground className="min-h-screen">
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-14 sm:py-20">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold tracking-tight">
                {siteConfig.brandName}
              </p>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                {siteConfig.role}
              </p>
            </div>
          </div>

          <span className="font-mono-tech inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)]">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent-bright)]"
              aria-hidden="true"
            />
            NEEMRANA, IN · REMOTE WORLDWIDE
          </span>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
          <div className="space-y-6">
            <span className="font-mono-tech inline-flex items-center rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-bright)]">
              {siteConfig.hero.badge}
            </span>

            <TextEffect
              as="h1"
              className="font-display text-3xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-[3.25rem]"
            >
              {siteConfig.hero.headline}
            </TextEffect>

            <p className="max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {siteConfig.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton href={siteConfig.contact.whatsappUrl}>
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                href={siteConfig.links.portfolio}
                variant="secondary"
                shimmer={false}
                target="_blank"
                rel="noopener noreferrer"
              >
                Existing Portfolio
              </MagneticButton>
            </div>
          </div>

          <InView>
            <SpotlightCard highlighted>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-bright)]">
                    Verified Benchmark
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                    STEP 01 / 06
                  </span>
                </div>

                <div>
                  <p className="font-display text-3xl font-bold tracking-tight">
                    <span className="text-[var(--muted)] line-through decoration-[var(--muted)]/60">
                      54
                    </span>{" "}
                    <span className="text-[var(--muted)]">→</span>{" "}
                    <span className="text-[var(--accent-bright)]">
                      <AnimatedNumber from={54} value={85} />
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Mobile Lighthouse performance improvement on a live app.
                  </p>
                </div>

                <p className="font-mono-tech border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                  {siteConfig.hero.trustStrip}
                </p>
              </div>
            </SpotlightCard>
          </InView>
        </section>
      </main>
    </AuroraBackground>
  );
}
