"use client";

import {
  IconBell,
  IconBrandWhatsapp,
  IconFileText,
  IconTable,
  type Icon,
} from "@tabler/icons-react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { SiteContent } from "@/content/site";

type DiagramContent = SiteContent["hero"]["diagram"];

const INPUT_ICONS: Icon[] = [IconBrandWhatsapp, IconFileText, IconTable];
/** Colour per data source / output (matches the palette in globals.css). */
const C = {
  mint: "#00dcb4",
  sky: "#4cc9f0",
  amber: "#ffc857",
  coral: "#ff7a85",
  lime: "#a8e06a",
} as const;
const INPUT_COLORS = [C.lime, C.coral, C.sky];
// Edge order: 3 inputs, then dashboard output, then alert output.
const EDGE_COLORS = [...INPUT_COLORS, C.sky, C.amber];
const INPUT_Y = [34, 128, 222]; // top of each input node (height 52)
const NODE_H = 52;
const CORE = { cx: 228, cy: 154, r: 52 };
const OUT_X = 330;

/** Typed helper for passing CSS custom properties through `style`. */
const vars = (v: Record<string, string>) => v as CSSProperties;
const PACKET_S = 2.4; // seconds for one packet to travel an edge

const fade = (i: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5, delay: 0.15 + i * 0.12 },
});

export function HeroDiagram({ d }: { d: DiagramContent }) {
  return (
    <div className="theme-dark border-line bg-panel shadow-deep relative overflow-hidden rounded-[var(--radius-card)] border">
      {/* Window chrome */}
      <div className="border-line bg-panel-2 flex items-center gap-3 border-b px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <p className="text-muted truncate font-mono text-xs">
          {d.windowTitle.replace(/ — running$/, "")}
          <span className="text-mint"> — running</span>
        </p>
        <span aria-hidden="true" className="relative ml-auto flex size-2">
          <span className="bg-mint absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden" />
          <span className="bg-mint relative inline-flex size-2 rounded-full shadow-[0_0_8px_#00dcb4]" />
        </span>
      </div>

      <div className="bg-grid px-3 pt-4 pb-2 sm:px-5">
        <Pipeline d={d} />
      </div>

      <TypedLog lines={d.log} />
      <p className="text-muted/80 border-line border-t px-4 py-2 font-mono text-[11px] sm:px-5">
        {d.caption}
      </p>
    </div>
  );
}

function Pipeline({ d }: { d: DiagramContent }) {
  const inEdges = INPUT_Y.map((y) => {
    const sy = y + NODE_H / 2;
    const ex = CORE.cx - CORE.r;
    return `M 128 ${sy} C 158 ${sy}, ${ex - 30} ${CORE.cy}, ${ex} ${CORE.cy}`;
  });
  const sx = CORE.cx + CORE.r;
  const outEdges = [
    `M ${sx} ${CORE.cy} C ${sx + 24} ${CORE.cy}, ${OUT_X - 24} 80, ${OUT_X} 80`,
    `M ${sx} ${CORE.cy} C ${sx + 24} ${CORE.cy}, ${OUT_X - 24} 240, ${OUT_X} 240`,
  ];
  const bars = [22, 34, 18, 40, 30, 46];

  return (
    <svg
      viewBox="0 0 450 312"
      role="img"
      aria-label={d.ariaLabel}
      className="block h-auto w-full"
      fontFamily="var(--font-jetbrains-mono), monospace"
    >
      <defs>
        <radialGradient id="core-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00dcb4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#00dcb4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bar-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={C.mint} />
          <stop offset="100%" stopColor={C.sky} />
        </linearGradient>
      </defs>

      {/* Connectors */}
      <g fill="none" stroke="#00dcb4" strokeWidth="1.6" strokeLinecap="round">
        {[...inEdges, ...outEdges].map((p, i) => (
          <g key={i}>
            <path d={p} stroke="#22302f" strokeWidth="3" />
            <path d={p} className="flow-line" stroke={EDGE_COLORS[i]} strokeOpacity="0.85" />
          </g>
        ))}
      </g>

      {/* Data packets: inputs travel into the core, then results travel out. Hidden for reduced motion. */}
      <g className="packets" aria-hidden="true">
        {[...inEdges, ...outEdges].map((p, i) => {
          const isOut = i >= inEdges.length;
          const begin = `${isOut ? 1.3 + (i - inEdges.length) * 0.5 : 0.6 + i * 0.35}s`;
          return (
            <g key={i} opacity="0">
              <circle r="6" fill={EDGE_COLORS[i]} opacity="0.3" />
              <circle r="2.8" fill="#ffffff" />
              <animateMotion
                dur={`${PACKET_S}s`}
                begin={begin}
                repeatCount="indefinite"
                path={p}
                calcMode="spline"
                keyPoints="0;1"
                keyTimes="0;1"
                keySplines="0.45 0 0.55 1"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.1;0.85;1"
                dur={`${PACKET_S}s`}
                begin={begin}
                repeatCount="indefinite"
              />
            </g>
          );
        })}
      </g>

      {/* Inputs */}
      {d.inputs.map((label, i) => {
        const I = INPUT_ICONS[i] ?? IconFileText;
        const color = INPUT_COLORS[i] ?? C.mint;
        const y = INPUT_Y[i] ?? 0;
        return (
          <m.g key={label} {...fade(i)}>
            <rect
              x="4"
              y={y}
              width="124"
              height={NODE_H}
              rx="10"
              fill="#162024"
              stroke="#22302f"
              className="node-ping"
              style={vars({ "--d": `${0.6 + i * 0.35}s`, "--accent": color })}
            />
            <rect x="14" y={y + 13} width="26" height="26" rx="7" fill={color} fillOpacity="0.14" />
            <I x={18} y={y + 17} width={18} height={18} stroke={1.8} color={color} />
            <text x="48" y={y + 31} fill="#e8f1ef" fontSize="10.5">
              {label}
            </text>
          </m.g>
        );
      })}

      {/* Core */}
      <m.g {...fade(3)}>
        <circle
          className="ripple"
          cx={CORE.cx}
          cy={CORE.cy}
          r={CORE.r}
          fill="none"
          stroke="#00dcb4"
          strokeWidth="1.5"
        />
        <circle
          className="core-glow"
          cx={CORE.cx}
          cy={CORE.cy}
          r={CORE.r + 24}
          fill="url(#core-grad)"
        />
        <circle
          cx={CORE.cx}
          cy={CORE.cy}
          r={CORE.r}
          fill="#0b0f10"
          stroke="#00dcb4"
          strokeWidth="2"
        />
        <circle
          cx={CORE.cx}
          cy={CORE.cy}
          r={CORE.r - 7}
          fill="none"
          stroke="#00dcb477"
          strokeDasharray="2 4"
          className="spin-slow"
        />
        <text
          x={CORE.cx}
          y={CORE.cy - 2}
          textAnchor="middle"
          fill="#e8f1ef"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          {d.core.title}
        </text>
        <text x={CORE.cx} y={CORE.cy + 15} textAnchor="middle" fill="#00dcb4" fontSize="7.5">
          {d.core.subtitle}
        </text>
      </m.g>

      {/* Output: dashboard */}
      <m.g {...fade(4)}>
        <rect x={OUT_X} y="30" width="116" height="100" rx="10" fill="#162024" stroke="#22302f" />
        <text x={OUT_X + 12} y="50" fill="#93a6a3" fontSize="10">
          {d.outputs.dashboard}
        </text>
        <line x1={OUT_X + 12} x2={OUT_X + 104} y1="117" y2="117" stroke="#22302f" />
        {bars.map((h, i) => (
          <g
            key={i}
            className="bar-bob"
            style={vars({ "--d": `${1.8 + i * 0.22}s`, "--s": `${0.55 + ((i * 7) % 4) * 0.12}` })}
          >
            <m.rect
              x={OUT_X + 14 + i * 15}
              width="9"
              rx="2"
              fill={i === bars.length - 1 ? C.amber : "url(#bar-grad)"}
              fillOpacity={i === bars.length - 1 ? 1 : 0.75}
              initial={{ height: 0, y: 117 }}
              animate={{ height: h, y: 117 - h }}
              transition={{ duration: 0.6, delay: 0.9 + i * 0.08, ease: "easeOut" }}
            />
          </g>
        ))}
      </m.g>

      {/* Output: alert */}
      <m.g {...fade(5)}>
        <rect
          x={OUT_X}
          y="210"
          width="116"
          height="60"
          rx="10"
          fill="#162024"
          stroke="#ffc85766"
          className="alert-flash"
        />
        <rect
          x={OUT_X + 10}
          y="225"
          width="30"
          height="30"
          rx="8"
          fill={C.amber}
          fillOpacity="0.15"
        />
        <g className="bell-ring">
          <IconBell x={OUT_X + 15} y={230} width={20} height={20} stroke={1.8} color={C.amber} />
        </g>
        <text x={OUT_X + 48} y="238" fill="#e8f1ef" fontSize="10">
          {d.outputs.alert}
        </text>
        <text x={OUT_X + 48} y="253" fill="#93a6a3" fontSize="9">
          {d.outputs.alertSub}
        </text>
      </m.g>
    </svg>
  );
}

const CHAR_MS = 26;
const LINE_PAUSE_MS = 450;

function TypedLog({ lines }: { lines: DiagramContent["log"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const full = useMemo(() => lines.map((l) => `${l.mark} ${l.text}`), [lines]);
  const total = full.reduce((n, l) => n + l.length, 0);
  const [typed, setTyped] = useState(0); // characters typed across all lines

  useEffect(() => {
    if (reduce) {
      setTyped(total);
      return;
    }
    if (!inView || typed >= total) return;
    // Pause at the start of each new line.
    let acc = 0;
    let atLineStart = false;
    for (const l of full) {
      if (typed === acc && acc > 0) atLineStart = true;
      acc += l.length;
    }
    const t = window.setTimeout(
      () => setTyped((n) => n + 1),
      atLineStart || typed === 0 ? LINE_PAUSE_MS : CHAR_MS,
    );
    return () => window.clearTimeout(t);
  }, [inView, reduce, typed, total, full]);

  let remaining = typed;
  return (
    <div
      ref={ref}
      className="border-line bg-bg/60 border-t px-4 py-3 font-mono text-[12px] leading-6 sm:px-5 sm:text-[13px]"
    >
      <p className="sr-only">{full.join(". ")}</p>
      <ul aria-hidden="true">
        {full.map((line, i) => {
          const shown = Math.max(0, Math.min(line.length, remaining));
          remaining -= line.length;
          const active = shown > 0 && (shown < line.length || i === full.length - 1);
          const isArrow = lines[i]?.mark === "→";
          return (
            <li key={i} className="relative">
              {/* Ghost text reserves the final height so nothing shifts while typing */}
              <span className="invisible">
                {line}
                <span className="ml-0.5 inline-block w-[7px]" />
              </span>
              <span className="absolute inset-0">
                <span className={isArrow ? "text-sky" : "text-fg"}>
                  <span className={isArrow ? "text-sky" : "text-lime"}>
                    {line.slice(0, Math.min(shown, 1))}
                  </span>
                  <Highlight text={line.slice(1, shown)} />
                </span>
                {active && (
                  <span className="caret bg-mint ml-0.5 inline-block h-3.5 w-[7px] align-middle" />
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Tiny syntax highlighter for the log: numbers and times in amber. */
function Highlight({ text }: { text: string }) {
  const parts = text.split(/(\d+(?::\d+)?(?:\s?[ap]m)?)/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="text-amber">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
