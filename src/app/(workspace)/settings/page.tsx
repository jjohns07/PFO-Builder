import type { Metadata } from "next";
import { Monitor, Moon, PanelsTopLeft, Type } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Settings" };

const preferences = [
  { title: "Workspace", description: "A place to bring your best work together.", value: "Personal", icon: PanelsTopLeft },
  { title: "Appearance", description: "A little less distraction. A little more focus.", value: "Dark", icon: Moon },
  { title: "Typography", description: "Clear, considered, and easy on the eyes.", value: "Geist", icon: Type },
  { title: "Layout", description: "Room to create, on every screen.", value: "Responsive", icon: Monitor },
];

export default function SettingsPage() {
  return (
    <div className="animate-enter space-y-7">
      <PageHeader title="Make yourself at home." description="A workspace designed to keep the focus on your work." />
      <Card className="max-w-3xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-5">
          <h2 className="text-sm font-medium">Your workspace, at a glance</h2><Badge>More options soon</Badge>
        </div>
        <dl className="divide-y divide-border px-6">
          {preferences.map(({ title, description, value, icon: Icon }) => (
            <div key={title} className="flex items-center gap-4 py-6">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised text-muted"><Icon size={17} strokeWidth={1.5} aria-hidden="true" /></span>
              <div className="flex-1"><dt className="text-xs font-medium">{title}</dt><dd className="mt-1.5 text-[11px] leading-5 text-muted">{description}</dd></div>
              <dd><Badge tone={value === "Dark" ? "violet" : "neutral"}>{value}</Badge></dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-border bg-background/30 px-6 py-4 text-[11px] leading-6 text-muted">These are your current workspace defaults. Personal preferences and account settings will be available in a future release.</p>
      </Card>
    </div>
  );
}
