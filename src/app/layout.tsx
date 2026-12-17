import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/react";
import { MotionConfigProvider } from "@/components/motion/MotionConfigProvider";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Web Development Studio | Neemrana, Delhi NCR & Jaipur`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: `${siteConfig.tagline}. Full-stack Next.js, React, and Node.js developer based in Neemrana, Rajasthan, serving Delhi NCR, Jaipur, and clients worldwide.`,
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${GeistSans.variable} ${GeistMono.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-fg)]">
        <MotionConfigProvider>{children}</MotionConfigProvider>
        <Analytics />
      </body>
    </html>
  );
}
