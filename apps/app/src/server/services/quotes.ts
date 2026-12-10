import { nanoid } from "nanoid";
import { computeTotals, type TotalsInput } from "@/lib/money/totals";
import { PlanLimitError, limits } from "@/lib/limits";
import type { QuoteSaveInput } from "@/lib/validators";
import type { OrganizationDoc } from "@/models/Organization";
import type { QuoteDoc } from "@/models/Quote";
import { quotesRepo } from "@/server/repositories/quotes";
import { setUnset } from "@/server/repositories/base";
import { customersRepo } from "@/server/repositories/customers";
import { templatesRepo } from "@/server/repositories/library";
import { activityRepo } from "@/server/repositories/activity";
import type { TenantCtx } from "@/server/tenant";

type Org = Pick<OrganizationDoc, "quoteNumberFormat" | "defaultTaxRateBps" | "defaultDepositBps" | "defaultValidDays" | "defaultTerms" | "pdfLayout" | "subscription">;

export class NotFoundError extends Error {
  name = "NotFoundError";
  constructor(what = "Quote") { super(`${what} not found`); }
}

/** "Q-{YYYY}-{0001}" -> "Q-2026-0042". The counter resets yearly when the format has {YYYY}. */
export function formatQuoteNumber(format: string, seq: number, now = new Date()) {
  const yyyy = String(now.getFullYear());
  return format.replace("{YYYY}", yyyy).replace(/\{(0+)(\d*)\}/, (_, zeros: string, rest: string) => String(seq).padStart(zeros.length + rest.length, "0"));
}

export const totalsFor = (q: Pick<QuoteSaveInput, "sections" | "taxRateBps" | "discount" | "deposit">) =>
  computeTotals({ sections: q.sections, taxRateBps: q.taxRateBps, discount: q.discount, deposit: q.deposit } as TotalsInput);

const monthStart = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);

export async function createQuote(ctx: TenantCtx, org: Org, opts: { customerId?: string; templateId?: string } = {}) {
  const lim = limits(org.subscription as never);
  if (Number.isFinite(lim.quotesPerMonth) && (await quotesRepo.countSince(ctx, monthStart())) >= lim.quotesPerMonth) {
    throw new PlanLimitError(`more than ${lim.quotesPerMonth} quotes a month`);
  }
  const format = org.quoteNumberFormat || "Q-{YYYY}-{0001}";
  const seq = await quotesRepo.nextSeq(ctx, format.includes("{YYYY}") ? `quote-${new Date().getFullYear()}` : "quote");
  const template = opts.templateId ? await templatesRepo.get(ctx, opts.templateId) : null;
  const customerId = opts.customerId && (await customersRepo.exists(ctx, opts.customerId)) ? opts.customerId : undefined;

  const doc = {
    number: formatQuoteNumber(format, seq),
    title: template?.name ?? "New quote",
    customerId,
    createdBy: ctx.userId,
    sections: template?.sections?.length ? template.sections : [{ title: "Scope of work", items: [] }],
    taxRateBps: org.defaultTaxRateBps ?? 0,
    deposit: { type: "percent", value: org.defaultDepositBps ?? 0 },
    discount: { type: "percent", value: 0 },
    validUntil: new Date(Date.now() + (org.defaultValidDays ?? 30) * 86400000),
    terms: template?.terms ?? org.defaultTerms,
    intro: template?.intro,
    layout: template?.layout ?? org.pdfLayout ?? "classic",
    publicToken: nanoid(24),
  } as Partial<QuoteDoc>;
  doc.totals = totalsFor(doc as never) as never;
  const q = await quotesRepo.create(ctx, doc);
  await activityRepo.log(ctx, { entity: "quote", entityId: q._id, action: "created" });
  return q;
}

/** Comparable fingerprint of what the customer agreed to. */
const contentKey = (q: { sections?: unknown; totals?: { total?: number } | null }) =>
  JSON.stringify((q.sections as { items: { description: string; qty: number; unitPrice: number; optional?: boolean }[] }[] | undefined)?.map((s) => s.items.map((i) => [i.description, i.qty, i.unitPrice, !!i.optional]))) + (q.totals?.total ?? 0);

export class ConflictError extends Error {
  name = "ConflictError";
  constructor() { super("This quote was changed in another tab or device. Reload to get the latest version."); }
}

/** baseRev: the editRev the client last saw. Omit only for trusted server-side callers (seed, tests). */
export async function saveQuote(ctx: TenantCtx, id: string, input: QuoteSaveInput, baseRev?: number) {
  const existing = await quotesRepo.get(ctx, id);
  if (!existing) throw new NotFoundError();
  if (input.customerId && !(await customersRepo.exists(ctx, input.customerId))) throw new NotFoundError("Customer");

  const totals = totalsFor(input);
  const set: Record<string, unknown> = { ...input, customerId: input.customerId || undefined, validUntil: input.validUntil ? new Date(input.validUntil) : undefined, totals };

  // Changing the agreed scope or price voids an existing signature (customer must re-approve).
  if (existing.signature?.at && contentKey(existing) !== contentKey({ sections: input.sections, totals })) {
    Object.assign(set, { signature: undefined, acceptedAt: undefined, status: existing.sentAt ? "sent" : "draft" });
    await activityRepo.log(ctx, { entity: "quote", entityId: id, action: "signature_cleared" });
  }
  const updated = await quotesRepo.updateWhere(ctx, id, baseRev === undefined ? {} : { editRev: baseRev }, { ...setUnset(set), $inc: { editRev: 1 } });
  if (!updated) throw new ConflictError();
  return updated;
}

export async function duplicateQuote(ctx: TenantCtx, org: Org, id: string) {
  const src = await quotesRepo.get(ctx, id);
  if (!src) throw new NotFoundError();
  const copy = await createQuote(ctx, org, { customerId: src.customerId ? String(src.customerId) : undefined });
  const strip = (sections: QuoteDoc["sections"]) => JSON.parse(JSON.stringify(sections, (k, v) => (k === "_id" ? undefined : v)));
  return quotesRepo.update(ctx, String(copy._id), {
    $set: {
      title: `${src.title} (copy)`, sections: strip(src.sections), taxRateBps: src.taxRateBps, discount: src.discount, deposit: src.deposit,
      intro: src.intro, terms: src.terms, customerNotes: src.customerNotes, internalNotes: src.internalNotes, layout: src.layout, jobAddress: src.jobAddress, totals: src.totals,
    },
  });
}

/** Marks the quote sent and stores a snapshot of exactly what the customer receives. */
export async function markSent(ctx: TenantCtx, id: string, meta: Record<string, unknown>) {
  const q = await quotesRepo.get(ctx, id);
  if (!q) throw new NotFoundError();
  const version = (q.versions?.length ?? 0) + 1;
  const status = ["draft", "expired"].includes(q.status) ? "sent" : q.status;
  const updated = await quotesRepo.update(ctx, id, {
    $set: { status, sentAt: new Date(), version },
    $push: { versions: { version, at: new Date(), sections: q.sections, totals: q.totals } },
  });
  await activityRepo.log(ctx, { entity: "quote", entityId: id, action: "sent", meta });
  return updated;
}

type Client = { ip?: string; ua?: string };

/** Customer opened the public link. Contractor previews don't count. */
export async function recordView(token: string, client: Client, isMember: boolean) {
  const q = await quotesRepo.byToken(token);
  if (!q || isMember) return q;
  const ctx = { orgId: String(q.organizationId) };
  if (!q.viewedAt) q.viewedAt = new Date();
  if (q.status === "sent") q.status = "viewed";
  if (q.status !== "accepted" && q.validUntil && q.validUntil < new Date() && ["sent", "viewed"].includes(q.status)) q.status = "expired";
  await q.save();
  await activityRepo.log(ctx, { entity: "quote", entityId: q._id, action: "viewed", actor: "customer", ...client });
  return q;
}

export class QuoteClosedError extends Error {
  name = "QuoteClosedError";
  constructor(msg = "This quote can no longer be changed.") { super(msg); }
}

export async function decide(token: string, d: { decision: "accept" | "decline"; name?: string; reason?: string; selectedOptionalIds: string[] }, client: Client) {
  const q = await quotesRepo.byToken(token);
  if (!q) throw new NotFoundError();
  if (!["sent", "viewed"].includes(q.status)) throw new QuoteClosedError();
  if (q.validUntil && q.validUntil < new Date()) throw new QuoteClosedError("This quote has expired. Ask for an updated quote.");
  const ctx = { orgId: String(q.organizationId) };

  if (d.decision === "accept") {
    if (!d.name?.trim()) throw new QuoteClosedError("Type your full name to accept.");
    const chosen = new Set(d.selectedOptionalIds);
    for (const s of q.sections) for (const i of s.items) if (i.optional) i.selected = chosen.has(String(i._id));
    q.totals = totalsFor({ sections: q.sections as never, taxRateBps: q.taxRateBps, discount: q.discount as never, deposit: q.deposit as never }) as never;
    q.status = "accepted";
    q.acceptedAt = new Date();
    q.signature = { name: d.name.trim(), ip: client.ip, ua: client.ua, at: new Date() };
  } else {
    q.status = "declined";
    q.declinedAt = new Date();
    q.declineReason = d.reason;
  }
  await q.save();
  await activityRepo.log(ctx, { entity: "quote", entityId: q._id, action: d.decision === "accept" ? "accepted" : "declined", actor: "customer", ...client, meta: { name: d.name, reason: d.reason } });
  return q;
}

export async function addCustomerComment(token: string, body: string, client: Client) {
  const q = await quotesRepo.byToken(token);
  if (!q) throw new NotFoundError();
  q.comments.push({ from: "customer", body, at: new Date() });
  await q.save();
  await activityRepo.log({ orgId: String(q.organizationId) }, { entity: "quote", entityId: q._id, action: "commented", actor: "customer", ...client });
  return q;
}
