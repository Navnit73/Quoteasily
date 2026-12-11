import { notFound } from "next/navigation";
import { PageBody, PageHeader } from "@/components/layout/Page";
import { SettingsNav, SETTINGS } from "../nav";

const COPY: Record<string, string> = {
  billing: "QuoteEasily is free for now: unlimited quotes and every feature.",
};

export default async function SettingsSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!SETTINGS.some(([k]) => k === section) || section === "business" || section === "team" || section === "integrations") notFound();
  return (
    <>
      <PageHeader title="Settings" />
      <PageBody>
        <SettingsNav current={section} />
        <div className="rounded-xl border border-dashed bg-card p-6"><h2 className="font-medium capitalize">{section}</h2><p className="mt-1 text-sm text-muted-foreground">{COPY[section]}</p></div>
      </PageBody>
    </>
  );
}
