import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { auth } from "@/auth";
import { connectDb } from "@/lib/db";
import { Membership } from "@/models/Membership";
import { Organization, type OrganizationDoc } from "@/models/Organization";
import type { Role } from "@/lib/constants";

export type TenantCtx = { orgId: string; userId?: string };
export type Tenant = TenantCtx & { userId: string; role: Role; org: OrganizationDoc & { _id: unknown } };

const RANK: Record<Role, number> = { viewer: 0, estimator: 1, admin: 2, owner: 3 };

export class ForbiddenError extends Error {
  name = "ForbiddenError";
  constructor() { super("You don't have permission to do that."); }
}

export const getUserId = cache(async (): Promise<string> => {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
});

/** Cookie set by the org switcher. Only a hint: it is honored only if the user has a membership in that org. */
export const ORG_COOKIE = "qe_org";

/** The signed-in user's organization. The org id always comes from the membership, never the client. */
export const getTenant = cache(async (): Promise<Tenant> => {
  const userId = await getUserId();
  await connectDb();
  const all = await Membership.find({ userId }).sort({ createdAt: 1 }).lean();
  const wanted = (await cookies()).get(ORG_COOKIE)?.value;
  const m = all.find((x) => wanted && String(x.organizationId) === wanted) ?? all[0];
  if (!m) redirect("/onboarding");
  const org = await Organization.findById(m.organizationId).lean();
  if (!org) redirect("/onboarding");
  return { userId, orgId: String(m.organizationId), role: m.role as Role, org: org as Tenant["org"] };
});

export function requireRole(t: Pick<Tenant, "role">, min: Role) {
  if (RANK[t.role] < RANK[min]) throw new ForbiddenError();
}

/** Every business the user belongs to, for the switcher. */
export const getMyOrgs = cache(async () => {
  const userId = await getUserId();
  await connectDb();
  const all = await Membership.find({ userId }).sort({ createdAt: 1 }).populate<{ organizationId: { _id: unknown; name: string } }>("organizationId", "name").lean();
  return all.filter((m) => m.organizationId).map((m) => ({ id: String(m.organizationId._id), name: m.organizationId.name, role: m.role as Role }));
});
