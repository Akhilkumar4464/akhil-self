"use client";

import { Accordion } from "@heroui/react";
import { ArrowUpRight, HelpCircle, MessageCircle } from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/config/site";

/**
 * Accessible FAQ section powered by HeroUI v3 Accordion.
 */
export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[var(--border)] bg-[var(--surface)]/50"
    >
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="space-y-3 text-left sm:text-center">
          <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Frequently Asked Questions
          </span>
          <h2
            id="faq-heading"
            className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
          >
            Common Questions Before Starting
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--muted)]">
            Straightforward answers on timelines, payment milestones, revisions,
            and hosting ownership.
          </p>
        </InView>

        <InView delay={0.08} className="mt-10">
          <Accordion
            variant="surface"
            allowsMultipleExpanded
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1 sm:px-4"
          >
            {siteConfig.faqs.map((faq) => (
              <Accordion.Item
                key={faq.id}
                id={faq.id}
                className="border-b border-[var(--border)] last:border-b-0"
              >
                <Accordion.Heading>
                  <Accordion.Trigger className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-[var(--fg)] transition-colors hover:text-[var(--accent-bright)]">
                    <span>{faq.question}</span>
                    <Accordion.Indicator className="shrink-0 text-[var(--accent-bright)]" />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body className="pb-4 text-sm leading-relaxed text-[var(--muted)]">
                    {faq.answer}
                  </Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </InView>

        <InView
          delay={0.12}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div>
            <p className="font-display text-base font-semibold text-[var(--fg)]">
              Still have a question about your website or timeline?
            </p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Send a quick WhatsApp message or submit the quote form below.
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
