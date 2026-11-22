import type { Metadata } from "next";
import { ArrowRight, BriefcaseBusiness, ChevronDown, MessageCircle, PenLine } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Getting started" };

const tips = [
  { title: "Lead with your best work.", description: "Choose a few projects you’re proud of. A focused collection makes a stronger impression than everything you’ve ever made.", icon: BriefcaseBusiness },
  { title: "Tell the story behind it.", description: "Share the challenge, your approach, and what changed. Help people understand the thinking that makes your work yours.", icon: PenLine },
  { title: "Make it easy to connect.", description: "A short introduction and a clear way to reach you can turn a passing visit into your next great opportunity.", icon: MessageCircle },
];

const questions = [
  { question: "What can I explore right now?", answer: "Get to know your workspace, browse the six template design concepts, and filter them by style. The overview gives you a starting point, and this guide helps you prepare your content." },
  { question: "Can I create or publish a portfolio yet?", answer: "Not just yet. Portfolio creation, editing, and publishing are coming in a later release. Your workspace is currently empty, and none of the design concepts are live or saved portfolios." },
  { question: "What should I prepare for my portfolio?", answer: "Start with a short introduction, three to five of your best projects, a description of your role in each one, and the contact details you want to share. Thoughtful images and a clear story will help your work stand out." },
  { question: "Will I be able to customize a template?", answer: "Yes, customization is planned for the portfolio editor. For now, the collection is a source of inspiration. Explore different styles to discover the direction you like." },
];

export default function HelpPage() {
  return (
    <div className="animate-enter space-y-8">
      <PageHeader title="Good things start with a little guidance." description="A few thoughtful ways to make your first impression count." />
      <div className="grid gap-4 md:grid-cols-3">
        {tips.map(({ title, description, icon: Icon }, index) => (
          <Card key={title} className="p-6">
            <div className="mb-6 flex items-center justify-between"><span className="flex size-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft"><Icon size={19} strokeWidth={1.5} aria-hidden="true" /></span><span className="text-[11px] text-subtle">0{index + 1}</span></div>
            <h2 className="text-sm font-medium">{title}</h2><p className="mt-3 text-xs leading-7 text-muted">{description}</p>
          </Card>
        ))}
      </div>
      <section aria-labelledby="questions-heading" className="max-w-3xl">
        <h2 id="questions-heading" className="mb-4 text-lg font-medium tracking-tight">A few things you might be wondering</h2>
        <Card className="divide-y divide-border px-5">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex list-none items-center justify-between gap-4 rounded-md py-5 text-xs font-medium [&::-webkit-details-marker]:hidden">{question}<ChevronDown size={15} className="text-subtle transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
              <p className="max-w-2xl pb-5 pr-5 text-xs leading-7 text-muted">{answer}</p>
            </details>
          ))}
        </Card>
        <ButtonLink href="/templates" variant="secondary" className="mt-6">Find a little inspiration <ArrowRight aria-hidden="true" /></ButtonLink>
      </section>
    </div>
  );
}
