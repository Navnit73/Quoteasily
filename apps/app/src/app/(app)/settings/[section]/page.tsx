import { notFound } from "next/navigation";
import { PageBody, PageHeader } from "@/components/layout/Page";
import { SettingsNav, SETTINGS } from "../nav";

const COPY: Record<string, string> = {
  team: "Invite estimators and admins, set roles and see who wrote each quote. Arrives in Phase 3.",
  billing: "Free, Pro ($19/mo) and Team ($49/mo) plans with a 14-day Pro trial and a self-serve customer portal. Arrives in Phase 2.",
  payments: "Connect Stripe to collect deposits and payments from customers at acceptance. Arrives in Phase 2.",
  integrations: "QuickBooks Online export, Google Calendar and Zapier/webhooks. Arrives in Phase 3.",
};

export default async function SettingsSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!SETTINGS.some(([k]) => k === section) || section === "business") notFound();
  return (
    <>
      <PageHeader title="Settings" />
      <PageBody className="space-y-6">
        <SettingsNav current={section} />
        <div className="rounded-xl border border-dashed bg-card p-6"><h2 className="font-medium capitalize">{section}</h2><p className="mt-1 text-sm text-muted-foreground">{COPY[section]}</p></div>
      </PageBody>
    </>
  );
}
