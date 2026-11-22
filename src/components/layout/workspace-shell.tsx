import Link from "next/link";
import type { ReactNode } from "react";
import { CircleHelp, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { WorkspaceBreadcrumb } from "./workspace-breadcrumb";
import { WorkspaceNavigation } from "./workspace-navigation";
import styles from "./workspace-shell.module.css";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className={styles.skipLink}>Skip to content</a>
      <WorkspaceNavigation />
      <div className={styles.mainColumn}>
        <header className={styles.header}>
          <WorkspaceBreadcrumb />
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden items-center gap-1.5 text-[11px] text-muted md:inline-flex">
              <Sparkles size={13} className="text-accent-soft" aria-hidden="true" />
              A little space. Endless possibility.
            </span>
            <span className="hidden h-5 w-px bg-border md:block" aria-hidden="true" />
            <ButtonLink href="/help" variant="ghost" size="icon" aria-label="Help and getting started">
              <CircleHelp strokeWidth={1.6} aria-hidden="true" />
            </ButtonLink>
            <Link href="/settings" aria-label="Workspace settings" className="flex size-8 items-center justify-center rounded-full border border-violet-300/20 bg-[#30283f] text-[11px] font-semibold text-violet-200 transition-colors hover:bg-accent-surface">F</Link>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className={styles.mainContent}>
          {children}
        </main>
        <footer className={styles.pageFooter}>
          <span>A little more you. A lot more possibility.</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1 rounded-full bg-accent-soft" aria-hidden="true" /> Made with Folio</span>
        </footer>
      </div>
    </>
  );
}
