"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  LifeBuoy,
  MessageSquareText,
  SearchCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-grid";
import { siteConfig } from "@/config/site";

const pillarIcons = [
  <Zap key="zap" className="h-4 w-4" aria-hidden="true" />,
  <SearchCheck key="seo" className="h-4 w-4" aria-hidden="true" />,
  <Smartphone key="mobile" className="h-4 w-4" aria-hidden="true" />,
  <MessageSquareText key="comm" className="h-4 w-4" aria-hidden="true" />,
  <LifeBuoy key="support" className="h-4 w-4" aria-hidden="true" />,
];

/**
 * Why Work With Me section featuring verified mobile Lighthouse speed proof
 * (54 -> 85) and 5 engineering/business pillars.
 */
export function WhyWorkWithMe() {
  const { highlightMetric, pillars } = siteConfig.whyWorkWithMe;

  return (
    <section
      id="why-me"
      aria-labelledby="why-me-heading"
      className="border-b border-[var(--border)] bg-[var(--surface)]/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.25fr] lg:items-start">
          {/* Left Sticky-style Proof Card */}
          <InView className="space-y-6 lg:sticky lg:top-24">
            <div className="space-y-3">
              <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Why Work With Me
              </span>
              <h2
                id="why-me-heading"
                className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
              >
                Engineered for Speed, Clarity &amp; Real Enquiries
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                Slow, cluttered websites cost local businesses customers before
                the page even loads. Whether you run a clinic in Neemrana, a
                gym in Jaipur, or a startup in Delhi NCR, every build is tuned
                for mobile speed and clear conversion paths.
              </p>
            </div>

            <SpotlightCard highlighted className="space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-bright)]">
                  Live Performance Proof
                </span>
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  GetYourDestination
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-[var(--muted)] line-through decoration-[var(--muted)]/60 sm:text-4xl">
                  {highlightMetric.before}
                </span>
                <span className="font-mono-tech text-lg text-[var(--muted)]">
                  →
                </span>
                <span className="font-display text-4xl font-bold text-[var(--accent-bright)] sm:text-5xl">
                  <AnimatedNumber
                    from={highlightMetric.before}
                    value={highlightMetric.after}
                  />
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
                  / 100 Mobile
                </span>
              </div>

              {/* Animated progress visual */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono-tech text-[11px] text-[var(--muted)]">
                  <span>Before: {highlightMetric.before}</span>
                  <span className="text-[var(--accent-bright)]">
                    After: {highlightMetric.after} (+
                    {highlightMetric.after - highlightMetric.before} pts)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                  <motion.div
                    initial={{ scaleX: 0.54 }}
                    whileInView={{ scaleX: 0.85 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left" }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[var(--accent-hover)] to-[var(--accent-bright)]"
                  />
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[var(--muted)]">
                {highlightMetric.label} — achieved by trimming client bundles,
                optimizing assets, and tightening render paths.
              </p>

              <div className="pt-1">
                <MagneticButton href="#contact" className="w-full sm:w-auto">
                  Audit &amp; Improve My Site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </SpotlightCard>
          </InView>

          {/* Right 5 Pillars List */}
          <StaggerContainer className="space-y-4">
            {pillars.map((pillar, index) => (
              <StaggerItem key={pillar.title}>
                <SpotlightCard className="p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                      {pillarIcons[index] ?? pillarIcons[0]}
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-tech text-xs text-[var(--accent-bright)]">
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-base font-bold text-[var(--fg)] sm:text-lg">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}

            <StaggerItem>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-4">
                <p className="text-sm text-[var(--muted)]">
                  Want a fast, SEO-ready build for your business?
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-bright)] hover:underline"
                >
                  Get a Free Quote
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
