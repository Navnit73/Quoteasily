"use client";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Check, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUpload } from "@/hooks/useUpload";
import { TRADES, type Trade } from "@/lib/constants";
import { completeOnboarding } from "./actions";
import { cn } from "@/lib/utils";

const TRADE_LABELS: Record<Trade, string> = {
  general: "General contractor", remodel: "Kitchen & bath", electrical: "Electrical", plumbing: "Plumbing", hvac: "HVAC",
  roofing: "Roofing", painting: "Painting", landscaping: "Landscaping", concrete: "Concrete", flooring: "Flooring",
};
const CURRENCIES = [["USD", "US dollar"], ["CAD", "Canadian dollar"], ["GBP", "British pound"], ["AUD", "Australian dollar"], ["EUR", "Euro"], ["INR", "Indian rupee"]];

export function Wizard() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [trades, setTrades] = useState<Trade[]>([]);
  const [logoUrl, setLogoUrl] = useState<string>();
  const [currency, setCurrency] = useState("USD");
  const [tax, setTax] = useState("0");
  const [terms, setTerms] = useState("");
  const [pending, start] = useTransition();
  const { upload, uploading } = useUpload("logo");

  const steps = ["Business", "Trade", "Details"];
  const canNext = step === 0 ? name.trim().length > 0 : step === 1 ? trades.length > 0 : true;

  function finish() {
    const taxRateBps = Math.round(Number(tax || 0) * 100);
    if (!Number.isFinite(taxRateBps) || taxRateBps < 0 || taxRateBps > 10000) return toast.error("Tax rate must be between 0 and 100%");
    start(async () => {
      const res = await completeOnboarding({ businessName: name, trades, logoUrl, currency, taxRateBps, terms });
      if (res && !res.ok) toast.error(res.error);
    });
  }

  return (
    <div className="mt-8">
      <ol className="mb-6 flex gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-border")}><span className="sr-only">{s}</span></li>
        ))}
      </ol>

      {step === 0 && (
        <section className="space-y-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">What's your business called?</h1>
            <p className="mt-1 text-muted-foreground">This appears on every quote you send.</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="biz">Business name</Label>
            <Input id="biz" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ridgeline Contracting" autoFocus />
          </div>
          <div className="space-y-1.5">
            <Label>Logo (optional)</Label>
            <label className="flex h-24 cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed bg-card text-sm text-muted-foreground hover:border-primary">
              {logoUrl ? <img src={logoUrl} alt="Logo preview" className="max-h-16 max-w-40 object-contain" /> : <><ImagePlus className="size-5" /> {uploading ? "Uploading…" : "Upload PNG or JPG"}</>}
              <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) try { setLogoUrl(await upload(f)); } catch (err) { toast.error((err as Error).message); }
              }} />
            </label>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="space-y-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">What do you do?</h1>
            <p className="mt-1 text-muted-foreground">We'll load a starter price book, assemblies and a quote template for each trade. You can edit everything later.</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TRADES.map((t) => {
              const on = trades.includes(t);
              return (
                <button key={t} type="button" aria-pressed={on} onClick={() => setTrades(on ? trades.filter((x) => x !== t) : [...trades, t])}
                  className={cn("flex h-14 items-center justify-between rounded-lg border px-3 text-left text-sm font-medium transition-colors", on ? "border-primary bg-primary-soft text-primary" : "bg-card hover:border-foreground/30")}>
                  {TRADE_LABELS[t]} {on && <Check className="size-4" />}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="space-y-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Quote defaults</h1>
            <p className="mt-1 text-muted-foreground">Used on every new quote. Change any of them per quote.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="cur">Currency</Label>
              <select id="cur" value={currency} onChange={(e) => setCurrency(e.target.value)} className="h-11 w-full rounded-lg border bg-card px-3">
                {CURRENCIES.map(([c, l]) => <option key={c} value={c}>{c} · {l}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tax">Sales tax %</Label>
              <Input id="tax" inputMode="decimal" value={tax} onChange={(e) => setTax(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="terms">Terms (optional)</Label>
            <Textarea id="terms" rows={4} value={terms} onChange={(e) => setTerms(e.target.value)} placeholder="Leave blank to use our standard contractor terms." />
          </div>
        </section>
      )}

      <div className="mt-8 flex gap-3">
        {step > 0 && <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">Back</Button>}
        {step < 2 ? (
          <Button onClick={() => setStep(step + 1)} disabled={!canNext} className="flex-1">Continue</Button>
        ) : (
          <Button variant="accent" onClick={finish} disabled={pending} className="flex-1">{pending ? "Setting up…" : "Create my first quote"}</Button>
        )}
      </div>
    </div>
  );
}
