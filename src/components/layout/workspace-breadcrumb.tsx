"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, House } from "lucide-react";
import { isActiveRoute, supportNavigation, workspaceNavigation } from "@/config/navigation";

export function WorkspaceBreadcrumb() {
  const pathname = usePathname();
  const current = [...workspaceNavigation, ...supportNavigation].find((item) =>
    isActiveRoute(pathname, item.href),
  );

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-3 text-xs">
        <li className="hidden sm:block">
          <Link href="/" className="flex items-center gap-2 text-muted transition-colors hover:text-foreground">
            <House size={14} strokeWidth={1.6} aria-hidden="true" />
            Workspace
          </Link>
        </li>
        <li aria-hidden="true" className="hidden text-subtle sm:block"><ChevronRight size={12} /></li>
        <li aria-current="page" className="font-medium text-foreground">{current?.label ?? "Workspace"}</li>
      </ol>
    </nav>
  );
}
