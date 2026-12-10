import type { CSSProperties } from "react";

/** Accent palette (tokens live in app/globals.css). Mint first: it's the brand colour. */
export const accents = ["mint", "sky", "amber", "coral", "lime", "orange"] as const;
export type Accent = (typeof accents)[number];

/** Inline style that sets --accent for an element and its children. */
export function accentStyle(i: number | Accent): CSSProperties {
  // Numbered items all use the brand colour: one accent reads calmer than a rainbow.
  const name = typeof i === "number" ? "mint" : i;
  return { "--accent": `var(--color-${name})` } as CSSProperties;
}

/** Accent per page section: colours the eyebrow label and a soft background glow. */
export const sectionAccents: Record<string, Accent> = {
  "free-audit": "amber",
  services: "mint",
  "how-we-work": "mint",
  industries: "mint",
  products: "mint",
  training: "mint",
  faq: "mint",
  contact: "mint",
};
