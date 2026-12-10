import { ImageResponse } from "next/og";
import { Mark } from "@/lib/brand";

// 512px raster logo for Organization structured data and the web manifest
export function GET() {
  return new ImageResponse(<Mark size={512} />, { width: 512, height: 512 });
}
