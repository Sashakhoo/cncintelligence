import type { Metadata } from "next";
import Link from "next/link";
import { bookingLink, check } from "@/content/assessment";
import { brand, getContent } from "@/content/site";
import { qrSvg } from "@/lib/qr";
import { siteUrl } from "@/lib/site";
import { AdoptionCheck } from "@/components/assessment/AdoptionCheck";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

const url = `/${check.slug}`;

export const metadata: Metadata = {
  title: check.metaTitle,
  description: check.description,
  alternates: { canonical: url, languages: { "en-MY": url, "en-SG": url, "x-default": url } },
  openGraph: {
    url,
    title: check.metaTitle,
    description: check.description,
    type: "website",
    siteName: brand.name,
    locale: "en_MY",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: check.metaTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: check.metaTitle,
    description: check.description,
    images: ["/twitter-image.png"],
  },
};

export default async function AdoptionCheckPage() {
  const qr = await qrSvg(bookingLink());
  const t = getContent();
  const homeNav = {
    ...t.nav,
    links: t.nav.links.map((l) => ({ ...l, href: `/${l.href}` })),
    cta: { ...t.nav.cta, href: `/${t.nav.cta.href}` },
  };
  const pageUrl = `${siteUrl}${url}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: check.metaTitle,
        description: check.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "AI adoption check", item: pageUrl },
        ],
      },
      {
        "@type": "WebApplication",
        name: "AI Adoption Check",
        url: pageUrl,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        description: check.description,
        provider: { "@id": `${siteUrl}/#organization` },
        offers: { "@type": "Offer", price: "0", priceCurrency: "MYR" },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="print:hidden">
        <Nav nav={homeNav} a11y={t.a11y} />
      </div>
      <main id="main">
        <section className="container-site py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="text-muted mb-10 text-sm print:hidden">
            <Link href="/" className="hover:text-fg underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">AI adoption check</span>
          </nav>
          <div className="mx-auto max-w-3xl">
            <div className="print:hidden">
              <h1 className="text-[clamp(2.75rem,1.6rem+4.4vw,5rem)] leading-[0.98] tracking-[-0.03em]">
                {check.h1}
              </h1>
              <p className="text-muted mt-5 text-lg leading-relaxed">{check.intro}</p>
            </div>
            <div className="mt-10 print:mt-0">
              <AdoptionCheck qrSvg={qr} />
            </div>
          </div>
        </section>
      </main>
      <div className="print:hidden">
        <Footer footer={t.footer} nav={homeNav} a11y={t.a11y} />
      </div>
    </>
  );
}
