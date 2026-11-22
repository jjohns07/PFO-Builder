"use client";

import { useState, type ReactNode } from "react";
import { LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TemplateCategory } from "../types";

type Filter = "All styles" | TemplateCategory;
const filters: readonly Filter[] = ["All styles", "Minimal", "Creative", "Developer"];

interface GalleryItem {
  id: string;
  category: TemplateCategory;
  card: ReactNode;
}

export function TemplateGallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("All styles");
  const visibleItems = items.filter((item) => filter === "All styles" || item.category === filter);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div role="group" aria-label="Filter template styles" className="flex flex-wrap gap-1.5">
          {filters.map((value) => (
            <button key={value} type="button" aria-pressed={filter === value} aria-controls="template-results" onClick={() => setFilter(value)} className={cn("inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs transition-colors", filter === value ? "border-accent/25 bg-accent/10 text-accent-soft" : "border-transparent text-muted hover:bg-surface hover:text-foreground")}>
              {value === "All styles" && <LayoutGrid size={13} aria-hidden="true" />}
              {value}
            </button>
          ))}
        </div>
        <p role="status" className="text-xs text-muted">{visibleItems.length} design concepts</p>
      </div>
      <div id="template-results" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleItems.map(({ id, card }) => <div key={id}>{card}</div>)}
      </div>
    </div>
  );
}
