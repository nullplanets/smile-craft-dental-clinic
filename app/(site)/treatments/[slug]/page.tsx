import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { TreatmentFaqAccordion } from "@/components/treatments/TreatmentFaqAccordion";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import {
  getPublicSettings,
  getPublicTreatmentBySlug,
  getPublicTreatments,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

export async function generateStaticParams() {
  const treatments = await getPublicTreatments();
  if (treatments.length === 0) {
    return [{ slug: "general-dentistry" }];
  }
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getPublicTreatmentBySlug(slug);
  if (!treatment) {
    return { title: "Treatment Not Found" };
  }
  return {
    title: treatment.seoTitle || `${treatment.title} in Kuzhalmannam, Palakkad`,
    description: treatment.seoDescription || treatment.shortDescription,
    alternates: { canonical: `/treatments/${treatment.slug}` },
    openGraph: {
      title: treatment.seoTitle || treatment.title,
      description: treatment.seoDescription || treatment.shortDescription,
      images: treatment.imageUrl ? [{ url: treatment.imageUrl }] : undefined,
    },
  };
}

export default function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-surface-alt" />
          <div className="mt-4 h-12 w-2/3 animate-pulse rounded-xl bg-surface-alt" />
          <div className="mt-6 h-64 w-full animate-pulse rounded-3xl bg-surface-alt" />
        </div>
      }
    >
      <TreatmentDetailContent params={params} />
    </Suspense>
  );
}

async function TreatmentDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [treatment, allTreatments, settings] = await Promise.all([
    getPublicTreatmentBySlug(slug),
    getPublicTreatments(),
    getPublicSettings(),
  ]);

  if (!treatment) notFound();

  const related = allTreatments
    .filter((t) => t.slug !== treatment.slug)
    .slice(0, 3);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Smile Craft Dental Clinic, I would like to enquire about ${treatment.title}.`
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-wash border-b border-[#e4eff0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-brand-muted"
          >
            <Link href="/" className="hover:text-brand-teal-deep">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#9eb4b8]" />
            <Link href="/treatments" className="hover:text-brand-teal-deep">
              Treatments
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#9eb4b8]" />
            <span className="text-brand-teal-deep">{treatment.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className={treatment.imageUrl ? "lg:col-span-7" : "lg:col-span-9"}>
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal-soft to-brand-green-soft text-brand-teal-deep ring-1 ring-[#d4e7ea]">
                <DynamicIcon name={treatment.icon} className="h-6 w-6" />
              </span>
              <h1 className="text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-foreground sm:text-5xl">
                {treatment.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-[17.5px]">
                {treatment.shortDescription}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/book-appointment?treatment=${encodeURIComponent(treatment.slug)}`}
                  className="bg-brand-gradient bg-brand-gradient-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book Consultation</span>
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d1e5b8] bg-brand-green-soft px-5 py-3 text-sm font-semibold text-brand-green-deep transition-colors hover:bg-[#e7f3d5]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            {treatment.imageUrl && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-white bg-white p-1.5 shadow-soft">
                  <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                    <Image
                      src={treatment.imageUrl}
                      alt={treatment.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                  About {treatment.title}
                </h2>
                <p className="mt-4 whitespace-pre-line text-[15.5px] leading-relaxed text-brand-muted">
                  {treatment.description}
                </p>
              </div>

              {/* Benefits */}
              {treatment.benefits.length > 0 && (
                <div className="rounded-3xl border border-[#dfecef] bg-surface/75 p-6 sm:p-8">
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
                    Key Benefits
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {treatment.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm font-medium text-brand-charcoal"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Additional Info Sections */}
              {treatment.infoSections.length > 0 && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {treatment.infoSections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-2xl border border-[#e3eef0] bg-white p-6"
                    >
                      <h3 className="text-base font-semibold text-brand-teal-dark">
                        {sec.heading}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* FAQs */}
              {treatment.faqs.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                    Frequently Asked Questions
                  </h2>
                  <TreatmentFaqAccordion faqs={treatment.faqs} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-3xl border border-[#d6e9ec] bg-gradient-to-br from-[#f2fafb] to-[#f4f9ec] p-6 sm:p-7">
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
                    Schedule a Consultation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    Speak with our clinicians about {treatment.title.toLowerCase()}{" "}
                    and receive a personalised care plan.
                  </p>
                  <div className="mt-6 space-y-3">
                    <Link
                      href={`/book-appointment?treatment=${encodeURIComponent(treatment.slug)}`}
                      className="bg-brand-gradient bg-brand-gradient-hover flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-sm"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      <span>Book an Appointment</span>
                    </Link>
                    <a
                      href={`tel:${settings.phone}`}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-[#cce0e3] bg-white px-5 py-3 text-sm font-semibold text-brand-teal-dark hover:bg-brand-teal-soft transition-colors"
                    >
                      <Phone className="h-4 w-4 text-brand-teal" />
                      <span>Call {settings.phone}</span>
                    </a>
                  </div>
                  <div className="mt-6 border-t border-[#d8e8ea] pt-4 text-xs text-brand-muted space-y-1">
                    {settings.workingHours.map((wh) => (
                      <p key={wh.days} className="flex justify-between gap-2">
                        <span className="font-semibold text-brand-charcoal">
                          {wh.days}
                        </span>
                        <span>{wh.hours}</span>
                      </p>
                    ))}
                  </div>
                </div>

                {/* Other treatments */}
                <div className="rounded-2xl border border-[#e3eef0] bg-white p-5">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-teal-deep">
                    Other Treatments
                  </h4>
                  <ul className="space-y-1">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/treatments/${item.slug}`}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-brand-charcoal hover:bg-brand-teal-soft/70 hover:text-brand-teal-dark transition-colors"
                        >
                          <span>{item.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#98b1b5] group-hover:translate-x-0.5 group-hover:text-brand-teal-deep transition-all" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/treatments"
                    className="mt-3 inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-brand-teal-deep hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>View all treatments</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <AppointmentCtaSection settings={settings} />
    </>
  );
}
