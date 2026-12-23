"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Eye,
  Loader2,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { buildWhatsAppUrl, formatDateDisplay } from "@/lib/utils";
import type {
  AppointmentDTO,
  AppointmentStatus,
  DoctorDTO,
  TreatmentDTO,
} from "@/types";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<AppointmentDTO[]>([]);
  const [treatments, setTreatments] = useState<TreatmentDTO[]>([]);
  const [doctors, setDoctors] = useState<DoctorDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [treatmentFilter, setTreatmentFilter] = useState("All");
  const [doctorFilter, setDoctorFilter] = useState("All");

  // Modal state
  const [selected, setSelected] = useState<AppointmentDTO | null>(null);
  const [editStatus, setEditStatus] = useState<AppointmentStatus>("Pending");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editDoctor, setEditDoctor] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyWhatsApp, setNotifyWhatsApp] = useState(false);
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (dateFilter) params.set("date", dateFilter);
    if (treatmentFilter !== "All") params.set("treatment", treatmentFilter);
    if (doctorFilter !== "All") params.set("doctor", doctorFilter);

    try {
      const res = await fetch(`/api/admin/appointments?${params.toString()}`);
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Failed to load appointments.");
      setAppointments(json.appointments || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load.");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, dateFilter, treatmentFilter, doctorFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchAppointments, 180);
    return () => clearTimeout(timer);
  }, [fetchAppointments]);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/treatments").then((r) => r.json()).catch(() => ({})),
      fetch("/api/admin/doctors").then((r) => r.json()).catch(() => ({})),
    ]).then(([tRes, dRes]) => {
      if (Array.isArray(tRes.treatments)) setTreatments(tRes.treatments);
      if (Array.isArray(dRes.doctors)) setDoctors(dRes.doctors);
    });
  }, []);

  const openModal = (apt: AppointmentDTO) => {
    setSelected(apt);
    setEditStatus(apt.status);
    setEditDate(apt.appointmentDate);
    setEditTime(apt.appointmentTime);
    setEditDoctor(apt.doctor || "");
    setEditNotes(apt.notes || "");
    setNotifyEmail(Boolean(apt.email));
    setNotifyWhatsApp(false);
    setModalError(null);
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    setModalError(null);
    try {
      const res = await fetch(`/api/admin/appointments/${selected._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          appointmentDate: editDate,
          appointmentTime: editTime,
          doctor: editDoctor,
          notes: editNotes,
          notifyPatient: notifyEmail,
          notifyWhatsApp,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setModalError(data.error || "Failed to update appointment.");
        return;
      }
      setSelected(null);
      showToast("Appointment updated successfully.");
      fetchAppointments();
    } catch {
      setModalError("Network error while updating appointment.");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (apt: AppointmentDTO, status: AppointmentStatus) => {
    try {
      const res = await fetch(`/api/admin/appointments/${apt._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to update status.");
        return;
      }
      showToast(`${apt.appointmentId} marked as ${status}.`);
      fetchAppointments();
    } catch {
      setError("Network error while updating status.");
    }
  };

  const handleDelete = async (apt: AppointmentDTO) => {
    if (!confirm(`Delete appointment ${apt.appointmentId} for ${apt.patientName}?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/appointments/${apt._id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d.error || "Failed to delete.");
        return;
      }
      if (selected?._id === apt._id) setSelected(null);
      showToast(`Deleted ${apt.appointmentId}.`);
      fetchAppointments();
    } catch {
      setError("Network error while deleting appointment.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
            Appointments
          </h1>
          <p className="mt-1 text-sm text-brand-muted">
            Review, confirm, reschedule, complete, or cancel patient requests.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchAppointments}
          className="inline-flex items-center gap-2 rounded-full border border-[#d2e5e8] bg-white px-4 py-2 text-xs font-semibold text-brand-teal-deep hover:bg-brand-teal-soft"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-[#cde5a6] bg-brand-green-soft px-4 py-3 text-xs font-semibold text-brand-green-deep">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#dfecef] bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, ID..."
            className="w-full rounded-xl border border-[#d8e6e9] bg-surface/60 py-2.5 pl-9 pr-3 text-xs focus:border-brand-teal focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-[#d8e6e9] bg-surface/60 px-3 py-2.5 text-xs focus:border-brand-teal focus:bg-white focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="rounded-xl border border-[#d8e6e9] bg-surface/60 px-3 py-2.5 text-xs focus:border-brand-teal focus:bg-white focus:outline-none"
        />

        <select
          value={treatmentFilter}
          onChange={(e) => setTreatmentFilter(e.target.value)}
          className="rounded-xl border border-[#d8e6e9] bg-surface/60 px-3 py-2.5 text-xs focus:border-brand-teal focus:bg-white focus:outline-none"
        >
          <option value="All">All Treatments</option>
          {treatments.map((t) => (
            <option key={t._id} value={t.title}>
              {t.title}
            </option>
          ))}
        </select>

        <select
          value={doctorFilter}
          onChange={(e) => setDoctorFilter(e.target.value)}
          className="rounded-xl border border-[#d8e6e9] bg-surface/60 px-3 py-2.5 text-xs focus:border-brand-teal focus:bg-white focus:outline-none"
        >
          <option value="All">All Doctors</option>
          <option value="No preference">No preference</option>
          {doctors.map((d) => (
            <option key={d._id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#dfecef] bg-white shadow-card">
        {loading ? (
          <div className="flex h-48 items-center justify-center gap-2 text-sm text-brand-muted">
            <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
            <span>Loading appointments...</span>
          </div>
        ) : appointments.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar className="mx-auto h-8 w-8 text-[#9eb4b8]" />
            <p className="mt-3 text-sm font-medium text-brand-charcoal">
              No appointments match your current filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-surface text-[11px] uppercase tracking-[0.08em] text-brand-muted">
                <tr>
                  <th className="px-5 py-3.5">Ref ID / Patient</th>
                  <th className="px-4 py-3.5">Contact</th>
                  <th className="px-4 py-3.5">Treatment</th>
                  <th className="px-4 py-3.5">Doctor</th>
                  <th className="px-4 py-3.5">Date &amp; Time</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef5f6]">
                {appointments.map((apt) => (
                  <tr key={apt._id} className="hover:bg-surface/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-foreground">
                        {apt.patientName}
                      </p>
                      <p className="font-mono text-[11px] text-brand-teal-deep">
                        {apt.appointmentId}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-medium text-brand-charcoal">{apt.phone}</p>
                      {apt.email && (
                        <p className="text-brand-muted truncate max-w-[170px]">
                          {apt.email}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-brand-charcoal">
                      {apt.treatment}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-brand-muted">
                      {apt.doctor || "No preference"}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-brand-charcoal whitespace-nowrap">
                      <p className="font-medium">{formatDateDisplay(apt.appointmentDate)}</p>
                      <p className="text-brand-muted">{apt.appointmentTime}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={apt.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {apt.status === "Pending" && (
                          <button
                            type="button"
                            onClick={() => handleQuickStatus(apt, "Confirmed")}
                            className="rounded-lg bg-brand-teal-soft px-2.5 py-1.5 text-[11px] font-bold text-brand-teal-dark hover:bg-brand-teal hover:text-white transition-colors"
                          >
                            Confirm
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openModal(apt)}
                          aria-label="View and manage appointment"
                          className="rounded-lg border border-[#d6e5e8] bg-white p-1.5 text-brand-charcoal hover:bg-brand-teal-soft"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(apt)}
                          aria-label="Delete appointment"
                          className="rounded-lg border border-red-200 bg-red-50/70 p-1.5 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Manage / Reschedule Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f23]/55 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[24px] border border-[#dcebed] bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#eaf2f3] pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-brand-teal-deep">
                  {selected.appointmentId}
                </p>
                <h2 className="mt-0.5 text-2xl font-bold tracking-[-0.02em] text-foreground">
                  {selected.patientName}
                </h2>
                <p className="text-xs text-brand-muted">
                  {selected.phone}
                  {selected.email ? ` · ${selected.email}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcebed]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalError && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {modalError}
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-surface p-3.5 text-xs space-y-1">
                <p>
                  <strong className="text-brand-charcoal">Treatment:</strong>{" "}
                  {selected.treatment}
                </p>
                {selected.message && (
                  <p>
                    <strong className="text-brand-charcoal">Patient Note:</strong>{" "}
                    {selected.message}
                  </p>
                )}
                <p className="text-[11px] text-brand-muted pt-1">
                  Notifications sent on submit — Clinic Email:{" "}
                  {selected.notifications?.clinicEmailSent ? "Yes" : "No"} ·
                  Patient Email:{" "}
                  {selected.notifications?.patientEmailSent ? "Yes" : "No"} ·
                  WhatsApp:{" "}
                  {selected.notifications?.clinicWhatsAppSent ? "Yes" : "No"}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as AppointmentStatus)}
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm focus:border-brand-teal focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
                    Assigned Doctor
                  </label>
                  <select
                    value={editDoctor}
                    onChange={(e) => setEditDoctor(e.target.value)}
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm focus:border-brand-teal focus:outline-none"
                  >
                    <option value="">No preference</option>
                    {doctors.map((d) => (
                      <option key={d._id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
                    Date (Reschedule)
                  </label>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm focus:border-brand-teal focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
                    Time Slot
                  </label>
                  <input
                    type="text"
                    value={editTime}
                    onChange={(e) => setEditTime(e.target.value)}
                    placeholder="e.g. 10:30 AM"
                    className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm focus:border-brand-teal focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
                  Internal Clinic Notes
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm focus:border-brand-teal focus:outline-none"
                  placeholder="Optional internal note for staff..."
                />
              </div>

              <div className="space-y-2 rounded-xl border border-[#e3eef0] bg-surface/60 p-3.5 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyEmail}
                    disabled={!selected.email}
                    onChange={(e) => setNotifyEmail(e.target.checked)}
                    className="rounded border-brand-teal accent-brand-teal"
                  />
                  <Mail className="h-3.5 w-3.5 text-brand-teal" />
                  <span>
                    Send status update email to patient
                    {!selected.email && " (no email provided)"}
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyWhatsApp}
                    onChange={(e) => setNotifyWhatsApp(e.target.checked)}
                    className="rounded border-brand-teal accent-brand-green"
                  />
                  <MessageCircle className="h-3.5 w-3.5 text-brand-green-deep" />
                  <span>
                    Send WhatsApp Cloud API update to patient (if configured)
                  </span>
                </label>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eaf2f3] pt-4">
              <a
                href={buildWhatsAppUrl(
                  selected.phone,
                  `Hello ${selected.patientName}, regarding your appointment request ${selected.appointmentId} at Smile Craft Dental Clinic (${formatDateDisplay(editDate)} at ${editTime}) — Status: ${editStatus}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#cde5a6] bg-brand-green-soft px-4 py-2 text-xs font-semibold text-brand-green-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Direct WhatsApp</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-[#d6e5e8] px-4 py-2 text-xs font-semibold text-brand-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="bg-brand-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
