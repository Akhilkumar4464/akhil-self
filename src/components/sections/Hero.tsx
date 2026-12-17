import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Gauge,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TextEffect } from "@/components/ui/text-effect";
import { siteConfig } from "@/config/site";

const verifiedBenchmarks = [
  {
    project: "GetYourDestination",
    metric: "Mobile Lighthouse",
    highlightFrom: 54,
    highlightTo: 85,
    suffix: "",
  },
  {
    project: "DataVision-AI",
    metric: "Desktop Lighthouse",
    staticValue: "93 / 100 / 100 / 100",
  },
  {
    project: "SkillBridge",
    metric: "Desktop Perf • Best Practices",
    staticValue: "99 Perf • 100 BP",
  },
] as const;

/**
 * Editorial Hero section powered by Eldora UI backdrop/magnetic CTA
 * and Motion Primitives text & counter animations.
 */
export function Hero() {
  return (
    <AuroraBackground className="border-b border-[var(--border)]">
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24"
      >
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent-bright)]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono-tech">{siteConfig.hero.badge}</span>
            </div>

            <TextEffect
              as="h1"
              id="hero-heading"
              className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-[3.35rem]"
            >
              {siteConfig.hero.headline}
            </TextEffect>

            <p className="max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton href="#contact">
                Get a Free Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton href="#work" variant="secondary" shimmer={false}>
                View My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--muted)] sm:text-sm">
              <span className="font-mono-tech inline-flex items-center gap-2 text-[var(--fg)]">
                <CheckCircle2
                  className="h-4 w-4 text-[var(--accent-bright)]"
                  aria-hidden="true"
                />
                {siteConfig.hero.trustStrip}
              </span>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-bright)] transition-colors hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <InView delay={0.12}>
            <SpotlightCard highlighted className="space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
                <div className="flex items-center gap-2">
                  <Gauge
                    className="h-4 w-4 text-[var(--accent-bright)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--fg)]">
                    Production Benchmarks
                  </span>
                </div>
                <span className="font-mono-tech rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-bright)]">
                  LIGHTHOUSE
                </span>
              </div>

              <div className="space-y-3">
                {verifiedBenchmarks.map((item) => (
                  <div
                    key={item.project}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)]/70 px-3.5 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--fg)]">
                        {item.project}
                      </p>
                      <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                        {item.metric}
                      </p>
                    </div>
                    <div className="font-mono-tech text-right text-sm font-semibold text-[var(--accent-bright)]">
                      {"highlightTo" in item ? (
                        <span>
                          <span className="text-[var(--muted)]">
                            {item.highlightFrom} →{" "}
                          </span>
                          <AnimatedNumber
                            from={item.highlightFrom}
                            value={item.highlightTo}
                            suffix={item.suffix}
                          />
                        </span>
                      ) : (
                        <span>{item.staticValue}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs">
                <span className="text-[var(--muted)]">
                  Serving clinics, gyms, startups &amp; local brands
                </span>
                <a
                  href="#contact"
                  className="font-semibold text-[var(--accent-bright)] hover:underline"
                >
                  Start a build →
                </a>
              </div>
            </SpotlightCard>
          </InView>
        </div>
      </section>
    </AuroraBackground>
  );
}
