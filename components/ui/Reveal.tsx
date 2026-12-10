"use client";

import { m } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  style?: CSSProperties;
};

/**
 * Subtle fade-up on scroll. With `MotionConfig reducedMotion="user"` (see MotionProvider),
 * the movement is dropped for users who prefer reduced motion.
 */
export function Reveal({ children, className, delay = 0, as = "div", style }: RevealProps) {
  const Comp = as === "li" ? m.li : m.div;
  return (
    <Comp
      className={className}
      style={style}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Comp>
  );
}
