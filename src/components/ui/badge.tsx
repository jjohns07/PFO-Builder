import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-border-strong bg-white/[0.035] text-muted",
  violet: "border-accent/20 bg-accent/10 text-accent-soft",
  green: "border-emerald-400/15 bg-emerald-400/10 text-emerald-300",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] leading-5 font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
