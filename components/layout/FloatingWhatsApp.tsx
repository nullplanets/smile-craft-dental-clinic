"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const url = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to enquire about dental treatments and appointments."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Smile Craft Dental Clinic"
      className="fixed bottom-6 right-6 z-40 hidden lg:inline-flex items-center gap-2 rounded-full bg-[#25A55F] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(37,165,95,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#1e9151]"
    >
      <MessageCircle className="h-5 w-5" />
      <span>WhatsApp</span>
    </a>
  );
}
