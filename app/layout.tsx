import type { Metadata } from "next";
import { Archivo, Overpass, Overpass_Mono } from "next/font/google";
import "./globals.css";
import "@/components/badge/badge.css";
import "@/components/badge/hand-booth.css";
import "@/components/badge/plan-b.css";

// Archivo's width axis gives the condensed print of event badges and the wide face of zone signage.
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--badge-display", display: "swap" });
// Overpass descends from Highway Gothic, the wayfinding face: right for a venue floor.
const body = Overpass({ subsets: ["latin"], variable: "--badge-body", display: "swap" });
const mono = Overpass_Mono({ subsets: ["latin"], variable: "--badge-mono", display: "swap" });

// On Vercel this is the project's production domain; locally it falls back to the dev server.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const title = "Pragati Srivastava — Backend Engineer & Developer";
const description =
  "Pragati Srivastava builds applied AI on Python backends: retrieval pipelines with Gemini and Pinecone, and computer vision models for drone footage. Global Nominee, NASA Space Apps 2025.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Pragati Srivastava",
    title,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className={`badge-fonts ${display.variable} ${body.variable} ${mono.variable}`}>{children}</div>
      </body>
    </html>
  );
}
