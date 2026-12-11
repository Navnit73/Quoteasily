import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Faqs, JsonLd, faqSchema, breadcrumbSchema } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pricing: Quoting Software Plans From Free",
  description: "Simple pricing for contractor quoting software. Start free, upgrade to Pro or Team when you need unlimited quotes, invoices, reports or more users.",
  alternates: { canonical: "/pricing" },
  openGraph: { url: "/pricing", title: "Pricing: Quoting Software Plans From Free | Quoteasily" },
};

// Must match the Dodo Payments products (Pro pdt_0Ntq2bQ6O2eUXU0Ap3qWe, Team pdt_0Ntq3DCS49ajcLzG9DQTE) and apps/app BillingPanel.
const PLANS = [
  { name: "Free", price: "$0", note: "forever", features: ["10 quotes / month", "Branded PDFs", "E-signature", "Mobile quoting"], cta: "Start free" },
  { name: "Pro", price: "$50", note: "per month", features: ["Unlimited quotes", "Automatic follow-ups", "Good / better / best options", "Quote to invoice"], cta: "Start Pro", featured: true },
  { name: "Team", price: "$79", note: "per month, 5 users", features: ["Everything in Pro", "Up to 5 users with roles", "Reports", "QuickBooks CSV, calendar and webhooks"], cta: "Start Team" },
];

const INCLUDED = [
  ["Branded quotes", "Your logo, colors, terms and deposit on every quote you send."],
  ["E-signature", "Clients approve and sign from any phone, with a timestamped record of every approval."],
  ["Price book", "Save your materials, labor rates and markups once and reuse them on every job."],
  ["View tracking", "See when a client opens your quote so you can follow up at the right moment."],
  ["Mobile quoting", "Works in any phone browser, so you can price the job before you leave the site."],
  ["Your data, exportable", "Export your price book and customers to CSV, and download any quote as a PDF."],
] as const;

const FAQS = [
  { q: "Can I cancel anytime?", a: "Yes. Plans are month-to-month and you can cancel from your account." },
  { q: "Do I need a credit card for the free plan?", a: "No. Sign up with an email and start quoting." },
  { q: "Can I switch plans later?", a: "Yes. Switching between Pro and Team takes effect right away, and the price difference is prorated. To move to Free, cancel and keep your paid plan until the end of the month you paid for." },
  { q: "What happens when I hit the free quote limit?", a: "Your existing quotes stay live and clients can still sign them. You can send new quotes again next month or upgrade to Pro for unlimited quotes." },
  { q: "Are there setup or per-quote fees?", a: "No. There are no setup fees and no per-quote charges." },
];

export default function Pricing() {
  return (
    <>
      <section className="border-b border-line bg-paper px-5 py-14 text-center sm:py-20">
        <h1 className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">Simple pricing, start free</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">No contracts, no setup fees. Upgrade when Quoteasily is paying for itself.</p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:py-16 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-2xl border p-7 ${p.featured ? "border-brand bg-brand-soft" : "border-line"}`}>
            <h2 className="text-xl font-medium">{p.name}</h2>
            <p className="mt-4"><span className="font-mono text-4xl font-medium tabular-nums">{p.price}</span> <span className="text-muted">{p.note}</span></p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><span className="text-ok">✓</span>{f}</li>)}
            </ul>
            <a href={SITE.signupUrl} className={`${p.featured ? "btn-primary" : "btn-ghost"} mt-8`}>{p.cta}</a>
          </div>
        ))}
      </section>
      <section className="border-y border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <h2 className="font-display text-[28px] leading-tight font-medium tracking-[-0.02em] sm:text-4xl">Every plan includes</h2>
            <p className="mt-4 leading-7 text-muted">
              The free plan is a working quoting tool, not a trial. Upgrade when you send more quotes than the free
              allowance, want follow-ups, options and invoices, or bring your crew and office staff onto one account.
            </p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {INCLUDED.map(([t, d]) => (
              <div key={t} className="border-t border-line py-5">
                <dt className="font-medium">{t}</dt>
                <dd className="mt-1 leading-7 text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd data={breadcrumbSchema([["Pricing", "/pricing"]])} />
      <Faqs items={FAQS} />
    </>
  );
}
