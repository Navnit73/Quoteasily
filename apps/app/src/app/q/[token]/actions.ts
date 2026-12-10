"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { run } from "@/server/action";
import { addCustomerComment, decide } from "@/server/services/quotes";
import { commentSchema, publicDecisionSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import { Organization } from "@/models/Organization";
import { Membership } from "@/models/Membership";
import { User } from "@/models/User";
import { Customer } from "@/models/Customer";
import { sendEmail } from "@/lib/email";
import { decisionEmail } from "@/lib/email/templates";
import { money } from "@/lib/format";
import { connectDb } from "@/lib/db";

async function client() {
  const h = await headers();
  return { ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local", ua: h.get("user-agent")?.slice(0, 300) ?? undefined };
}

export async function decideAction(input: unknown) {
  return run(async () => {
    const c = await client();
    await rateLimit(`decide:${c.ip}`, 10, 60);
    const d = publicDecisionSchema.parse(input);
    await connectDb();
    const q = await decide(d.token, d, c);
    revalidatePath(`/q/${d.token}`);
    // Tell the contractor (org email, else the owner's login email). Failure here must not undo the decision.
    try {
      const org = await Organization.findById(q.organizationId).lean();
      const owner = await Membership.findOne({ organizationId: q.organizationId, role: "owner" }).lean();
      const to = org?.email ?? (owner ? (await User.findById(owner.userId).lean())?.email : undefined);
      const customer = q.customerId ? await Customer.findById(q.customerId).lean() : null;
      if (org && to) {
        const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "";
        await sendEmail({ to, ...decisionEmail({ brandColor: org.brandColor ?? "#2563eb", quoteNumber: q.number, customerName: d.name ?? customer?.name ?? "Your customer", decision: d.decision === "accept" ? "accepted" : "declined", total: money(org)(q.totals?.total ?? 0), url: `${appUrl}/quotes/${q._id}`, reason: d.reason }) });
      }
    } catch (e) {
      console.error("decision notification failed", e);
    }
    return { status: q.status };
  });
}

export async function commentAction(input: unknown) {
  return run(async () => {
    const c = await client();
    await rateLimit(`comment:${c.ip}`, 5, 60);
    const d = commentSchema.parse(input);
    await connectDb();
    await addCustomerComment(d.token, d.body, c);
    revalidatePath(`/q/${d.token}`);
  });
}
