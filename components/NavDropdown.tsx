"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";

type OpenMenu = "nav-categories" | "more" | null;

interface NavDropdownProps {
  id: Exclude<OpenMenu, null>;
  openMenu: OpenMenu;
  setOpenMenu: (m: OpenMenu) => void;
  label: string;
  overlay?: boolean;
  align?: "left" | "right";
  children: ReactNode;
}

/**
 * Shared navbar dropdown — hover-intent, click/keyboard toggle,
 * closes on scroll / route / outside / Esc / blur / resize / link click.
 */
export default function NavDropdown({
  id,
  openMenu,
  setOpenMenu,
  label,
  overlay,
  align = "left",
  children,
}: NavDropdownProps) {
  const open = openMenu === id;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const enterTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const panelId = useId();
  const [focusIdx, setFocusIdx] = useState(-1);

  const clearTimers = () => {
    if (enterTimer.current) window.clearTimeout(enterTimer.current);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    enterTimer.current = null;
    leaveTimer.current = null;
  };

  const close = useCallback(() => {
    clearTimers();
    setOpenMenu(null);
    setFocusIdx(-1);
  }, [setOpenMenu]);

  const openNow = useCallback(() => {
    clearTimers();
    setOpenMenu(id);
  }, [id, setOpenMenu]);

  // Close on scroll >8px, resize, blur
  useEffect(() => {
    if (!open) return;
    let lastY = window.scrollY;
    function onScroll() {
      if (Math.abs(window.scrollY - lastY) > 8) close();
      lastY = window.scrollY;
    }
    function onResize() {
      close();
    }
    function onBlur() {
      close();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("blur", onBlur);
    };
  }, [open, close]);

  // Outside click
  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, close]);

  // Close when a link inside is clicked
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest("a");
      if (a) close();
    }
    panel.addEventListener("click", onClick);
    return () => panel.removeEventListener("click", onClick);
  }, [open, close]);

  function onTriggerKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) close();
      else openNow();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      openNow();
      setFocusIdx(0);
    } else if (e.key === "Escape") {
      close();
      triggerRef.current?.focus();
    }
  }

  function onPanelKey(e: React.KeyboardEvent) {
    const items = panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]');
    if (!items?.length) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      triggerRef.current?.focus();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (focusIdx + 1) % items.length;
      setFocusIdx(next);
      items[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = (focusIdx - 1 + items.length) % items.length;
      setFocusIdx(next);
      items[next]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setFocusIdx(0);
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setFocusIdx(items.length - 1);
      items[items.length - 1]?.focus();
    }
  }

  useEffect(() => {
    if (!open || focusIdx < 0) return;
    const items = panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]');
    items?.[focusIdx]?.focus();
  }, [open, focusIdx]);

  const linkTone = overlay
    ? "text-gold-light/90 hover:bg-white/10"
    : "hover:bg-maroon/5 dark:hover:bg-gold/10";

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        clearTimers();
        enterTimer.current = window.setTimeout(openNow, 120);
      }}
      onMouseLeave={() => {
        clearTimers();
        leaveTimer.current = window.setTimeout(close, 200);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`flex items-center gap-0.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium ${linkTone}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={panelId}
        onClick={() => (open ? close() : openNow())}
        onKeyDown={onTriggerKey}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        role="menu"
        aria-hidden={!open}
        onKeyDown={onPanelKey}
        className={`absolute top-full z-[60] mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card)] py-2 shadow-2xl transition-all duration-150 ${
          align === "right" ? "right-0" : "left-0"
        } ${open ? "pointer-events-auto visible scale-100 opacity-100" : "pointer-events-none invisible scale-95 opacity-0"}`}
        style={{ minWidth: id === "nav-categories" ? "20rem" : "11rem" }}
      >
        {children}
      </div>
    </div>
  );
}
