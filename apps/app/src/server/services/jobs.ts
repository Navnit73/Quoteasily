import "server-only";
import { Quote } from "@/models/Quote";
import { Organization } from "@/models/Organization";
import { Customer } from "@/models/Customer";
import { activityRepo } from "@/server/repositories/activity";
import { sendEmail, type Email } from "@/lib/email";
import { followUpEmail } from "@/lib/email/templates";
import { money } from "@/lib/format";
import { can } from "@/lib/limits";
import { priceLabel } from "./quotes";

const DAY = 86_400_000;
/** Reminders go out this many days after the quote was (last) sent. */
export const FOLLOW_UP_DAYS = [3, 7];

type Opts = { now?: Date; send?: (e: Email) => Promise<unknown>; appUrl?: string };

/**
 * Background work for every org: expire overdue quotes and send customer follow-ups.
 * Safe to run often and from more than one process: each change is claimed with a conditional update first.
 */
export async function runJobs({ now = new Date(), send = sendEmail, appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "" }: Opts = {}) {
  return { expired: await expireQuotes(now), followUps: await sendFollowUps(now, send, appUrl) };
}

async function expireQuotes(now: Date) {
  const due = await Quote.find({ status: { $in: ["sent", "viewed"] }, validUntil: { $lt: now } }).select("_id organizationId").lean();
  let n = 0;
  for (const q of due) {
    const r = await Quote.updateOne({ _id: q._id, status: { $in: ["sent", "viewed"] } }, { $set: { status: "expired" } });
    if (!r.modifiedCount) continue; // already changed elsewhere
    n++;
    await activityRepo.log({ orgId: String(q.organizationId) }, { entity: "quote", entityId: q._id, action: "expired", actor: "system" });
  }
  return n;
}

async function sendFollowUps(now: Date, send: NonNullable<Opts["send"]>, appUrl: string) {
  const candidates = await Quote.find({
    status: { $in: ["sent", "viewed"] },
    sentAt: { $lte: new Date(now.getTime() - FOLLOW_UP_DAYS[0] * DAY) },
    customerId: { $exists: true },
    $and: [
      { $or: [{ followUpsSent: { $exists: false } }, { followUpsSent: { $lt: FOLLOW_UP_DAYS.length } }] },
      { $or: [{ validUntil: null }, { validUntil: { $gt: now } }] },
    ],
  }).lean();

  let n = 0;
  for (const q of candidates) {
    const done = q.followUpsSent ?? 0;
    if (now.getTime() < q.sentAt!.getTime() + FOLLOW_UP_DAYS[done] * DAY) continue;
    const org = await Organization.findById(q.organizationId).lean();
    if (!org || org.followUpsEnabled === false || !can(org.subscription as never, "reminders")) continue;
    const customer = await Customer.findOne({ _id: q.customerId, organizationId: q.organizationId }).lean();
    if (!customer?.email) continue;

    // Claim this reminder before sending, so two runs can never send it twice.
    const claimed = await Quote.updateOne(
      { _id: q._id, sentAt: q.sentAt, ...(done ? { followUpsSent: done } : { $or: [{ followUpsSent: { $exists: false } }, { followUpsSent: 0 }] }) },
      { $set: { followUpsSent: done + 1, lastFollowUpAt: now } },
    );
    if (!claimed.modifiedCount) continue;
    try {
      await send({
        to: customer.email, replyTo: org.email ?? undefined, fromName: org.name,
        ...followUpEmail({
          businessName: org.name, brandColor: org.brandColor ?? "#2450f0", customerName: customer.name, quoteNumber: q.number, title: q.title ?? "your quote",
          total: priceLabel(q as never, money(org)), validUntil: q.validUntil?.toLocaleDateString(org.locale ?? "en-US", { dateStyle: "medium", timeZone: org.timezone ?? undefined }),
          url: `${appUrl}/q/${q.publicToken}`, last: done + 1 === FOLLOW_UP_DAYS.length,
        }),
      });
    } catch (e) {
      // give the reminder back so the next run retries it
      await Quote.updateOne({ _id: q._id, followUpsSent: done + 1 }, { $set: { followUpsSent: done } });
      console.error("follow-up email failed", e);
      continue;
    }
    n++;
    await activityRepo.log({ orgId: String(q.organizationId) }, { entity: "quote", entityId: q._id, action: "follow_up_sent", actor: "system", meta: { n: done + 1 } });
  }
  return n;
}
