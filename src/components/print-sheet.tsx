import Link from "next/link";
import type { ReactNode } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { PrintLetterhead } from "@/components/campus";
import { AutoPrint, PrintButton } from "@/components/ui/client";

/** A4 sheet with toolbar, letterhead and title. Opens the print dialog automatically. */
export function PrintSheet({
  title,
  subtitle,
  backHref,
  children,
}: {
  title: string;
  subtitle?: string;
  backHref: string;
  children: ReactNode;
}) {
  return (
    <>
      <AutoPrint />
      <div className="mx-auto mb-4 flex w-[210mm] max-w-full items-center justify-between px-2 print:hidden">
        <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-gold-600">
          <FaArrowLeft aria-hidden /> Back
        </Link>
        <PrintButton label="Print / Save as PDF" />
      </div>
      <article className="print-sheet mx-auto min-h-[297mm] w-[210mm] max-w-full bg-white p-[12mm] shadow-xl">
        <PrintLetterhead title={title} subtitle={subtitle} />
        <h1 className="mt-5 font-display text-2xl text-navy-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        <div className="mt-5">{children}</div>
      </article>
    </>
  );
}
