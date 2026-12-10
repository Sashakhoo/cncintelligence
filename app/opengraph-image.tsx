import { ImageResponse } from "next/og";
import { brand, getContent } from "@/content/site";

export const alt = getContent().meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const t = getContent();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0b0f10",
        backgroundImage:
          "radial-gradient(circle at 85% 15%, rgba(0,220,180,0.18), transparent 45%), linear-gradient(to right, rgba(34,48,47,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,48,47,0.45) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        color: "#e8f1ef",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 18,
            background: "#00dcb4",
            color: "#04211b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            fontWeight: 800,
            fontFamily: "monospace",
          }}
        >
          {"</>"}
        </div>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          {brand.short}&nbsp;<span style={{ color: "#00dcb4" }}>{brand.accent}</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          {t.hero.title}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#93a6a3" }}>
          {"AI development & consulting · Johor Bahru, Malaysia"}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 22,
          color: "#00dcb4",
          fontFamily: "monospace",
        }}
      >
        {brand.domain}
      </div>
    </div>,
    size,
  );
}
