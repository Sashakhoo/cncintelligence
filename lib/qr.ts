import QRCode from "qrcode";

const colors = { dark: "#17212b", light: "#ffffff" };

/** QR code as an SVG string, generated at build time (server only). */
export function qrSvg(text: string): Promise<string> {
  return QRCode.toString(text, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: colors,
  });
}

/** QR code as a PNG buffer (for emails, where SVG images are blocked). */
export function qrPng(text: string, width = 600): Promise<Buffer> {
  return QRCode.toBuffer(text, {
    type: "png",
    margin: 2,
    width,
    errorCorrectionLevel: "M",
    color: colors,
  });
}
