import { auth, signOut } from "@/auth";
import { getMyOrgs, getTenant } from "@/server/tenant";
import { AppShell } from "@/components/layout/AppShell";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [t, session, orgs] = await Promise.all([getTenant(), auth(), getMyOrgs()]);
  const email = session?.user?.email ?? "";
  const user = { name: session?.user?.name || email.split("@")[0] || "Account", email, role: t.role, orgId: t.orgId, orgs };
  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }
  return <AppShell orgName={t.org.name} user={user} signOutAction={signOutAction}>{children}</AppShell>;
}
