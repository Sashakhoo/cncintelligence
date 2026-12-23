import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/content/site";
import { guides } from "@/content/guides";
import { siteUrl } from "@/lib/site";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

const t = getContent();
const title = "AI Buyer Guides for Malaysian Businesses";
const description =
  "Plain answers to the questions business owners ask before an AI project: chatbots vs custom agents, choosing a developer, what agents can do, and PDPA.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    url: "/guides",
    title,
    description,
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: `${siteUrl}/guides`,
      name: title,
      description,
      hasPart: guides.map((g) => ({
        "@type": "Article",
        headline: g.h1,
        url: `${siteUrl}/guides/${g.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
      ],
    },
  ],
};

export default function GuidesIndex() {
  const homeNav = {
    ...t.nav,
    links: t.nav.links.map((l) => ({ ...l, href: `/${l.href}` })),
    cta: { ...t.nav.cta, href: `/${t.nav.cta.href}` },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav nav={homeNav} a11y={t.a11y} />
      <main id="main" className="container-site py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="text-muted mb-8 text-sm">
          <Link href="/" className="hover:text-fg underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Guides</span>
        </nav>
        <h1 className="max-w-3xl text-5xl leading-none md:text-[4.5rem]">AI buyer guides</h1>
        <p className="text-muted mt-5 max-w-2xl text-lg leading-relaxed">{description}</p>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {guides.map((g) => (
            <li
              key={g.slug}
              className="border-line bg-panel hover:border-fg relative rounded-[var(--radius-card)] border p-6 transition-colors"
            >
              <h2 className="text-2xl leading-tight">
                <Link href={`/guides/${g.slug}`} className="after:absolute after:inset-0">
                  {g.h1}
                </Link>
              </h2>
              <p className="text-muted mt-3 leading-relaxed">{g.description}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
