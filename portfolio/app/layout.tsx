import type { Metadata } from "next";
import { Inter, Inter_Tight, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Body face — quiet, high legibility.
const interBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Display face — used with restraint for headlines only.
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Utility face — captions, tags, timeline stamps, code.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://medini-budhalakoti.dev";
const SITE_NAME = "Medini Budhalakoti — AI/ML Engineer";
const SITE_DESCRIPTION =
  "Computer Science engineer specializing in AI & Machine Learning. Building CleanSlate and a Food Freshness Classifier, interning on Nokia's CMM Functional Test team for packet-core validation.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s — Medini Budhalakoti",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Medini Budhalakoti",
    "AI Engineer",
    "Machine Learning Engineer",
    "Software Engineer Portfolio",
    "Nokia Internship",
    "Manipal University Jaipur",
  ],
  authors: [{ name: "Medini Budhalakoti" }],
  creator: "Medini Budhalakoti",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interBody.variable} ${interTight.variable} ${plexMono.variable} dark`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
