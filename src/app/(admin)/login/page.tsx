import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { LoginForm } from "@/components/admin/login-form";
import { ThemeToggle } from "@/components/admin/theme-toggle";
import { Logo } from "@/components/layout/logo";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(18,108,181,0.22),transparent_60%)]" />
      <ThemeToggle className="absolute right-4 top-4" />
      <Link
        href="/"
        className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-brand-500"
      >
        <FaArrowLeft aria-hidden /> Back to website
      </Link>
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" card />
        </div>
        <div className="rounded-2xl border border-line/10 bg-surface/80 p-7 shadow-2xl backdrop-blur md:p-8">
          <h1 className="text-2xl font-extrabold text-ink">Welcome back</h1>
          <p className="mt-1 text-sm text-muted">Sign in to the dashboard.</p>
          <span className="mt-3 block h-1 w-12 rounded-full bg-gradient-to-r from-navy-900 to-brand-600" />
          <div className="mt-6">
            <Suspense fallback={<div className="h-72" />}>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
