import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  MapPin,
  MessageCircle,
  UserCheck,
} from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { siteConfig } from "@/config/site";

/**
 * Honest, grounded About section highlighting B.Tech CSE foundation
 * and 4 real internship experiences.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr] lg:items-start">
          <InView className="space-y-6">
            <div className="space-y-3">
              <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                About {siteConfig.brandName}
              </span>
              <h2
                id="about-heading"
                className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
              >
                {siteConfig.about.heading}
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {siteConfig.about.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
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

          <InView delay={0.1}>
            <SpotlightCard highlighted className="space-y-6">
              <div className="flex items-start gap-3 border-b border-[var(--border)] pb-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[var(--fg)]">
                    B.Tech CSE Student &amp; Full-Stack Developer
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                    {siteConfig.location.display}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Briefcase
                    className="h-4 w-4 text-[var(--accent-bright)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                    Hands-On Experience Across 4 Teams
                  </h3>
                </div>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {siteConfig.about.internships.map((org) => (
                    <li
                      key={org}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-3 text-sm font-medium text-[var(--fg)]"
                    >
                      {org}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--muted)]">
                Available for web development in Neemrana, Rajasthan, Delhi NCR,
                Jaipur, and remote projects worldwide.
              </p>
            </SpotlightCard>
          </InView>
        </div>
      </div>
    </section>
  );
}
