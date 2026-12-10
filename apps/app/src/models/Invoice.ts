// Phase 2: created from an accepted quote (same line-item structure).
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { SectionSchema, TotalsSchema } from "./Quote";
import { minor, orgRef } from "./shared";

const InvoiceSchema = new Schema(
  {
    organizationId: orgRef,
    number: { type: String, required: true },
    quoteId: { type: Schema.Types.ObjectId, ref: "Quote", index: true },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer" },
    status: { type: String, enum: ["draft", "sent", "partially_paid", "paid", "void"], default: "draft" },
    sections: [SectionSchema],
    taxRateBps: Number,
    totals: TotalsSchema,
    amountPaid: minor,
    dueDate: Date,
    publicToken: { type: String, required: true, unique: true },
    stripePaymentIntentIds: [String],
  },
  { timestamps: true },
);
InvoiceSchema.index({ organizationId: 1, number: 1 }, { unique: true });

export const Invoice: Model<InferSchemaType<typeof InvoiceSchema>> = models.Invoice ?? model("Invoice", InvoiceSchema);

const PaymentSchema = new Schema(
  {
    organizationId: orgRef,
    invoiceId: { type: Schema.Types.ObjectId, ref: "Invoice" },
    quoteId: { type: Schema.Types.ObjectId, ref: "Quote" },
    amount: minor,
    currency: String,
    method: { type: String, enum: ["card", "ach", "cash", "check", "other"] },
    provider: String,
    providerRef: { type: String, index: true, sparse: true },
    status: { type: String, enum: ["pending", "succeeded", "failed", "refunded"], default: "pending" },
  },
  { timestamps: true },
);
export const Payment: Model<InferSchemaType<typeof PaymentSchema>> = models.Payment ?? model("Payment", PaymentSchema);
