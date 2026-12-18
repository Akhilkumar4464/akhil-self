import { Quote } from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { siteConfig } from "@/config/site";

/**
 * Testimonials component shipped HIDDEN by default.
 * Controlled strictly by siteConfig.features.showTestimonials
 * (NEXT_PUBLIC_SHOW_TESTIMONIALS === "true"). Never publish placeholder reviews.
 */
export function Testimonials() {
  if (!siteConfig.features.showTestimonials) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-[var(--border)] bg-[var(--surface)]/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="space-y-3">
          <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
            <Quote className="h-3.5 w-3.5" aria-hidden="true" />
            Client Feedback
          </span>
          <h2
            id="testimonials-heading"
            className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
          >
            What Clients Say
          </h2>
        </InView>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.testimonialsPlaceholder.map((item) => (
            <SpotlightCard key={item.id} className="space-y-4">
              <p className="text-sm leading-relaxed text-[var(--fg)]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="border-t border-[var(--border)] pt-3 text-xs">
                <p className="font-semibold text-[var(--fg)]">{item.author}</p>
                <p className="text-[var(--muted)]">
                  {item.role} · {item.business}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
