import { GROUPS, PAGES, label } from "@/lib/pages";
import { SITE } from "@/lib/site";
import { TRUST_PAGES } from "@/lib/trust";

// Plain-text site map for AI assistants (llmstxt.org); Google Search ignores it
export function GET() {
  const sections = (Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map(
    (g) =>
      `## ${GROUPS[g]}\n\n` +
      PAGES.filter((p) => p.group === g)
        .map((p) => `- [${label(p.keyword)}](${SITE.url}/${p.slug}): ${p.description}`)
        .join("\n"),
  );
  const body = [
    "# Quoteasily",
    "",
    "> Contractor quoting software. Build priced, branded quotes in minutes, get them e-signed online and turn accepted quotes into invoices.",
    "",
    `- [Home](${SITE.url}): Contractor quoting software for every trade`,
    `- [Pricing](${SITE.url}/pricing): Free, Pro and Team plans`,
    "",
    ...sections.flatMap((s) => [s, ""]),
    "## Company",
    "",
    ...TRUST_PAGES.map((p) => `- [${p.nav}](${SITE.url}/${p.slug}): ${p.description}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
