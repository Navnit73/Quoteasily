import "server-only";
import path from "node:path";
import { uploadDir } from "@/lib/env";
import { renderToBuffer } from "@react-pdf/renderer";
import { createElement } from "react";
import { QuotePdf, type PdfData, type PdfLayout } from "./QuotePdf";
import { totalsFor } from "@/server/services/quotes";
import { can } from "@/lib/limits";
import { bpsToPct, formatMoney } from "@/lib/money";

type Addr = { line1?: string | null; line2?: string | null; city?: string | null; region?: string | null; postalCode?: string | null } | null | undefined;
export const addressLine = (a: Addr) => (a ? [a.line1, a.line2, [a.city, a.region].filter(Boolean).join(", "), a.postalCode].filter(Boolean).join(", ") : "");

const fmtDate = (d: Date | string | null | undefined, locale: string, tz?: string) =>
  d ? new Date(d).toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric", timeZone: tz }) : undefined;

/** Local uploads ("/uploads/<key>") are read from disk; react-pdf needs a file path or absolute URL. WebP/HEIC aren't supported by react-pdf. */
/** Only our own uploads: logoUrl is user-supplied, and react-pdf would otherwise read any server path or fetch any URL. */
function logoSrc(url?: string | null) {
  if (!url || /\.(webp|heic)$/i.test(url)) return null;
  const local = /^\/uploads\/([\w-]+\/logo\/[\w-]+\.(?:jpg|png))$/.exec(url);
  if (local) return path.join(uploadDir(), local[1]);
  const bucket = process.env.S3_PUBLIC_URL?.replace(/\/$/, "");
  return bucket && url.startsWith(`${bucket}/`) ? url : null;
}

/** Everything the PDF shows. Totals come from the shared function, same as builder and public page. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function buildPdfData(quote: any, org: any, customer: any, layout?: PdfLayout): PdfData {
  const totals = totalsFor(quote);
  return {
    layout: layout ?? quote.layout ?? org.pdfLayout ?? "classic",
    org: {
      name: org.name, logo: logoSrc(org.logoUrl), brandColor: org.brandColor ?? "#2563eb", phone: org.phone, email: org.email, website: org.website,
      licenseNumber: org.licenseNumber, addressLine: addressLine(org.address), currency: org.currency ?? "USD", locale: org.locale ?? "en-US",
      showBranding: !can(org.subscription, "customBranding"),
    },
    quote: {
      number: quote.number, title: quote.title, issued: fmtDate(quote.sentAt ?? quote.createdAt, org.locale, org.timezone)!, validUntil: fmtDate(quote.validUntil, org.locale, org.timezone),
      intro: quote.intro, terms: quote.terms, customerNotes: quote.customerNotes, sections: quote.sections, taxRateBps: quote.taxRateBps,
      discountLabel: quote.discount?.value ? (quote.discount.type === "percent" ? `${bpsToPct(quote.discount.value)}%` : formatMoney(quote.discount.value, org.currency, org.locale)) : undefined,
      signature: quote.signature?.at ? { name: quote.signature.name, at: fmtDate(quote.signature.at, org.locale, org.timezone)! } : null,
    },
    customer: customer ? { name: customer.name, company: customer.company, email: customer.email, phone: customer.phone, addressLine: addressLine(customer.addresses?.[0]) } : null,
    jobAddressLine: addressLine(quote.jobAddress),
    totals,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function renderQuotePdf(quote: any, org: any, customer: any, layout?: PdfLayout): Promise<Buffer> {
  return renderToBuffer(createElement(QuotePdf, { d: buildPdfData(quote, org, customer, layout) }) as never);
}
