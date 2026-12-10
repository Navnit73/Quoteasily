import Link from "next/link";
import { Mark } from "@/lib/brand";

export function Logo() {
  return (
    <Link href="/" aria-label="Quoteasily home" className="flex shrink-0 items-center text-[19px] font-semibold tracking-[-0.01em] text-ink">
      <span className="shrink-0"><Mark size={30} /></span>
      <span className="ml-3">Quoteasily</span>
    </Link>
  );
}
