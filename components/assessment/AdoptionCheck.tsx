"use client";

import {
  IconArrowLeft,
  IconArrowRight,
  IconBrandWhatsapp,
  IconCheck,
  IconMicrophone,
  IconPlayerStopFilled,
  IconPrinter,
  IconRefresh,
} from "@tabler/icons-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  type Answers,
  type Area,
  type Mode,
  type Question,
  UNSURE,
  areas,
  booking,
  bookingLink,
  check,
  opportunities,
  questions,
  report,
  stages,
  story,
  storyKeywords,
} from "@/content/assessment";
import { Button, LinkButton } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { ReportEmail } from "./ReportEmail";
import { useSpeech } from "./useSpeech";

const STORAGE_KEY = "cnc-ai-check-v1";
const STORY_STEP = "story";
const AREA_ORDER: Area[] = ["data", "process", "people", "tools"];
const HOURS: Record<string, string> = {
  lt5: "under 5 hours",
  "5-15": "5 to 15 hours",
  "15-40": "15 to 40 hours",
  "40+": "more than 40 hours",
};

type Saved = { answers: Answers; story: string; step: number; done: boolean };

const byId = Object.fromEntries(questions.map((q) => [q.id, q])) as Record<string, Question>;

/** The questions this visitor sees, given the version they chose and their answers so far. */
function stepsFor(answers: Answers): string[] {
  const mode = (answers.mode?.[0] ?? "simple") as Mode;
  const ids: string[] = [];
  for (const q of questions) {
    if (q.only && q.only !== mode) continue;
    if (q.skip?.(answers)) continue;
    ids.push(q.id);
    if (q.id === "pains") ids.push(STORY_STEP);
  }
  return ids;
}

/** The label of the answer picked for a question, or null. */
function labelFor(id: string, answers: Answers): string | null {
  const picked = answers[id]?.[0];
  return byId[id]?.options.find((o) => o.id === picked)?.label ?? null;
}

/** Time-wasters mentioned in the visitor's own words. */
function painsFromStory(text: string): string[] {
  const t = text.toLowerCase();
  return Object.entries(storyKeywords)
    .filter(([, words]) => words.some((w) => t.includes(w)))
    .map(([id]) => id);
}

function score(answers: Answers, steps: string[]) {
  const sums: Record<Area, number[]> = { data: [], process: [], people: [], tools: [] };
  for (const id of steps) {
    const q = byId[id];
    const picked = answers[id];
    if (!q || !picked) continue;
    for (const optId of picked) {
      const s = q.options.find((o) => o.id === optId)?.score;
      if (!s) continue;
      for (const [area, v] of Object.entries(s) as [Area, number][]) sums[area].push(v);
    }
  }
  const byArea = Object.fromEntries(
    AREA_ORDER.map((a) => [
      a,
      sums[a].length ? sums[a].reduce((x, y) => x + y, 0) / sums[a].length : null,
    ]),
  ) as Record<Area, number | null>;
  const known = AREA_ORDER.map((a) => byArea[a]).filter((v): v is number => v !== null);
  const overall = known.length ? known.reduce((x, y) => x + y, 0) / known.length : 0;
  const stage = [...stages].reverse().find((s) => overall >= s.min) ?? stages[0];
  const weakest = AREA_ORDER.filter((a) => byArea[a] !== null).sort(
    (a, b) => (byArea[a] ?? 0) - (byArea[b] ?? 0),
  )[0];
  return { byArea, stage, weakest };
}

export function AdoptionCheck({ qrSvg }: { qrSvg: string }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [storyText, setStoryText] = useState("");
  const [step, setStep] = useState(-1); // -1 = intro
  const [done, setDone] = useState(false);
  const [unsureRun, setUnsureRun] = useState(0);
  const [offerSwitch, setOfferSwitch] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Restore a previous attempt.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const s = JSON.parse(raw) as Saved;
      setAnswers(s.answers ?? {});
      setStoryText(s.story ?? "");
      if (s.done) {
        setDone(true);
        setStep(0);
      } else if (s.step > 0) {
        setHasSaved(true);
        setStep(-1);
      }
    } catch {
      /* ignore broken storage */
    }
  }, []);

  const steps = useMemo(() => stepsFor(answers), [answers]);
  const mode = (answers.mode?.[0] ?? "simple") as Mode;
  const simple = mode === "simple";

  useEffect(() => {
    if (step < 0 && !done) return;
    const s: Saved = { answers, story: storyText, step, done };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch {
      /* storage full or blocked */
    }
  }, [answers, storyText, step, done]);

  // Move focus to the new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (step >= 0) headingRef.current?.focus({ preventScroll: true });
    if (step >= 0 || done) {
      const top = rootRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step, done]);

  const advance = useCallback((nextAnswers: Answers) => {
    const nextSteps = stepsFor(nextAnswers);
    setStep((i) => {
      const n = i + 1;
      if (n >= nextSteps.length) {
        setDone(true);
        return i;
      }
      return n;
    });
  }, []);

  const id = steps[step];
  const q = id ? byId[id] : undefined;

  const choose = (optId: string) => {
    if (!q) return;
    if (q.multi) {
      const cur = answers[q.id] ?? [];
      const next = cur.includes(optId)
        ? cur.filter((x) => x !== optId)
        : [...cur, optId].slice(-q.multi);
      setAnswers({ ...answers, [q.id]: next });
      return;
    }
    const next = { ...answers, [q.id]: [optId] };
    setAnswers(next);
    // Two "Not sure" answers in a row in the detailed version: offer the short one.
    const run = optId === UNSURE ? unsureRun + 1 : 0;
    setUnsureRun(run);
    if (run >= 2 && mode === "detailed") {
      setOfferSwitch(true);
      return;
    }
    window.setTimeout(() => advance(next), 160);
  };

  const switchToSimple = () => {
    const next: Answers = { ...answers, mode: ["simple"] };
    const nextSteps = stepsFor(next);
    const firstOpen = nextSteps.findIndex((s, i) => i > 0 && s !== STORY_STEP && !next[s]);
    setAnswers(next);
    setOfferSwitch(false);
    setUnsureRun(0);
    if (firstOpen < 0) setDone(true);
    else setStep(firstOpen);
  };

  const restart = () => {
    setAnswers({});
    setStoryText("");
    setDone(false);
    setHasSaved(false);
    setUnsureRun(0);
    setOfferSwitch(false);
    setStep(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  /* ---------------------------- Intro ---------------------------- */
  if (step < 0 && !done) {
    return (
      <div
        ref={rootRef}
        className="border-line bg-panel/80 rounded-[var(--radius-card)] border p-6 sm:p-10"
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {check.points.map((p) => (
            <li key={p} className="label-mono text-muted flex items-center gap-2">
              <IconCheck size={14} aria-hidden="true" className="text-mint" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {hasSaved ? (
            <>
              <Button
                size="lg"
                onClick={() =>
                  setStep(
                    Math.max(
                      1,
                      steps.findIndex((s) => !answers[s] && s !== STORY_STEP),
                    ),
                  )
                }
              >
                {check.resume}
                <IconArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button size="lg" variant="secondary" onClick={restart}>
                {check.restart}
              </Button>
            </>
          ) : (
            <Button size="lg" onClick={() => setStep(0)} className="min-h-14 px-8 text-base">
              {check.start}
              <IconArrowRight size={18} aria-hidden="true" />
            </Button>
          )}
        </div>
        <p className="text-muted mt-6 text-sm">{check.privacy}</p>
      </div>
    );
  }

  /* ---------------------------- Report ---------------------------- */
  if (done) {
    return (
      <div ref={rootRef}>
        <Report
          answers={answers}
          storyText={storyText}
          steps={steps}
          onRestart={restart}
          qrSvg={qrSvg}
        />
      </div>
    );
  }

  /* ---------------------------- Questions ---------------------------- */
  const total = steps.length;
  const progress = Math.round((step / total) * 100);

  return (
    <div ref={rootRef} className="border-line bg-panel/80 rounded-[var(--radius-card)] border">
      <div className="border-line flex items-center justify-between gap-4 border-b px-5 py-3 sm:px-8">
        <p className="label-mono text-muted" aria-live="polite">
          {step === 0 ? " " : check.progress(step, total - 1)}
        </p>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="label-mono text-muted hover:text-fg inline-flex min-h-11 items-center gap-1.5"
          >
            <IconArrowLeft size={14} aria-hidden="true" />
            {check.back}
          </button>
        )}
      </div>
      <div className="bg-line h-0.5" aria-hidden="true">
        <div
          className="bg-mint h-full transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-5 sm:p-8 lg:p-10">
        {offerSwitch ? (
          <div>
            <h2 ref={headingRef} tabIndex={-1} className="text-3xl outline-none sm:text-4xl">
              {check.switchOffer}
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={switchToSimple}>
                {check.switchYes}
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => {
                  setOfferSwitch(false);
                  setUnsureRun(0);
                  advance(answers);
                }}
              >
                {check.switchNo}
              </Button>
            </div>
          </div>
        ) : id === STORY_STEP ? (
          <StoryStep
            headingRef={headingRef}
            simple={simple}
            text={storyText}
            setText={setStoryText}
            onNext={() => advance(answers)}
          />
        ) : q ? (
          <div>
            <h2
              id={`q-${q.id}`}
              ref={headingRef}
              tabIndex={-1}
              className="text-3xl outline-none sm:text-[2.6rem]"
            >
              {simple && q.plainTitle ? q.plainTitle : q.title}
            </h2>
            {(q.help || q.multi) && (
              <p className="text-muted mt-3">
                {q.help}
                {q.multi && <span className="label-mono ml-1">{check.pickUpTo(q.multi)}</span>}
              </p>
            )}
            <div
              role={q.multi ? "group" : "radiogroup"}
              aria-labelledby={`q-${q.id}`}
              onKeyDown={moveFocus}
              className={cn(
                "mt-7 grid gap-2.5",
                q.options.length > 5 && !simple && "sm:grid-cols-2",
              )}
            >
              {[...q.options, ...(q.unsure ? [{ id: UNSURE, label: check.unsureLabel }] : [])].map(
                (o, i) => {
                  const selected = answers[q.id]?.includes(o.id) ?? false;
                  const anySelected = (answers[q.id]?.length ?? 0) > 0;
                  // Radios: one tab stop (the chosen answer, or the first); arrows move between them.
                  const tabIndex = q.multi || selected || (!anySelected && i === 0) ? 0 : -1;
                  const label = simple && "plain" in o && o.plain ? o.plain : o.label;
                  const hint = "hint" in o ? o.hint : undefined;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      role={q.multi ? "checkbox" : "radio"}
                      aria-checked={selected}
                      tabIndex={tabIndex}
                      onClick={() => choose(o.id)}
                      className={cn(
                        "group flex min-h-14 w-full items-center gap-4 rounded-[var(--radius-control)] border px-4 py-3 text-left transition-colors",
                        selected ? "border-fg bg-bg" : "border-line bg-panel hover:border-fg/50",
                        o.id === UNSURE && "text-muted",
                        simple ? "text-lg" : "text-base",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex size-5 shrink-0 items-center justify-center border transition-colors",
                          q.multi ? "rounded-[3px]" : "rounded-full",
                          selected ? "border-fg bg-fg text-bg" : "border-fg/30",
                        )}
                      >
                        {selected && <IconCheck size={13} stroke={3} />}
                      </span>
                      <span>
                        <span className="block font-medium">{label}</span>
                        {hint && <span className="text-muted mt-0.5 block text-sm">{hint}</span>}
                      </span>
                    </button>
                  );
                },
              )}
            </div>
            {q.multi && (
              <Button
                size="lg"
                className="mt-7"
                onClick={() => advance(answers)}
                disabled={!answers[q.id]?.length}
              >
                {check.next}
                <IconArrowRight size={18} aria-hidden="true" />
              </Button>
            )}
            {mode === "detailed" && step > 0 && (
              <p className="mt-8">
                <button
                  type="button"
                  onClick={switchToSimple}
                  className="text-muted hover:text-fg text-sm underline underline-offset-4"
                >
                  {check.switchToSimple}
                </button>
              </p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Arrow keys move focus between the answers of a question (WAI-ARIA radio pattern). */
function moveFocus(e: React.KeyboardEvent<HTMLDivElement>) {
  const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
  if (!keys.includes(e.key)) return;
  const items = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("button")];
  const i = items.indexOf(document.activeElement as HTMLButtonElement);
  if (i < 0) return;
  e.preventDefault();
  const n = items.length;
  const next =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? n - 1
        : e.key === "ArrowDown" || e.key === "ArrowRight"
          ? (i + 1) % n
          : (i - 1 + n) % n;
  items[next]?.focus();
}

/* ------------------------------------------------------------------ */

function StoryStep({
  headingRef,
  simple,
  text,
  setText,
  onNext,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  simple: boolean;
  text: string;
  setText: (t: string) => void;
  onNext: () => void;
}) {
  const [lang, setLang] = useState<string>(story.languages[0].code);
  const textRef = useRef(text);
  textRef.current = text;
  const speech = useSpeech((phrase) => {
    const cur = textRef.current;
    setText(cur ? `${cur.replace(/\s+$/, "")} ${phrase}` : phrase);
  });
  const picked = painsFromStory(text);

  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="text-3xl outline-none sm:text-[2.6rem]">
        {simple ? story.plainTitle : story.title}
      </h2>
      <p className="text-muted mt-3">{story.help}</p>

      {speech.supported ? (
        <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => (speech.listening ? speech.stop() : speech.start(lang))}
            aria-pressed={speech.listening}
            className={cn(
              "relative inline-flex size-20 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
              speech.listening
                ? "border-[#be3a46] bg-[#be3a46] text-white"
                : "border-fg bg-fg text-bg hover:bg-mint hover:border-mint",
            )}
          >
            {speech.listening && (
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-ping rounded-full bg-[#be3a46]/40 motion-reduce:hidden"
              />
            )}
            {speech.listening ? (
              <IconPlayerStopFilled size={28} aria-hidden="true" />
            ) : (
              <IconMicrophone size={32} aria-hidden="true" />
            )}
            <span className="sr-only">{speech.listening ? story.stop : story.mic}</span>
          </button>
          <div>
            <p className="font-medium">{speech.listening ? story.listening : story.mic}</p>
            <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Language">
              {story.languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  role="radio"
                  aria-checked={lang === l.code}
                  disabled={speech.listening}
                  onClick={() => setLang(l.code)}
                  className={cn(
                    "min-h-9 rounded-[3px] border px-2.5 text-sm transition-colors disabled:opacity-50",
                    lang === l.code ? "border-fg bg-bg" : "border-line hover:border-fg/50",
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-muted mt-6 text-sm">{story.noMic}</p>
      )}
      {speech.error && (
        <p role="alert" className="mt-4 text-sm text-[#be3a46]">
          {speech.error === "denied" ? story.denied : story.failed}
        </p>
      )}

      <label className="mt-6 block">
        <span className="label-mono text-muted">{story.label}</span>
        <textarea
          value={text + (speech.interim ? ` ${speech.interim}` : "")}
          onChange={(e) => setText(e.target.value)}
          readOnly={speech.listening}
          rows={4}
          placeholder={story.placeholder}
          className="border-line bg-bg focus:border-fg placeholder:text-muted/70 mt-2 block w-full rounded-[var(--radius-control)] border px-4 py-3 text-base leading-relaxed outline-none"
        />
      </label>
      {picked.length > 0 && (
        <p className="text-muted mt-3 text-sm">
          {story.picked}{" "}
          <span className="text-fg">
            {picked
              .map((p) => opportunities[p]?.title)
              .filter(Boolean)
              .join(" · ")}
          </span>
        </p>
      )}
      {speech.supported && <p className="text-muted mt-3 text-xs">{story.speechNote}</p>}

      <div className="mt-7 flex gap-3">
        <Button
          size="lg"
          onClick={() => {
            speech.stop();
            onNext();
          }}
        >
          {text.trim() ? story.next : story.skip}
          <IconArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Report({
  answers,
  storyText,
  steps,
  onRestart,
  qrSvg,
}: {
  answers: Answers;
  storyText: string;
  steps: string[];
  onRestart: () => void;
  qrSvg: string;
}) {
  const { byArea, stage, weakest } = score(answers, steps);
  const pains = [...new Set([...(answers.pains ?? []), ...painsFromStory(storyText)])];
  const picks = pains
    .map((p) => opportunities[p])
    .filter(Boolean)
    .slice(0, 3);
  const hours = answers.hours?.[0];
  const goal = byId.goal?.options.find((o) => o.id === answers.goal?.[0])?.label;
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), []);

  const areaLine = (a: Area) => {
    const v = byArea[a];
    return `${areas[a].name}: ${v === null ? "not sure" : `${Math.round((v / 3) * 100)}%`}`;
  };
  const message = [
    "Hi CNC Intelligence! I did the AI adoption check on your website.",
    "",
    `Stage: ${stage.name}`,
    AREA_ORDER.map(areaLine).join(" · "),
    picks.length ? `Suggested AI projects: ${picks.map((p) => p!.title).join(", ")}` : "",
    hours && HOURS[hours] ? `Hours a week: ${HOURS[hours]}` : "",
    goal ? `Main goal: ${goal}` : "",
    storyText.trim() ? `\nIn my words: "${storyText.trim().slice(0, 600)}"` : "",
    "",
    "I'd like to book the free AI audit.",
  ]
    .filter((l, i, arr) => l !== "" || arr[i - 1] !== "")
    .join("\n");
  // The report goes straight to Sasha's WhatsApp, with the summary filled in.
  const href = bookingLink(message);

  return (
    <article className="border-line bg-panel/80 rounded-[var(--radius-card)] border print:border-0 print:bg-white print:[print-color-adjust:exact]">
      <header className="border-line border-b p-6 sm:p-10">
        <p className="label-mono text-muted">{report.title}</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-4 text-[clamp(2.5rem,1.8rem+3vw,4rem)] outline-none"
        >
          <span className="text-muted mb-2 block font-sans text-sm font-medium tracking-normal">
            {report.stageLabel}
          </span>
          {stage.name}
        </h2>
        <p className="text-muted mt-4 text-lg leading-relaxed">{stage.summary}</p>
        <ol aria-hidden="true" className="mt-6 grid max-w-xl grid-cols-4 gap-1.5">
          {stages.map((s) => (
            <li key={s.name}>
              <span
                className={cn(
                  "block h-1.5 rounded-full",
                  s.min <= stage.min ? "bg-mint" : "bg-line",
                )}
              />
              <span
                className={cn(
                  "label-mono mt-2 block text-[10px]",
                  s === stage ? "text-fg" : "text-muted",
                )}
              >
                {s.name}
              </span>
            </li>
          ))}
        </ol>
      </header>

      <section className="border-line border-b p-6 sm:p-10">
        <h3 className="label-mono text-muted">{report.areasTitle}</h3>
        <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {AREA_ORDER.map((a) => {
            const v = byArea[a];
            return (
              <div key={a}>
                <dt className="flex items-baseline justify-between gap-3">
                  <span className="text-lg font-semibold">{areas[a].name}</span>
                  <span className="label-mono text-muted">
                    {v === null ? "—" : `${Math.round((v / 3) * 100)}%`}
                  </span>
                </dt>
                <dd className="mt-2 max-w-none">
                  <div className="bg-line h-1.5 overflow-hidden rounded-full">
                    <div
                      className="bg-mint h-full rounded-full"
                      style={{ width: `${v === null ? 0 : Math.max(6, (v / 3) * 100)}%` }}
                    />
                  </div>
                  <p className="text-muted mt-2 text-sm">
                    {v === null ? report.unknownArea : areas[a].what}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="border-line border-b p-6 sm:p-10">
        <h3 className="label-mono text-muted">{report.opportunitiesTitle}</h3>
        {picks.length ? (
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {picks.map((p, i) => (
              <li
                key={p!.title}
                className="border-line bg-bg rounded-[var(--radius-control)] border p-5"
              >
                <span className="font-display text-mint text-4xl leading-none">{i + 1}</span>
                <p className="mt-3 font-semibold">{p!.title}</p>
                <p className="text-muted mt-1.5 text-sm leading-relaxed">{p!.text}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-muted mt-4">{report.noOpportunities}</p>
        )}
        {hours && HOURS[hours] && <p className="mt-5">{report.hoursLine(HOURS[hours])}</p>}
        {storyText.trim() && (
          <blockquote className="border-line text-muted mt-5 border-l-0">
            “{storyText.trim()}”
          </blockquote>
        )}
      </section>

      {weakest && (
        <section className="border-line border-b p-6 sm:p-10">
          <h3 className="label-mono text-muted">{report.thisWeekTitle}</h3>
          <p className="mt-3 text-xl leading-relaxed">{areas[weakest].tip}</p>
        </section>
      )}

      <ReportEmail
        payload={{
          stage: stage.name,
          stageSummary: stage.summary,
          areas: Object.fromEntries(
            AREA_ORDER.map((a) => [
              a,
              byArea[a] === null ? null : Math.round((byArea[a]! / 3) * 100),
            ]),
          ),
          areaDetails: AREA_ORDER.map((a) => ({
            name: areas[a].name,
            score: byArea[a] === null ? null : Math.round((byArea[a]! / 3) * 100),
            what: areas[a].what,
            tip: areas[a].tip,
          })),
          opportunities: picks.map((p) => ({ title: p!.title, text: p!.text })),
          hours: hours ? (HOURS[hours] ?? hours) : null,
          goal: goal ?? null,
          industry: labelFor("industry", answers),
          size: labelFor("size", answers),
          story: storyText.trim(),
          tip: weakest ? areas[weakest].tip : null,
          answers: steps
            .filter((s) => s !== STORY_STEP && s !== "mode" && answers[s]?.length)
            .map((s) => ({
              q: byId[s]!.title,
              a: answers[s]!.map((id) =>
                id === UNSURE
                  ? check.unsureLabel
                  : (byId[s]!.options.find((o) => o.id === id)?.label ?? id),
              ).join(", "),
            })),
          summary: message,
        }}
      />

      <section className="theme-navy print:border-line rounded-b-[var(--radius-card)] p-6 sm:p-10 print:rounded-none print:border-t print:bg-white print:bg-none print:[--color-fg:#17212b] print:[--color-muted:#4d5966]">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-10">
          <div>
            <h3 className="font-display text-4xl font-normal print:text-[#17212b]">
              {report.nextTitle}
            </h3>
            <p className="text-muted mt-3 text-lg leading-relaxed">{report.nextText}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
              <LinkButton href={href} external size="lg" className="min-h-14 px-7 text-base">
                <IconBrandWhatsapp size={22} aria-hidden="true" />
                {report.send}
                <span className="sr-only">(opens WhatsApp)</span>
              </LinkButton>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => window.print()}
                className="min-h-14"
              >
                <IconPrinter size={20} aria-hidden="true" />
                {report.print}
              </Button>
              <Button size="lg" variant="ghost" onClick={onRestart} className="min-h-14">
                <IconRefresh size={18} aria-hidden="true" />
                {check.restart}
              </Button>
            </div>
          </div>

          {/* Scan-to-WhatsApp: for desktop visitors and the printed PDF */}
          <figure className="mx-auto hidden w-full max-w-[15rem] rounded-[var(--radius-card)] bg-white p-4 text-center text-[#17212b] shadow-[0_20px_40px_-24px_#000] md:block print:block print:shadow-none print:ring-1 print:ring-[#cdd4da]">
            <div
              role="img"
              aria-label={booking.qrAlt}
              className="mx-auto aspect-square w-full [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <figcaption className="mt-3">
              <span className="block font-semibold">{booking.qrTitle}</span>
              <span className="mt-1 block text-sm text-[#4d5966]">{booking.qrText}</span>
              <a
                href={bookingLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-10 items-center gap-1.5 font-mono text-sm font-bold text-[#00705d] underline-offset-4 hover:underline"
              >
                <IconBrandWhatsapp size={16} aria-hidden="true" />
                {booking.display}
              </a>
            </figcaption>
          </figure>
        </div>
      </section>
      <p className="text-muted px-6 pt-4 pb-6 text-sm sm:px-10">{report.disclaimer}</p>
    </article>
  );
}
