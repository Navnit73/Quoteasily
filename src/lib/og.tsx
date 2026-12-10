import { ImageResponse } from "next/og";
import { Mark } from "./brand";

export const ogSize = { width: 1200, height: 630 };

// Shared 1200x630 social card: brand mark, eyebrow, headline
export function ogImage(eyebrow: string, headline: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f5f7fb", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Mark size={60} />
          <span style={{ fontSize: 36, fontWeight: 600, color: "#0f1729" }}>Quoteasily</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 30, color: "#1a3cc2" }}>{eyebrow}</span>
          <span style={{ marginTop: 20, fontSize: 68, lineHeight: 1.08, color: "#0f1729", letterSpacing: -2 }}>{headline}</span>
        </div>
        <div style={{ display: "flex", height: 8, width: 160, background: "#ffb224", borderRadius: 4 }} />
      </div>
    ),
    ogSize,
  );
}
