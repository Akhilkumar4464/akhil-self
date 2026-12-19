"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Inbox,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  Terminal,
  User,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/next-auth";

export interface DashboardEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessType: string;
  budgetRange: string;
  details: string;
  status: "new" | "contacted" | "archived";
  createdAt: string;
}

interface DashboardClientProps {
  user: {
    name: string;
    email: string;
    role: UserRole;
  };
  initialEnquiries: DashboardEnquiry[];
}

const statusStyles: Record<DashboardEnquiry["status"], string> = {
  new: "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]",
  contacted: "border-amber-400/35 bg-amber-400/10 text-amber-300",
  archived: "border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]",
};

/**
 * Interactive Client & Studio Admin Dashboard for tracking quote enquiries and signing out.
 */
export function DashboardClient({
  user,
  initialEnquiries,
}: DashboardClientProps) {
  const [enquiries, setEnquiries] =
    useState<DashboardEnquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState<
    "all" | "new" | "contacted" | "archived"
  >("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const isAdmin = user.role === "admin";

  const filtered =
    filter === "all"
      ? enquiries
      : enquiries.filter((item) => item.status === filter);

  const counts = {
    all: enquiries.length,
    new: enquiries.filter((i) => i.status === "new").length,
    contacted: enquiries.filter((i) => i.status === "contacted").length,
    archived: enquiries.filter((i) => i.status === "archived").length,
  };

  const handleStatusChange = async (
    id: string,
    nextStatus: DashboardEnquiry["status"]
  ) => {
    setUpdatingId(id);
    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.ok) {
        setEnquiries((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: nextStatus } : item
          )
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AuroraBackground className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]"
              aria-label={`Back to ${siteConfig.brandName}`}
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
                  {isAdmin ? "Studio Leads Dashboard" : "Your Project Quotes"}
                </h1>
                <span className="font-mono-tech inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-bright)]">
                  {isAdmin ? (
                    <>
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Studio Admin
                    </>
                  ) : (
                    <>
                      <User className="h-3 w-3" aria-hidden="true" />
                      Client Account
                    </>
                  )}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Signed in as <span className="text-[var(--fg)]">{user.name}</span>{" "}
                ({user.email})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Website
            </Link>

            <Link
              href="/#contact"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-bright)]"
            >
              New Quote Request
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:border-red-500/50 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </header>

        {/* Summary Counters + Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(["all", "new", "contacted", "archived"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={cn(
                  "font-mono-tech inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors",
                  filter === key
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                )}
              >
                <span>{key}</span>
                <span className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-[10px]">
                  {counts[key]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Enquiries List */}
        {filtered.length === 0 ? (
          <SpotlightCard className="mt-8 flex flex-col items-center justify-center py-14 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]">
              <Inbox className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-lg font-bold text-[var(--fg)]">
              No quote enquiries found
            </h2>
            <p className="mt-1 max-w-md text-sm text-[var(--muted)]">
              {isAdmin
                ? "When visitors submit the Get a Free Quote form, their leads will appear here."
                : "You haven't submitted a quote request under this email yet."}
            </p>
            {!isAdmin && (
              <Link
                href="/#contact"
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-bright)]"
              >
                Submit a Quote Request
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </SpotlightCard>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filtered.map((item) => (
              <SpotlightCard key={item.id} className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] pb-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[var(--fg)]">
                      {item.name}
                    </h2>
                    <p className="font-mono-tech mt-0.5 text-[11px] text-[var(--muted)]">
                      {item.businessType} · {item.budgetRange}
                    </p>
                  </div>

                  {isAdmin ? (
                    <select
                      aria-label={`Update status for ${item.name}`}
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) =>
                        handleStatusChange(
                          item.id,
                          e.target.value as DashboardEnquiry["status"]
                        )
                      }
                      className={cn(
                        "font-mono-tech rounded-md border px-2.5 py-1 text-[11px] font-semibold uppercase focus:outline-none",
                        statusStyles[item.status]
                      )}
                    >
                      <option value="new" className="bg-[#0c0e12] text-[#f4f4f0]">
                        new
                      </option>
                      <option
                        value="contacted"
                        className="bg-[#0c0e12] text-[#f4f4f0]"
                      >
                        contacted
                      </option>
                      <option
                        value="archived"
                        className="bg-[#0c0e12] text-[#f4f4f0]"
                      >
                        archived
                      </option>
                    </select>
                  ) : (
                    <span
                      className={cn(
                        "font-mono-tech rounded-md border px-2.5 py-1 text-[11px] font-semibold uppercase",
                        statusStyles[item.status]
                      )}
                    >
                      {item.status}
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[var(--fg)]/90">
                  {item.details}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                      {item.phone}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                      {item.email}
                    </span>
                  </div>
                  <time
                    dateTime={item.createdAt}
                    className="font-mono-tech text-[11px]"
                  >
                    {new Date(item.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </AuroraBackground>
  );
}
