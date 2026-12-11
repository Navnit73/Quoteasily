import type { Metadata } from "next";
import Link from "next/link";
import { GROUPS, PAGES } from "@/lib/pages";
import { SITE } from "@/lib/site";
import { Hero, Pains, Features, Steps, Faqs, CtaBand, JsonLd, faqSchema, appSchema } from "@/components/Sections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "Contractor Quoting Software | Quoteasily" },
};

const FAQS = [
  { q: "What is contractor quoting software?", a: "It's software that turns your materials, labor and markup into a professional, priced quote that clients can review and sign online." },
  { q: "Which trades does Quoteasily support?", a: "Electricians, plumbers, HVAC, roofers, builders, remodelers, landscapers, painters, concrete and specialty contractors, plus service and manufacturing businesses." },
  { q: "Is there a free plan?", a: "Yes. Start free with a monthly quote allowance and no credit card. Upgrade when you need unlimited quotes, invoices and team features." },
  { q: "Do I need to install anything?", a: "No. Quoteasily runs in any browser on phone, tablet or desktop." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={appSchema("Quoteasily", "Contractor quoting software for every trade.", SITE.url)} />
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo.png` }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }} />
      <Hero
        eyebrow="Contractor quoting software"
        h1="Contractor Quoting Software That Wins the Job First"
        sub="Price the job, send a branded quote, and get it signed online, all before you leave the driveway."
        job="remodel"
      />
      <Pains
        title="Slow quotes cost more jobs than high prices"
        items={[
          { t: "Evenings lost to paperwork", d: "Quotes typed up at night in spreadsheets and Word templates." },
          { t: "First quote wins", d: "Homeowners and GCs go with whoever sends a clear price first." },
          { t: "Margin leaks", d: "Outdated prices and forgotten line items shrink profit on every job." },
        ]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:pb-24">
        <p className="text-sm font-medium text-brand-dark">Who it&rsquo;s for</p>
        <h2 className="mt-3 mb-8 max-w-2xl font-display text-[28px] leading-tight font-medium sm:mb-10 tracking-[-0.02em] sm:text-4xl">One quoting tool, set up for the way your trade prices work</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
            <div key={g} className="rounded-2xl border border-line p-5 sm:p-6">
              <h3 className="mb-4 font-medium">{GROUPS[g]}</h3>
              <ul className="flex flex-wrap gap-2">
                {PAGES.filter((p) => p.group === g).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${p.slug}`} className="block rounded-md border border-line px-3 py-1.5 text-sm text-ink transition-colors duration-150 hover:border-brand hover:text-brand-dark">{p.nav}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Features
        title="Everything between the site visit and the signature"
        items={[
          { t: "Price book & assemblies", d: "Your materials, labor and markup saved once, reused on every quote." },
          { t: "Good / better / best options", d: "Put up to four versions of the job on one quote and let clients choose the one that fits." },
          { t: "E-signature and deposit terms", d: "Clients review and sign from one link on any phone, with the deposit due printed on the quote." },
          { t: "Quote to invoice", d: "Approved quotes become invoices with one click." },
        ]}
      />
      <Steps />
      <Faqs items={FAQS} />
      <CtaBand title="Quote faster. Win more. Start free today." />
    </>
  );
}
