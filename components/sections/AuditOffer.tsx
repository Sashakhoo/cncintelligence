import { IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { brand } from "@/content/site";
import { accentStyle } from "@/lib/accents";
import { getIcon } from "@/lib/icons";
import { whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";

/** Big, high-contrast "FREE AI AUDIT" offer band. */
export function AuditOffer({ audit }: { audit: SiteContent["audit"] }) {
  const href =
    whatsappLink(audit.message) ??
    `mailto:${brand.email}?subject=${encodeURIComponent("Free AI audit")}&body=${encodeURIComponent(audit.message)}`;
  const hasWhatsapp = href.startsWith("https://wa.me");

  return (
    <section
      id="free-audit"
      aria-labelledby="free-audit-title"
      style={accentStyle("amber")}
      className="border-line bg-bg relative scroll-mt-20 overflow-hidden border-y py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_700px_420px_at_15%_20%,#00dcb41f,transparent_70%),radial-gradient(ellipse_600px_420px_at_90%_90%,#ffc8571a,transparent_70%)]"
      />
      <div className="container-site relative">
        <Reveal>
          <div className="audit-frame shadow-deep relative rounded-[28px] p-[2px]">
            <div className="bg-panel relative overflow-hidden rounded-[26px] p-6 sm:p-10 lg:p-14">
              <div
                aria-hidden="true"
                className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_0%,black_10%,transparent_65%)] opacity-60"
              />
              <div className="relative grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
                <div>
                  <Eyebrow>{audit.eyebrow}</Eyebrow>
                  <h2
                    id="free-audit-title"
                    className="font-display text-[3.4rem] leading-[0.92] font-bold tracking-tight sm:text-7xl lg:text-[6.2rem]"
                  >
                    <span className="text-gradient block">FREE</span>
                    <span className="block">AI AUDIT</span>
                  </h2>
                  <p className="text-muted mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">
                    {audit.subtitle}
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <span className="audit-stamp border-amber text-amber inline-flex size-24 shrink-0 -rotate-12 flex-col items-center justify-center rounded-full border-[3px] border-dashed font-mono sm:size-28">
                      <span className="text-2xl font-bold sm:text-3xl">{audit.badge}</span>
                    </span>
                    <p className="text-fg font-medium">{audit.badgeNote}</p>
                  </div>

                  <LinkButton
                    href={href}
                    external
                    size="lg"
                    className="mt-9 min-h-14 w-full px-7 text-base sm:w-auto sm:text-lg"
                  >
                    {hasWhatsapp && <IconBrandWhatsapp size={22} aria-hidden="true" />}
                    {audit.cta}
                    <span className="sr-only">(opens {hasWhatsapp ? "WhatsApp" : "email"})</span>
                  </LinkButton>
                  <p className="text-muted mt-3 text-sm">{audit.fineprint}</p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-[#93a6a3] uppercase">
                    {audit.includesTitle}
                  </h3>
                  <ul className="mt-4 grid gap-3">
                    {audit.includes.map((item, i) => (
                      <li
                        key={item.title}
                        style={accentStyle(i)}
                        className="accent-edge border-line bg-bg flex gap-4 rounded-[var(--radius-card)] border p-4"
                      >
                        <IconTile icon={getIcon(item.icon)} />
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="text-muted mt-1 text-sm leading-relaxed">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-8 font-mono text-xs font-medium tracking-[0.14em] text-[#93a6a3] uppercase">
                    {audit.stepsTitle}
                  </h3>
                  <ol className="mt-4 grid gap-2.5">
                    {audit.steps.map((step, i) => (
                      <li key={step} className="flex items-center gap-3">
                        <span className="bg-mint text-on-mint inline-flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="text-muted mt-5 flex items-center gap-2 text-sm">
                    <IconCircleCheck size={18} aria-hidden="true" className="text-mint shrink-0" />
                    {audit.badgeNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
