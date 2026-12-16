import type { Metadata } from "next";
import Link from "next/link";
import { FaEnvelope, FaEnvelopeOpen, FaPhoneAlt, FaReply, FaTrash } from "react-icons/fa";
import { deleteMessage, setMessageRead } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/client";
import { adminBtn, card, EmptyState, PageHeader, Pill } from "@/components/admin/ui";
import { listMessages } from "@/lib/admin-data";
import { cn, formatDate, telHref } from "@/lib/utils";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Contact Messages" };

export default async function MessagesPage({ searchParams }: PageProps<"/dashboard/messages">) {
  const filter = (await searchParams).filter === "unread" ? "unread" : "all";
  const messages = await listMessages(filter);

  return (
    <>
      <PageHeader title="Contact Messages" description="Messages sent from the Contact Us page." />
      <div className="mb-4 flex gap-2">
        {(["all", "unread"] as const).map((f) => (
          <Link
            key={f}
            href={f === "all" ? "/dashboard/messages" : "/dashboard/messages?filter=unread"}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-semibold capitalize",
              filter === f ? "bg-navy-900 text-white dark:bg-brand-600" : "border border-line/15 text-muted hover:text-ink",
            )}
          >
            {f}
          </Link>
        ))}
      </div>
      {messages.length === 0 ? (
        <EmptyState title="No messages" text="Messages from the contact form will appear here." />
      ) : (
        <ul className="space-y-3">
          {messages.map((m) => (
            <li key={m.id} className={cn(card, "p-5", !m.isRead && "border-l-4 border-l-brand-500")}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!m.isRead && <Pill tone="blue">Unread</Pill>}
                    {m.topic && <Pill tone="violet">{m.topic}</Pill>}
                    <span className="text-xs text-muted">{formatDate(m.createdAt, true)}</span>
                  </div>
                  <p className="mt-2 font-semibold text-ink">{m.subject || "(no subject)"}</p>
                  <p className="text-sm text-muted">
                    {m.fullName} ·{" "}
                    <a href={`mailto:${m.email}`} className="text-brand-600 hover:underline">
                      {m.email}
                    </a>
                    {m.phone && (
                      <>
                        {" "}
                        ·{" "}
                        <a href={telHref(m.phone)} className="inline-flex items-center gap-1 text-brand-600 hover:underline">
                          <FaPhoneAlt className="text-[10px]" aria-hidden /> {m.phone}
                        </a>
                      </>
                    )}
                  </p>
                  <p className="mt-3 whitespace-pre-line rounded-xl bg-canvas/60 p-4 text-sm leading-relaxed text-body">{m.message}</p>
                </div>
                <div className="flex shrink-0 gap-1 sm:flex-col">
                  <a
                    href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || "Your message"}`)}`}
                    className={adminBtn.secondary}
                  >
                    <FaReply aria-hidden /> Reply
                  </a>
                  <ActionButton action={setMessageRead.bind(null, m.id, !m.isRead)} className={adminBtn.secondary} title={m.isRead ? "Mark as unread" : "Mark as read"}>
                    {m.isRead ? <FaEnvelope aria-hidden /> : <FaEnvelopeOpen aria-hidden />} {m.isRead ? "Unread" : "Read"}
                  </ActionButton>
                  <ActionButton action={deleteMessage.bind(null, m.id)} confirm="Delete this message?" className={adminBtn.danger} title="Delete">
                    <FaTrash aria-hidden /> Delete
                  </ActionButton>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
