import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { AddressSchema, TRADES } from "./shared";

const OrganizationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true },
    trade: [{ type: String, enum: TRADES }],
    logoUrl: String,
    brandColor: { type: String, default: "#2563eb", match: /^#[0-9a-fA-F]{6}$/ },
    pdfLayout: { type: String, enum: ["classic", "modern", "compact"], default: "classic" },
    address: AddressSchema,
    phone: String,
    email: String,
    website: String,
    licenseNumber: String,
    taxId: String,
    currency: { type: String, default: "USD", match: /^[A-Z]{3}$/ },
    locale: { type: String, default: "en-US" },
    timezone: { type: String, default: "America/New_York" },
    defaultTaxRateBps: { type: Number, default: 0, min: 0, max: 10000 },
    defaultMarkupBps: { type: Number, default: 2000, min: 0 },
    defaultDepositBps: { type: Number, default: 2500, min: 0, max: 10000 },
    defaultValidDays: { type: Number, default: 30, min: 1, max: 365 },
    defaultTerms: { type: String, maxlength: 5000 },
    defaultPaymentSchedule: [{ _id: false, label: String, percentBps: Number }],
    quoteNumberFormat: { type: String, default: "Q-{YYYY}-{0001}" },
    stripeAccountId: String,
    subscription: {
      plan: { type: String, enum: ["free", "pro", "team"], default: "free" },
      status: { type: String, enum: ["active", "trialing", "past_due", "canceled"], default: "active" },
      stripeCustomerId: String,
      currentPeriodEnd: Date,
    },
  },
  { timestamps: true },
);

export type OrganizationDoc = InferSchemaType<typeof OrganizationSchema>;
export const Organization: Model<OrganizationDoc> = models.Organization ?? model("Organization", OrganizationSchema);
