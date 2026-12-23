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
    <section className="bg-hero-wash border-b border-[#e4eff0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-brand-muted"
        >
          <Link href="/" className="hover:text-brand-teal-deep transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9eb4b8]" />
          <span className="text-brand-teal-deep">{breadcrumbLabel}</span>
        </nav>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green-deep">
          {eyebrow}
        </p>
        <h1 className="font-serif mt-2.5 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.015em] text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-[17px]">
          {description}
        </p>
      </div>
    </section>
  );
}
