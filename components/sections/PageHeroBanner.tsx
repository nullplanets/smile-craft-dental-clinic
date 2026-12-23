import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHeroBanner({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}) {
  return (
    <section className="bg-hero-wash relative overflow-hidden border-b border-[#e2edef]">
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_50%,#000_20%,transparent_80%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-semibold text-brand-muted"
        >
          <Link href="/" className="hover:text-brand-teal-deep transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9eb4b8]" />
          <span className="text-brand-teal-deep">{breadcrumbLabel}</span>
        </nav>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-deep">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-brand-muted sm:text-[17px]">
          {description}
        </p>
      </div>
    </section>
  );
}
