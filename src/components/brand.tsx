import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
        <rect width="32" height="32" rx="9" fill="#9466F5" />
        <path d="M9 8.5h14v5H14v4H9v-9Zm0 11h5v4H9v-4Zm7-4h7v5h-7v-5Z" fill="white" />
      </svg>
      <span className="text-[29px] leading-none font-semibold tracking-[-0.075em]">
        folio<span className="text-accent-soft">.</span>
      </span>
    </span>
  );
}
