import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Space_Mono, Syne } from "next/font/google";
import type { ReactNode } from "react";
import { brand, defaultLocale, getContent } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import "./globals.css";

/* Syne for text and Space Mono for labels (as on codencode.my); Instrument Serif for big headlines. */
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  // Variable font: one file covers every weight we use.
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
  // Small labels only: don't compete with the headline font for early bandwidth.
  preload: false,
  weight: ["400", "700"],
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: "400",
});

const t = getContent();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: t.meta.title, template: `%s · ${brand.name}` },
  description: t.meta.description,
  applicationName: brand.name,
  alternates: {
    canonical: "/",
    // One English site serving both markets.
    languages: { "en-MY": "/", "en-SG": "/", "x-default": "/" },
  },
  category: "technology",
  openGraph: {
    type: "website",
    url: "/",
    siteName: brand.name,
    title: t.meta.title,
    description: t.meta.description,
    locale: "en_MY",
    alternateLocale: ["en_SG"],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // Regional signals (used by Bing and some regional engines; ignored by Google).
  other: {
    "geo.region": "MY-01",
    "geo.placename": brand.city,
    "geo.position": `${brand.geo.latitude};${brand.geo.longitude}`,
    ICBM: `${brand.geo.latitude}, ${brand.geo.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#eceef0",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={defaultLocale === "en" ? "en-MY" : defaultLocale}
      className={`${syne.variable} ${spaceMono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JavaScript runs, so scroll reveals can start hidden (see .reveal). */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="bg-mint text-on-mint sr-only z-[100] rounded-md px-4 py-3 font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.a11y.skipToContent}
        </a>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
