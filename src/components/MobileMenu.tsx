"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

type Group = { label: string; links: readonly (readonly [string, string])[] };

export function MobileMenu({ groups }: { groups: Group[] }) {
  const pathname = usePathname();
  return (
    // key resets the <details> so the menu closes after navigating
    <details key={pathname} className="ml-auto lg:hidden">
      <summary className="cursor-pointer list-none rounded-md border border-line px-3 py-2 text-sm font-medium">Menu</summary>
      <div className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-line bg-white px-5 pb-6">
        {groups.map((g) => (
          <div key={g.label} className="border-b border-line py-4">
            <p className="mb-2 text-sm font-semibold">{g.label}</p>
            <ul className="grid grid-cols-2 gap-1">
              {g.links.map(([slug, nav]) => (
                <li key={slug}><Link href={`/${slug}`} className="block py-1.5 text-sm text-muted">{nav}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex gap-3 pt-4">
          <Link href="/pricing" className="btn-ghost flex-1">Pricing</Link>
          <a href={SITE.signupUrl} className="btn-primary flex-1">Start free</a>
        </div>
      </div>
    </details>
  );
}
