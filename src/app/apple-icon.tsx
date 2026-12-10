import { ImageResponse } from "next/og";
import { Mark } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS ignores SVG icons and adds its own rounded mask, so this PNG fills the square
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#2450f0" }}>
        <Mark size={180} />
      </div>
    ),
    size,
  );
}
