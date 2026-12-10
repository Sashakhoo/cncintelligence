import { IconArrowUpRight, IconBrandWhatsapp, IconMail, IconMapPin } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { brand } from "@/content/site";
import { accentStyle } from "@/lib/accents";
import { getIcon } from "@/lib/icons";
import { whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";

/** Email fallback for when no WhatsApp number is configured. */
const mailto = (body: string) =>
  `mailto:${brand.email}?subject=${encodeURIComponent("Free AI audit")}&body=${encodeURIComponent(body)}`;

export function Contact({ contact }: { contact: SiteContent["contact"] }) {
  const wa = contact.whatsapp;
  const hasWhatsapp = whatsappLink() !== null;
  const linkFor = (message: string) => whatsappLink(message) ?? mailto(message);

  return (
    <Section id="contact" eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <Reveal>
          <div className="border-line bg-panel shadow-deep rounded-[var(--radius-card)] border p-5 sm:p-7">
            <h3 className="text-xl font-semibold">{wa.title}</h3>
            <p className="text-muted mt-1.5 text-sm">{hasWhatsapp ? wa.hint : wa.noNumber}</p>

            <SpotlightGroup className="mt-6 grid gap-3 sm:grid-cols-2">
              {wa.options.map((o, i) => (
                <li key={o.label}>
                  <a
                    href={linkFor(o.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={accentStyle(i)}
                    className="spotlight accent-edge group border-line bg-bg relative flex min-h-16 items-center gap-3.5 rounded-[var(--radius-card)] border p-4"
                  >
                    <IconTile icon={getIcon(o.icon)} />
                    <span className="flex-1 font-medium">{o.label}</span>
                    <IconArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="accent-text shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span className="sr-only">(opens {hasWhatsapp ? "WhatsApp" : "email"})</span>
                  </a>
                </li>
              ))}
            </SpotlightGroup>

            <LinkButton
              href={linkFor(wa.defaultMessage)}
              external
              size="lg"
              className="mt-6 w-full sm:w-auto"
            >
              {hasWhatsapp ? (
                <IconBrandWhatsapp size={20} aria-hidden="true" />
              ) : (
                <IconMail size={20} aria-hidden="true" />
              )}
              {hasWhatsapp ? wa.cta : contact.details.emailCta}
              <span className="sr-only">(opens in a new tab)</span>
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="border-line bg-panel-2 rounded-[var(--radius-card)] border p-6 sm:p-7">
            <h3 className="text-xl font-semibold">{contact.details.title}</h3>
            <dl className="mt-6 space-y-5">
              <div className="flex gap-3.5">
                <dt
                  style={accentStyle("sky")}
                  className="accent-tint inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border"
                >
                  <IconMail size={20} aria-hidden="true" />
                  <span className="sr-only">{contact.details.emailLabel}</span>
                </dt>
                <dd className="self-center">
                  <a
                    href={`mailto:${brand.email}`}
                    className="hover:text-mint inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline"
                  >
                    {brand.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3.5">
                <dt
                  style={accentStyle("coral")}
                  className="accent-tint inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border"
                >
                  <IconMapPin size={20} aria-hidden="true" />
                  <span className="sr-only">{contact.details.locationLabel}</span>
                </dt>
                <dd className="text-muted self-center">{contact.details.location}</dd>
              </div>
            </dl>
            <p className="text-muted border-line mt-6 border-t pt-5 text-sm">
              {contact.details.reply}
            </p>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
