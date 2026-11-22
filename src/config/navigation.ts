import {
  ChartNoAxesCombined,
  CircleHelp,
  LayoutDashboard,
  LayoutTemplate,
  PanelsTopLeft,
  Settings2,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const workspaceNavigation: readonly NavigationItem[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "My portfolios", href: "/portfolios", icon: PanelsTopLeft },
  { label: "Templates", href: "/templates", icon: LayoutTemplate },
  { label: "Analytics", href: "/analytics", icon: ChartNoAxesCombined },
];

export const supportNavigation: readonly NavigationItem[] = [
  { label: "Settings", href: "/settings", icon: Settings2 },
  { label: "Help & getting started", href: "/help", icon: CircleHelp },
];

export function isActiveRoute(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}
