import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { Photo, photoExists } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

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
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {industries.items.map((item, i) => {
          const Icon = getIcon(item.icon);
          return (
            <Reveal
              as="li"
              key={item.label}
              delay={(i % 4) * 0.05}
              className="border-line bg-panel/70 flex aspect-[4/3] flex-col items-center justify-between rounded-[var(--radius-card)] border p-4 text-center sm:p-6"
            >
              <h3 className="text-[15px] font-semibold sm:text-base">{item.label}</h3>
              <Icon
                size={56}
                stroke={0.9}
                aria-hidden="true"
                className="text-fg/70 my-auto pt-3 sm:size-[72px]"
              />
            </Reveal>
          );
        })}
      </ul>
      <Reveal>
        <p className="text-muted mx-auto mt-10 max-w-2xl text-center">{industries.note}</p>
      </Reveal>
    </Section>
  );
}
