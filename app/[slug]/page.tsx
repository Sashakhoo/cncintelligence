import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react";
import { brand, getContent } from "@/content/site";
import { getLanding, landingPages, type LandingPage } from "@/content/landing";
import { getService, servicePages, type ServicePage } from "@/content/services";
import { siteUrl, whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...landingPages, ...servicePages].map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

function getPage(slug: string): LandingPage | ServicePage | undefined {
  return getService(slug) ?? getLanding(slug);
}

const isService = (p: LandingPage | ServicePage): p is ServicePage => "deliverables" in p;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  const url = `/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.description,
    alternates: { canonical: url, languages: { "en-MY": url, "en-SG": url, "x-default": url } },
    openGraph: {
      url,
      title: page.metaTitle,
      description: page.description,
      type: "website",
      siteName: brand.name,
      locale: "en_MY",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: page.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.description,
      images: ["/twitter-image.png"],
    },
  };
}

export default async function LandingPageRoute({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const t = getContent();
  const homeNav = {
    ...t.nav,
    links: t.nav.links.map((l) => ({ ...l, href: `/${l.href}` })),
    cta: { ...t.nav.cta, href: `/${t.nav.cta.href}` },
  };
  const href =
    whatsappLink(page.whatsappMessage) ??
    `mailto:${brand.email}?subject=${encodeURIComponent("Free AI audit")}&body=${encodeURIComponent(page.whatsappMessage)}`;
  const hasWhatsapp = href.startsWith("https://wa.me");
  const pageUrl = `${siteUrl}/${page.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.metaTitle,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          ...(isService(page)
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Services",
                  item: `${siteUrl}/#services`,
                },
                { "@type": "ListItem", position: 3, name: page.eyebrow, item: pageUrl },
              ]
            : [{ "@type": "ListItem", position: 2, name: page.eyebrow, item: pageUrl }]),
        ],
      },
      {
        "@type": "Service",
        name: page.h1,
        description: page.description,
        url: pageUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        ...(page.place ? { areaServed: { "@type": page.place.type, name: page.place.name } } : {}),
        ...(isService(page)
          ? { serviceType: page.name, category: "AI consulting and software development" }
          : {}),
        ...(page.slug === "free-ai-audit"
          ? { offers: { "@type": "Offer", price: "0", priceCurrency: "MYR", url: pageUrl } }
          : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav nav={homeNav} a11y={t.a11y} />
      <main id="main">
        <section className="container-site py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="text-muted mb-8 text-sm">
            <Link href="/" className="hover:text-fg underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{page.eyebrow}</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-5xl leading-none md:text-[4.5rem]">{page.h1}</h1>
            {page.intro.map((p) => (
              <p key={p} className="text-muted mt-5 text-lg leading-relaxed">
                {p}
              </p>
            ))}
            <LinkButton href={href} external size="lg" className="mt-8">
              {hasWhatsapp && <IconBrandWhatsapp size={20} aria-hidden="true" />}
              {page.ctaLabel}
              <span className="sr-only">(opens {hasWhatsapp ? "WhatsApp" : "email"})</span>
            </LinkButton>
          </div>
        </section>

        <section className="border-line bg-panel border-y py-16 md:py-20">
          <div className="container-site">
            <h2 className="text-4xl md:text-5xl">{page.highlightsTitle}</h2>
            <ul className="mt-8 grid gap-x-14 md:grid-cols-2">
              {page.highlights.map((h) => (
                <li key={h.title} className="border-line flex gap-3 border-t py-6">
                  <IconCircleCheck
                    size={22}
                    aria-hidden="true"
                    className="text-mint mt-1 shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{h.title}</h3>
                    <p className="text-muted mt-1.5 leading-relaxed">{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {isService(page) && (
          <section className="container-site py-16 md:py-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-4xl md:text-5xl">{page.whoTitle}</h2>
                <ul className="mt-6 space-y-3">
                  {page.who.map((w) => (
                    <li
                      key={w}
                      className="text-muted border-mint border-l-2 pl-4 text-lg leading-relaxed"
                    >
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl">{page.deliverablesTitle}</h2>
                <ul className="mt-6">
                  {page.deliverables.map((d) => (
                    <li key={d} className="border-line flex items-center gap-3 border-t py-3.5">
                      <IconCircleCheck
                        size={20}
                        aria-hidden="true"
                        className="text-mint shrink-0"
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="mt-20 text-4xl md:text-5xl">{page.stepsTitle}</h2>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {page.steps.map((st, i) => (
                <li
                  key={st.title}
                  className="border-line bg-panel rounded-[var(--radius-card)] border p-5"
                >
                  <p className="label-mono text-mint">
                    {i + 1} / {page.steps.length}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold">{st.title}</h3>
                  <p className="text-muted mt-1.5 text-[15px] leading-relaxed">{st.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="container-site py-16 md:py-20">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl">{page.bodyTitle}</h2>
            {page.body.map((p) => (
              <p key={p} className="text-muted mt-4 text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <h2 className="mt-16 text-4xl md:text-5xl">Frequently asked questions</h2>
          <dl className="mt-6 max-w-3xl">
            {page.faq.map((f) => (
              <div key={f.q} className="border-line border-t py-5">
                <dt className="text-lg font-semibold">{f.q}</dt>
                <dd className="text-muted mt-2 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-panel mt-16 rounded-[22px] border-2 border-[#ffc857] p-7 sm:p-10">
            <h2 className="text-4xl md:text-5xl">{page.ctaTitle}</h2>
            <p className="text-muted mt-3 text-lg">{page.ctaText}</p>
            <LinkButton href={href} external size="lg" className="mt-6">
              {hasWhatsapp && <IconBrandWhatsapp size={20} aria-hidden="true" />}
              {page.ctaLabel}
              <span className="sr-only">(opens {hasWhatsapp ? "WhatsApp" : "email"})</span>
            </LinkButton>
          </div>
          {isService(page) && (
            <nav aria-labelledby="other-services" className="mt-16">
              <h2 id="other-services" className="label-mono text-muted">
                Other services
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {servicePages
                  .filter((sp) => sp.slug !== page.slug)
                  .map((sp) => (
                    <li key={sp.slug}>
                      <Link
                        href={`/${sp.slug}`}
                        className="border-line hover:border-fg block rounded-[var(--radius-card)] border p-4 font-semibold transition-colors"
                      >
                        {sp.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          )}
        </section>
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
