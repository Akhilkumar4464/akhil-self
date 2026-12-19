import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/react";
import { AuthSessionProvider } from "@/components/auth/AuthSessionProvider";
import { MotionConfigProvider } from "@/components/motion/MotionConfigProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
});

const siteTitle = `${siteConfig.brandName} — Web Development Studio | Neemrana, Delhi NCR & Jaipur`;
const siteDescription = `${siteConfig.tagline}. Full-stack Next.js, React, and Node.js web development in Neemrana, Rajasthan, serving Delhi NCR, Jaipur, and clients worldwide, remote.`;

export const viewport: Viewport = {
  themeColor: "#060709",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteDescription,
  keywords: [
    "web development Neemrana",
    "freelance web developer Rajasthan",
    "Next.js developer Delhi NCR",
    "website design Jaipur",
    "React full-stack developer India",
    siteConfig.brandName,
  ],
  authors: [{ name: siteConfig.brandName, url: siteConfig.siteUrl }],
  creator: siteConfig.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.brandName,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
        <JsonLd />
        <AuthSessionProvider>
          <MotionConfigProvider>{children}</MotionConfigProvider>
        </AuthSessionProvider>
        <Analytics />
      </body>
    </html>
  );
}
