"use client";

import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function MobileActionBar({
  phone,
  whatsappNumber,
}: {
  phone: string;
  whatsappNumber: string;
}) {
  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to book an appointment."
  );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dce9ec] bg-white/95 backdrop-blur-md px-3 py-2.5 shadow-[0_-8px_24px_-12px_rgba(8,82,92,0.16)] lg:hidden"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${phone}`}
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#f3f9fa] py-2 text-[11px] font-semibold text-brand-teal-dark active:scale-[0.98] transition-transform"
        >
          <Phone className="h-4 w-4 text-brand-teal" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-brand-green-soft py-2 text-[11px] font-semibold text-brand-green-deep active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="h-4 w-4 text-brand-green-deep" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book-appointment"
          className="bg-brand-gradient flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold text-white shadow-sm active:scale-[0.98] transition-transform"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book Visit</span>
        </Link>
      </div>
    </div>
  );
}
