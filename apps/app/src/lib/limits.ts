// Single source of truth for plan limits. Enforced server-side only.
// Decided 2026-12-11: no billing yet, so the free plan gets everything. The plan machinery stays for when pricing returns.
export type Plan = "free" | "pro" | "team";
export type Feature = "unlimitedQuotes" | "esign" | "customBranding" | "reminders" | "team" | "reports" | "integrations" | "ai";

export const PLAN_LIMITS: Record<Plan, { quotesPerMonth: number; users: number; aiDraftsPerDay: number; features: Feature[] }> = {
  free: { quotesPerMonth: Infinity, users: Infinity, aiDraftsPerDay: 0, features: ["unlimitedQuotes", "esign", "customBranding", "reminders"] },
  pro: { quotesPerMonth: Infinity, users: Infinity, aiDraftsPerDay: 0, features: ["unlimitedQuotes", "esign", "customBranding", "reminders"] },
  team: { quotesPerMonth: Infinity, users: Infinity, aiDraftsPerDay: 50, features: ["unlimitedQuotes", "esign", "customBranding", "reminders", "team", "reports", "integrations", "ai"] },
};

export type SubscriptionLike = { plan?: Plan | null; status?: string | null } | null | undefined;

/** Lapsed (canceled/past_due) subscriptions fall back to free limits. */
export function effectivePlan(sub: SubscriptionLike): Plan {
  if (!sub?.plan || sub.plan === "free") return "free";
  return sub.status === "active" || sub.status === "trialing" ? sub.plan : "free";
}

export const limits = (sub: SubscriptionLike) => PLAN_LIMITS[effectivePlan(sub)];
export const can = (sub: SubscriptionLike, feature: Feature) => limits(sub).features.includes(feature);

export class PlanLimitError extends Error {
  name = "PlanLimitError";
  constructor(public feature: string) {
    super(`Your plan doesn't include ${feature}. Upgrade to continue.`);
  }
}
