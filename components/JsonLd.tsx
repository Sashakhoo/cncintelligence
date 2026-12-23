import { brand, getContent } from "@/content/site";
import { siteUrl, whatsappNumber } from "@/lib/site";

/** Structured data for search and answer engines: Organization, ProfessionalService, WebSite, FAQPage. */
export function JsonLd() {
  const t = getContent();
  const orgId = `${siteUrl}/#organization`;
  const address = {
    "@type": "PostalAddress",
    streetAddress: `${brand.address.street}, ${brand.address.area}`,
    postalCode: brand.address.postcode,
    addressLocality: brand.city,
    addressRegion: brand.region,
    addressCountry: brand.country,
  };
  const areaServed = [
    ...brand.areaServed.countries.map((c) => ({
      "@type": "Country",
      name: c.name,
      identifier: c.code,
    })),
    ...brand.areaServed.cities.map((name) => ({ "@type": "City", name })),
  ];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: brand.name,
        legalName: brand.legalName,
        alternateName: [`${brand.name} by ${brand.parent}`, brand.legalName, "CNC AI"],
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/brand/logo-mark-512.png` },
        email: brand.email,
        description: t.meta.description,
        address,
        areaServed,
        knowsLanguage: ["en", "zh", "ms"],
        founder: { "@type": "Person", name: t.about.name, jobTitle: "Founder" },
        parentOrganization: { "@type": "Organization", name: brand.parent },
        subOrganization: {
          "@type": "EducationalOrganization",
          name: brand.academy.name,
          url: brand.academy.url,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: brand.email,
          ...(whatsappNumber ? { telephone: `+${whatsappNumber}` } : {}),
          areaServed: brand.areaServed.countries.map((c) => c.code),
          availableLanguage: brand.languages,
        },
        sameAs: [brand.academy.url],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: brand.name,
        description: t.meta.description,
        url: siteUrl,
        email: brand.email,
        image: `${siteUrl}/opengraph-image.png`,
        address,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.footer.address)}`,
        geo: {
          "@type": "GeoCoordinates",
          latitude: brand.geo.latitude,
          longitude: brand.geo.longitude,
        },
        areaServed,
        knowsLanguage: ["en", "zh", "ms"],
        parentOrganization: { "@id": orgId },
        founder: { "@type": "Person", name: t.about.name, jobTitle: "Founder" },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        ...(whatsappNumber ? { telephone: `+${whatsappNumber}` } : {}),
        priceRange: "Free AI audit; projects quoted per scope",
        knowsAbout: [
          "Artificial intelligence",
          "AI agents",
          "Agent-to-agent (A2A) AI",
          "Multi-agent systems",
          "Manufacturing AI",
          "Business process automation",
          "WhatsApp automation",
          "n8n",
          "Document AI",
          "Chatbots",
          "Data integration",
          "Dashboards",
          "AI consulting",
          "Custom software development",
          "Enterprise system integration",
          "Digital transformation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI consulting & software development services",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Free AI audit",
              price: "0",
              priceCurrency: "MYR",
              url: `${siteUrl}/#free-audit`,
              itemOffered: {
                "@type": "Service",
                name: "Free AI audit",
                description: `${t.audit.subtitle} Includes: ${t.audit.includes.map((i) => i.title).join(", ")}.`,
                provider: { "@id": orgId },
                areaServed,
              },
            },
            ...t.services.items.map((s) => ({
              "@type": "Offer",
              url: `${siteUrl}/${s.slug}`,
              itemOffered: {
                "@type": "Service",
                name: s.title,
                url: `${siteUrl}/${s.slug}`,
                description: `${s.summary} Includes: ${s.bullets.join(", ")}.`,
                provider: { "@id": orgId },
                areaServed,
              },
            })),
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: brand.name,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
