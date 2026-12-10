import { signOut } from "@/auth";
import { getTenant } from "@/server/tenant";
import { AppShell } from "@/components/layout/AppShell";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const t = await getTenant();
  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }
  return <AppShell orgName={t.org.name} signOutAction={signOutAction}>{children}</AppShell>;
}
