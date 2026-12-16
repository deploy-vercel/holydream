import Link from "next/link";
import { FaBullhorn, FaEnvelope, FaImages, FaPlus, FaUserGraduate } from "react-icons/fa";
import { adminBtn, card, PageHeader, Pill, StatCard } from "@/components/admin/ui";
import { getDashboardStats } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { getVisitorStats } from "@/lib/visitors";
import { categoryMeta } from "@/lib/notice-meta";
import { formatDate } from "@/lib/utils";

// Auth-gated, rendered per request.
export const instant = false;

export default async function DashboardPage() {
  const admin = await requireAdmin();
  const [s, visits] = await Promise.all([getDashboardStats(), getVisitorStats().catch(() => null)]);

  return (
    <>
      <PageHeader
        title={`Welcome, ${admin.name.split(" ")[0]}`}
        description="Manage notices, announcements, photos and enquiries for the website."
        actions={
          <Link href="/dashboard/notices/new" className={adminBtn.primary}>
            <FaPlus aria-hidden /> New notice
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Notices"
          value={s.notices}
          hint={`${s.published} published · ${s.drafts} draft`}
          href="/dashboard/notices"
          icon={<FaBullhorn aria-hidden />}
        />
        <StatCard
          label="New applications"
          value={s.newApplications}
          hint="Online admission"
          href="/dashboard/applications"
          icon={<FaUserGraduate aria-hidden />}
          accent="from-gold-500 to-gold-400"
        />
        <StatCard
          label="Unread messages"
          value={s.unreadMessages}
          hint="Contact form"
          href="/dashboard/messages"
          icon={<FaEnvelope aria-hidden />}
          accent="from-emerald-600 to-emerald-400"
        />
        <StatCard
          label="Gallery photos"
          value={s.photos}
          hint="Photo gallery"
          href="/dashboard/gallery"
          icon={<FaImages aria-hidden />}
          accent="from-violet-600 to-violet-400"
        />
      </div>

      {visits && (
        <p className={`${card} mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 px-5 py-3 text-sm text-muted`}>
          <span className="font-semibold text-ink">Website traffic</span>
          <span>
            Today: <b className="text-ink">{visits.today.toLocaleString("en-US")}</b>
          </span>
          <span>
            Total: <b className="text-ink">{visits.total.toLocaleString("en-US")}</b>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden /> Online now: <b className="text-ink">{visits.online}</b>
          </span>
        </p>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <div className="flex items-center justify-between border-b border-line/10 px-5 py-4">
            <h2 className="font-bold text-ink">Recently updated notices</h2>
            <Link href="/dashboard/notices" className="text-sm font-semibold text-brand-600 hover:underline">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-line/10">
            {s.recentNotices.map((n) => (
              <li key={n.id} className="flex items-center gap-3 px-5 py-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/dashboard/notices/${n.id}/edit`} className="line-clamp-1 text-sm font-medium text-ink hover:text-brand-600">
                    {n.title}
                  </Link>
                  <p className="text-xs text-muted">
                    {categoryMeta(n.category).label} · {formatDate(n.date)}
                  </p>
                </div>
                {n.published ? <Pill tone="green">Published</Pill> : <Pill tone="amber">Draft</Pill>}
              </li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <div className="flex items-center justify-between border-b border-line/10 px-5 py-4">
            <h2 className="font-bold text-ink">Latest enquiries</h2>
            <Link href="/dashboard/messages" className="text-sm font-semibold text-brand-600 hover:underline">
              Inbox
            </Link>
          </div>
          {s.recentMessages.length === 0 && s.recentApplications.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted">No messages or applications yet.</p>
          ) : (
            <ul className="divide-y divide-line/10">
              {s.recentApplications.map((a) => (
                <li key={`a-${a.id}`} className="flex items-center gap-3 px-5 py-3">
                  <FaUserGraduate className="shrink-0 text-gold-500" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <Link href="/dashboard/applications" className="line-clamp-1 text-sm font-medium text-ink hover:text-brand-600">
                      {a.studentName} — {a.className}
                    </Link>
                    <p className="text-xs text-muted">
                      {a.mobile} · {formatDate(a.createdAt, true)}
                    </p>
                  </div>
                  {a.status === "new" && <Pill tone="blue">New</Pill>}
                </li>
              ))}
              {s.recentMessages.map((m) => (
                <li key={`m-${m.id}`} className="flex items-center gap-3 px-5 py-3">
                  <FaEnvelope className="shrink-0 text-emerald-500" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <Link href="/dashboard/messages" className="line-clamp-1 text-sm font-medium text-ink hover:text-brand-600">
                      {m.subject || m.topic || "Message"} — {m.fullName}
                    </Link>
                    <p className="text-xs text-muted">
                      {m.email} · {formatDate(m.createdAt, true)}
                    </p>
                  </div>
                  {!m.isRead && <Pill tone="blue">Unread</Pill>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
