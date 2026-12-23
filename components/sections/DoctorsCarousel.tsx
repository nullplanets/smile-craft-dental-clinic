"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Stethoscope,
  X,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import type { DoctorDTO } from "@/types";

export function DoctorsCarousel({ doctors }: { doctors: DoctorDTO[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorDTO | null>(null);

  // Pointer drag state (desktop mouse drag)
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setIsOverflowing(maxScroll > 12);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const firstCard = el.querySelector<HTMLElement>("[data-doctor-card]");
    if (firstCard) {
      const cardStep = firstCard.offsetWidth + 28; // gap-7 = 28px
      const idx = Math.round(el.scrollLeft / Math.max(1, cardStep));
      setActiveIndex(Math.min(doctors.length - 1, Math.max(0, idx)));
    }
  }, [doctors.length]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const timer = setTimeout(updateScrollState, 60);
    window.addEventListener("resize", updateScrollState);
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateScrollState);
      el.removeEventListener("scroll", updateScrollState);
    };
  }, [updateScrollState]);

  // Close profile modal on Escape
  useEffect(() => {
    if (!selectedDoctor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDoctor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedDoctor]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-doctor-card]");
    const distance = card ? card.offsetWidth + 28 : 380;
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-doctor-card]");
    const target = cards[index];
    if (target) {
      el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el || !isOverflowing) return;
    dragRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const dx = e.pageX - drag.startX;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
      setIsDragging(true);
    }
    if (drag.moved && scrollerRef.current) {
      scrollerRef.current.scrollLeft = drag.startScrollLeft - dx * 1.15;
    }
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setTimeout(() => {
      dragRef.current.moved = false;
      setIsDragging(false);
    }, 30);
  };

  if (doctors.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#cde1e4] bg-white p-12 text-center text-sm text-brand-muted">
        Doctor profiles will appear here once added through the admin dashboard.
      </div>
    );
  }

  const twoOrFewer = doctors.length <= 2;

  return (
    <div className="relative">
      {/* Desktop navigation controls */}
      {isOverflowing && (
        <div className="mb-6 hidden md:flex items-center justify-end gap-2.5">
          <span className="mr-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
            Swipe or use arrows
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous doctor"
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-all",
              canPrev
                ? "border-[#cce2e5] bg-white text-brand-teal-dark shadow-card hover:border-brand-teal hover:bg-brand-teal-soft hover:-translate-x-0.5"
                : "cursor-not-allowed border-[#e5eff1] bg-white/60 text-[#b0c2c6]"
            )}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next doctor"
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-all",
              canNext
                ? "border-[#cce2e5] bg-white text-brand-teal-dark shadow-card hover:border-brand-teal hover:bg-brand-teal-soft hover:translate-x-0.5"
                : "cursor-not-allowed border-[#e5eff1] bg-white/60 text-[#b0c2c6]"
            )}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Horizontal scrollable track */}
      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          "no-scrollbar flex gap-7 overflow-x-auto pb-4 pt-2 scroll-smooth snap-x snap-mandatory",
          isOverflowing ? "cursor-grab active:cursor-grabbing" : "",
          twoOrFewer && "md:justify-center"
        )}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {doctors.map((doctor, idx) => (
          <motion.article
            key={doctor._id || doctor.slug}
            data-doctor-card
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.52, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "group relative flex shrink-0 snap-start flex-col overflow-hidden rounded-[26px] border border-[#dfecef] bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-teal/40 hover:shadow-[0_26px_54px_-24px_rgba(8,82,92,0.26)] select-none",
              twoOrFewer
                ? "w-[86vw] max-w-[420px] sm:w-[390px] lg:w-[420px]"
                : "w-[84vw] max-w-[380px] sm:w-[350px] lg:w-[376px]"
            )}
          >
            {/* Top subtle brand accent bar on hover */}
            <div
              aria-hidden="true"
              className="bg-brand-gradient h-1 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
            />

            {/* Large Prominent Doctor Photograph / Editorial Monogram */}
            <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-gradient-to-br from-[#eaf6f8] via-[#f5faf9] to-[#eff7e6]">
              {doctor.imageUrl ? (
                <>
                  <Image
                    src={doctor.imageUrl}
                    alt={doctor.name}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 86vw, 420px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102428]/25 to-transparent"
                  />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  {/* Subtle concentric geometric motif */}
                  <div
                    aria-hidden="true"
                    className="absolute h-52 w-52 rounded-full border border-brand-teal/15"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute h-36 w-36 rounded-full border border-brand-green/20"
                  />
                  <div className="bg-brand-gradient relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-white text-2xl font-extrabold tracking-tight text-white shadow-brand-glow transition-transform duration-500 group-hover:scale-105">
                    {getInitials(doctor.name)}
                  </div>
                  <p className="relative mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
                    Smile Craft Specialist
                  </p>
                </div>
              )}
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-3 py-1 text-[11.5px] font-bold text-brand-green-deep">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <span>{doctor.qualification}</span>
                </span>
              </div>

              <h3 className="mt-4 text-[1.45rem] font-bold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-teal-deep">
                {doctor.name}
              </h3>

              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-teal-deep">
                <Stethoscope className="h-4 w-4 shrink-0" />
                <span>{doctor.specialisation}</span>
              </p>

              {doctor.bio && (
                <p className="mt-3.5 flex-1 text-[14px] leading-relaxed text-brand-muted line-clamp-3">
                  {doctor.bio}
                </p>
              )}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#ebf3f4] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    if (dragRef.current.moved) return;
                    setSelectedDoctor(doctor);
                  }}
                  className="group/btn inline-flex items-center gap-2 text-sm font-bold text-brand-teal-dark transition-colors hover:text-brand-teal"
                >
                  <span>View Profile</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>

                <Link
                  href={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
                  onClick={(e) => {
                    if (dragRef.current.moved) e.preventDefault();
                  }}
                  aria-label={`Book appointment with ${doctor.name}`}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3.5 py-2 text-xs font-bold text-brand-teal-dark transition-all hover:bg-brand-teal hover:text-white",
                    isDragging && "pointer-events-none"
                  )}
                >
                  <CalendarCheck className="h-3.5 w-3.5" />
                  <span>Book</span>
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Scroll indicator dots */}
      {isOverflowing && doctors.length > 1 && (
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Doctor cards navigation"
        >
          {doctors.map((doc, idx) => (
            <button
              key={doc._id || doc.slug}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Show ${doc.name}`}
              onClick={() => scrollToIndex(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                activeIndex === idx
                  ? "w-8 bg-brand-gradient"
                  : "w-2 bg-[#cde0e3] hover:bg-brand-teal/50"
              )}
            />
          ))}
        </div>
      )}

      {/* Doctor Profile Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedDoctor(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f23]/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedDoctor.name} profile`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl max-h-[90vh] overflow-y-auto overflow-hidden rounded-[28px] border border-[#dcebed] bg-white shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label="Close profile"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#dcebed] bg-white/95 text-brand-charcoal shadow-sm transition-colors hover:bg-brand-teal-soft"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[#eaf6f8] via-[#f5faf9] to-[#eff7e6] md:col-span-5 md:aspect-auto md:min-h-[380px]">
                {selectedDoctor.imageUrl ? (
                  <Image
                    src={selectedDoctor.imageUrl}
                    alt={selectedDoctor.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div className="bg-brand-gradient flex h-24 w-24 items-center justify-center rounded-full border-4 border-white text-2xl font-extrabold text-white shadow-brand-glow">
                      {getInitials(selectedDoctor.name)}
                    </div>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
                      Smile Craft Dental Clinic
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col p-7 md:col-span-7 md:p-9">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-3.5 py-1 text-xs font-bold text-brand-green-deep">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>{selectedDoctor.qualification}</span>
                </span>

                <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.025em] text-foreground sm:text-3xl">
                  {selectedDoctor.name}
                </h3>

                <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal-deep">
                  <Stethoscope className="h-4 w-4 shrink-0" />
                  <span>{selectedDoctor.specialisation}</span>
                </p>

                <div className="my-5 h-px w-full bg-[#e8f1f2]" />

                <p className="flex-1 text-[14.5px] leading-relaxed text-brand-muted whitespace-pre-line">
                  {selectedDoctor.bio}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/book-appointment?doctor=${encodeURIComponent(selectedDoctor.name)}`}
                    className="bg-brand-gradient bg-brand-gradient-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-brand-glow transition-all hover:-translate-y-0.5"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Book Consultation</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedDoctor(null)}
                    className="rounded-full border border-[#d4e5e8] px-5 py-3 text-sm font-semibold text-brand-charcoal hover:bg-surface transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
