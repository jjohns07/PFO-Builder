import Link from "next/link";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  ChevronRight,
  CircleHelp,
  LayoutDashboard,
  LayoutTemplate,
  PanelsTopLeft,
  Settings2,
  Sparkles,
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
        <span className={styles.workspaceAvatar}>W</span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium text-foreground">Personal workspace</span>
          <span className="mt-1 block text-[10px] text-muted">A space for your work</span>
        </span>
        <ChevronRight size={14} className="text-subtle" aria-hidden="true" />
      </Link>

      <nav aria-label="Main navigation" className="mt-7">
        <p className={styles.navLabel}>Workspace</p>
        <div className="mt-3 space-y-1">
          <NavigationLinks items={workspaceNavigation} />
        </div>
      </nav>

      <div className={styles.sidebarBottom}>
        <div className={styles.inspirationCard}>
          <div className={styles.inspirationIcon}>
            <Sparkles size={18} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <p className="mt-3 text-[13px] font-medium">Made to be seen.</p>
          <p className="mt-1.5 text-[11px] leading-[1.8] text-muted">
            Your work is one of a kind.<br />Your portfolio should be, too.
          </p>
          <Link href="/templates" className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium text-accent-soft transition-colors hover:text-white">
            Find your inspiration <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <nav aria-label="Workspace support" className="mt-5 space-y-1">
          <NavigationLinks items={supportNavigation} />
        </nav>

        <div className={styles.sidebarFooter}>
          <span className="flex size-8 items-center justify-center rounded-full border border-violet-300/20 bg-[#30283f] text-xs font-medium text-violet-200">F</span>
          <span className="flex-1">
            <span className="block text-xs font-medium">Your creative space</span>
            <span className="mt-1 block text-[10px] text-muted">Make it yours.</span>
          </span>
          <span className="size-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
