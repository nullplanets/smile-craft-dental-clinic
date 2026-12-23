import Link from "next/link";
import { ArrowLeft, CalendarCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <div className="bg-hero-wash flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
      <BrandLogo variant="stacked" size="md" className="mb-8" />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-muted">
        The page you are looking for may have moved or no longer exists. Explore
        our dental treatments or book a consultation directly.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#d1e4e7] bg-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal hover:bg-brand-teal-soft transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/book-appointment"
          className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-soft"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book Appointment</span>
        </Link>
      </div>
    </div>
  );
}
