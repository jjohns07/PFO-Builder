import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { TemplateCard } from "@/features/templates/components/template-card";
import { TemplateGallery } from "@/features/templates/components/template-gallery";
import { templateConcepts } from "@/features/templates/data/template-concepts";

export const metadata: Metadata = { title: "Templates" };

export default function TemplatesPage() {
  return (
    <div className="animate-enter space-y-7">
      <PageHeader title="Find a style that feels like you." description="A considered collection for designers, developers, and original thinkers." actions={<Badge tone="violet">The first collection</Badge>} />
      <div className="flex items-start gap-3 rounded-xl border border-accent/15 bg-accent/[0.055] px-5 py-4">
        <Sparkles className="mt-0.5 size-4 text-accent-soft" aria-hidden="true" />
        <p className="text-xs leading-6 text-muted"><span className="font-medium text-foreground">A first look at what’s next.</span> Explore these six design concepts. Choosing and customizing a template is coming soon.</p>
      </div>
      <TemplateGallery items={templateConcepts.map((template) => ({ id: template.id, category: template.category, card: <TemplateCard template={template} /> }))} />
    </div>
  );
}
