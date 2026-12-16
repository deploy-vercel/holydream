import Link from "next/link";
import { FaArrowLeft, FaBullhorn } from "react-icons/fa";
import { Container } from "@/components/ui/primitives";

export function NotFoundContent() {
  return (
    <section className="bg-slate-50 py-20 md:py-28">
      <Container className="text-center">
        <p className="font-display text-7xl font-bold text-navy-900 md:text-8xl">404</p>
        <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-gold-400" aria-hidden />
        <h1 className="mt-6 font-display text-3xl text-navy-900">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-500">
          The page you are looking for may have been moved or removed. Please check the address or go back to the home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy-900 to-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 hover:brightness-110"
          >
            <FaArrowLeft aria-hidden /> Back to home
          </Link>
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 rounded-full border border-brand-300 bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            <FaBullhorn aria-hidden /> Notice Board
          </Link>
        </div>
      </Container>
    </section>
  );
}
