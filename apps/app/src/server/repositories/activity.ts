import { Types } from "mongoose";
import { ActivityLog } from "@/models/ActivityLog";
import type { TenantCtx } from "@/server/tenant";
import { scoped } from "./base";

type LogInput = { entity: "quote" | "customer" | "invoice" | "org"; entityId: string | Types.ObjectId; action: string; actor?: "user" | "customer" | "system"; ip?: string; ua?: string; meta?: Record<string, unknown> };

export const activityRepo = {
  log: (ctx: TenantCtx, e: LogInput) => ActivityLog.create({ ...e, organizationId: ctx.orgId, userId: ctx.userId }),
  recent: (ctx: TenantCtx, limit = 10) => ActivityLog.find(scoped(ctx)).sort({ createdAt: -1 }).limit(limit).lean(),
  /** What customers did (views, decisions, comments): the header notifications. */
  customerEvents: (ctx: TenantCtx, limit = 10) => ActivityLog.find(scoped(ctx, { actor: "customer" as const })).sort({ createdAt: -1 }).limit(limit).lean(),
  forEntity: (ctx: TenantCtx, entityId: string, limit = 50) => ActivityLog.find(scoped(ctx, { entityId })).sort({ createdAt: -1 }).limit(limit).lean(),
};
