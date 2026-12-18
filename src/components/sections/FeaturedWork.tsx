import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  MessageCircle,
} from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-grid";
import { siteConfig } from "@/config/site";

/**
 * Featured Work section showcasing 3 Problem -> Solution -> Result case studies
 * with Cult UI interactive spotlight cards and clear Live/GitHub URL placeholders.
 */
export function FeaturedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Featured Work
            </span>
            <h2
              id="work-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
            >
              Real Projects Built for Speed, Reliability &amp; Results
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Every build follows a clear engineering arc: identify the bottleneck,
            ship a clean architecture, and verify with real Lighthouse metrics.
          </p>
        </InView>

        <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteConfig.caseStudies.map((project, index) => (
            <StaggerItem key={project.id} className="h-full">
              <SpotlightCard
                highlighted={index === 1}
                className="flex h-full flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  {/* Top row: project index + verified Lighthouse badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
                    <span className="font-mono-tech text-xs text-[var(--muted)]">
                      CASE 0{index + 1}
                    </span>
                    <span className="font-mono-tech rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-bright)]">
                      {project.metricsBadge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[var(--fg)]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Preview Image via next/image */}
                  <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={640}
                      height={360}
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  {/* Problem -> Solution -> Result */}
                  <dl className="space-y-3 text-sm leading-relaxed">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 p-3">
                      <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                        Problem
                      </dt>
                      <dd className="mt-1 text-[var(--fg)]/90">
                        {project.problem}
                      </dd>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 p-3">
                      <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                        Solution
                      </dt>
                      <dd className="mt-1 text-[var(--fg)]/90">
                        {project.solution}
                      </dd>
                    </div>

                    <div className="rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-soft)]/50 p-3">
                      <dt className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-bright)]">
                        Result
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--fg)]">
                        {project.result}
                      </dd>
                    </div>
                  </dl>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action buttons (Live Demo + GitHub with placeholder marker) */}
                <div className="space-y-2.5 border-t border-[var(--border)] pt-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-bright)]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  </div>

                  {project.isPlaceholderUrls && (
                    <p className="font-mono-tech flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
                      <FolderGit2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      Placeholder URLs — update in src/config/site.ts
                    </p>
                  )}
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Section Closing CTA */}
        <InView
          delay={0.1}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div>
            <p className="font-display text-base font-semibold text-[var(--fg)]">
              Want a fast, conversion-focused build like these for your
              business?
            </p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Let&apos;s map out your website or web app with clear milestones.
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
