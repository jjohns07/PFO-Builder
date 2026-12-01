import Link from "next/link";
import {
  ChartNoAxesCombined,
  ChevronRight,
  CircleHelp,
  LayoutDashboard,
  LayoutTemplate,
  PanelsTopLeft,
  Settings2,
  type LucideIcon,
} from "lucide-react";
import { Brand } from "@/components/brand";
import {
  supportNavigation,
  workspaceNavigation,
  type NavigationItem,
} from "@/config/navigation";
import { NavigationLink } from "./navigation-link";
import styles from "./workspace-shell.module.css";

// Render icon artwork on the server; route labels remain plain shared data.
const navigationIcons: Record<NavigationItem["icon"], LucideIcon> = {
  overview: LayoutDashboard,
  portfolios: PanelsTopLeft,
  templates: LayoutTemplate,
  analytics: ChartNoAxesCombined,
  settings: Settings2,
  help: CircleHelp,
};

function NavigationLinks({ items }: { items: readonly NavigationItem[] }) {
  return items.map(({ href, label, icon }) => {
    const Icon = navigationIcons[icon];

    return (
      <NavigationLink key={href} href={href}>
        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
        <span>{label}</span>
      </NavigationLink>
    );
  });
}

export function WorkspaceSidebar() {
  return (
    <div className={styles.sidebarContent}>
      <Link href="/" className={styles.brandLink} aria-label="Folio overview">
        <Brand />
      </Link>

      <Link href="/settings" className={styles.workspaceCard}>
        <span className={styles.workspaceAvatar} aria-hidden="true">W</span>
        <span className="min-w-0 flex-1 text-sm font-medium text-foreground">Personal workspace</span>
        <ChevronRight size={14} className="text-subtle" aria-hidden="true" />
      </Link>

      <nav aria-label="Main navigation" className="mt-7 mb-6">
        <p className={styles.navLabel}>Workspace</p>
        <div className="mt-3 space-y-1">
          <NavigationLinks items={workspaceNavigation} />
        </div>
      </nav>

      <nav aria-label="Workspace support" className="mt-auto space-y-1 border-t border-border pt-3">
        <NavigationLinks items={supportNavigation} />
      </nav>
    </div>
  );
}
