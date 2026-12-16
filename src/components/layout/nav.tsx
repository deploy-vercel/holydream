"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { FaClock, FaPhoneAlt } from "react-icons/fa";
import { HiChevronDown, HiMenu, HiX } from "react-icons/hi";
import type { NavItem } from "@/content/navigation";
import { cn, telHref } from "@/lib/utils";

const hasChildren = (item: NavItem) => (item.children?.length ?? 0) > 0;

export const isActive = (pathname: string, item: NavItem) =>
  item.href === "/"
    ? pathname === "/"
    : pathname === item.href ||
      pathname.startsWith(`${item.href}/`) ||
      Boolean(item.children?.some((c) => pathname === c.href));

/* -------------------------------------------------------------------------- */
/*                              Desktop main nav                              */
/* -------------------------------------------------------------------------- */

export function MainNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname() || "/";
  // Remount on navigation so open dropdowns close.
  return <MainNavView key={pathname} items={items} pathname={pathname} />;
}

export function MainNavView({ items, pathname }: { items: NavItem[]; pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const show = (label: string) => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(label);
  };
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 120);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="sticky top-0 z-40 hidden bg-navy-900 shadow-lg shadow-navy-950/20 xl:block"
    >
      <div className="container max-w-7xl 2xl:max-w-screen-2xl">
        <ul className="flex items-stretch justify-center">
          {items.map((item, index) => {
            const active = pathname ? isActive(pathname, item) : false;
            const cls = cn(
              "relative flex h-12 items-center gap-1 whitespace-nowrap px-3 text-[13.5px] font-medium transition-colors 2xl:px-4 2xl:text-sm",
              active ? "text-gold-300" : "text-white/90 hover:text-gold-300",
              "after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-gold-400 after:transition-transform",
              active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
            );
            if (!hasChildren(item)) {
              return (
                <li key={item.href}>
                  <Link href={item.href} className={cls} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            }
            const isOpen = open === item.label;
            return (
              <li key={item.href} className="relative" onMouseEnter={() => show(item.label)} onMouseLeave={hide}>
                <button
                  type="button"
                  className={cls}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => (isOpen ? setOpen(null) : show(item.label))}
                >
                  {item.label}
                  <HiChevronDown
                    className={cn("text-base opacity-70 transition-transform", isOpen && "rotate-180")}
                    aria-hidden
                  />
                </button>
                {isOpen && (
                  <div
                    className={cn(
                      "absolute top-full z-50 w-64 animate-fade-in pt-0",
                      index >= items.length - 3 ? "right-0" : "left-0",
                    )}
                  >
                    <ul className="overflow-hidden rounded-b-xl border-t-[3px] border-gold-400 bg-white py-2 shadow-2xl shadow-navy-950/20 ring-1 ring-black/5">
                      {item.children!.map((child) => (
                        <li key={`${child.href}-${child.label}`}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(null)}
                            className="block px-5 py-2.5 text-sm text-slate-700 transition-colors hover:bg-brand-50 hover:pl-6 hover:text-brand-700"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Mobile drawer                               */
/* -------------------------------------------------------------------------- */

const menuButtonClass =
  "flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-white xl:hidden";

/** Placeholder button rendered while the pathname is unknown (prerender). */
export function MobileMenuButtonFallback() {
  return (
    <button type="button" className={menuButtonClass} aria-label="Open menu" disabled>
      <HiMenu size={24} />
    </button>
  );
}

type MobileMenuProps = {
  items: NavItem[];
  logo: ReactNode;
  phones: readonly string[];
  callingTime: string;
  showStaffLogin: boolean;
};

export function MobileMenu(props: MobileMenuProps) {
  const pathname = usePathname() || "/";
  // The drawer is open only for the path it was opened on, so it closes on navigation.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const close = useCallback(() => setOpenedAt(null), []);

  return (
    <>
      <button
        type="button"
        className={menuButtonClass}
        onClick={() => setOpenedAt(pathname)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <HiMenu size={24} />
      </button>
      {open && <MobileDrawer {...props} pathname={pathname} onClose={close} />}
    </>
  );
}

function MobileDrawer({
  items,
  logo,
  phones,
  callingTime,
  showStaffLogin,
  pathname,
  onClose,
}: MobileMenuProps & { pathname: string; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(
    () => items.find((i) => hasChildren(i) && isActive(pathname, i))?.label ?? null,
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button
        type="button"
        className="absolute inset-0 animate-fade-in bg-navy-950/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close menu"
      />
      <div
        id="mobile-menu"
        className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm animate-fade-in flex-col bg-white shadow-2xl"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          {logo}
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Close menu"
          >
            <HiX size={24} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Mobile">
          <ul className="space-y-0.5">
            {items.map((item) => {
              const active = isActive(pathname, item);
              if (!hasChildren(item)) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "block rounded-lg px-4 py-3 text-[15px] font-medium",
                        active ? "bg-brand-50 text-brand-700" : "text-slate-800 hover:bg-slate-50",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = expanded === item.label;
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[15px] font-medium",
                      active ? "text-brand-700" : "text-slate-800 hover:bg-slate-50",
                    )}
                  >
                    {item.label}
                    <HiChevronDown
                      className={cn(
                        "text-lg text-slate-400 transition-transform",
                        isOpen && "rotate-180 text-brand-600",
                      )}
                      aria-hidden
                    />
                  </button>
                  {isOpen && (
                    <ul className="mb-2 ml-4 border-l-2 border-gold-300 pl-2">
                      {item.children!.map((child) => (
                        <li key={`${child.href}-${child.label}`}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className={cn(
                              "block rounded-md px-3 py-2.5 text-sm",
                              pathname === child.href
                                ? "bg-brand-50 font-semibold text-brand-700"
                                : "text-slate-600 hover:bg-slate-50",
                            )}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-2 border-t border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          {phones.map((phone) => (
            <a key={phone} href={telHref(phone)} className="flex items-center gap-2 font-medium text-navy-900">
              <FaPhoneAlt className="text-xs text-brand-600" aria-hidden /> {phone}
            </a>
          ))}
          {callingTime && (
            <p className="flex items-center gap-2">
              <FaClock className="text-xs text-brand-600" aria-hidden /> {callingTime}
            </p>
          )}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              href="/notices"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white py-2 text-center font-medium text-navy-900"
            >
              Notices
            </Link>
            {showStaffLogin && (
              <Link
                href="/login"
                onClick={onClose}
                className="rounded-lg bg-navy-900 py-2 text-center font-medium text-white"
              >
                Staff Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
