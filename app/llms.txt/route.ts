import { brand, getContent } from "@/content/site";
import { siteUrl, whatsappNumber } from "@/lib/site";
import { check } from "@/content/assessment";
import { landingPages } from "@/content/landing";
import { servicePages } from "@/content/services";
import { guides } from "@/content/guides";

export const dynamic = "force-static";

/** /llms.txt — a plain-text summary for AI assistants and answer engines (llmstxt.org). */
export function GET() {
  const t = getContent();
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${t.meta.description}`,
    "",
    `${brand.name} (registered business name: ${brand.legalName}; by ${brand.parent}) is based in ${brand.city}, Johor, Malaysia, and serves businesses across Malaysia and Singapore. Working languages: ${brand.languages.join(", ")}. Address: ${t.footer.address}. Hours: ${t.footer.hours}. Founder: ${t.about.name}.`,
    "",
    "## Free AI audit",
    `${t.audit.subtitle} Free, no obligation. Includes: ${t.audit.includes.map((i) => `${i.title} (${i.text})`).join("; ")}. Steps: ${t.audit.steps.join(" → ")}.`,
    "",
    "## Pages",
    `- [Home](${siteUrl}/): services, industries, portfolio, how we work, products, free AI audit, about and FAQ`,
    ...servicePages.map((p) => `- [${p.name}](${siteUrl}/${p.slug}): ${p.description}`),
    ...landingPages.map((p) => `- [${p.metaTitle}](${siteUrl}/${p.slug}): ${p.description}`),
    `- [Guides](${siteUrl}/guides): buyer guides for AI projects`,
    ...guides.map((g) => `- [${g.h1}](${siteUrl}/guides/${g.slug}): ${g.tldr}`),
    `- [Corporate training via Codencode Academy](${siteUrl}/training)`,
    `- [${check.metaTitle}](${siteUrl}/${check.slug}): ${check.description}`,
    `- [Privacy policy](${siteUrl}/privacy): PDPA notice`,
    `- [Codencode Academy](${brand.academy.url}): HRD Corp registered training provider (sister company)`,
    "",
    "## About",
    `${t.about.name}, ${t.about.role}.`,
    ...t.about.body,
    "",
    "## Services",
    ...t.services.items.map((s) => `- **${s.title}**: ${s.summary} (${s.bullets.join("; ")})`),
    "",
    "## How we work",
    ...t.process.steps.map((s) => `- **${s.title}** (${s.meta}): ${s.text}`),
    "",
    "## Industries",
    ...t.industries.items.map(
      (i) =>
        `- **${i.label}**${i.real ? " (real project)" : ""}: ${i.problem} ${i.real ? "We proposed" : "We'd propose"}: ${i.solution}`,
    ),
    "",
    "## Products",
    ...t.products.items.map(
      (p) => `- **${p.title}** (${p.status.toLowerCase()}): ${p.tagline} ${p.text}`,
    ),
    "",
    "## Training",
    ...t.training.body,
    ...t.training.programmes.map(
      (p) => `- **${p.title}** (${p.length}): your team leaves with ${p.deliverable}`,
    ),
    "",
    "## FAQ",
    ...t.faq.items.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Contact",
    `- [Email](mailto:${brand.email}): ${brand.email}`,
    ...(whatsappNumber ? [`- [WhatsApp](https://wa.me/${whatsappNumber}): chat with us`] : []),
    `- [Book a free AI audit](${siteUrl}/free-ai-audit)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
