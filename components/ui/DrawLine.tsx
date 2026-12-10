"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

type Props = { axis?: "x" | "y"; className?: string; delay?: number; children?: ReactNode };

/** A line that draws itself in when scrolled into view (transform only). */
export function DrawLine({ axis = "x", className, delay = 0, children }: Props) {
  const from = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const to = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
  return (
    <m.span
      aria-hidden="true"
      className={className}
      style={{ originX: 0, originY: 0 }}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay }}
    >
      {children}
    </m.span>
  );
}
