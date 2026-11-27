import type { Route } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, CircleDashed, LockKeyhole } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface LaunchStep {
  title: string;
  description: string;
  complete?: boolean;
  href?: Route;
}

const steps: readonly LaunchStep[] = [
  { title: "Explore your workspace", description: "You’re right where you should be.", complete: true },
  { title: "Find your style", description: "Take a look at the template collection.", href: "/templates" },
  { title: "Make it your own", description: "Add your story and your best work." },
  { title: "Share it with the world", description: "Your next opportunity starts here." },
];

export function LaunchChecklist() {
  return (
    <Card className="flex flex-col px-5 py-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[13px] font-medium">A great place to start</h2>
        <Badge tone="violet">1 of 4</Badge>
      </div>
      <div className="mt-4 flex gap-1.5" role="progressbar" aria-label="Getting started" aria-valuenow={1} aria-valuemin={0} aria-valuemax={4} aria-valuetext="Workspace explored, 1 of 4 steps">
        {[0, 1, 2, 3].map((step) => <span key={step} className={`h-1 flex-1 rounded-full ${step === 0 ? "bg-accent" : "bg-border"}`} />)}
      </div>
      <ol className="mt-5 space-y-4">
        {steps.map((step) => {
          const content = (
            <>
              <span className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full ${step.complete ? "bg-accent/15 text-accent-soft" : "text-subtle"}`}>
                {step.complete ? <Check size={12} strokeWidth={2.5} aria-hidden="true" /> : step.href ? <CircleDashed size={16} aria-hidden="true" /> : <LockKeyhole size={12} strokeWidth={1.6} aria-hidden="true" />}
              </span>
              <span className="min-w-0">
                <span className={`block text-[11px] font-medium ${!step.complete && !step.href ? "text-muted" : "text-foreground"}`}>{step.title}{step.complete && <span className="sr-only">, complete</span>}{!step.complete && !step.href && <span className="sr-only">, coming soon</span>}</span>
                <span className="mt-1 block text-[9px] leading-4 text-subtle">{step.description}</span>
              </span>
              {step.href && <ArrowUpRight size={13} className="mt-1 ml-auto text-subtle transition-colors group-hover:text-accent-soft" aria-hidden="true" />}
            </>
          );

          return <li key={step.title}>{step.href ? <Link className="group flex gap-2.5 rounded-md" href={step.href}>{content}</Link> : <div className="flex gap-2.5">{content}</div>}</li>;
        })}
      </ol>
    </Card>
  );
}
