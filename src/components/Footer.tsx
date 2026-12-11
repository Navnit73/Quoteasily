import Link from "next/link";
import { GROUPS, PAGES, label } from "@/lib/pages";
import { TRUST_PAGES } from "@/lib/trust";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1fr_3fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">Contractor quoting software for every trade. Quote, sign and get paid.</p>
          <Link href="/pricing" className="mt-4 inline-block text-sm font-medium text-brand-dark">See pricing →</Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
            <div key={g}>
              <p className="mb-3 text-sm font-medium">{GROUPS[g]}</p>
              <ul className="space-y-2">
                {PAGES.filter((p) => p.group === g).map((p) => (
                  <li key={p.slug}><Link href={`/${p.slug}`} className="text-sm text-muted hover:text-ink">{label(p.keyword)}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <nav aria-label="Company" className="border-t border-line px-5 pt-6">
        <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-6 gap-y-2">
          {TRUST_PAGES.map((p) => (
            <li key={p.slug}><Link href={`/${p.slug}`} className="text-sm text-muted hover:text-ink">{p.nav}</Link></li>
          ))}
        </ul>
      </nav>
      <p className="py-6 text-center text-xs text-muted">© 2026 Quoteasily. All rights reserved.</p>
    </footer>
  );
}
