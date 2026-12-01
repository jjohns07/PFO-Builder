"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./workspace-shell.module.css";

/** A native modal provides focus trapping, Escape handling, and focus return. */
export function MobileNavigation({ children }: { children: ReactNode }) {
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
    onResize();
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
      <Button
        variant="ghost"
        size="icon"
        className={styles.menuTrigger}
        onClick={openMenu}
        aria-label="Open navigation"
        aria-haspopup="dialog"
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
          const target = event.target;
          // Event delegation lets the sidebar content remain server-rendered.
          const followsLink =
            target instanceof Element &&
            target.closest("a[href]") &&
            !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
          if (target === event.currentTarget || followsLink) {
            closeMenu();
          }
        }}
      >
        <div className="relative min-h-full">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-5 right-3"
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            <X aria-hidden="true" />
          </Button>
          {children}
        </div>
      </dialog>
    </>
  );
}
