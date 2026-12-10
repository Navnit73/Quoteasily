import type { Metadata } from "next";
import { Boxes } from "lucide-react";
import { getTenant } from "@/server/tenant";
import { assembliesRepo } from "@/server/repositories/library";
import { PageBody, PageHeader, EmptyState } from "@/components/layout/Page";
import { money } from "@/lib/format";
import { UNIT_LABEL } from "@/components/quote/types";
import type { Unit } from "@/lib/constants";

export const metadata: Metadata = { title: "Assemblies" };

export default async function AssembliesPage() {
  const t = await getTenant();
  const list = await assembliesRepo.list(t);
  const m = money(t.org);
  return (
    <>
      <PageHeader title="Assemblies" description="Reusable bundles of lines. Insert them from the quote builder's Add item sheet." />
      <PageBody className="space-y-3">
        {list.length === 0 ? <EmptyState icon={<Boxes className="size-8" />} title="No assemblies" body="Assemblies come with your trade pack. Building your own arrives in a later phase." /> : list.map((a) => (
          <details key={String(a._id)} className="rounded-xl border bg-card">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-4 font-medium">{a.name}<span className="text-sm font-normal text-muted-foreground">{a.items.length} lines{a.variables?.length ? ` · asks for ${a.variables.map((v) => v.label?.toLowerCase()).join(", ")}` : ""}</span></summary>
            <ul className="divide-y border-t text-sm">{a.items.map((i, n) => <li key={n} className="flex justify-between px-4 py-2.5"><span>{i.description} <span className="text-muted-foreground">({i.qtyFormula ?? i.qty} {UNIT_LABEL[i.unit as Unit]})</span></span><span className="tabular">{m(i.unitPrice)}</span></li>)}</ul>
          </details>
        ))}
      </PageBody>
    </>
  );
}
