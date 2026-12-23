"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock, Mail } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      const safeTarget =
        nextPath.startsWith("/admin") && !nextPath.startsWith("/admin/login")
          ? nextPath
          : "/admin";
      router.push(safeTarget);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="admin-email"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
        >
          <Mail className="h-3.5 w-3.5 text-brand-teal" />
          <span>Admin Email</span>
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@example.com"
          className="w-full rounded-xl border border-[#d6e5e8] bg-surface/60 px-4 py-3 text-sm text-foreground focus:border-brand-teal focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal"
        >
          <Lock className="h-3.5 w-3.5 text-brand-teal" />
          <span>Password</span>
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full rounded-xl border border-[#d6e5e8] bg-surface/60 px-4 py-3 text-sm text-foreground focus:border-brand-teal focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-brand-gradient bg-brand-gradient-hover flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all disabled:opacity-65"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Signing in...</span>
          </>
        ) : (
          <span>Sign In to Dashboard</span>
        )}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="bg-hero-wash flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[28px] border border-[#dcebed] bg-white p-8 shadow-soft sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <BrandLogo variant="stacked" size="md" priority />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-brand-teal-deep">
            Clinic Management Portal
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-foreground">
            Administrator Sign In
          </h1>
        </div>

        <Suspense
          fallback={
            <div className="h-56 animate-pulse rounded-2xl bg-surface" />
          }
        >
          <LoginFormInner />
        </Suspense>

        <div className="mt-7 border-t border-[#ebf2f3] pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-teal-deep transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
