import { ArrowRight, PanelsTopLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export function PortfoliosEmptyState() {
  return (
    <EmptyState icon={PanelsTopLeft} badge="Portfolio creation is coming soon" title="Your best work belongs here." description="This is where your portfolios will live. Explore the design collection and find a starting point that feels like you while the builder takes shape.">
      <ButtonLink href="/templates">Explore the collection <ArrowRight aria-hidden="true" /></ButtonLink>
      <ButtonLink href="/help" variant="secondary">Getting started</ButtonLink>
    </EmptyState>
  );
}
