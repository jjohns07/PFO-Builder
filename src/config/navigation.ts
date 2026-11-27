import type { Route } from "next";

export interface NavigationItem {
  label: string;
  href: Route;
  icon: "overview" | "portfolios" | "templates" | "analytics" | "settings" | "help";
}

export const workspaceNavigation: readonly NavigationItem[] = [
  { label: "Overview", href: "/", icon: "overview" },
  { label: "My portfolios", href: "/portfolios", icon: "portfolios" },
  { label: "Templates", href: "/templates", icon: "templates" },
  { label: "Analytics", href: "/analytics", icon: "analytics" },
];

export const supportNavigation: readonly NavigationItem[] = [
  { label: "Settings", href: "/settings", icon: "settings" },
  { label: "Help & getting started", href: "/help", icon: "help" },
];

export function isActiveRoute(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}
