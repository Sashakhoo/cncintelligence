"use client";

import { IconArrowRight, IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { report } from "@/content/assessment";
import { leadEndpoint } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Optional "email me the report" form. Posts to a Google Apps Script web app
 * (see docs/lead-capture.md). Hidden when no endpoint is configured.
 */
export function ReportEmail({ payload }: { payload: Record<string, unknown> }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState(false);

  if (!leadEndpoint) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    if (trap) {
      setStatus("sent"); // bots fill hidden fields; pretend it worked
      return;
    }
    setStatus("sending");
    try {
      // text/plain avoids a CORS preflight, which Apps Script can't answer.
      await fetch(leadEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, email: email.trim(), company: company.trim() }),
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="sky-band p-6 text-center sm:p-12 print:hidden">
      <h3 className="font-display mx-auto max-w-xl text-4xl leading-[1] font-normal tracking-[-0.025em] sm:text-5xl">
        {report.emailTitle}
      </h3>
      <p className="mx-auto mt-4 max-w-md text-white/90">{report.emailText}</p>

      {status === "sent" ? (
        <p
          role="status"
          className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 text-lg"
        >
          <IconCircleCheck size={22} aria-hidden="true" />
          {report.emailSent}
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="mx-auto mt-8 max-w-lg">
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-0">
            <label className="sr-only" htmlFor="report-email">
              {report.emailLabel}
            </label>
            <input
              id="report-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={report.emailPlaceholder}
              aria-invalid={invalid}
              aria-describedby={invalid ? "report-email-error" : undefined}
              className="min-h-14 flex-1 rounded-full border border-white/70 bg-white/10 px-6 text-base text-white outline-none placeholder:text-white/75 focus:border-white focus:bg-white/15 sm:rounded-r-none"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-6 font-medium text-[#17212b] transition-colors hover:bg-[#f4ead9] disabled:opacity-70 sm:rounded-l-none"
            >
              {status === "sending" ? report.emailSending : report.emailButton}
              <IconArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
          <label className="sr-only" htmlFor="report-company">
            {report.companyLabel}
          </label>
          <input
            id="report-company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={report.companyLabel}
            className="mt-2 min-h-12 w-full rounded-full border border-white/40 bg-transparent px-6 text-[15px] text-white outline-none placeholder:text-white/75 focus:border-white"
          />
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
          {invalid && (
            <p id="report-email-error" role="alert" className="mt-3 text-sm font-medium">
              {report.emailInvalid}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm font-medium">
              {report.emailError}
            </p>
          )}
          <p className="mx-auto mt-4 max-w-md text-sm text-white/85">
            {report.emailConsent.replace(" See our privacy policy.", " ")}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy policy
            </Link>
          </p>
        </form>
      )}
    </section>
  );
}
