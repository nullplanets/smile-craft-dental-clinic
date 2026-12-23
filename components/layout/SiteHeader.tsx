"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { TreatmentDTO } from "@/types";

interface SiteHeaderProps {
  treatments: Pick<TreatmentDTO, "title" | "slug" | "icon">[];
  phone: string;
  whatsappNumber: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments", hasDropdown: true },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  treatments,
  phone,
  whatsappNumber,
}: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus automatically when navigating via link clicks
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to enquire about an appointment."
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#e3edf0] shadow-[0_6px_28px_-16px_rgba(8,82,92,0.16)]"
          : "bg-white/85 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center focus-visible:rounded-lg"
          aria-label="Smile Craft Dental Clinic Home"
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="horizontal" size="md" priority />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandLogo variant="horizontal" size="sm" priority />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <div
                key={link.href}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                    isActive(link.href)
                      ? "text-brand-teal-deep bg-brand-teal-soft"
                      : "text-brand-charcoal hover:text-brand-teal-deep hover:bg-[#f4f9fa]"
                  )}
                >
                  {link.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      dropdownOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      role="menu"
                      className="absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-2"
                    >
                      <div className="rounded-2xl border border-[#dfecef] bg-white p-3 shadow-[0_24px_60px_-20px_rgba(8,82,92,0.22)]">
                        <div className="mb-2 flex items-center justify-between border-b border-[#eef5f6] px-3 pb-2.5">
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-teal-deep">
                            Treatments &amp; Services
                          </span>
                          <Link
                            href="/treatments"
                            className="text-xs font-semibold text-brand-teal-deep hover:text-brand-green-deep transition-colors"
                          >
                            View all →
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {treatments.map((t) => (
                            <Link
                              key={t.slug}
                              href={`/treatments/${t.slug}`}
                              role="menuitem"
                              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-charcoal transition-colors hover:bg-brand-teal-soft/75 hover:text-brand-teal-dark"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f0f7f8] text-brand-teal-deep transition-colors group-hover:bg-white group-hover:text-brand-green-deep">
                                <DynamicIcon name={t.icon} className="h-4 w-4" />
                              </span>
                              <span className="truncate">{t.title}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                  isActive(link.href)
                    ? "text-brand-teal-deep bg-brand-teal-soft"
                    : "text-brand-charcoal hover:text-brand-teal-deep hover:bg-[#f4f9fa]"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-brand-charcoal transition-colors hover:text-brand-teal-deep"
            aria-label={`Call ${phone}`}
          >
            <Phone className="h-4 w-4 text-brand-teal" />
            <span>{phone}</span>
          </a>
          <Link
            href="/book-appointment"
            className="bg-brand-gradient bg-brand-gradient-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(8,144,160,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(8,144,160,0.6)]"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book Appointment</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#dfecef] text-brand-charcoal transition-colors hover:bg-brand-teal-soft"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#e6f0f2] bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 pb-6 pt-4 sm:px-6 max-h-[calc(100vh-80px)] overflow-y-auto">
              {NAV_LINKS.map((link) =>
                link.hasDropdown ? (
                  <div key={link.href} className="rounded-xl">
                    <button
                      type="button"
                      onClick={() => setMobileTreatmentsOpen((v) => !v)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                        isActive(link.href)
                          ? "bg-brand-teal-soft text-brand-teal-deep"
                          : "text-brand-charcoal hover:bg-[#f4f9fa]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          mobileTreatmentsOpen && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileTreatmentsOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden pl-4"
                        >
                          <div className="mt-1 space-y-0.5 border-l-2 border-brand-teal-soft pl-3 pb-2">
                            <Link
                              href="/treatments"
                              className="block rounded-lg px-3 py-2 text-sm font-semibold text-brand-teal-deep"
                            >
                              All Treatments
                            </Link>
                            {treatments.map((t) => (
                              <Link
                                key={t.slug}
                                href={`/treatments/${t.slug}`}
                                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-brand-charcoal hover:bg-[#f4f9fa]"
                              >
                                <DynamicIcon
                                  name={t.icon}
                                  className="h-3.5 w-3.5 text-brand-teal"
                                />
                                <span>{t.title}</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                      isActive(link.href)
                        ? "bg-brand-teal-soft text-brand-teal-deep"
                        : "text-brand-charcoal hover:bg-[#f4f9fa]"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="mt-4 space-y-2.5 border-t border-[#e8f1f3] pt-4">
                <Link
                  href="/book-appointment"
                  className="bg-brand-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book an Appointment</span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${phone}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#d6e6e9] bg-[#f7fbfb] px-4 py-2.5 text-sm font-medium text-brand-charcoal"
                  >
                    <Phone className="h-4 w-4 text-brand-teal" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-[#d6e7c4] bg-brand-green-soft px-4 py-2.5 text-sm font-medium text-brand-green-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
