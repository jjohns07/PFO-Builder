"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Menu, Sparkles, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import {
  isActiveRoute,
  supportNavigation,
  workspaceNavigation,
  type NavigationItem,
} from "@/config/navigation";
import { cn } from "@/lib/utils";
import styles from "./workspace-shell.module.css";

function NavigationLinks({
  items,
  pathname,
  onNavigate,
}: {
  items: readonly NavigationItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return items.map(({ href, label, icon: Icon }) => {
    const active = isActiveRoute(pathname, href);

    return (
      <Link
        key={href}
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(styles.navLink, active && styles.navLinkActive)}
      >
        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
        <span>{label}</span>
        {active && <span className={styles.activeDot} aria-hidden="true" />}
      </Link>
    );
  });
}

function SidebarContent({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className={styles.sidebarContent}>
      <Link href="/" className={styles.brandLink} aria-label="Folio overview" onClick={onNavigate}>
        <Brand />
      </Link>

      <Link href="/settings" className={styles.workspaceCard} onClick={onNavigate}>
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
          <NavigationLinks items={workspaceNavigation} pathname={pathname} onNavigate={onNavigate} />
        </div>
      </nav>

      <div className={styles.sidebarBottom}>
        <div className={styles.inspirationCard}>
          <div className={styles.inspirationIcon}><Sparkles size={18} strokeWidth={1.5} aria-hidden="true" /></div>
          <p className="mt-3 text-[13px] font-medium">Made to be seen.</p>
          <p className="mt-1.5 text-[11px] leading-[1.8] text-muted">Your work is one of a kind.<br />Your portfolio should be, too.</p>
          <Link href="/templates" onClick={onNavigate} className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium text-accent-soft transition-colors hover:text-white">
            Find your inspiration <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <nav aria-label="Workspace support" className="mt-5 space-y-1">
          <NavigationLinks items={supportNavigation} pathname={pathname} onNavigate={onNavigate} />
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

export function WorkspaceNavigation() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    dialogRef.current?.close();
  }

  function openMenu() {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  }

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <aside className={styles.desktopSidebar}>
        <SidebarContent pathname={pathname} />
      </aside>

      <Button
        variant="ghost"
        size="icon"
        className={styles.menuTrigger}
        onClick={openMenu}
        aria-label="Open navigation"
        aria-expanded={menuOpen}
        aria-controls="workspace-navigation"
      >
        <Menu aria-hidden="true" />
      </Button>

      <dialog
        ref={dialogRef}
        id="workspace-navigation"
        aria-label="Workspace navigation"
        className={styles.mobileDialog}
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="relative min-h-full">
          <Button variant="ghost" size="icon" className="absolute top-5 right-3" onClick={closeMenu} aria-label="Close navigation">
            <X aria-hidden="true" />
          </Button>
          <SidebarContent pathname={pathname} onNavigate={closeMenu} />
        </div>
      </dialog>
    </>
  );
}
