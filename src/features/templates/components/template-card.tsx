import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { TemplateConcept } from "../types";
import { TemplateArtwork } from "./template-artwork";

export function TemplateCard({ template, linked = false }: { template: TemplateConcept; linked?: boolean }) {
  const card = (
    <article id={linked ? undefined : template.id} className="h-full overflow-hidden rounded-xl border border-border bg-surface transition-[border-color,transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-[0_8px_30px_#00000026]">
      <div className="relative overflow-hidden border-b border-border p-3 pb-0">
        <div className="overflow-hidden rounded-t-md border border-white/10 border-b-0">
          <TemplateArtwork variant={template.id} />
        </div>
      </div>
      <div className="flex items-start justify-between gap-3 px-4 py-4">
        <div className="min-w-0">
          <h3 className="flex items-center gap-2 text-[13px] font-medium">
            {template.name}
            {linked && <ArrowUpRight size={13} className="text-subtle transition-colors group-hover:text-accent-soft" aria-hidden="true" />}
          </h3>
          <p className="mt-1.5 text-[10px] leading-4 text-muted">{template.description}</p>
        </div>
        <Badge className="mt-0.5">{template.category}</Badge>
      </div>
    </article>
  );

  return linked ? (
    <Link href={`/templates#${template.id}`} className="group block rounded-xl" aria-label={`Explore ${template.name} in the template collection`}>{card}</Link>
  ) : card;
}
