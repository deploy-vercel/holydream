import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import { logout } from "@/app/actions/auth";
import { SavedToast } from "@/components/admin/client";
import { AdminSidebar } from "@/components/admin/sidebar";
import { ThemeToggle } from "@/components/admin/theme-toggle";
import { getNavBadges } from "@/lib/admin-data";
import { getCurrentAdmin } from "@/lib/auth";
import { site } from "@/content/site";

// The dashboard is per-user and always rendered on request; navigations are allowed to block.
export const instant = false;

export const metadata: Metadata = {
  title: { default: "Dashboard", template: `%s · Dashboard | ${site.identity.shortName}` },
};

function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 text-white">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400 font-display text-sm font-bold text-navy-950">
        {site.identity.shortName.slice(0, 2)}
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold">{site.identity.shortName}</span>
        <span className="block text-[10px] uppercase tracking-[0.18em] text-white/50">Dashboard</span>
      </span>
    </Link>
  );
}

async function SidebarWithBadges() {
  const badges = await getNavBadges();
  return <AdminSidebar brand={<Brand />} badges={badges} />;
}

async function UserMenu() {
  const admin = await getCurrentAdmin();
  if (!admin) return null;
  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right leading-tight sm:block">
        <p className="text-sm font-semibold text-ink">{admin.name}</p>
        <p className="text-xs text-muted">{admin.email}</p>
      </div>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-brand-600 text-sm font-bold text-white">
        {admin.name.slice(0, 1).toUpperCase()}
      </span>
      <form action={logout}>
        <button
          type="submit"
          className="flex h-10 items-center gap-2 rounded-full border border-line/10 px-3 text-sm font-medium text-muted transition-colors hover:border-red-500/50 hover:text-red-500"
        >
          <FaSignOutAlt aria-hidden /> <span className="hidden sm:inline">Sign out</span>
        </button>
      </form>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-canvas text-body">
      <Suspense fallback={<AdminSidebar brand={<Brand />} />}>
        <SidebarWithBadges />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-3 border-b border-line/10 bg-surface/80 px-4 backdrop-blur sm:px-6">
          <ThemeToggle />
          <Suspense fallback={<span className="h-9 w-40 animate-pulse rounded-full bg-surface-2" />}>
            <UserMenu />
          </Suspense>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
      <Suspense fallback={null}>
        <SavedToast />
      </Suspense>
    </div>
  );
}
