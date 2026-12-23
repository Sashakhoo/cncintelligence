import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react";
import { brand, getContent } from "@/content/site";
import { getGuide, guides } from "@/content/guides";
import { getService } from "@/content/services";
import { siteUrl, whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const url = `/guides/${g.slug}`;
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: g.metaTitle,
      description: g.description,
      type: "article",
      siteName: brand.name,
      locale: "en_MY",
      modifiedTime: g.updated,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: g.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: g.metaTitle,
      description: g.description,
      images: ["/twitter-image.png"],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const t = getContent();
  const homeNav = {
    ...t.nav,
    links: t.nav.links.map((l) => ({ ...l, href: `/${l.href}` })),
    cta: { ...t.nav.cta, href: `/${t.nav.cta.href}` },
  };
  const href =
    whatsappLink(g.whatsappMessage) ??
    `mailto:${brand.email}?subject=${encodeURIComponent("Free AI consultation")}&body=${encodeURIComponent(g.whatsappMessage)}`;
  const hasWhatsapp = href.startsWith("https://wa.me");
  const pageUrl = `${siteUrl}/guides/${g.slug}`;
  const related = g.related.map(getService).filter((s) => s !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: g.h1,
        description: g.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        dateModified: g.updated,
        datePublished: g.updated,
        inLanguage: "en",
        image: `${siteUrl}/opengraph-image.png`,
        author: { "@id": `${siteUrl}/#organization` },
        publisher: { "@id": `${siteUrl}/#organization` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
          { "@type": "ListItem", position: 3, name: g.metaTitle, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          ...g.sections.map((s) => ({ q: s.q, a: `${s.answer} ${s.facts}` })),
          ...g.faq,
        ].map((f) => ({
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
        <article>
          <header className="container-site pt-16 pb-10 md:pt-24">
            <nav aria-label="Breadcrumb" className="text-muted mb-8 text-sm">
              <Link href="/" className="hover:text-fg underline underline-offset-4">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href="/guides" className="hover:text-fg underline underline-offset-4">
                Guides
              </Link>
            </nav>
            <h1 className="max-w-4xl text-5xl leading-none md:text-[4.25rem]">{g.h1}</h1>
            <p className="text-muted mt-5 text-sm">
              By {brand.name}, Johor Bahru · Updated{" "}
              <time dateTime={g.updated}>{dateLabel(g.updated)}</time>
            </p>
            <div className="border-mint bg-panel mt-8 max-w-3xl rounded-[var(--radius-card)] border-l-4 p-6">
              <p className="label-mono text-mint">Short answer</p>
              <p className="mt-2 text-lg leading-relaxed">{g.tldr}</p>
            </div>
          </header>

          <div className="container-site pb-6">
            <div className="max-w-3xl">
              {g.sections.map((s) => (
                <section key={s.q} className="border-line border-t py-10">
                  <h2 className="text-3xl md:text-4xl">{s.q}</h2>
                  <p className="mt-4 text-lg leading-relaxed font-semibold">{s.answer}</p>
                  <p className="text-muted mt-3 text-lg leading-relaxed">{s.facts}</p>
                </section>
              ))}
            </div>
          </div>

          <section className="border-line bg-panel border-y py-14 md:py-16">
            <div className="container-site">
              <h2 className="text-3xl md:text-4xl">{g.table.title}</h2>
              <div className="mt-6 overflow-x-auto" tabIndex={0} aria-label={g.table.caption}>
                <table className="w-full min-w-[36rem] border-collapse text-left text-[15px]">
                  <caption className="sr-only">{g.table.caption}</caption>
                  <thead>
                    <tr>
                      {g.table.head.map((h, i) => (
                        <th
                          key={`${h}-${i}`}
                          scope="col"
                          className="border-line label-mono text-muted border-b py-3 pr-4 align-bottom"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {g.table.rows.map((r) => (
                      <tr key={r[0]} className="border-line border-b">
                        {r.map((c, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="py-3 pr-4 align-top font-semibold">
                              {c}
                            </th>
                          ) : (
                            <td key={i} className="text-muted py-3 pr-4 align-top leading-relaxed">
                              {c}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="container-site py-14 md:py-16">
            <h2 className="text-3xl md:text-4xl">{g.useCasesTitle}</h2>
            <ul className="mt-6 grid gap-x-14 md:grid-cols-2">
              {g.useCases.map((u) => (
                <li key={u.title} className="border-line flex gap-3 border-t py-5">
                  <IconCircleCheck
                    size={22}
                    aria-hidden="true"
                    className="text-mint mt-1 shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{u.title}</h3>
                    <p className="text-muted mt-1.5 leading-relaxed">{u.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="mt-16 text-3xl md:text-4xl">Frequently asked questions</h2>
            <dl className="mt-6 max-w-3xl">
              {g.faq.map((f) => (
                <div key={f.q} className="border-line border-t py-5">
                  <dt className="text-lg font-semibold">{f.q}</dt>
                  <dd className="text-muted mt-2 leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>

            {related.length > 0 && (
              <nav aria-labelledby="related-services" className="mt-14">
                <h2 id="related-services" className="label-mono text-muted">
                  Related services
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/${s.slug}`}
                        className="border-line hover:border-fg block rounded-[var(--radius-card)] border p-4 font-semibold transition-colors"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="bg-panel mt-14 rounded-[22px] border-2 border-[#ffc857] p-7 sm:p-10">
              <h2 className="text-4xl md:text-5xl">{g.ctaTitle}</h2>
              <p className="text-muted mt-3 text-lg">{g.ctaText}</p>
              <LinkButton href={href} external size="lg" className="mt-6">
                {hasWhatsapp && <IconBrandWhatsapp size={20} aria-hidden="true" />}
                Book a free consultation
                <span className="sr-only">(opens {hasWhatsapp ? "WhatsApp" : "email"})</span>
              </LinkButton>
            </div>
          </section>
        </article>
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
