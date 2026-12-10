import { IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { brand } from "@/content/site";
import { accentStyle } from "@/lib/accents";
import { whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";

/** Big "FREE AI AUDIT" offer band. Loud through size and one colour, not effects. */
export function AuditOffer({ audit }: { audit: SiteContent["audit"] }) {
  const href =
    whatsappLink(audit.message) ??
    `mailto:${brand.email}?subject=${encodeURIComponent("Free AI audit")}&body=${encodeURIComponent(audit.message)}`;
  const hasWhatsapp = href.startsWith("https://wa.me");
  const label = "text-muted text-sm font-semibold";

  return (
    <section
      id="free-audit"
      aria-labelledby="free-audit-title"
      style={accentStyle("amber")}
      className="border-line bg-bg relative scroll-mt-20 border-y py-20 md:py-28"
    >
      <div className="container-site">
        <Reveal>
          <div className="bg-panel rounded-[22px] border-2 border-[#ffc857] p-6 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
              <div>
                <Eyebrow>{audit.eyebrow}</Eyebrow>
                <h2
                  id="free-audit-title"
                  className="font-display text-[3.4rem] leading-[0.92] font-bold tracking-tight sm:text-7xl lg:text-[6.2rem]"
                >
                  <span className="text-amber block">FREE</span>
                  <span className="block">AI AUDIT</span>
                </h2>
                <p className="text-muted mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">
                  {audit.subtitle}
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <span className="border-amber text-amber inline-flex size-24 shrink-0 -rotate-6 items-center justify-center rounded-full border-[3px] text-2xl font-bold sm:size-28 sm:text-3xl">
                    {audit.badge}
                  </span>
                  <p className="font-medium">{audit.badgeNote}</p>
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
                <h3 className={label}>{audit.includesTitle}</h3>
                <ul className="mt-2">
                  {audit.includes.map((item) => (
                    <li key={item.title} className="border-line flex gap-3 border-b py-4">
                      <IconCircleCheck
                        size={22}
                        aria-hidden="true"
                        className="text-amber mt-0.5 shrink-0"
                      />
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-muted mt-1 text-sm leading-relaxed">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <h3 className={`${label} mt-8`}>{audit.stepsTitle}</h3>
                <ol className="mt-4 grid gap-2.5">
                  {audit.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="border-line inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
