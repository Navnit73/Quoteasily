// Shared by client forms and server actions. Money fields are integer minor units.
import { z } from "zod";
import { TRADES, UNITS } from "@/lib/constants";

const minor = z.number().int().min(-1e12).max(1e12);
const bps = z.number().int().min(0).max(1_000_000);
const text = (max: number) => z.string().trim().max(max);
const optText = (max: number) => z.string().trim().max(max).transform((v) => v || undefined).optional();

export const signupSchema = z.object({
  name: text(120).min(1, "Enter your name"),
  email: z.email("Enter a valid email").transform((v) => v.toLowerCase()),
  password: z.string().min(8, "Use at least 8 characters").max(200),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email").transform((v) => v.toLowerCase()),
  password: z.string().min(1, "Enter your password").max(200),
});

export const onboardingSchema = z.object({
  businessName: text(120).min(1, "Enter your business name"),
  trades: z.array(z.enum(TRADES)).min(1, "Pick at least one trade").max(TRADES.length),
  logoUrl: optText(1000),
  currency: z.string().regex(/^[A-Z]{3}$/),
  taxRateBps: bps.max(10000),
  terms: optText(5000),
});

export const addressSchema = z.object({
  line1: optText(200), line2: optText(200), city: optText(100), region: optText(100), postalCode: optText(20), country: optText(60),
});

export const customerSchema = z.object({
  name: text(160).min(1, "Enter a name"),
  email: z.union([z.email("Enter a valid email"), z.literal("")]).transform((v) => v || undefined).optional(),
  phone: optText(40),
  company: optText(160),
  address: addressSchema.optional(),
  notes: optText(5000),
});
export type CustomerInput = z.infer<typeof customerSchema>;

export const priceBookItemSchema = z.object({
  name: text(200).min(1, "Enter a name"),
  description: optText(2000),
  unit: z.enum(UNITS),
  unitCost: minor.min(0),
  unitPrice: minor.min(0),
  markupBps: bps,
  taxable: z.boolean(),
  category: optText(80),
  trade: z.enum(TRADES).optional(),
  sku: optText(80),
  active: z.boolean().default(true),
});
export type PriceBookItemInput = z.infer<typeof priceBookItemSchema>;

export const lineItemSchema = z.object({
  _id: z.string().optional(),
  description: text(500).min(1, "Describe the item"),
  qty: z.number().min(-1e6).max(1e7),
  qtyFormula: optText(200),
  unit: z.enum(UNITS),
  unitCost: minor,
  unitPrice: minor,
  markupBps: z.number().int().min(-10000).max(1_000_000),
  taxable: z.boolean(),
  optional: z.boolean(),
  selected: z.boolean().default(false),
  notes: optText(2000),
  photoUrls: z.array(z.string().max(1000)).max(10).default([]),
  priceBookItemId: z.string().optional(),
});
export type LineItemInput = z.infer<typeof lineItemSchema>;

export const sectionSchema = z.object({
  _id: z.string().optional(),
  title: text(200),
  items: z.array(lineItemSchema).max(300),
});

const adjust = z.object({ type: z.enum(["percent", "fixed"]), value: z.number().int().min(0).max(1e12) });

export const quoteSaveSchema = z.object({
  title: text(200),
  customerId: z.string().nullable().optional(),
  jobAddress: addressSchema.optional(),
  sections: z.array(sectionSchema).max(50),
  // Good/better/best: 2-4 alternatives that share tax, discount and deposit. Fewer than 2 means no options.
  options: z.array(z.object({ _id: z.string().optional(), name: text(60).min(1, "Name the option"), sections: z.array(sectionSchema).min(1).max(50) })).max(4).optional(),
  discount: adjust,
  deposit: adjust,
  taxRateBps: bps.max(10000),
  validUntil: z.string().nullable().optional(), // ISO date
  intro: optText(5000),
  terms: optText(10000),
  customerNotes: optText(5000),
  internalNotes: optText(5000),
  layout: z.enum(["classic", "modern", "compact"]),
});
export type QuoteSaveInput = z.infer<typeof quoteSaveSchema>;

export const brandingSchema = z.object({
  name: text(120).min(1),
  logoUrl: optText(1000),
  brandColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a hex color like #2563eb"),
  pdfLayout: z.enum(["classic", "modern", "compact"]),
  phone: optText(40),
  email: z.union([z.email(), z.literal("")]).transform((v) => v || undefined).optional(),
  website: optText(200),
  licenseNumber: optText(80),
  taxId: optText(80),
  address: addressSchema.optional(),
  currency: z.string().regex(/^[A-Z]{3}$/),
  defaultTaxRateBps: bps.max(10000),
  defaultMarkupBps: bps,
  defaultDepositBps: bps.max(10000),
  defaultValidDays: z.number().int().min(1).max(365),
  defaultTerms: optText(5000),
  followUpsEnabled: z.boolean(),
});

export const publicDecisionSchema = z.object({
  token: z.string().min(20).max(64),
  decision: z.enum(["accept", "decline"]),
  name: text(120).optional(),
  reason: optText(1000),
  selectedOptionalIds: z.array(z.string().max(40)).max(300).default([]),
  selectedOptionId: z.string().max(40).optional(),
  // Drawn signature as a PNG data URL. Kept inline (a few KB); never fetched as a URL by the server or the PDF renderer.
  signature: z.string().max(300_000).regex(/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/, "Draw your signature again").optional(),
}).refine((d) => d.decision !== "accept" || !!d.signature, { message: "Draw your signature to accept", path: ["signature"] });

export const commentSchema = z.object({ token: z.string().min(20).max(64), body: text(2000).min(1) });

export const paymentSchema = z.object({
  amount: z.number().int().min(1, "Enter an amount above zero").max(1e12),
  method: z.enum(["cash", "check", "card", "ach", "other"]),
  paidAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  note: optText(500),
});
