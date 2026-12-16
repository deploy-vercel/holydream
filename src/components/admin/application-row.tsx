"use client";

import { useState, useTransition } from "react";
import { FaPhoneAlt, FaSave, FaSpinner, FaTrash } from "react-icons/fa";
import { deleteApplication, saveApplicationNote, setApplicationStatus } from "@/app/actions/admin";
import type { AdmissionApplication } from "@/db/schema";
import { cn, formatDate, telHref } from "@/lib/utils";
import { adminBtn, adminInput, adminTextarea } from "./ui";

const statusTone: Record<string, string> = {
  new: "bg-brand-500/10 text-brand-700 dark:text-brand-300",
  contacted: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  admitted: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  rejected: "bg-red-500/10 text-red-600 dark:text-red-400",
};

export function ApplicationRow({ app }: { app: AdmissionApplication }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState(app.note ?? "");
  const dirty = note !== (app.note ?? "");

  return (
    <li className="rounded-2xl border border-line/10 bg-surface p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide", statusTone[app.status])}>{app.status}</span>
            <span className="text-xs text-muted">Received {formatDate(app.createdAt, true)}</span>
          </div>
          <p className="mt-2 text-lg font-bold text-ink">
            {app.studentName} <span className="text-sm font-semibold text-brand-600">· {app.className}</span>
          </p>
          <dl className="mt-1 grid gap-x-6 gap-y-1 text-sm text-muted sm:grid-cols-3">
            <div>
              <dt className="inline text-subtle">Mobile: </dt>
              <dd className="inline">
                <a href={telHref(app.mobile)} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">
                  <FaPhoneAlt className="text-[10px]" aria-hidden /> {app.mobile}
                </a>
              </dd>
            </div>
            <div>
              <dt className="inline text-subtle">Father: </dt>
              <dd className="inline text-body">{app.fatherName}</dd>
            </div>
            <div>
              <dt className="inline text-subtle">Mother: </dt>
              <dd className="inline text-body">{app.motherName}</dd>
            </div>
          </dl>
          <div className="mt-3 flex gap-2">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={1}
              maxLength={2000}
              placeholder="Office note (e.g. called on 12 Dec, test on 15 Dec)…"
              className={cn(adminTextarea, "min-h-10 text-xs")}
              aria-label="Office note"
            />
            {dirty && (
              <button type="button" disabled={pending} onClick={() => start(() => saveApplicationNote(app.id, note))} className={adminBtn.secondary}>
                {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaSave aria-hidden />}
              </button>
            )}
          </div>
        </div>
        <div className="flex shrink-0 gap-2 lg:w-48 lg:flex-col">
          <select
            aria-label="Status"
            value={app.status}
            disabled={pending}
            onChange={(e) => start(() => setApplicationStatus(app.id, e.target.value))}
            className={adminInput}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="admitted">Admitted</option>
            <option value="rejected">Rejected</option>
          </select>
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              if (window.confirm(`Delete the application for ${app.studentName}?`)) start(() => deleteApplication(app.id));
            }}
            className={adminBtn.danger}
          >
            <FaTrash aria-hidden /> Delete
          </button>
        </div>
      </div>
    </li>
  );
}
