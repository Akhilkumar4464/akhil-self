"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GitBranch } from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-grid";
import { siteConfig } from "@/config/site";

/**
 * 4-step Process timeline inspired by 21st.dev stepper patterns
 * and Motion Primitives scroll-linked connector animation.
 */
export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[var(--border)] bg-[var(--surface)]/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              How We Work
            </span>
            <h2
              id="process-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
            >
              From Discovery Call to Launch in 4 Clear Steps
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            No guesswork, no hidden fees. You review progress on live preview
            links before final handover.
          </p>
        </InView>

        <div className="relative mt-12">
          {/* Desktop horizontal animated connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-[var(--border)] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-bright)] to-[var(--accent)]/40"
            />
          </div>

          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.processSteps.map((item) => (
              <StaggerItem key={item.step} className="h-full">
                <SpotlightCard className="flex h-full flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent)]/50 bg-[var(--bg)] text-sm font-bold text-[var(--accent-bright)] shadow-[0_0_20px_rgba(16,185,129,0.12)]">
                        {item.step}
                      </span>
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                        Step {item.step}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t border-[var(--border)] pt-3.5 text-xs font-medium text-[var(--accent-bright)]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.deliverable}</span>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Section Closing CTA */}
        <InView
          delay={0.1}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div>
            <p className="font-display text-base font-semibold text-[var(--fg)]">
              Ready for Step 01? Let&apos;s plan your project scope.
            </p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Book a free 15-minute discovery call or request a written INR
              quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#contact">
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={siteConfig.contact.bookCallUrl}
              variant="secondary"
              shimmer={false}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a free 15-min call
            </MagneticButton>
          </div>
        </InView>
      </div>
    </section>
  );
}
