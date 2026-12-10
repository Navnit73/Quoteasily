import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Faqs } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pricing: Quoting Software Plans From Free",
  description: "Simple pricing for contractor quoting software. Start free, upgrade to Pro or Team when you need unlimited quotes, payments and users.",
  alternates: { canonical: "/pricing" },
};

// Placeholder prices: confirm before launch.
const PLANS = [
  { name: "Free", price: "$0", note: "forever", features: ["10 quotes / month", "Branded templates", "E-signature", "Mobile quoting"], cta: "Start free" },
  { name: "Pro", price: "$29", note: "per month", features: ["Unlimited quotes", "Online deposits & payments", "Quote to invoice", "Automatic follow-ups", "Good / better / best options"], cta: "Start Pro", featured: true },
  { name: "Team", price: "$79", note: "per month, 5 users", features: ["Everything in Pro", "Team roles & permissions", "Quote pipeline & reports", "Shared price book"], cta: "Start Team" },
];

export default function Pricing() {
  return (
    <>
      <section className="arcs border-b border-line px-5 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Simple pricing. Start free.</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">No contracts, no setup fees. Upgrade when Quoteasily is paying for itself.</p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-16 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-2xl border p-7 ${p.featured ? "border-brand bg-brand-soft" : "border-line"}`}>
            <h2 className="font-display text-xl font-semibold">{p.name}</h2>
            <p className="mt-4"><span className="font-display text-4xl font-semibold">{p.price}</span> <span className="text-muted">{p.note}</span></p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><span className="text-ok">✓</span>{f}</li>)}
            </ul>
            <a href={SITE.signupUrl} className={`${p.featured ? "btn-primary" : "btn-ghost"} mt-8`}>{p.cta}</a>
          </div>
        ))}
      </section>
      <Faqs items={[
        { q: "Can I cancel anytime?", a: "Yes. Plans are month-to-month and you can cancel from your account." },
        { q: "Do I need a credit card for the free plan?", a: "No. Sign up with an email and start quoting." },
        { q: "Can I switch plans later?", a: "Yes. Upgrade or downgrade anytime; changes apply to your next bill." },
      ]} />
    </>
  );
}
