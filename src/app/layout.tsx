import type { Metadata } from "next";
import { Suspense } from "react";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SiteHeaderState } from "@/components/sections/site-header-state";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display-source",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-ui-source",
  weight: "400 800",
  display: "swap",
});

const pageTitle = "Trash Better — Your waste deserves a better destination";
const pageDescription =
  "Give recyclable materials a better destination. Discover, buy and sell reusable materials with Trash Better.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "Trash Better",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${plusJakartaSans.variable}`}>
      <body><Suspense fallback={<div className="site-header-suspense" aria-hidden="true" />}><SiteHeaderState /></Suspense>{children}</body>
    </html>
  );
}
