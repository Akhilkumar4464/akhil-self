import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, isGoogleAuthEnabled } from "@/auth";
import { AuthFormCard } from "@/components/auth/AuthFormCard";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in with Google or email to access your project quotes.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const errorMessage =
    params.error === "OAuthAccountNotLinked"
      ? "This email is already registered. Sign in with the original method."
      : params.error
        ? "Sign-in could not be completed. Please try again."
        : null;

  return (
    <AuthFormCard
      mode="login"
      googleEnabled={isGoogleAuthEnabled}
      initialError={errorMessage}
    />
  );
}
