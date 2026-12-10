// Demo data: one org with every trade pack, sample customers and quotes in each status.
// Usage: pnpm seed   (login: demo@quoteasily.com / demo-password)
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "../src/models/User";
import { Membership } from "../src/models/Membership";
import { Organization } from "../src/models/Organization";
import { Customer } from "../src/models/Customer";
import { Quote } from "../src/models/Quote";
import { createOrganization } from "../src/server/services/onboarding";
import { createQuote, saveQuote, markSent } from "../src/server/services/quotes";
import { templatesRepo } from "../src/server/repositories/library";
import { TRADES } from "../src/lib/constants";

const EMAIL = "demo@quoteasily.com";
await mongoose.connect(process.env.MONGODB_URI!);

const existing = await User.findOne({ email: EMAIL });
if (existing) {
  const m = await Membership.findOne({ userId: existing._id });
  if (m) {
    for (const model of Object.values(mongoose.models)) if (model.schema.path("organizationId")) await model.deleteMany({ organizationId: m.organizationId });
    await Organization.deleteOne({ _id: m.organizationId });
  }
  await User.deleteOne({ _id: existing._id });
}

const user = await User.create({ name: "Demo Owner", email: EMAIL, passwordHash: await bcrypt.hash("demo-password", 11) });
const org = await createOrganization(String(user._id), { businessName: "Ridgeline Contracting", trades: [...TRADES], currency: "USD", taxRateBps: 825 });
await Organization.updateOne({ _id: org._id }, { $set: { phone: "(503) 555-0199", email: "office@ridgeline.example", licenseNumber: "CCB 241873", subscription: { plan: "pro", status: "active" } } });
const ctx = { orgId: String(org._id), userId: String(user._id) };
const orgDoc = (await Organization.findById(org._id).lean())!;

const customers = await Customer.insertMany([
  { name: "Jane Hartley", email: "jane@example.com", phone: "(503) 555-0142", addresses: [{ line1: "18 Alder St", city: "Portland", region: "OR", postalCode: "97205" }] },
  { name: "Marcus Ortega", email: "marcus@example.com", phone: "(503) 555-0177" },
  { name: "Priya Patel", email: "priya@example.com", company: "Patel Dental", phone: "(503) 555-0111" },
].map((c) => ({ ...c, organizationId: org._id })));

const templates = await templatesRepo.list(ctx);
const plan: [string, "draft" | "sent" | "viewed" | "accepted" | "declined"][] = [
  ["Kitchen remodel", "accepted"], ["Service upgrade", "viewed"], ["Asphalt re-roof", "sent"], ["Interior repaint", "draft"], ["Driveway replacement", "declined"], ["System replacement", "sent"],
];
for (const [i, [name, status]] of plan.entries()) {
  const tpl = templates.find((t) => t.name === name)!;
  const q = await createQuote(ctx, orgDoc, { templateId: String(tpl._id), customerId: String(customers[i % customers.length]._id) });
  const doc = (await Quote.findById(q._id).lean())!;
  await saveQuote(ctx, String(q._id), {
    title: name, customerId: String(customers[i % customers.length]._id), layout: "classic", taxRateBps: 825,
    discount: { type: "percent", value: 0 }, deposit: { type: "percent", value: doc.deposit?.value ?? 0 },
    sections: JSON.parse(JSON.stringify(doc.sections)).map((s: { items: { qty: number }[] }) => ({ ...s, items: s.items.map((it, n) => ({ ...it, qty: [12, 1, 40, 2.5, 8][n % 5] })) })),
  });
  if (status !== "draft") await markSent(ctx, String(q._id), { channel: "seed" });
  if (status === "viewed") await Quote.updateOne({ _id: q._id }, { status, viewedAt: new Date() });
  if (status === "accepted") await Quote.updateOne({ _id: q._id }, { status, viewedAt: new Date(), acceptedAt: new Date(), signature: { name: customers[0].name, ip: "203.0.113.7", ua: "seed", at: new Date() } });
  if (status === "declined") await Quote.updateOne({ _id: q._id }, { status, declinedAt: new Date(), declineReason: "Went with a cheaper bid" });
}

console.log(`Seeded "${orgDoc.name}" with ${TRADES.length} trade packs, ${customers.length} customers and ${plan.length} quotes.\nLog in at /login with ${EMAIL} / demo-password`);
await mongoose.disconnect();
