"use client";
import { useTransition } from "react";
import { toast } from "sonner";
import { FilePlus2, LayoutTemplate, Lightbulb } from "lucide-react";
import { newQuoteAction } from "../actions";

export function NewQuoteChooser({ templates, customerId, tutorial }: { templates: { id: string; name: string; lines: number }[]; customerId?: string; tutorial: boolean }) {
  const [pending, start] = useTransition();
  const go = (templateId?: string) =>
    start(async () => {
      const res = await newQuoteAction({ templateId, customerId });
      if (res && !res.ok) toast.error(res.error);
    });
  return (
    <div className="space-y-6">
      {tutorial && (
        <div className="flex gap-3 rounded-xl border border-primary/30 bg-primary-soft p-4 text-sm">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium">You're set up. Let's build your first quote.</p>
            <p className="mt-1 text-muted-foreground">Start from a template to see a full quote with your starter prices, then add lines from your price book, change quantities (try typing <code>12*10</code>), and send it.</p>
          </div>
        </div>
      )}
      <button disabled={pending} onClick={() => go()} className="flex w-full items-center gap-4 rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary disabled:opacity-60">
        <span className="flex size-11 items-center justify-center rounded-lg bg-primary-soft text-primary"><FilePlus2 className="size-5" /></span>
        <span><span className="block font-medium">Blank quote</span><span className="text-sm text-muted-foreground">Add lines from your price book or type your own</span></span>
      </button>
      {templates.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-medium text-muted-foreground">From a template</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {templates.map((t) => (
              <button key={t.id} disabled={pending} onClick={() => go(t.id)} className="flex items-center gap-3 rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary disabled:opacity-60">
                <LayoutTemplate className="size-5 shrink-0 text-muted-foreground" />
                <span><span className="block font-medium">{t.name}</span><span className="text-sm text-muted-foreground">{t.lines} lines</span></span>
              </button>
            ))}
          </div>
        </section>
      )}
      {pending && <p className="text-sm text-muted-foreground" role="status">Creating quote…</p>}
    </div>
  );
}
