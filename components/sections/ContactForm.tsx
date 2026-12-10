"use client";

import { IconAlertCircle, IconCircleCheck, IconLoader2, IconSend } from "@tabler/icons-react";
import { m } from "framer-motion";
import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, type ReactNode } from "react";
import { submitContact } from "@/app/actions/contact";
import type { SiteContent } from "@/content/site";
import type { ContactField, ContactState } from "@/lib/contact-schema";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

const initialState: ContactState = { status: "idle" };

const control =
  "block w-full min-h-11 rounded-[var(--radius-control)] border bg-bg px-3.5 py-2.5 text-[15px] text-fg placeholder:text-muted/60 transition-colors focus:outline-2 focus:outline-offset-1 focus:outline-mint focus:border-mint";

export function ContactForm({ t }: { t: SiteContent["contact"]["form"] }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      statusRef.current?.focus();
    } else if (state.status === "error") {
      const first = state.fieldErrors && Object.keys(state.fieldErrors)[0];
      const el = first ? formRef.current?.elements.namedItem(first) : null;
      if (el instanceof HTMLElement) el.focus();
      else statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="border-mint/50 bg-mint-tint flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] border p-8 text-center"
      >
        <m.span
          initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 16 }}
          className="inline-flex"
        >
          <IconCircleCheck size={44} className="text-mint" aria-hidden="true" />
        </m.span>
        <p className="max-w-sm text-lg">{state.message}</p>
      </div>
    );
  }

  const err = (f: ContactField) => state.fieldErrors?.[f];
  const val = (f: ContactField) => state.values?.[f] ?? "";

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={(e) => {
        // Submit via transition so React does not reset the fields on validation errors.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      noValidate
      className="border-line bg-panel shadow-deep space-y-5 rounded-[var(--radius-card)] border p-5 sm:p-7"
    >
      {state.status === "error" && state.message && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-control)] border border-[#ff7a7a55] bg-[#ff7a7a14] p-3.5 text-sm"
        >
          <IconAlertCircle size={18} className="text-danger mt-0.5 shrink-0" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label={t.name.label} error={err("name")}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={val("name")}
            placeholder={t.name.placeholder}
            {...a11y("name", err("name"))}
          />
        </Field>
        <Field id="company" label={t.company.label} error={err("company")}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            maxLength={150}
            defaultValue={val("company")}
            placeholder={t.company.placeholder}
            {...a11y("company", err("company"))}
          />
        </Field>
        <Field id="email" label={t.email.label} error={err("email")}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={200}
            defaultValue={val("email")}
            placeholder={t.email.placeholder}
            {...a11y("email", err("email"))}
          />
        </Field>
        <Field
          id="whatsapp"
          label={t.whatsapp.label}
          hint={t.whatsapp.optional}
          error={err("whatsapp")}
        >
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            defaultValue={val("whatsapp")}
            placeholder={t.whatsapp.placeholder}
            {...a11y("whatsapp", err("whatsapp"))}
          />
        </Field>
      </div>

      <Field id="service" label={t.service.label} error={err("service")}>
        <select
          id="service"
          name="service"
          required
          defaultValue={val("service")}
          {...a11y("service", err("service"), "appearance-none bg-no-repeat pr-10")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2393a6a3' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
            backgroundPosition: "right 0.85rem center",
          }}
        >
          <option value="" disabled>
            {t.service.placeholder}
          </option>
          {t.service.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label={t.message.label} error={err("message")}>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={4000}
          defaultValue={val("message")}
          placeholder={t.message.placeholder}
          {...a11y("message", err("message"), "resize-y")}
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{t.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted text-sm">
          {t.consent}{" "}
          <Link href="/privacy" className="text-mint underline underline-offset-4">
            {t.consentLink}
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? (
            <>
              <IconLoader2 size={18} className="animate-spin" aria-hidden="true" />
              {t.submitting}
            </>
          ) : (
            <>
              {t.submit}
              <IconSend size={18} aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function a11y(id: ContactField, error: string | undefined, extra?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: cn(control, error ? "border-danger" : "border-line", extra),
  } as const;
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {hint && <span className="text-muted font-normal"> {hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-danger mt-1.5 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
