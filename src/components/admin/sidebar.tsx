"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { FaBullhorn, FaEnvelope, FaExternalLinkAlt, FaImages, FaTachometerAlt, FaUserCircle, FaUserGraduate, FaWindowRestore } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { cn } from "@/lib/utils";

export const adminNav = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", href: "/dashboard", icon: FaTachometerAlt, exact: true }],
  },
  {
    title: "Website",
    items: [
      { label: "Notices", href: "/dashboard/notices", icon: FaBullhorn },
      { label: "Announcements", href: "/dashboard/announcements", icon: FaWindowRestore },
      { label: "Photo Gallery", href: "/dashboard/gallery", icon: FaImages },
    ],
  },
  {
    title: "Inbox",
    items: [
      { label: "Admission Applications", href: "/dashboard/applications", icon: FaUserGraduate, badge: "newApplications" as const },
      { label: "Contact Messages", href: "/dashboard/messages", icon: FaEnvelope, badge: "unreadMessages" as const },
    ],
  },
  {
    title: "Account",
    items: [{ label: "My Profile", href: "/dashboard/profile", icon: FaUserCircle }],
  },
];

type Badges = { unreadMessages: number; newApplications: number };

function NavLinks({ pathname, badges, onNavigate }: { pathname: string; badges?: Badges; onNavigate?: () => void }) {
  return (
    <nav className="space-y-6 px-3 py-5" aria-label="Dashboard">
      {adminNav.map((group) => (
        <div key={group.title}>
          <p className="px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">{group.title}</p>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => {
              const active = "exact" in item && item.exact ? pathname === item.href : pathname.startsWith(item.href);
              const count = "badge" in item && item.badge && badges ? badges[item.badge] : 0;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active ? "bg-white/10 text-gold-300" : "text-white/75 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <Icon className={cn("shrink-0", active ? "text-gold-400" : "text-white/50")} aria-hidden />
                    <span className="flex-1">{item.label}</span>
                    {count > 0 && (
                      <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[11px] font-bold text-navy-950">{count}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="border-t border-white/10 pt-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/75 hover:bg-white/5 hover:text-white"
        >
          <FaExternalLinkAlt className="text-white/50" aria-hidden /> View website
        </a>
      </div>
    </nav>
  );
}

/** Desktop sidebar + mobile drawer. */
export function AdminSidebar({ brand, badges }: { brand: ReactNode; badges?: Badges }) {
  const pathname = usePathname() || "/dashboard";
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-navy-950 lg:flex">
        <div className="flex h-16 items-center border-b border-white/10 px-5">{brand}</div>
        <NavLinks pathname={pathname} badges={badges} />
      </aside>

      <button
        type="button"
        onClick={() => setOpenAt(pathname)}
        aria-label="Open menu"
        className="fixed left-3 top-3 z-40 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white shadow-lg lg:hidden"
      >
        <HiMenu size={22} />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setOpenAt(null)} aria-label="Close menu" />
          <div className="absolute inset-y-0 left-0 flex w-72 animate-fade-in flex-col overflow-y-auto bg-navy-950">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
              {brand}
              <button type="button" onClick={() => setOpenAt(null)} aria-label="Close menu" className="text-white/70 hover:text-white">
                <HiX size={22} />
              </button>
            </div>
            <NavLinks pathname={pathname} badges={badges} onNavigate={() => setOpenAt(null)} />
          </div>
        </div>
      )}
    </>
  );
}
