import { Suspense } from "react";
import { AnnouncementPopup } from "@/components/announcement-popup";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header";
import { NoticeTicker, NoticeTickerFallback } from "@/components/layout/notice-ticker";
import { NavProgress, SiteThemeReset } from "@/components/layout/site-effects";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-600">
      <Suspense fallback={null}>
        <NavProgress />
      </Suspense>
      <SiteThemeReset />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-900 focus:shadow-lg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <Suspense fallback={<NoticeTickerFallback />}>
        <NoticeTicker />
      </Suspense>
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <Suspense fallback={null}>
        <AnnouncementPopup />
      </Suspense>
    </div>
  );
}
