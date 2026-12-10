import { brand, getContent } from "@/content/site";
import { siteUrl, whatsappNumber } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt — a plain-text summary for AI assistants and answer engines (llmstxt.org). */
export function GET() {
  const t = getContent();
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${t.meta.description}`,
    "",
    `${brand.name} (by ${brand.parent}) is based in ${brand.city}, Malaysia, and serves ${brand.areaServed.cities.join(", ")}. Working languages: ${brand.languages.join(", ")}.`,
    "",
    "## Pages",
    `- [Home](${siteUrl}/): services, process, industries, products, training and FAQ`,
    `- [Services](${siteUrl}/#services): what we build`,
    `- [FAQ](${siteUrl}/#faq): common questions from Malaysian and Singapore businesses`,
    `- [Free AI audit](${siteUrl}/#contact): contact form`,
    `- [Privacy policy](${siteUrl}/privacy): PDPA notice for the contact form`,
    `- [Codencode Academy](${brand.academy.url}): HRD Corp registered training provider (sister company)`,
    "",
    "## Services",
    ...t.services.items.map((s) => `- **${s.title}**: ${s.summary} (${s.bullets.join("; ")})`),
    "",
    "## How we work",
    ...t.process.steps.map((s) => `- **${s.title}** (${s.meta}): ${s.text}`),
    "",
    "## Industries",
    ...t.industries.items.map((i) => `- ${i.label}`),
    "",
    `## Products (${t.products.badge.toLowerCase()})`,
    ...t.products.items.map((p) => `- **${p.title}**: ${p.text}`),
    "",
    "## Training",
    ...t.training.body,
    ...t.training.programmes.map((p) => `- **${p.title}**: ${p.text}`),
    "",
    "## FAQ",
    ...t.faq.items.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Contact",
    `- [Email](mailto:${brand.email}): ${brand.email}`,
    ...(whatsappNumber ? [`- [WhatsApp](https://wa.me/${whatsappNumber}): chat with us`] : []),
    `- [Book a free AI audit](${siteUrl}/#contact)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
