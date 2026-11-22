import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { PortfoliosEmptyState } from "@/features/portfolios/components/portfolios-empty-state";

export const metadata: Metadata = { title: "My portfolios" };

export default function PortfoliosPage() {
  return (
    <div className="animate-enter space-y-7">
      <PageHeader title="My portfolios" description="A home for everything you’re proud to put your name on." actions={<Badge>0 portfolios</Badge>} />
      <PortfoliosEmptyState />
    </div>
  );
}
