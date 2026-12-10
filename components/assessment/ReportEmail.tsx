"use client";

import { IconArrowRight, IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { report } from "@/content/assessment";
import { leadEndpoint } from "@/lib/site";
import { cn } from "@/components/ui/cn";

type Status = "idle" | "sending" | "sent" | "error";
type Field = keyof typeof report.fields;
const FIELDS: Field[] = ["name", "position", "company", "phone", "email"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s\-()]{8,20}$/;

function validate(v: Record<Field, string>): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  for (const f of FIELDS) if (!v[f].trim()) errors[f] = report.required;
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) errors.email = report.emailInvalid;
  const digits = v.phone.replace(/\D/g, "");
  if (v.phone.trim() && (!PHONE_RE.test(v.phone.trim()) || digits.length < 8))
    errors.phone = report.phoneInvalid;
  return errors;
}

/**
 * "Email me the full report" form. Posts to a Google Apps Script web app
 * (see docs/lead-capture.md), which emails the visitor and notifies the owner.
 * Hidden when no endpoint is configured.
 */
export function ReportEmail({ payload }: { payload: Record<string, unknown> }) {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    position: "",
    company: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  if (!leadEndpoint) return null;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) {
      e.currentTarget.querySelector<HTMLInputElement>(`#lead-${first}`)?.focus();
      return;
    }
    if (trap) {
      setStatus("sent"); // bots fill hidden fields; pretend it worked
      return;
    }
    setStatus("sending");
    const contact = Object.fromEntries(FIELDS.map((f) => [f, values[f].trim()]));
    try {
      // text/plain avoids a CORS preflight, which Apps Script can't answer. Apps Script
      // redirects to a URL that allows any origin, so the JSON reply can be read.
      const res = await fetch(leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, ...contact }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      setStatus(res.ok && data?.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="sky-band p-6 sm:p-12 print:hidden">
      <div className="text-center">
        <h3 className="font-display mx-auto max-w-xl text-4xl leading-[1] font-normal tracking-[-0.025em] sm:text-5xl">
          {report.emailTitle}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-white">{report.emailText}</p>
      </div>

      {status === "sent" ? (
        <p
          role="status"
          className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 text-center text-lg"
        >
          <IconCircleCheck size={22} aria-hidden="true" className="shrink-0" />
          {report.emailSent}
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="mx-auto mt-8 max-w-xl">
          <div className="grid gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => {
              const cfg = report.fields[f];
              const err = errors[f];
              return (
                <div key={f} className={f === "email" ? "sm:col-span-2" : undefined}>
                  <label htmlFor={`lead-${f}`} className="sr-only">
                    {cfg.label}
                  </label>
                  <input
                    id={`lead-${f}`}
                    name={f}
                    type={f === "email" ? "email" : f === "phone" ? "tel" : "text"}
                    inputMode={f === "email" ? "email" : f === "phone" ? "tel" : undefined}
                    autoComplete={cfg.autoComplete}
                    required
                    value={values[f]}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, [f]: e.target.value }));
                      if (err) setErrors((x) => ({ ...x, [f]: undefined }));
                    }}
                    placeholder={cfg.placeholder}
                    aria-invalid={!!err}
                    aria-describedby={err ? `lead-${f}-error` : undefined}
                    className={cn(
                      "min-h-13 w-full rounded-full border bg-white/10 px-5 text-base text-white outline-none placeholder:text-white/80 focus:bg-white/15",
                      err ? "border-[#ffd3a1]" : "border-white/60 focus:border-white",
                    )}
                  />
                  {err && (
                    <p
                      id={`lead-${f}-error`}
                      className="mt-1.5 px-5 text-sm font-medium text-[#ffe2c2]"
                    >
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          {/* Honeypot: hidden from people, tempting to bots */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
            name="website"
          />
          <div className="mt-5 text-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-8 font-medium text-[#17212b] transition-colors hover:bg-[#f4ead9] disabled:opacity-70 sm:w-auto"
            >
              {status === "sending" ? report.emailSending : report.emailButton}
              <IconArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            {status === "error" && (
              <p role="alert" className="mt-3 text-sm font-medium">
                {report.emailError}
              </p>
            )}
            <p className="mx-auto mt-4 max-w-md text-sm text-white">
              {report.emailConsent}{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                Privacy policy
              </Link>
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
