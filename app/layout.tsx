import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { brand, defaultLocale, getContent } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "700"],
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
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={defaultLocale === "en" ? "en-MY" : defaultLocale}
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#main"
          className="bg-mint text-on-mint sr-only z-[100] rounded-md px-4 py-3 font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.a11y.skipToContent}
        </a>
        <MotionProvider>{children}</MotionProvider>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
