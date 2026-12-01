import type { ReactNode } from "react";
import { CircleHelp, Settings2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { MobileNavigation } from "./mobile-navigation";
import { WorkspaceBreadcrumb } from "./workspace-breadcrumb";
import { WorkspaceSidebar } from "./workspace-sidebar";
import styles from "./workspace-shell.module.css";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className={styles.skipLink}>Skip to content</a>
      <aside className={styles.desktopSidebar}>
        <WorkspaceSidebar />
      </aside>
      <div className={styles.mainColumn}>
        <header className={styles.header}>
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <MobileNavigation>
              <WorkspaceSidebar />
            </MobileNavigation>
            <WorkspaceBreadcrumb />
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <ButtonLink href="/help" variant="ghost" size="icon" aria-label="Help and getting started">
              <CircleHelp strokeWidth={1.6} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/settings" variant="ghost" size="icon" aria-label="Workspace settings">
              <Settings2 strokeWidth={1.6} aria-hidden="true" />
            </ButtonLink>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className={styles.mainContent}>
          {children}
        </main>
      </div>
    </>
  );
}
