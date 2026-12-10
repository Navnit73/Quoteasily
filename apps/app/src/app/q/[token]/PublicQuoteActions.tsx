"use client";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { computeTotals, type TotalsInput } from "@/lib/money/totals";
import { formatMoney } from "@/lib/money";
import { commentAction, decideAction } from "./actions";

type Calc = Omit<TotalsInput, "sections"> & { sections: { items: { id: string; qty: number; unitPrice: number; unitCost: number; taxable: boolean; optional?: boolean }[] }[] };
type Props = {
  token: string; open: boolean; status: string; brand: string; optional: { id: string; description: string; amount: number }[]; initialSelected: string[];
  calc: Calc; currency: string; locale: string; serverTotal: number; comments: { from: string; body: string; at: string }[];
};

export function PublicQuoteActions({ token, open, brand, optional, initialSelected, calc, currency, locale, comments }: Props) {
  const [selected, setSelected] = useState<string[]>(initialSelected);
  const [mode, setMode] = useState<"idle" | "accept" | "decline">("idle");
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [comment, setComment] = useState("");
  const [pending, start] = useTransition();
  const m = (n: number) => formatMoney(n, currency, locale);

  // Same totals function as the builder, server and PDF; optional lines count when ticked.
  const totals = useMemo(() => computeTotals({ ...calc, sections: calc.sections.map((s) => ({ items: s.items.map((i) => ({ ...i, selected: selected.includes(i.id) })) })) }), [calc, selected]);

  const submit = (decision: "accept" | "decline") => start(async () => {
    const res = await decideAction({ token, decision, name: decision === "accept" ? name : undefined, reason: reason || undefined, selectedOptionalIds: selected });
    if (!res.ok) return void toast.error(res.error);
    toast.success(decision === "accept" ? "Thanks! Your acceptance has been recorded." : "Thanks for letting us know.");
    setMode("idle");
  });

  return (
    <>
      {optional.length > 0 && (
        <section className="mt-4 rounded-xl border bg-card">
          <h2 className="border-b px-5 py-3 font-medium">Optional add-ons</h2>
          <ul className="divide-y">
            {optional.map((o) => (
              <li key={o.id}>
                <label className="flex min-h-14 cursor-pointer items-center gap-3 px-5 py-3">
                  <Checkbox checked={selected.includes(o.id)} disabled={!open} onCheckedChange={(v) => setSelected(v ? [...selected, o.id] : selected.filter((x) => x !== o.id))} />
                  <span className="flex-1">{o.description}</span>
                  <span className="tabular">+{m(o.amount)}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-4 rounded-xl border bg-card p-5">
        <dl className="tabular space-y-1.5 text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{m(totals.subtotal)}</dd></div>
          {totals.discount > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">Discount</dt><dd>-{m(totals.discount)}</dd></div>}
          {calc.taxRateBps > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">Tax ({calc.taxRateBps / 100}%)</dt><dd>{m(totals.tax)}</dd></div>}
          <div className="flex justify-between border-t pt-2 text-lg font-semibold"><dt>Total</dt><dd>{m(totals.total)}</dd></div>
          {totals.deposit > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">Deposit due on acceptance</dt><dd>{m(totals.deposit)}</dd></div>}
        </dl>

        {open && mode === "idle" && (
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button size="lg" onClick={() => setMode("accept")} style={{ backgroundColor: brand }} className="text-white hover:opacity-90">Accept quote</Button>
            <Button size="lg" variant="outline" onClick={() => setMode("decline")}>Decline</Button>
          </div>
        )}
        {open && mode === "accept" && (
          <div className="mt-5 space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="sig">Type your full name to accept</Label>
              <Input id="sig" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="text-lg" />
            </div>
            <p className="text-xs text-muted-foreground">By accepting, you agree to the work, price ({m(totals.total)}) and terms on this quote. We record your name, the time and your device.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => setMode("idle")}>Cancel</Button>
              <Button disabled={pending || name.trim().length < 2} onClick={() => submit("accept")} style={{ backgroundColor: brand }} className="text-white">{pending ? "Saving…" : "Accept"}</Button>
            </div>
          </div>
        )}
        {open && mode === "decline" && (
          <div className="mt-5 space-y-3">
            <div className="space-y-1.5"><Label htmlFor="why">Reason (optional)</Label><Textarea id="why" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. went with another option, timing, budget" /></div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => setMode("idle")}>Cancel</Button>
              <Button variant="destructive" disabled={pending} onClick={() => submit("decline")}>{pending ? "Saving…" : "Decline quote"}</Button>
            </div>
          </div>
        )}
      </section>

      <section className="mt-4 rounded-xl border bg-card p-5">
        <h2 className="font-medium">Questions?</h2>
        {comments.length > 0 && <ul className="mt-3 space-y-2">{comments.map((c, i) => <li key={i} className="rounded-lg bg-muted p-3 text-sm">{c.body}</li>)}</ul>}
        <form className="mt-3 space-y-2" onSubmit={(e) => { e.preventDefault(); start(async () => { const r = await commentAction({ token, body: comment }); if (!r.ok) return void toast.error(r.error); setComment(""); toast.success("Message sent"); }); }}>
          <Label htmlFor="cmt" className="sr-only">Message</Label>
          <Textarea id="cmt" rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Ask a question or request a change" />
          <Button type="submit" variant="outline" disabled={pending || !comment.trim()}>Send message</Button>
        </form>
      </section>
    </>
  );
}
