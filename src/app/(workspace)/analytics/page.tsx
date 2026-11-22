import type { Metadata } from "next";
import { ArrowLeft, ChartNoAxesCombined } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <div className="animate-enter space-y-7">
      <PageHeader title="Every visit tells a story." description="A clearer picture of the people discovering your work." />
      <EmptyState icon={ChartNoAxesCombined} badge="Insights are coming soon" title="Great work gets noticed." description="Once publishing and analytics are available, this will be your place to see how people find and explore your portfolio. There’s no visitor data to show yet.">
        <ButtonLink href="/" variant="secondary"><ArrowLeft aria-hidden="true" /> Back to overview</ButtonLink>
      </EmptyState>
    </div>
  );
}
