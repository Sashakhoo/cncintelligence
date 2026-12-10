export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://cncintelligence.my").replace(
  /\/$/,
  "",
);

/** Digits-only WhatsApp number from env, or null if not configured. */
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, "") || null;

export function whatsappLink(message?: string): string | null {
  if (!whatsappNumber) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${whatsappNumber}${text}`;
}
