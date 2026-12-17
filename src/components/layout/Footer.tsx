import {
  ArrowUpRight,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Studio footer with quick navigation, social links, local SEO service areas, and copyright.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[var(--fg)]">
                {siteConfig.brandName}
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              {siteConfig.tagline}. {siteConfig.role}.
            </p>

            <p className="inline-flex items-start gap-2 text-xs text-[var(--muted)]">
              <MapPin
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bright)]"
                aria-hidden="true"
              />
              <span>
                Web development in {siteConfig.location.city},{" "}
                {siteConfig.location.state} — serving Delhi NCR, Jaipur &amp;
                clients worldwide, remote.
              </span>
            </p>

            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-bright)] hover:underline"
              >
                Get a Free Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[var(--muted)] transition-colors hover:text-[var(--accent-bright)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-[var(--muted)] transition-colors hover:text-[var(--accent-bright)]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2 break-all text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent-bright)]" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Github className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Globe className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden="true" />
                  Previous Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="font-mono-tech">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
