"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/content/site";

type Products = SiteContent["products"];

/**
 * A tick counter (10 per second) that only runs while the demo is on screen.
 * With reduced motion it jumps straight to `still`, the finished frame.
 */
function useTicks(loop: number, still: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    // Advance two 100 ms steps every 200 ms: half the re-renders, same timing.
    const id = window.setInterval(() => setT((n) => (n + 2) % loop), 200);
    return () => window.clearInterval(id);
  }, [reduced, visible, loop]);

  return { ref, t: reduced ? still : t };
}

function Chrome({ title, right }: { title: string; right?: string }) {
  return (
    <div className="border-line flex items-center gap-3 border-b px-4 py-3">
      <span className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-[#ff8f98]/70" />
        <span className="size-2.5 rounded-full bg-[#f2c063]/70" />
        <span className="size-2.5 rounded-full bg-[#4fd8bb]/70" />
      </span>
      <span className="label-mono text-fg">{title}</span>
      {right && <span className="label-mono text-muted ml-auto hidden sm:inline">{right}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function LeadDemo({ demo, note }: { demo: Products["leadDemo"]; note: string }) {
  const n = demo.leads.length;
  const draftStart = n * 8 + 14;
  const draftEnd = draftStart + Math.ceil(demo.draft.length / 3);
  const loop = draftEnd + 45;
  const { ref, t } = useTicks(loop, draftEnd);

  const shown = Math.min(n, Math.floor(t / 8) + (t > 2 ? 1 : 0));
  const scored = (i: number) => t >= i * 8 + 6;
  const open = t >= n * 8 + 4;
  const chars = Math.max(0, Math.min(demo.draft.length, (t - draftStart) * 3));
  const top = demo.leads[0]!;

  return (
    <figure>
      <div
        ref={ref}
        role="img"
        aria-label={`${demo.title} demo: finds ${n} matching companies, scores them, shows contact details and drafts a first message.`}
        className="theme-navy text-fg overflow-hidden rounded-[var(--radius-card)] shadow-[0_30px_60px_-30px_rgb(23_33_43/0.7)]"
      >
        <div aria-hidden="true">
          <Chrome title={demo.title} right={`${shown} ${demo.found}`} />
          <div className="p-4 sm:p-5">
            <div className="border-line bg-panel flex items-center gap-2 rounded-full border px-4 py-2 text-[13px]">
              <span className="text-mint">⌕</span>
              <span className="truncate">{demo.search}</span>
              <span className="bg-mint ml-auto size-1.5 shrink-0 rounded-full" />
            </div>

            <ul className="mt-4 space-y-2">
              {demo.leads.map((l, i) => (
                <li
                  key={l.name}
                  className={`border-line rounded-[var(--radius-control)] border px-3 py-2.5 transition-all duration-500 ${
                    i < shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  } ${i === 0 && open ? "border-mint/60 bg-panel" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold">{l.name}</p>
                      <p className="text-muted truncate text-[12px]">
                        {l.place} · <span className="text-amber">{l.signal}</span>
                      </p>
                    </div>
                    <div className="w-20 shrink-0 text-right">
                      <p className="text-mint font-mono text-[13px]">
                        {scored(i) ? l.score : "··"}
                      </p>
                      <div className="bg-panel-2 mt-1 h-1 overflow-hidden rounded-full">
                        <div
                          className="bg-mint h-full rounded-full transition-[width] duration-700"
                          style={{ width: scored(i) ? `${l.score}%` : "0%" }}
                        />
                      </div>
                    </div>
                  </div>
                  {i === 0 && (
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                          {[top.person, top.phone, top.email].map((c) => (
                            <span
                              key={c}
                              className="border-line bg-bg rounded-full border px-2.5 py-1"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div
              className={`border-line bg-bg mt-4 rounded-[var(--radius-control)] border p-3 transition-opacity duration-500 ${
                t >= draftStart - 4 ? "opacity-100" : "opacity-0"
              }`}
            >
              <p className="label-mono text-muted">{demo.draftLabel}</p>
              <p className="mt-2 min-h-[4.5rem] text-[13px] leading-relaxed">
                {demo.draft.slice(0, chars)}
                {chars < demo.draft.length && <span className="text-mint">▍</span>}
              </p>
              <div className="mt-2 flex gap-2 text-[12px]">
                <span className="bg-mint text-on-mint rounded-full px-3 py-1 font-semibold">
                  Approve
                </span>
                <span className="border-line rounded-full border px-3 py-1">Edit</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="label-mono text-muted mt-3">{note}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */

const statusTone = {
  ok: "text-mint border-mint/40",
  watch: "text-amber border-amber/40",
  risk: "text-coral border-coral/50",
} as const;

export function TrackDemo({ demo, note }: { demo: Products["trackDemo"]; note: string }) {
  const alertStart = 34;
  const alertEnd = alertStart + Math.ceil(demo.alert.length / 3);
  const loop = alertEnd + 50;
  const { ref, t } = useTicks(loop, alertEnd);

  const filled = t >= 3;
  const judged = t >= 16;
  const flag = t >= 24;
  const chars = Math.max(0, Math.min(demo.alert.length, (t - alertStart) * 3));

  return (
    <figure>
      <div
        ref={ref}
        role="img"
        aria-label={`${demo.title} demo: compares ${demo.jobs.length} jobs against their plan, flags one at risk and sends a WhatsApp alert with the next step.`}
        className="theme-navy text-fg overflow-hidden rounded-[var(--radius-card)] shadow-[0_30px_60px_-30px_rgb(23_33_43/0.7)]"
      >
        <div aria-hidden="true">
          <Chrome title={demo.title} right={demo.today} />
          <div className="p-4 sm:p-5">
            <ul className="space-y-3">
              {demo.jobs.map((j, i) => {
                const st = j.status as keyof typeof statusTone;
                const hot = flag && st === "risk";
                return (
                  <li
                    key={j.name}
                    className={`border-line rounded-[var(--radius-control)] border px-3 py-2.5 transition-colors duration-500 ${
                      hot ? "border-coral/60 bg-panel" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold">{j.name}</p>
                        <p className="text-muted truncate text-[12px]">{j.step}</p>
                      </div>
                      <span
                        className={`label-mono shrink-0 rounded-full border px-2 py-0.5 transition-opacity duration-500 ${statusTone[st]} ${
                          judged ? "opacity-100" : "opacity-0"
                        } ${hot ? "motion-safe:animate-pulse" : ""}`}
                      >
                        {demo.statusLabels[st]}
                      </span>
                    </div>
                    <div className="bg-panel-2 relative mt-2 h-1.5 rounded-full">
                      <div
                        className={`h-full rounded-full transition-[width] duration-1000 ${
                          st === "risk" ? "bg-coral" : st === "watch" ? "bg-amber" : "bg-mint"
                        }`}
                        style={{
                          width: filled ? `${j.progress}%` : "0%",
                          transitionDelay: `${i * 120}ms`,
                        }}
                      />
                      <span
                        className="bg-fg absolute -top-1 h-3.5 w-0.5 rounded-full"
                        style={{ left: `${j.plan}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>

            <div
              className={`mt-4 rounded-[var(--radius-control)] bg-[#e6ecf1] p-3 text-[#17212b] transition-all duration-500 ${
                t >= alertStart - 4 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <p className="flex items-center gap-2 text-[12px] font-semibold text-[#00705d]">
                <span className="size-2 rounded-full bg-[#25d366]" />
                {demo.alertTitle}
              </p>
              <p className="mt-0.5 text-[11px] text-[#4d5966]">{demo.alertTo}</p>
              <p className="mt-2 min-h-[3.25rem] text-[13px] leading-relaxed">
                {demo.alert.slice(0, chars)}
                {chars < demo.alert.length && <span className="text-[#00705d]">▍</span>}
              </p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="label-mono text-muted mt-3">{note}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */

export function ReceiptDemo({ demo, note }: { demo: Products["receiptDemo"]; note: string }) {
  const nf = demo.fields.length;
  // 0–4 photo sent · 6–14 reading · then one field every 4 ticks · saved · /summary · bars
  const fieldsStart = 16;
  const savedAt = fieldsStart + nf * 4 + 2;
  const cmdAt = savedAt + 12;
  const sumAt = cmdAt + 8;
  const loop = sumAt + 60;
  const { ref, t } = useTicks(loop, sumAt + 10);
  const max = Math.max(...demo.summary.map((s) => s.value));

  const bubble = (on: boolean) =>
    `transition-all duration-500 ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;

  return (
    <figure>
      <div
        ref={ref}
        role="img"
        aria-label={`${demo.title} demo: a receipt photo sent on Telegram is read, filed to the expense sheet, and a /summary command returns spending by category.`}
        className="theme-navy text-fg overflow-hidden rounded-[var(--radius-card)] shadow-[0_30px_60px_-30px_rgb(23_33_43/0.7)]"
      >
        <div aria-hidden="true">
          <Chrome title={demo.title} right={demo.status} />
          <div className="flex min-h-[30rem] flex-col gap-3 p-4 text-[13px] sm:p-5">
            {/* Photo from staff */}
            <div className={`ml-auto w-40 ${bubble(t >= 1)}`}>
              <div className="rounded-[14px] rounded-br-sm bg-[#2b5278] p-1.5">
                <div className="relative overflow-hidden rounded-[10px] bg-[#f4f1ea] px-3 py-3 text-[#17212b]">
                  <div className="mx-auto h-1.5 w-16 rounded bg-[#17212b]/70" />
                  <div className="mt-2 space-y-1">
                    {[80, 60, 70, 50, 65].map((w, i) => (
                      <div key={i} className="flex justify-between gap-2">
                        <span className="h-1 rounded bg-[#17212b]/30" style={{ width: `${w}%` }} />
                        <span className="h-1 w-4 rounded bg-[#17212b]/40" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between border-t border-dashed border-[#17212b]/30 pt-1.5">
                    <span className="h-1.5 w-8 rounded bg-[#17212b]/70" />
                    <span className="h-1.5 w-6 rounded bg-[#17212b]/70" />
                  </div>
                  {/* scan line while reading */}
                  {t >= 6 && t < fieldsStart && (
                    <span className="absolute inset-x-0 h-6 animate-[scan_1.2s_linear_infinite] bg-gradient-to-b from-transparent via-[#4fd8bb]/50 to-transparent" />
                  )}
                </div>
                <p className="px-1.5 pt-1 text-right text-[10px] text-[#c9d6e2]">{demo.photo}</p>
              </div>
            </div>

            {/* Bot reply */}
            <div className={`max-w-[85%] ${bubble(t >= 6)}`}>
              <div className="bg-panel-2 rounded-[14px] rounded-bl-sm px-3.5 py-2.5">
                {t < fieldsStart ? (
                  <p className="text-muted">{demo.reading}</p>
                ) : (
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                    {demo.fields.map((f, i) => (
                      <div
                        key={f.label}
                        className={`col-span-2 grid grid-cols-subgrid transition-opacity duration-300 ${
                          t >= fieldsStart + i * 4 ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <dt className="text-muted">{f.label}</dt>
                        <dd className="font-semibold">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <p
                  className={`text-mint mt-2 flex items-center gap-1.5 text-[12px] transition-opacity duration-300 ${
                    t >= savedAt ? "opacity-100" : "opacity-0"
                  }`}
                >
                  ✓ {demo.saved}
                </p>
              </div>
            </div>

            {/* /summary */}
            <div className={`ml-auto ${bubble(t >= cmdAt)}`}>
              <p className="rounded-[14px] rounded-br-sm bg-[#2b5278] px-3.5 py-2 font-mono">
                {demo.command}
              </p>
            </div>

            <div className={`w-[85%] ${bubble(t >= sumAt)}`}>
              <div className="bg-panel-2 rounded-[14px] rounded-bl-sm px-3.5 py-3">
                <p className="font-semibold">{demo.summaryTitle}</p>
                <ul className="mt-2 space-y-2">
                  {demo.summary.map((s, i) => (
                    <li key={s.label}>
                      <div className="flex justify-between text-[12px]">
                        <span className="text-muted">{s.label}</span>
                        <span className="font-mono">{s.display}</span>
                      </div>
                      <div className="bg-bg mt-1 h-1.5 rounded-full">
                        <div
                          className="bg-mint h-full rounded-full transition-[width] duration-700"
                          style={{
                            width: t >= sumAt + 2 ? `${(s.value / max) * 100}%` : "0%",
                            transitionDelay: `${i * 150}ms`,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="label-mono text-muted mt-3">{note}</figcaption>
    </figure>
  );
}
