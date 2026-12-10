export const dynamic = "force-static";

import { bookingLink } from "@/content/assessment";
import { qrPng } from "@/lib/qr";

/** PNG of the "book your free audit" WhatsApp QR code, used in the emailed report. */
export async function GET() {
  const png = await qrPng(bookingLink());
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" },
  });
}
