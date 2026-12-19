"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input, TextArea } from "@heroui/react";
import { useSession } from "next-auth/react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { siteConfig } from "@/config/site";
import { contactSchema } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<
  Record<
    "name" | "phone" | "email" | "businessType" | "budgetRange" | "details",
    string
  >
>;

interface FormState {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  budgetRange: string;
  details: string;
  website: string; // honeypot
}

const initialFormState: FormState = {
  name: "",
  phone: "",
  email: "",
  businessType: siteConfig.contactForm.businessTypes[0],
  budgetRange: siteConfig.contactForm.budgetRanges[1],
  details: "",
  website: "",
};

const fieldClassName =
  "w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]/60 transition-colors focus:border-[var(--accent)] focus:outline-none";

/**
 * Contact & Quote Request section with HeroUI inputs, Zod validation,
 * honeypot spam protection, MongoDB + email API submission, and direct call/WhatsApp CTAs.
 */
export function Contact() {
  const { data: session } = useSession();
  const [form, setForm] = useState<FormState>(initialFormState);
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>(
    {}
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const displayName = touched.name
    ? form.name
    : form.name || session?.user?.name || "";
  const displayEmail = touched.email
    ? form.email
    : form.email || session?.user?.email || "";

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    if (key === "name" || key === "email") {
      setTouched((prev) => ({ ...prev, [key]: true }));
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const payload = {
      ...form,
      name: displayName,
      email: displayEmail,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.success) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "Something went wrong. Please message on WhatsApp for an instant reply."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thanks! Your quote request has been received. I'll reply within 24 hours."
      );
      setForm(initialFormState);
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your request. Please chat on WhatsApp directly."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="max-w-2xl space-y-3">
          <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Get a Free Quote
          </span>
          <h2
            id="contact-heading"
            className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
          >
            Tell Me About Your Project
          </h2>
          <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Share a few details below and receive a clear timeline and INR
            estimate within 24 hours — or start a quick chat on WhatsApp.
          </p>
        </InView>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.25fr] lg:items-start">
          {/* Quote Form (right column on desktop, first on mobile) */}
          <InView className="lg:order-2">
            <SpotlightCard highlighted>
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {session?.user && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-2 text-xs">
                    <span className="text-[var(--fg)]">
                      Signed in as{" "}
                      <strong className="text-[var(--accent-bright)]">
                        {session.user.email}
                      </strong>
                    </span>
                    <Link
                      href="/dashboard"
                      className="font-semibold text-[var(--accent-bright)] hover:underline"
                    >
                      View your quotes →
                    </Link>
                  </div>
                )}

                {/* Honeypot anti-spam field */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[var(--fg)]"
                    >
                      Your Name <span className="text-[var(--accent-bright)]">*</span>
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Rahul Verma"
                      value={displayName}
                      onChange={(e) => updateField("name", e.target.value)}
                      className={cn(
                        fieldClassName,
                        fieldErrors.name && "border-red-500/70"
                      )}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-red-400">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[var(--fg)]"
                    >
                      Phone / WhatsApp{" "}
                      <span className="text-[var(--accent-bright)]">*</span>
                    </label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className={cn(
                        fieldClassName,
                        fieldErrors.phone && "border-red-500/70"
                      )}
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-red-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--fg)]"
                  >
                    Email Address{" "}
                    <span className="text-[var(--accent-bright)]">*</span>
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@yourbusiness.com"
                    value={displayEmail}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={cn(
                      fieldClassName,
                      fieldErrors.email && "border-red-500/70"
                    )}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold text-[var(--fg)]"
                    >
                      Business Type
                    </label>
                    <select
                      id="contact-business"
                      name="businessType"
                      value={form.businessType}
                      onChange={(e) =>
                        updateField("businessType", e.target.value)
                      }
                      className={cn(
                        fieldClassName,
                        "min-h-[42px]",
                        fieldErrors.businessType && "border-red-500/70"
                      )}
                    >
                      {siteConfig.contactForm.businessTypes.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[var(--surface)] text-[var(--fg)]"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.businessType && (
                      <p className="text-xs text-red-400">
                        {fieldErrors.businessType}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-[var(--fg)]"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budgetRange"
                      value={form.budgetRange}
                      onChange={(e) =>
                        updateField("budgetRange", e.target.value)
                      }
                      className={cn(
                        fieldClassName,
                        "min-h-[42px]",
                        fieldErrors.budgetRange && "border-red-500/70"
                      )}
                    >
                      {siteConfig.contactForm.budgetRanges.map((range) => (
                        <option
                          key={range}
                          value={range}
                          className="bg-[var(--surface)] text-[var(--fg)]"
                        >
                          {range}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.budgetRange && (
                      <p className="text-xs text-red-400">
                        {fieldErrors.budgetRange}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-semibold text-[var(--fg)]"
                  >
                    Project Details{" "}
                    <span className="text-[var(--accent-bright)]">*</span>
                  </label>
                  <TextArea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    placeholder="Briefly describe what you need (e.g., a fast website for my clinic with appointment booking and WhatsApp integration)..."
                    value={form.details}
                    onChange={(e) => updateField("details", e.target.value)}
                    className={cn(
                      fieldClassName,
                      "min-h-[112px] resize-y",
                      fieldErrors.details && "border-red-500/70"
                    )}
                  />
                  {fieldErrors.details && (
                    <p className="text-xs text-red-400">
                      {fieldErrors.details}
                    </p>
                  )}
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-3.5 text-sm text-[var(--fg)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-bright)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">{serverMessage}</p>
                      <a
                        href={siteConfig.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-bright)] hover:underline"
                      >
                        Want an even faster reply? Message on WhatsApp →
                      </a>
                    </div>
                  </div>
                )}

                {status === "error" && serverMessage && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-300"
                  >
                    {serverMessage}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="submit"
                    isDisabled={status === "submitting"}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-bright)] disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        Get a Free Quote
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </Button>

                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[var(--accent-bright)]"
                      aria-hidden="true"
                    />
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            </SpotlightCard>
          </InView>

          {/* Direct Contact & Call Card (left column on desktop) */}
          <InView delay={0.1} className="space-y-5 lg:order-1">
            <SpotlightCard className="space-y-5">
              <div>
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bright)]">
                  Prefer to Talk Directly?
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--fg)]">
                  Book a Free 15-Minute Discovery Call
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Walk through your business goals, see what makes sense for
                  your budget, and get clear next steps — zero sales pressure.
                </p>
              </div>

              <a
                href={siteConfig.contact.bookCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-bright)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a free 15-min call
              </a>

              <div className="space-y-3 border-t border-[var(--border)] pt-4 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--accent-bright)]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>

                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 break-all text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--accent-bright)]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.email}</span>
                </a>

                <div className="flex items-start gap-3 text-[var(--muted)]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-bright)]"
                    aria-hidden="true"
                  />
                  <span>
                    Neemrana, Rajasthan — serving Delhi NCR, Jaipur &amp;
                    clients worldwide, remote.
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </InView>
        </div>
      </div>
    </section>
  );
}
