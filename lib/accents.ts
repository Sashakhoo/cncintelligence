import type { CSSProperties } from "react";

/** Accent palette (tokens live in app/globals.css). Mint first: it's the brand colour. */
export const accents = ["mint", "sky", "amber", "coral", "lime", "orange"] as const;
export type Accent = (typeof accents)[number];

/** Inline style that sets --accent for an element and its children. */
export function accentStyle(i: number | Accent): CSSProperties {
  const name = typeof i === "number" ? accents[i % accents.length] : i;
  return { "--accent": `var(--color-${name})` } as CSSProperties;
}

/** Accent per page section: colours the eyebrow label and a soft background glow. */
export const sectionAccents: Record<string, Accent> = {
  "free-audit": "amber",
  services: "mint",
  "how-we-work": "sky",
  industries: "amber",
  products: "coral",
  training: "lime",
  faq: "sky",
  contact: "mint",
};
