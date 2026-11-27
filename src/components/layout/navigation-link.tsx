"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isActiveRoute } from "@/config/navigation";
import { cn } from "@/lib/utils";
import styles from "./workspace-shell.module.css";

export function NavigationLink({ href, children }: { href: Route; children: ReactNode }) {
  const active = isActiveRoute(usePathname(), href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(styles.navLink, active && styles.navLinkActive)}
    >
      {children}
      {active && <span className={styles.activeDot} aria-hidden="true" />}
    </Link>
  );
}
