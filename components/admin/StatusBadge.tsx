import { cn } from "@/lib/utils";
import type { AppointmentStatus } from "@/types";

const STYLES: Record<AppointmentStatus, string> = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Confirmed: "bg-brand-teal-soft text-brand-teal-dark border-[#b9dfe4]",
  Completed: "bg-brand-green-soft text-brand-green-deep border-[#cde5a6]",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
        STYLES[status] || STYLES.Pending
      )}
    >
      {status}
    </span>
  );
}
