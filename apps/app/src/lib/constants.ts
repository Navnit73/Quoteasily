// Plain constants shared by client and server. Must not import mongoose.
export const UNITS = ["ea", "hr", "sqft", "lf", "sqyd", "day", "lump"] as const;
export type Unit = (typeof UNITS)[number];

export const TRADES = ["general", "remodel", "electrical", "plumbing", "hvac", "roofing", "painting", "landscaping", "concrete", "flooring"] as const;
export type Trade = (typeof TRADES)[number];

export const ROLES = ["owner", "admin", "estimator", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export const QUOTE_STATUSES = ["draft", "sent", "viewed", "accepted", "declined", "expired", "invoiced", "paid"] as const;
export type QuoteStatus = (typeof QUOTE_STATUSES)[number];
