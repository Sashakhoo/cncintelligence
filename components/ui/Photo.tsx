import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { accentStyle, type Accent } from "@/lib/accents";
import { cn } from "./cn";

export type PhotoData = { src: string; alt: string; caption?: string; accent?: string };

/** True if the photo's file exists in /public (checked at build time). */
export function photoExists(src: string): boolean {
  if (!src.startsWith("/")) return true; // remote URL: assume it exists
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/**
 * A real-life photo, tinted to sit in the dark theme, with an optional caption chip.
 * Renders nothing if the file is missing, so an empty slot never shows a broken image.
 */
export function Photo({
  photo,
  className,
  sizes = "(min-width: 1024px) 400px, 100vw",
  priority = false,
}: {
  photo: PhotoData;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!photoExists(photo.src)) return null;
  return (
    <figure
      style={accentStyle((photo.accent as Accent) ?? "mint")}
      className={cn(
        "group border-line bg-panel-2 shadow-deep relative overflow-hidden rounded-[var(--radius-card)] border",
        className,
      )}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover saturate-[0.85] transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      {/* Darken the bottom for the caption and add a faint accent tint so photos match the palette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b0f10e6] via-[#0b0f1040] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 mix-blend-color"
        style={{ backgroundColor: "var(--accent)" }}
      />
      {photo.caption && (
        <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0f10b3] px-3 py-1.5 text-sm backdrop-blur-sm">
          <span aria-hidden="true" className="accent-bg size-1.5 rounded-full" />
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}
