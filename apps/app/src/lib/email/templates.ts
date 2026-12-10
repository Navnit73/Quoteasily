// Plain HTML email templates (inline styles, table layout) so they render in every client.
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(brandColor: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f8fafc;font-family:Inter,Segoe UI,Arial,sans-serif;color:#0f172a">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px">
<tr><td style="height:4px;background:${esc(brandColor)};border-radius:12px 12px 0 0"></td></tr>
<tr><td style="padding:28px">${body}</td></tr></table>
<p style="font-size:12px;color:#64748b;margin-top:16px">Sent with QuoteEasily</p>
</td></tr></table></body></html>`;
}

export function quoteEmail(p: { businessName: string; brandColor: string; customerName?: string; quoteNumber: string; title: string; total: string; validUntil?: string; message?: string; url: string }) {
  const greeting = p.customerName ? `Hi ${esc(p.customerName.split(" ")[0])},` : "Hi,";
  const html = layout(
    p.brandColor,
    `<p style="margin:0 0 16px;font-size:16px">${greeting}</p>
<p style="margin:0 0 16px;font-size:16px;line-height:24px">${p.message ? esc(p.message).replace(/\n/g, "<br>") : `${esc(p.businessName)} sent you a quote for <strong>${esc(p.title)}</strong>.`}</p>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;margin:0 0 24px">
<tr><td style="padding:16px;font-size:14px;color:#64748b">Quote ${esc(p.quoteNumber)}${p.validUntil ? ` · valid until ${esc(p.validUntil)}` : ""}</td></tr>
<tr><td style="padding:0 16px 16px;font-size:24px;font-weight:600">${esc(p.total)}</td></tr></table>
<a href="${esc(p.url)}" style="display:inline-block;background:${esc(p.brandColor)};color:#ffffff;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:8px">View &amp; approve quote</a>
<p style="margin:24px 0 0;font-size:13px;color:#64748b">You can review every line, approve online and download a PDF. No account needed.</p>`,
  );
  const text = `${greeting}\n\n${p.message ?? `${p.businessName} sent you a quote for ${p.title}.`}\n\nQuote ${p.quoteNumber}: ${p.total}\nView and approve: ${p.url}`;
  return { html, text, subject: `Quote ${p.quoteNumber} from ${p.businessName}` };
}

export function decisionEmail(p: { brandColor: string; quoteNumber: string; customerName: string; decision: "accepted" | "declined"; total: string; url: string; reason?: string }) {
  const verb = p.decision === "accepted" ? "accepted" : "declined";
  const html = layout(
    p.brandColor,
    `<p style="margin:0 0 12px;font-size:18px;font-weight:600">${esc(p.customerName)} ${verb} quote ${esc(p.quoteNumber)}</p>
<p style="margin:0 0 20px;font-size:15px;color:#64748b">Total ${esc(p.total)}${p.reason ? ` · Reason: ${esc(p.reason)}` : ""}</p>
<a href="${esc(p.url)}" style="display:inline-block;background:#2563eb;color:#fff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px">Open quote</a>`,
  );
  return { html, text: `${p.customerName} ${verb} quote ${p.quoteNumber} (${p.total}). ${p.url}`, subject: `Quote ${p.quoteNumber} ${verb}` };
}
