import type { Metadata } from "next";
import Link from "next/link";
import { ApplicationRow } from "@/components/admin/application-row";
import { EmptyState, PageHeader } from "@/components/admin/ui";
import { listApplications } from "@/lib/admin-data";
import { cn } from "@/lib/utils";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Admission Applications" };

const tabs = [
  { value: "", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "admitted", label: "Admitted" },
  { value: "rejected", label: "Rejected" },
];

export default async function ApplicationsPage({ searchParams }: PageProps<"/dashboard/applications">) {
  const raw = (await searchParams).status;
  const status = typeof raw === "string" ? raw : "";
  const apps = await listApplications(status);

  return (
    <>
      <PageHeader title="Admission Applications" description="Submitted from the Online Admission form. Call the parent and update the status." />
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.value}
            href={t.value ? `/dashboard/applications?status=${t.value}` : "/dashboard/applications"}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-semibold",
              status === t.value ? "bg-navy-900 text-white dark:bg-brand-600" : "border border-line/15 text-muted hover:text-ink",
            )}
          >
            {t.label}
          </Link>
        ))}
      </div>
      {apps.length === 0 ? (
        <EmptyState title="No applications" text="Applications from the Online Admission page will appear here." />
      ) : (
        <ul className="space-y-3">
          {apps.map((a) => (
            <ApplicationRow key={a.id} app={a} />
          ))}
        </ul>
      )}
    </>
  );
}
