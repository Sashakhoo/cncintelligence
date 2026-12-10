import type { SiteContent } from "@/content/site";
import { Photo, photoExists } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { IndustryCard } from "./IndustryCard";

export function Industries({ industries }: { industries: SiteContent["industries"] }) {
  const photos = industries.photos.filter((p) => photoExists(p.src));
  return (
    <Section
      id="industries"
      eyebrow={industries.eyebrow}
      title={industries.title}
      intro={industries.intro}
    >
      {photos.length > 0 && (
        <div
          className={`mb-12 grid gap-4 ${photos.length >= 3 ? "md:grid-cols-3" : photos.length === 2 ? "md:grid-cols-2" : ""}`}
        >
          {photos.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 0.08}>
              <Photo
                photo={photo}
                className="aspect-[4/3]"
                sizes="(min-width: 768px) 400px, 100vw"
              />
            </Reveal>
          ))}
        </div>
      )}
      <Reveal>
        <p className="label-mono text-muted mb-6 max-w-none text-center">{industries.hint}</p>
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {industries.items.map((item, i) => (
          <Reveal as="li" key={item.label} delay={(i % 4) * 0.05} className="h-full">
            <IndustryCard item={item} labels={industries.labels} index={i} />
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className="text-muted mx-auto mt-10 max-w-2xl text-center">{industries.note}</p>
      </Reveal>
    </Section>
  );
}
