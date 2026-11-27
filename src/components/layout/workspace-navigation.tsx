import { MobileNavigation } from "./mobile-navigation";
import { WorkspaceSidebar } from "./workspace-sidebar";
import styles from "./workspace-shell.module.css";

export function WorkspaceNavigation() {
  return (
    <>
      <aside className={styles.desktopSidebar}>
        <WorkspaceSidebar />
      </aside>
      <MobileNavigation>
        <WorkspaceSidebar />
      </MobileNavigation>
    </>
  );
}
