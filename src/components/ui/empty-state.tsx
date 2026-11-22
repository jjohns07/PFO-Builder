import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  children?: ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  badge,
  children,
}: EmptyStateProps) {
  return (
    <Card className="relative overflow-hidden px-6 py-16 text-center sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,#8b5cf610,transparent_65%)]" />
      <div className="relative mx-auto flex max-w-md flex-col items-center">
        <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent-soft shadow-[0_0_50px_#8b5cf612]">
          <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
        </div>
        {badge && <Badge tone="violet" className="mb-4">{badge}</Badge>}
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
        {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </Card>
  );
}
