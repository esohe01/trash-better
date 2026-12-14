import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/sections/site-header";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-display-source",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-ui-source",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Trash Better — Your waste deserves a better destination",
  description:
    "Give recyclable materials a better destination. Discover, buy and sell reusable materials with Trash Better.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${plusJakartaSans.variable}`}>
      <body><SiteHeader />{children}</body>
    </html>
  );
}
