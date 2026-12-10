import { ogImage, ogSize } from "@/lib/og";

export const alt = "Quoteasily pricing";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Pricing", "Simple pricing for contractor quoting software, start free");
}
