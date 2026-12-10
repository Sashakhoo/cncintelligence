import { IconBrandWhatsapp, IconMail, IconMapPin } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { brand } from "@/content/site";
import { accentStyle } from "@/lib/accents";
import { whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "./ContactForm";

export function Contact({ contact }: { contact: SiteContent["contact"] }) {
  const wa = whatsappLink(contact.details.whatsappMessage);
  return (
    <Section id="contact" eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <ContactForm t={contact.form} />

        <Reveal>
          <aside className="border-line bg-panel-2 rounded-[var(--radius-card)] border p-6 sm:p-7">
            <h3 className="text-xl font-semibold">{contact.details.title}</h3>
            <dl className="mt-6 space-y-5">
              <div className="flex gap-3.5">
                <dt
                  style={accentStyle("sky")}
                  className="accent-tint inline-flex size-10 shrink-0 items-center justify-center rounded-[10px]"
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
                  className="accent-tint inline-flex size-10 shrink-0 items-center justify-center rounded-[10px]"
                >
                  <IconMapPin size={20} aria-hidden="true" />
                  <span className="sr-only">{contact.details.locationLabel}</span>
                </dt>
                <dd className="text-muted self-center">{contact.details.location}</dd>
              </div>
            </dl>
            {wa && (
              <LinkButton href={wa} external size="lg" variant="secondary" className="mt-7 w-full">
                <IconBrandWhatsapp size={20} className="text-mint" aria-hidden="true" />
                {contact.details.whatsappCta}
                <span className="sr-only">(opens in a new tab)</span>
              </LinkButton>
            )}
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
