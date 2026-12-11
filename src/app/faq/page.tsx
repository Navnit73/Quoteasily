import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { TRUST_PAGES } from "@/lib/trust";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/Sections";
import { PageIntro } from "@/components/Prose";

const page = TRUST_PAGES.find((p) => p.slug === "faq")!;

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: page.description,
  alternates: { canonical: "/faq" },
  openGraph: { title: "Frequently Asked Questions | Quoteasily", description: page.description, url: "/faq" },
};

// Answers describe only what the app does today. Check apps/app before adding one.
const GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Getting started",
    items: [
      { q: "What is Quoteasily?", a: "Quoting software for contractors and trades. You build a quote from your own price book on your phone or computer, send it to your customer, and they accept and sign it online. An accepted quote can then become an invoice." },
      { q: "Do I need to install anything?", a: "No. Quoteasily runs in your web browser and is laid out for phones first, so you can quote from the job site." },
      { q: "How do I sign up, and does it cost anything?", a: "Sign up with an email and password or with Google. You can start quoting for free and no credit card is needed. Current plans are on the pricing page." },
      { q: "Which trades is it for?", a: "Starter price books, assemblies and quote templates are included for general contracting, remodeling, electrical, plumbing, HVAC, roofing, painting, landscaping, concrete and flooring. Work in another trade? Start with the general pack and change the prices and items to suit." },
    ],
  },
  {
    title: "Quotes and signatures",
    items: [
      { q: "How do I send a quote to a customer?", a: "Send it by email from the app, or share the quote link by text message or WhatsApp. The customer opens the link on any device." },
      { q: "Does my customer need an account?", a: "No. They open your link, review the quote, accept or decline it, and sign. They never have to create anything." },
      { q: "How does the signature work?", a: "The customer draws their signature on screen. We record their name, the signature image, the time, and their IP address and browser, and email a signed PDF. Whether an e-signature is legally binding depends on where you work and the kind of job, so ask a professional about large or regulated contracts." },
      { q: "Can I offer good, better and best options?", a: "Yes. Add options to a quote and your customer chooses the one they want when they accept." },
      { q: "Can I see whether my customer has opened the quote?", a: "Yes. The quote moves to Viewed when the customer opens the link. Your own previews don't count as views." },
      { q: "What if my customer doesn't reply?", a: "Quoteasily can send automatic follow-up emails, and a quote is marked expired after its valid-until date." },
      { q: "Can I change a quote after sending it?", a: "Yes. If the customer has already signed, changing items or prices clears their signature and sets the quote back to Sent, so they approve the new version." },
    ],
  },
  {
    title: "Invoices and payments",
    items: [
      { q: "Can I turn a quote into an invoice?", a: "Yes. Once a quote is accepted you can create an invoice from it. The invoice is a copy, and the quote's items and prices are locked while the invoice exists." },
      { q: "Does Quoteasily take payments?", a: "No. Your customers pay you directly, by whatever method you already use. You record each payment against the invoice so you can see what is paid and what is still owed. Quoteasily never holds or moves your money." },
    ],
  },
  {
    title: "Your data and your team",
    items: [
      { q: "Can I export my data?", a: "Yes. Export your price book and customers as CSV, each quote as a PDF, and your invoices as a CSV for QuickBooks. Owners and admins can run the exports." },
      { q: "Who can see my quotes and customers?", a: "Only the people you invite to your business. Each business's data is kept separate from every other business. A customer can open only the quote link you send them." },
      { q: "Can my team use it?", a: "Yes. Invite people and give each a role: owners and admins manage the business, estimators build and send quotes, and viewers can look but not change anything." },
      { q: "Do you sell my data?", a: "No. We don't sell personal data and we don't run ads. The privacy policy lists exactly what we collect and which providers help us run the service." },
      { q: "How do I delete my account or my data?", a: "Write to us from the email address on your account using the contact form and choose \"A privacy or data request\". We will delete it, apart from anything we are legally required to keep." },
    ],
  },
];

export default function Faq() {
  return (
    <>
      <JsonLd data={faqSchema(GROUPS.flatMap((g) => g.items))} />
      <JsonLd data={breadcrumbSchema([["FAQ", "/faq"]])} />
      <PageIntro kicker="FAQ" title="Frequently asked questions">
        How Quoteasily works, what it does and doesn&rsquo;t do, and what happens to your data.
      </PageIntro>
      <div className="px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-12">
        {GROUPS.map((g) => (
          <section key={g.title}>
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.02em]">{g.title}</h2>
            <div className="divide-y divide-line rounded-xl border border-line">
              {g.items.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="text-xl text-brand transition-transform duration-150 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-7 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <section className="rounded-2xl border border-line bg-paper p-7">
          <h2 className="font-display text-xl font-medium">Still have a question?</h2>
          <p className="mt-2 text-muted">Send us a message and we&rsquo;ll reply by email.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">Contact us</Link>
            <a href={SITE.signupUrl} className="btn-ghost">Start free</a>
          </div>
        </section>
      </div>
      </div>
    </>
  );
}
