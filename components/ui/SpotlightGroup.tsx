"use client";

import type { PointerEvent, ReactNode } from "react";

type Props = { children: ReactNode; className?: string; as?: "ul" | "div" };

/**
 * One pointer listener for a group of `.spotlight` cards: writes the pointer position
 * into --x / --y on the hovered card, which drives the radial glow in globals.css.
 */
export function SpotlightGroup({ children, className, as = "ul" }: Props) {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as HTMLElement).closest<HTMLElement>(".spotlight");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  const Comp = as;
  return (
    <Comp className={className} onPointerMove={onPointerMove}>
      {children}
    </Comp>
  );
}
