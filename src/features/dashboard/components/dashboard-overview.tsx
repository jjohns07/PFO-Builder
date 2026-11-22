import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, PanelsTopLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { TemplateCard } from "@/features/templates/components/template-card";
import { templateConcepts } from "@/features/templates/data/template-concepts";
import { LaunchChecklist } from "./launch-checklist";
import { WelcomeBanner } from "./welcome-banner";
import { WorkspaceStats } from "./workspace-stats";

export function DashboardOverview() {
  return (
    <div className="animate-enter space-y-7">
      <PageHeader title="Welcome to your workspace." description="Your work has a story. Give it a place to shine." actions={
        <ButtonLink href="/portfolios"><PanelsTopLeft aria-hidden="true" /> My portfolios <ArrowUpRight aria-hidden="true" /></ButtonLink>
      } />

      <WorkspaceStats />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
        <WelcomeBanner />
        <LaunchChecklist />
      </div>

      <section aria-labelledby="inspiration-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 id="inspiration-heading" className="text-[16px] font-medium tracking-tight">A little inspiration</h2>
              <Badge tone="violet">Made for you</Badge>
            </div>
            <p className="mt-1.5 text-[11px] text-muted">Different styles. Endless possibilities. A first look at what’s coming.</p>
          </div>
          <Link href="/templates" className="inline-flex min-h-9 items-center gap-2 text-[11px] font-medium text-muted transition-colors hover:text-accent-soft">Explore all styles <ArrowRight size={13} aria-hidden="true" /></Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templateConcepts.slice(0, 3).map((template) => <TemplateCard key={template.id} template={template} linked />)}
        </div>
      </section>

      <Link href="/help" className="group flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface/60 px-5 py-4 transition-colors hover:border-border-strong hover:bg-surface">
        <span className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface-raised text-muted"><BookOpen size={15} strokeWidth={1.6} aria-hidden="true" /></span>
          <span><span className="block text-[12px] font-medium">A strong first impression starts here.</span><span className="mt-1 block text-[10px] text-muted">A few thoughtful tips for putting your best work forward.</span></span>
        </span>
        <span className="inline-flex items-center gap-2 text-[11px] text-muted transition-colors group-hover:text-accent-soft">Read the getting started guide <ArrowUpRight size={13} aria-hidden="true" /></span>
      </Link>
    </div>
  );
}
