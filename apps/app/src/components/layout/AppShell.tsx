"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Users, Plus, BookOpen, Settings, LayoutDashboard, Boxes, LayoutTemplate, LogOut } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/quotes", label: "Quotes", icon: FileText },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/quotes/new", label: "New", icon: Plus, primary: true },
  { href: "/price-book", label: "Price book", icon: BookOpen },
  { href: "/settings/business", label: "Settings", icon: Settings },
];
const SIDEBAR = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/quotes", label: "Quotes", icon: FileText },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/price-book", label: "Price book", icon: BookOpen },
  { href: "/assemblies", label: "Assemblies", icon: Boxes },
  { href: "/templates", label: "Templates", icon: LayoutTemplate },
  { href: "/settings/business", label: "Settings", icon: Settings },
];

const active = (path: string, href: string) => (href === "/quotes" ? path === "/quotes" || (path.startsWith("/quotes/") && path !== "/quotes/new") : path.startsWith(href.replace(/\/business$/, "")));

export function AppShell({ orgName, signOutAction, children }: { orgName: string; signOutAction: () => Promise<void>; children: React.ReactNode }) {
  const path = usePathname();
  const inBuilder = /^\/quotes\/[a-f0-9]{24}/.test(path);
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-sidebar p-4 md:flex">
        <Link href="/dashboard" className="px-2 py-1"><Logo /></Link>
        <p className="mt-1 truncate px-2 text-xs text-muted-foreground">{orgName}</p>
        <Link href="/quotes/new" className="mt-6 flex h-11 items-center justify-center gap-2 rounded-lg bg-accent font-medium text-accent-foreground transition-colors hover:bg-accent-hover">
          <Plus className="size-4" /> New quote
        </Link>
        <nav className="mt-6 flex flex-col gap-1" aria-label="Main">
          {SIDEBAR.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={active(path, href) ? "page" : undefined}
              className={cn("flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors", active(path, href) ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              <Icon className="size-4" /> {label}
            </Link>
          ))}
        </nav>
        <form action={signOutAction} className="mt-auto">
          <button className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><LogOut className="size-4" /> Sign out</button>
        </form>
      </aside>

      <div className={cn("min-w-0", !inBuilder && "pb-24 md:pb-0")}>{children}</div>

      {/* Mobile bottom tabs; hidden in the builder, which has its own action bar */}
      {!inBuilder && (
        <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
          {TABS.map(({ href, label, icon: Icon, primary }) =>
            primary ? (
              <Link key={href} href={href} className="flex flex-col items-center justify-center py-2" aria-label="New quote">
                <span className="flex size-12 -translate-y-3 items-center justify-center rounded-full bg-accent text-accent-foreground"><Icon className="size-6" /></span>
              </Link>
            ) : (
              <Link key={href} href={href} aria-current={active(path, href) ? "page" : undefined}
                className={cn("flex h-16 flex-col items-center justify-center gap-1 text-[11px]", active(path, href) ? "font-medium text-primary" : "text-muted-foreground")}>
                <Icon className="size-5" /> {label}
              </Link>
            ),
          )}
        </nav>
      )}
    </div>
  );
}
