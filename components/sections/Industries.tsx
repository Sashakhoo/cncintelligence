import type { SiteContent } from "@/content/site";
import { Photo, photoExists } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Industries({ industries }: { industries: SiteContent["industries"] }) {
  const photos = industries.photos.filter((p) => photoExists(p.src));
  return (
    <Section
      id="industries"
      tone="panel"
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
        <ul className="grid max-w-4xl gap-x-10 text-lg sm:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((item) => (
            <li key={item.label} className="border-line border-b py-3">
              {item.label}
            </li>
          ))}
        </ul>
        <p className="text-muted mt-8 max-w-2xl">{industries.note}</p>
      </Reveal>
    </Section>
  );
}
