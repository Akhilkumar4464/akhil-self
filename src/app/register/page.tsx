import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, isGoogleAuthEnabled } from "@/auth";
import { AuthFormCard } from "@/components/auth/AuthFormCard";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register with Google or email to submit and track project quotes.",
  robots: { index: false, follow: false },
};

export default async function RegisterPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <AuthFormCard mode="register" googleEnabled={isGoogleAuthEnabled} />
  );
}
