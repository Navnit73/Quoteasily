import { NextResponse } from "next/server";
import { getTenant } from "@/server/tenant";
import { activityRepo } from "@/server/repositories/activity";
import { scoped } from "@/server/repositories/base";
import { Quote } from "@/models/Quote";

export const dynamic = "force-dynamic";

export async function GET() {
  const t = await getTenant();
  const events = await activityRepo.customerEvents(t, 10);
  const quotes = new Map(
    (await Quote.find(scoped(t, { _id: { $in: events.map((e) => e.entityId) } })).select("number title").lean()).map((q) => [String(q._id), q]),
  );
  return NextResponse.json(
    events.map((e) => {
      const q = quotes.get(String(e.entityId));
      return { id: String(e._id), quoteId: String(e.entityId), number: q?.number ?? "Quote", title: q?.title ?? "", action: e.action, at: e.createdAt };
    }),
  );
}
