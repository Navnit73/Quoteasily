import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, getPage, label } from "@/lib/pages";
import { SITE } from "@/lib/site";
import { Hero, Pains, Features, Steps, Faqs, Related, CtaBand, JsonLd, faqSchema, appSchema } from "@/components/Sections";


export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/${page.slug}` },
  };
}

export default async function LandingPage({ params }: PageProps<"/[slug]">) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const kw = label(page.keyword);

  return (
    <>
      <JsonLd data={appSchema(`Quoteasily: ${kw}`, page.description, `${SITE.url}/${page.slug}`)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <Hero eyebrow={kw} h1={page.h1} sub={page.sub} job={page.job} />
      <Pains items={page.pains} title="What's costing you jobs right now" />
      <Features items={page.features} title={`Everything you need in ${page.keyword}`} />
      <Steps />
      <Faqs items={page.faqs} />
      <Related slugs={page.related} />
      <CtaBand title="Send your next quote with Quoteasily" />
    </>
  );
}
