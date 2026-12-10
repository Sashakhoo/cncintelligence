import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { Training } from "@/components/sections/Training";

const t = getContent();
const title = "Corporate AI Training via Codencode Academy";
const description =
  "Corporate AI programmes delivered by Codencode Academy, an HRD Corp registered training provider: six programmes, each with a working deliverable.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/training" },
  openGraph: {
    url: "/training",
    title,
    description,
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name: "Corporate training", item: `${siteUrl}/training` },
  ],
};

export default function TrainingPage() {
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
      <main id="main">
        <nav aria-label="Breadcrumb" className="container-site text-muted pt-10 text-sm">
          <Link href="/" className="hover:text-fg underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Corporate training</span>
        </nav>
        <Training training={t.training} asPage />
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
