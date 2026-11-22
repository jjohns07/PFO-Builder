export type TemplateCategory = "Minimal" | "Creative" | "Developer";
export type TemplateStyle = "studio" | "canvas" | "devfolio" | "editorial" | "mono" | "form";

/** Static design concepts only; no saved templates or user portfolios. */
export interface TemplateConcept {
  id: TemplateStyle;
  name: string;
  description: string;
  category: TemplateCategory;
}
