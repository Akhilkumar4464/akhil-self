"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Terminal,
} from "lucide-react";
import { signIn } from "next-auth/react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { InView } from "@/components/ui/in-view";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { siteConfig } from "@/config/site";
import { loginSchema, registerSchema } from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

interface AuthFormCardProps {
  mode: "login" | "register";
  googleEnabled: boolean;
  initialError?: string | null;
}

type FieldErrors = Partial<
  Record<"name" | "email" | "password" | "confirmPassword", string>
>;

const inputClasses =
  "w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]/60 transition-colors focus:border-[var(--accent)] focus:outline-none";

function GoogleGlyph() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.105-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.225 1.16-3.25 0-6-2.19-6.985-5.14H1.01v3.14C3.02 21.14 7.185 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.015 14.01A7.22 7.22 0 0 1 4.63 12c0-.7.13-1.38.385-2.01V6.85H1.01A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.01 5.15l4.005-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.075 1.19 15.295 0 12 0 7.185 0 3.02 2.86 1.01 6.85l4.005 3.14C6 6.94 8.75 4.75 12 4.75Z"
      />
    </svg>
  );
}

/**
 * Shared Login / Register card supporting Google OAuth and Email + Password auth.
 */
export function AuthFormCard({
  mode,
  googleEnabled,
  initialError = null,
}: AuthFormCardProps) {
  const router = useRouter();
  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(initialError);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setFormError(null);
    if (!googleEnabled) {
      setFormError(
        "Google OAuth keys (AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET) are not configured yet. Add them in .env.local or use Email & Password below."
      );
      return;
    }

    setIsGoogleLoading(true);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch {
      setIsGoogleLoading(false);
      setFormError("Could not start Google sign-in. Please try again.");
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    if (isRegister) {
      const parsed = registerSchema.safeParse({
        name,
        email,
        password,
        confirmPassword,
      });

      if (!parsed.success) {
        const errors: FieldErrors = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0] as keyof FieldErrors | undefined;
          if (key && !errors[key]) errors[key] = issue.message;
        }
        setFieldErrors(errors);
        return;
      }

      setIsSubmitting(true);
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const data = (await res.json()) as {
          success?: boolean;
          message?: string;
          fieldErrors?: FieldErrors;
        };

        if (!res.ok || !data.success) {
          if (data.fieldErrors) setFieldErrors(data.fieldErrors);
          setFormError(data.message || "Registration failed.");
          setIsSubmitting(false);
          return;
        }

        const loginResult = await signIn("credentials", {
          email: parsed.data.email,
          password: parsed.data.password,
          redirect: false,
        });

        if (loginResult?.error) {
          router.push("/login");
          return;
        }

        router.push("/dashboard");
        router.refresh();
      } catch {
        setFormError("Network error while creating your account.");
        setIsSubmitting(false);
      }
      return;
    }

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const errors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await signIn("credentials", {
        email: parsed.data.email,
        password: parsed.data.password,
        redirect: false,
      });

      if (result?.error) {
        setFormError("Invalid email or password. Please check and try again.");
        setIsSubmitting(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setFormError("Network error while signing in.");
      setIsSubmitting(false);
    }
  };

  return (
    <AuroraBackground className="flex min-h-screen flex-col justify-center px-4 py-12 sm:px-6">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to {siteConfig.brandName}
          </Link>

          <Link href="/" className="inline-flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-display text-sm font-bold text-[var(--fg)]">
              {siteConfig.brandName}
            </span>
          </Link>
        </div>

        <InView>
          <SpotlightCard highlighted className="space-y-6 p-6 sm:p-7">
            <div className="space-y-1.5">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--accent-bright)]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {isRegister ? "Create Account" : "Client & Studio Portal"}
              </span>
              <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--fg)]">
                {isRegister ? "Register Your Account" : "Sign In to Your Account"}
              </h1>
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                {isRegister
                  ? "Create an account to submit and track your project quote requests."
                  : "Track your project quotes or manage studio enquiries."}
              </p>
            </div>

            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading || isSubmitting}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface)] disabled:opacity-60"
            >
              {isGoogleLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <GoogleGlyph />
              )}
              <span>
                {isRegister ? "Continue with Google" : "Sign in with Google"}
              </span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[var(--border)]" />
              <span className="font-mono-tech mx-3 shrink-0 text-[10px] uppercase tracking-widest text-[var(--muted)]">
                or with email
              </span>
              <div className="flex-grow border-t border-[var(--border)]" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {isRegister && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-[var(--fg)]"
                  >
                    Full Name
                  </label>
                  <Input
                    id="auth-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Rahul Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={cn(
                      inputClasses,
                      fieldErrors.name && "border-red-500/70"
                    )}
                  />
                  {fieldErrors.name && (
                    <p className="text-xs text-red-400">{fieldErrors.name}</p>
                  )}
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-[var(--fg)]"
                >
                  Email Address
                </label>
                <Input
                  id="auth-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@yourbusiness.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    inputClasses,
                    fieldErrors.email && "border-red-500/70"
                  )}
                />
                {fieldErrors.email && (
                  <p className="text-xs text-red-400">{fieldErrors.email}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold text-[var(--fg)]"
                >
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="auth-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder={
                      isRegister ? "At least 8 characters" : "Enter password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={cn(
                      inputClasses,
                      "pr-10",
                      fieldErrors.password && "border-red-500/70"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[var(--muted)] hover:text-[var(--fg)]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-xs text-red-400">{fieldErrors.password}</p>
                )}
              </div>

              {isRegister && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-confirm-password"
                    className="block text-xs font-semibold text-[var(--fg)]"
                  >
                    Confirm Password
                  </label>
                  <Input
                    id="auth-confirm-password"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={cn(
                      inputClasses,
                      fieldErrors.confirmPassword && "border-red-500/70"
                    )}
                  />
                  {fieldErrors.confirmPassword && (
                    <p className="text-xs text-red-400">
                      {fieldErrors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs leading-relaxed text-red-300"
                >
                  {formError}
                </div>
              )}

              <Button
                type="submit"
                isDisabled={isSubmitting || isGoogleLoading}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-bright)] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    {isRegister ? "Creating Account..." : "Signing In..."}
                  </>
                ) : (
                  <>
                    {isRegister ? "Create Account" : "Sign In"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>

            <p className="border-t border-[var(--border)] pt-4 text-center text-xs text-[var(--muted)]">
              {isRegister ? (
                <>
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-[var(--accent-bright)] hover:underline"
                  >
                    Sign in
                  </Link>
                </>
              ) : (
                <>
                  New here?{" "}
                  <Link
                    href="/register"
                    className="font-semibold text-[var(--accent-bright)] hover:underline"
                  >
                    Create an account
                  </Link>
                </>
              )}
            </p>
          </SpotlightCard>
        </InView>
      </div>
    </AuroraBackground>
  );
}
