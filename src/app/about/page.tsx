import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { TRUST_PAGES } from "@/lib/trust";
import { JsonLd, breadcrumbSchema } from "@/components/Sections";
import { PageIntro, Prose } from "@/components/Prose";

const page = TRUST_PAGES.find((p) => p.slug === "about")!;

export const metadata: Metadata = {
  title: "About Quoteasily",
  description: page.description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Quoteasily | Quoteasily", description: page.description, url: "/about" },
};

export default function About() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: "About Quoteasily", url: `${SITE.url}/about`, about: { "@type": "Organization", name: SITE.name, url: SITE.url } }} />
      <JsonLd data={breadcrumbSchema([["About", "/about"]])} />
      <PageIntro kicker="About" title="Quoting software built for the job site">
        Quoteasily helps contractors and tradespeople price a job, send a professional quote from their phone, and get it signed, without spreadsheets or paperwork back at the office.
      </PageIntro>
      <Prose>
        <h2>What Quoteasily does</h2>
        <p>Quoteasily is a web app at <a href={SITE.appUrl}>app.quoteasily.com</a>. You build a quote from your own price book, send it, and your customer accepts it online. There is nothing to install: it runs in the browser on your phone or computer.</p>
        <ul>
          <li><strong>Price book and assemblies.</strong> Save the materials, labor and markups you quote most, and add the assemblies from your trade pack in one tap. Import and export the price book as CSV.</li>
          <li><strong>Quote builder.</strong> Sections, line items, tax, discount and deposit, with totals that update as you type. Offer good, better and best options on the same quote.</li>
          <li><strong>Send and track.</strong> Send by email, or share the link by text or WhatsApp. You can see when your customer has opened it.</li>
          <li><strong>Online acceptance.</strong> Your customer reviews the quote on their phone, accepts or declines, and signs with their finger. A signed PDF is emailed to you, and to your customer when you have their email on file.</li>
          <li><strong>Invoices.</strong> Turn an accepted quote into an invoice and record the payments you receive.</li>
          <li><strong>Team and reports.</strong> Invite your team with roles, follow your pipeline and win rate, and export your invoices to QuickBooks as CSV.</li>
        </ul>
        <p>Starter price books, assemblies and quote templates are included for ten trades: general contracting, remodeling, electrical, plumbing, HVAC, roofing, painting, landscaping, concrete and flooring. They are starting points. Every price is yours to change.</p>

        <h2>Who it is for</h2>
        <p>Owner-operators and small crews who quote jobs themselves, often from a truck or a customer&rsquo;s driveway. If you write quotes in a spreadsheet, a notes app or a word processor today, Quoteasily is meant to replace that with something faster and more consistent.</p>

        <h2>What Quoteasily is not</h2>
        <ul>
          <li><strong>It does not take payments.</strong> Your customers pay you directly, by whatever method you already use. Quoteasily lets you record those payments against an invoice. It never holds or moves your money.</li>
          <li><strong>It is not accounting software.</strong> It exports data you can use in QuickBooks, but it does not replace your books.</li>
          <li><strong>It is not legal, tax or engineering advice.</strong> You are responsible for your prices, your taxes and the terms in your quotes. The starter terms are a template, so have them reviewed for your business and location.</li>
        </ul>

        <h2>How we handle your information</h2>
        <p>Each business&rsquo;s data is kept separate from every other business, and your customers only ever see the quote link you send them. You can export your price book, customers and quotes at any time. Read the <Link href="/privacy-policy">privacy policy</Link> for exactly what we collect and who we share it with.</p>

        <h2>Get in touch</h2>
        <p>We read every message, and product feedback shapes what we build next. Use the <Link href="/contact">contact form</Link> or check the <Link href="/faq">FAQ</Link> first. To try it, <a href={SITE.signupUrl}>create a free account</a>.</p>
      </Prose>
    </>
  );
}
