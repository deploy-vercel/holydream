import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Bare layout for A4 print views (no header/footer). */
export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-slate-200 py-8 print:bg-white print:py-0">{children}</div>;
}
