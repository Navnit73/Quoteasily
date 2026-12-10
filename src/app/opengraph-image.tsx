import { ogImage, ogSize } from "@/lib/og";

export const alt = "Quoteasily contractor quoting software";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Contractor quoting software", "Price the job, get it signed, collect the deposit");
}
