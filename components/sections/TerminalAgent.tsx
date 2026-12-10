"use client";

import { useEffect, useMemo, useState } from "react";
import type { SiteContent } from "@/content/site";

type Terminal = SiteContent["hero"]["terminal"];
type Line = Terminal["jobs"][number][number];

const CHAR_MS = 45;
const CHARS_PER_TICK = 4;
const LINE_PAUSE = 420;
const JOB_PAUSE = 2600;
const ROWS = 9;

const tone: Record<string, string> = {
  cmd: "text-[#8dffcf]",
  out: "text-[#5fcf9f]",
  ok: "text-[#b8ffe0]",
  warn: "text-[#ffc857]",
  dim: "text-[#3f8f6c]",
};

function useClock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kuala_Lumpur",
      }).format(new Date());
    setNow(fmt());
    const id = window.setInterval(() => setNow(fmt()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/**
 * Green-phosphor terminal for the hero computer: an AI agent works through example jobs,
 * line by line, while the strip at the bottom shows which stage it's in.
 */
export function TerminalAgent({
  t,
  label,
  caption,
}: {
  t: Terminal;
  label: string;
  caption: string;
}) {
  const [job, setJob] = useState(0);
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [reduced, setReduced] = useState(false);
  const clock = useClock();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const lines = t.jobs[job] as readonly Line[];

  // Typewriter: characters, then a pause per line, then a pause per job.
  useEffect(() => {
    if (reduced) return;
    const current = lines[line];
    let id: number;
    if (!current) {
      id = window.setTimeout(() => {
        setJob((j) => (j + 1) % t.jobs.length);
        setLine(0);
        setChars(0);
      }, JOB_PAUSE);
    } else if (chars < current.text.length) {
      id = window.setTimeout(() => setChars((c) => c + CHARS_PER_TICK), CHAR_MS);
    } else {
      id = window.setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, LINE_PAUSE);
    }
    return () => window.clearTimeout(id);
  }, [reduced, lines, line, chars, t.jobs.length]);

  const visible = reduced ? lines.length : line + 1;
  const stage = useMemo(() => {
    if (reduced) return 3;
    const l = lines[Math.min(line, lines.length - 1)];
    return l?.stage ?? 0;
  }, [reduced, lines, line]);
  const done = !reduced && line >= lines.length;

  return (
    <div
      role="img"
      aria-label={label}
      className="terminal-phosphor flex aspect-[4/3.4] flex-col bg-[#04100b] font-mono text-[10px] leading-[1.6] sm:aspect-[4/3] sm:text-[13px]"
    >
      {/* Status bar */}
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-3 bg-[#8dffcf] px-3 py-1 text-[#04100b] sm:px-4"
      >
        <span className="font-bold tracking-[0.12em]">{t.title}</span>
        <span className="tracking-[0.12em]">
          <span className="hidden sm:inline">
            JOB {job + 1}/{t.jobs.length} ·{" "}
          </span>
          {t.status} · {clock || "--:--"}
        </span>
      </div>

      {/* Log */}
      <div aria-hidden="true" className="flex-1 overflow-hidden px-3 pt-3 sm:px-5 sm:pt-4">
        {lines.slice(Math.max(0, visible - ROWS), visible).map((l, i, arr) => {
          const isTyping = !reduced && i === arr.length - 1 && !done;
          const text = isTyping ? l.text.slice(0, chars) : l.text;
          return (
            <p
              key={`${job}-${l.text}`}
              className={`max-w-none whitespace-pre-wrap sm:whitespace-pre ${tone[l.kind] ?? tone.out}`}
            >
              {text}
              {isTyping && <span className="terminal-cursor">█</span>}
            </p>
          );
        })}
        {(done || reduced) && (
          <p className="max-w-none text-[#8dffcf]">
            &gt; <span className="terminal-cursor">█</span>
          </p>
        )}
      </div>

      {/* Pipeline strip */}
      <div aria-hidden="true" className="border-t border-[#1d4a37] px-3 py-2.5 sm:px-5 sm:py-3">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {t.stages.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-1.5 sm:gap-2">
              <span
                className={`min-w-0 flex-1 truncate border px-0.5 py-1 text-center text-[8px] tracking-[0.08em] transition-colors duration-300 sm:px-1 sm:tracking-[0.14em] sm:text-[inherit] ${
                  i === stage
                    ? "border-[#8dffcf] bg-[#8dffcf] text-[#04100b]"
                    : i < stage
                      ? "border-[#3f8f6c] text-[#8dffcf]"
                      : "border-[#1d4a37] text-[#3f8f6c]"
                }`}
              >
                {s}
              </span>
              {i < t.stages.length - 1 && (
                <span className={i < stage ? "text-[#8dffcf]" : "text-[#1d4a37]"}>→</span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 max-w-none text-[9px] tracking-[0.14em] text-[#3f8f6c] uppercase sm:text-[10px]">
          {caption}
        </p>
      </div>
    </div>
  );
}
