"use client";

import { useState } from "react";
import { FaPaperPlane, FaSpinner } from "react-icons/fa";
import { submitContact } from "@/app/actions/public";
import { useFormAction } from "@/lib/use-form-action";
import { cn } from "@/lib/utils";
import { FormAlert, Honeypot, submitButtonClass, TextAreaField, TextField } from "./fields";

const TOPICS = ["Admission", "Fees & payment", "Transfer Certificate", "Visit the school", "Something else"];

export function ContactForm() {
  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const { state, formAction, pending, formKey } = useFormAction(submitContact, () => {
    // Uncontrolled fields remount empty; reset the controlled ones here.
    setTopic("");
    setSubject("");
    setMessageLength(0);
  });
  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.status !== "idle" && state.message && <FormAlert status={state.status} message={state.message} />}
      <div>
        <p className="mb-2 text-sm font-medium text-body">What is it about?</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Topic">
          {TOPICS.map((t) => {
            const active = topic === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setTopic(active ? "" : t);
                  if (!active && (!subject || TOPICS.includes(subject))) setSubject(t);
                }}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "border-brand-500 bg-brand-500/10 text-brand-700"
                    : "border-line/15 text-muted hover:border-brand-500/60 hover:text-ink",
                )}
              >
                {t}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="topic" value={topic} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Full name"
          name="fullName"
          id="fullName"
          required
          placeholder="Your name"
          autoComplete="name"
          maxLength={120}
          defaultValue={v.fullName}
          error={e.fullName}
          key={`n-${formKey}`}
        />
        <TextField
          label="Email"
          name="email"
          id="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
          maxLength={160}
          defaultValue={v.email}
          error={e.email}
          key={`e-${formKey}`}
        />
        <TextField
          label="Phone (optional)"
          name="phone"
          id="phone"
          type="tel"
          placeholder="01XXXXXXXXX"
          autoComplete="tel"
          inputMode="tel"
          maxLength={30}
          defaultValue={v.phone}
          error={e.phone}
          key={`p-${formKey}`}
        />
        <TextField
          label="Subject"
          name="subject"
          id="subject"
          placeholder="Pick a topic above or type one"
          maxLength={200}
          value={subject}
          onChange={(ev) => setSubject(ev.target.value)}
          error={e.subject}
        />
      </div>
      <Honeypot />
      <div>
        <TextAreaField
          label="Message"
          name="message"
          id="message"
          rows={6}
          required
          placeholder="Tell us how we can help…"
          maxLength={5000}
          defaultValue={v.message}
          error={e.message}
          onChange={(ev) => setMessageLength(ev.target.value.length)}
          key={`m-${formKey}`}
        />
        <p className="mt-1 text-right text-xs text-faint">{messageLength} / 5000</p>
      </div>
      <div className="flex flex-col gap-3 border-t border-line/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">Your details are only used to answer this message.</p>
        <button type="submit" className={submitButtonClass} disabled={pending}>
          {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaPaperPlane aria-hidden />}
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
