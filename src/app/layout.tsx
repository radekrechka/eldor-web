import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "ELDOR | Velkoobchod elektro Dobříš",
  description: "Elektroinstalační materiál, kabely, vodiče, osvětlení, jištění a hromosvodný materiál pro stavby, firmy a řemeslníky. Velkoobchod elektro v Dobříši.",
  openGraph: {
    title: "ELDOR | Velkoobchod elektro Dobříš",
    description: "Moderní velkoobchod elektroinstalačního materiálu pro firmy, stavby a řemeslníky.",
    type: "website",
    locale: "cs_CZ",
    siteName: "ELDOR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="cs"><body className={`${inter.variable} antialiased`}>{children}</body></html>;
}
