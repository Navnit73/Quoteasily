import type { Metadata } from "next";
import { LayoutTemplate } from "lucide-react";
import { getTenant } from "@/server/tenant";
import { templatesRepo } from "@/server/repositories/library";
import { PageBody, PageHeader, EmptyState } from "@/components/layout/Page";
import { LinkButton } from "@/components/ui/link-button";

export const metadata: Metadata = { title: "Templates" };

export default async function TemplatesPage() {
  const t = await getTenant();
  const list = await templatesRepo.list(t);
  return (
    <>
      <PageHeader title="Templates" description="Start new quotes with sections, lines and terms already filled in." actions={<LinkButton variant="accent" href="/quotes/new">New quote</LinkButton>} />
      <PageBody className="space-y-3">
        {list.length === 0 ? <EmptyState icon={<LayoutTemplate className="size-8" />} title="No templates" body="Templates come with your trade pack." /> : list.map((tp) => (
          <div key={String(tp._id)} className="rounded-xl border bg-card p-4">
            <p className="font-medium">{tp.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{tp.sections.map((s) => `${s.title} (${s.items.length})`).join(" · ")}</p>
          </div>
        ))}
      </PageBody>
    </>
  );
}
