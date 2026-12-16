import type { Metadata } from "next";
import SiteLayout from "@/app/(site)/layout";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** 404 for URLs that match no route — rendered with the full website header and footer. */
export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <NotFoundContent />
    </SiteLayout>
  );
}
