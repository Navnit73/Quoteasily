// Self-check for the landing page data: run with `npm run check:pages`.
import assert from "node:assert/strict";
import { PAGES } from "../src/lib/pages.ts";
import { TRUST_PAGES } from "../src/lib/trust.ts";

const CORE_PAGES = 2; // home + pricing
assert.ok(PAGES.length + CORE_PAGES <= 40, `site has ${PAGES.length + CORE_PAGES} pages, cap is 40`);
const slugs = new Set(PAGES.map((p) => p.slug));
assert.equal(slugs.size, PAGES.length, "duplicate slug");
assert.equal(new Set(PAGES.map((p) => p.keyword)).size, PAGES.length, "two pages target the same keyword");
for (const p of PAGES) {
  for (const r of p.related) assert.ok(slugs.has(r) && r !== p.slug, `${p.slug}: bad related link ${r}`);
  assert.ok(p.title.length <= 60, `${p.slug}: title ${p.title.length} chars`);
  assert.ok(p.description.length <= 160, `${p.slug}: description ${p.description.length} chars`);
}
// Trust and legal pages are outside the SEO cap but must not collide with a landing page slug.
for (const t of TRUST_PAGES) assert.ok(!slugs.has(t.slug) && t.slug !== "pricing", `${t.slug}: clashes with a landing page`);
assert.equal(new Set(TRUST_PAGES.map((t) => t.slug)).size, TRUST_PAGES.length, "duplicate trust page slug");
console.log(`ok: ${PAGES.length} keyword pages + ${CORE_PAGES} core = ${PAGES.length + CORE_PAGES} (+ ${TRUST_PAGES.length} trust pages outside the cap)`);
