import type { SiteContent } from "@/content/site";
import { Photo, photoExists } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Founder note: a real name and face do more for trust than any animation. */
export function About({ about }: { about: SiteContent["about"] }) {
  const hasPhoto = photoExists(about.photo.src);
  return (
    <Section id="about" eyebrow={about.eyebrow}>
      <div className="grid items-start gap-10 md:grid-cols-[220px_1fr] md:gap-14 lg:grid-cols-[280px_1fr]">
        <Reveal>
          {hasPhoto ? (
            <Photo photo={about.photo} className="aspect-[4/5]" sizes="280px" />
          ) : (
            <div
              aria-hidden="true"
              className="border-line bg-panel font-display text-mint flex aspect-[4/5] items-center justify-center rounded-[var(--radius-card)] border text-6xl font-semibold"
            >
              {about.initials}
            </div>
          )}
          <p className="mt-4 font-semibold">{about.name}</p>
          <p className="text-muted text-sm">{about.role}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id="about-title"
            className="text-3xl font-semibold md:text-[2.5rem] md:leading-[1.15]"
          >
            {about.title}
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
            {about.body.map((para) => (
              <p key={para} className="text-muted">
                {para}
              </p>
            ))}
          </div>
          <p className="font-display mt-8 text-xl">— {about.signoff}</p>
        </Reveal>
      </div>
    </Section>
  );
}
