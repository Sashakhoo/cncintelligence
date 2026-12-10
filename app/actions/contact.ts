"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { getContent } from "@/content/site";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";

const FIELDS: ContactField[] = ["name", "company", "email", "whatsapp", "service", "message"];

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === '"' ? "&quot;" : "&#39;",
  );
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const t = getContent().contact.form;
  const values = Object.fromEntries(
    FIELDS.map((f) => [f, String(formData.get(f) ?? "")]),
  ) as Record<ContactField, string>;

  // Honeypot: bots fill every field. Pretend success so they don't retry.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success", message: t.success };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || h.get("x-real-ip") || "anon";
  if (!rateLimit(`contact:${ip}`)) {
    return { status: "error", message: t.rateLimited, values };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors as Partial<
      Record<ContactField, string[]>
    >;
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const f of FIELDS) {
      const msg = flat[f]?.[0];
      if (msg) fieldErrors[f] = msg;
    }
    return { status: "error", message: t.invalid, fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return { status: "error", message: t.error, values };
  }

  const d = parsed.data;
  const rows: Array<[string, string]> = [
    ["Name", d.name],
    ["Company", d.company],
    ["Email", d.email],
    ["WhatsApp", d.whatsapp || "—"],
    ["Service", d.service],
    ["Where the team loses time", d.message],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n\n");
  const html = `<h2 style="font-family:sans-serif">New AI audit request</h2><table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;color:#555;white-space:nowrap"><strong>${escapeHtml(k)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "CNC Intelligence <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      replyTo: d.email,
      subject: `AI audit request — ${d.company} (${d.service})`,
      text,
      html,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return { status: "error", message: t.error, values };
    }
  } catch (err) {
    console.error("[contact] Failed to send:", err);
    return { status: "error", message: t.error, values };
  }

  return { status: "success", message: t.success };
}
