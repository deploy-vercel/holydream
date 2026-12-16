import { FaDownload, FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";
import { cn } from "@/lib/utils";

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition";

/** Inline PDF preview with "View full" and "Download PDF" buttons. */
export function PdfAttachment({ href, label, className }: { href: string; label?: string | null; className?: string }) {
  const title = label || "Attachment (PDF)";
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5", className)}>
      <p className="mb-3 flex items-center gap-2 font-display text-lg text-navy-900">
        <FaFilePdf className="text-red-600" aria-hidden /> {title}
      </p>
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:block">
        <iframe src={href} title={title} className="h-[55vh] w-full" loading="lazy" />
      </div>
      <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:hidden">
        <FaFilePdf className="shrink-0 text-4xl text-red-600" aria-hidden />
        <p className="text-sm text-slate-600">
          Tap <strong>View full</strong> to open the PDF.
        </p>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btn, "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white")}
        >
          <FaExternalLinkAlt aria-hidden /> View full
        </a>
        <a href={href} download="" className={cn(btn, "bg-gold-400 text-navy-950 shadow-lg shadow-gold-500/20 hover:bg-gold-300")}>
          <FaDownload aria-hidden /> Download PDF
        </a>
      </div>
    </div>
  );
}
