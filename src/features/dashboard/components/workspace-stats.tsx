import { ChartNoAxesColumn, Globe2, LayoutTemplate, PanelsTopLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { templateConcepts } from "@/features/templates/data/template-concepts";

// Honest initial empty state. Replace with server-side data in a later phase.
const statistics = [
  { label: "Total portfolios", value: "0", description: "Room for your next big idea", icon: PanelsTopLeft },
  { label: "Published sites", value: "0", description: "Nothing live just yet", icon: Globe2 },
  { label: "Total visitors", value: "—", description: "Insights after your first launch", icon: ChartNoAxesColumn },
  { label: "Design concepts", value: String(templateConcepts.length).padStart(2, "0"), description: "A little inspiration to get started", icon: LayoutTemplate },
];

export function WorkspaceStats() {
  return (
    <section aria-label="Workspace at a glance" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {statistics.map(({ label, value, description, icon: Icon }) => (
        <Card key={label} className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-muted">{label}</p>
            <Icon size={16} strokeWidth={1.5} className="text-subtle" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[28px] leading-none font-medium tracking-tight tabular-nums">{value}</p>
          <p className="mt-3 text-[10px] leading-4 text-subtle">{description}</p>
        </Card>
      ))}
    </section>
  );
}
