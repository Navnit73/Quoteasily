import { auth, signOut } from "@/auth";
import { getTenant } from "@/server/tenant";
import { AppShell } from "@/components/layout/AppShell";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [t, session] = await Promise.all([getTenant(), auth()]);
  const email = session?.user?.email ?? "";
  const user = { name: session?.user?.name || email.split("@")[0] || "Account", email, role: t.role };
  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }
  return <AppShell orgName={t.org.name} user={user} signOutAction={signOutAction}>{children}</AppShell>;
}
