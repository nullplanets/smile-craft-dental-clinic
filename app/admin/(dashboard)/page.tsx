"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Images,
  Loader2,
  Stethoscope,
  Users,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDateDisplay } from "@/lib/utils";
import type { AppointmentDTO } from "@/types";

interface DashboardData {
  counts: {
    total: number;
    pending: number;
    confirmed: number;
    completed: number;
    cancelled: number;
  };
  contentCounts: {
    treatments: number;
    doctors: number;
    gallery: number;
  };
  recentAppointments: AppointmentDTO[];
  upcomingAppointments: AppointmentDTO[];
  treatmentBreakdown: { treatment: string; count: number }[];
}

const CHART_COLORS = [
  "#0890A0",
  "#68A818",
  "#0E7490",
  "#4D7C0F",
  "#2B9EB3",
  "#84CC16",
];

export default function AdminOverviewPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Failed to load dashboard.");
        return json;
      })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center gap-2 text-sm text-brand-muted">
        <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
        <span>Loading clinic overview...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error || "Unable to load dashboard data."}
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Appointments",
      value: data.counts.total,
      icon: CalendarCheck,
      accent: "bg-brand-teal-soft text-brand-teal-deep",
    },
    {
      label: "Pending Requests",
      value: data.counts.pending,
      icon: Clock,
      accent: "bg-amber-50 text-amber-700",
    },
    {
      label: "Confirmed",
      value: data.counts.confirmed,
      icon: CheckCircle2,
      accent: "bg-cyan-50 text-cyan-800",
    },
    {
      label: "Completed",
      value: data.counts.completed,
      icon: CheckCircle2,
      accent: "bg-brand-green-soft text-brand-green-deep",
    },
    {
      label: "Cancelled",
      value: data.counts.cancelled,
      icon: XCircle,
      accent: "bg-red-50 text-red-700",
    },
  ];

  const statusChartData = [
    { name: "Pending", count: data.counts.pending, fill: "#D97706" },
    { name: "Confirmed", count: data.counts.confirmed, fill: "#0890A0" },
    { name: "Completed", count: data.counts.completed, fill: "#68A818" },
    { name: "Cancelled", count: data.counts.cancelled, fill: "#DC2626" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-brand-muted">
            Live appointment counts and clinic content status from MongoDB.
          </p>
        </div>
        <Link
          href="/admin/appointments"
          className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          <span>Manage Appointments</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[#dfecef] bg-white p-5 shadow-card"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold tabular-nums text-foreground">
                {card.value}
              </p>
              <p className="mt-1 text-xs font-medium text-brand-muted">
                {card.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Content Counters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/admin/treatments"
          className="flex items-center justify-between rounded-2xl border border-[#dfecef] bg-white p-5 hover:border-brand-teal/40 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
              <Stethoscope className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-foreground">
                {data.contentCounts.treatments}
              </p>
              <p className="text-xs text-brand-muted">Active Treatments</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-brand-muted" />
        </Link>
        <Link
          href="/admin/doctors"
          className="flex items-center justify-between rounded-2xl border border-[#dfecef] bg-white p-5 hover:border-brand-teal/40 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-foreground">
                {data.contentCounts.doctors}
              </p>
              <p className="text-xs text-brand-muted">Doctor Profiles</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-brand-muted" />
        </Link>
        <Link
          href="/admin/gallery"
          className="flex items-center justify-between rounded-2xl border border-[#dfecef] bg-white p-5 hover:border-brand-teal/40 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef4f6] text-brand-charcoal">
              <Images className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-foreground">
                {data.contentCounts.gallery}
              </p>
              <p className="text-xs text-brand-muted">Gallery Photographs</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-brand-muted" />
        </Link>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card">
          <h2 className="text-base font-semibold text-foreground">
            Appointments by Status
          </h2>
          <p className="mb-4 text-xs text-brand-muted">
            Distribution of all recorded appointment requests.
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9f1f2" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#526166" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#526166" }} />
                <Tooltip />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {statusChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card">
          <h2 className="text-base font-semibold text-foreground">
            Popular Requested Treatments
          </h2>
          <p className="mb-4 text-xs text-brand-muted">
            Actual requests grouped by treatment category.
          </p>
          {data.treatmentBreakdown.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-sm text-brand-muted">
              No appointment requests yet.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.treatmentBreakdown}
                  layout="vertical"
                  margin={{ left: 10, right: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e9f1f2" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
                  <YAxis
                    type="category"
                    dataKey="treatment"
                    width={130}
                    tick={{ fontSize: 11, fill: "#384044" }}
                  />
                  <Tooltip />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                    {data.treatmentBreakdown.map((entry, idx) => (
                      <Cell
                        key={entry.treatment}
                        fill={CHART_COLORS[idx % CHART_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-[#dfecef] bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-[#edf4f5] px-6 py-4">
            <h2 className="text-base font-semibold text-foreground">
              Recent Appointment Requests
            </h2>
            <Link
              href="/admin/appointments"
              className="text-xs font-semibold text-brand-teal-deep hover:underline"
            >
              View all
            </Link>
          </div>
          {data.recentAppointments.length === 0 ? (
            <p className="p-8 text-center text-sm text-brand-muted">
              No appointment requests submitted yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-[11px] uppercase tracking-[0.08em] text-brand-muted">
                  <tr>
                    <th className="px-5 py-3">Patient</th>
                    <th className="px-4 py-3">Treatment</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef5f6]">
                  {data.recentAppointments.map((apt) => (
                    <tr key={apt._id} className="hover:bg-surface/60">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-foreground">
                          {apt.patientName}
                        </p>
                        <p className="font-mono text-[11px] text-brand-muted">
                          {apt.appointmentId}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-charcoal">
                        {apt.treatment}
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-muted whitespace-nowrap">
                        {formatDateDisplay(apt.appointmentDate)} · {apt.appointmentTime}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={apt.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#dfecef] bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-[#edf4f5] px-6 py-4">
            <h2 className="text-base font-semibold text-foreground">
              Upcoming Appointments
            </h2>
            <Link
              href="/admin/appointments?status=Confirmed"
              className="text-xs font-semibold text-brand-teal-deep hover:underline"
            >
              View confirmed
            </Link>
          </div>
          {data.upcomingAppointments.length === 0 ? (
            <p className="p-8 text-center text-sm text-brand-muted">
              No upcoming pending or confirmed appointments.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-[11px] uppercase tracking-[0.08em] text-brand-muted">
                  <tr>
                    <th className="px-5 py-3">Patient</th>
                    <th className="px-4 py-3">Date &amp; Time</th>
                    <th className="px-4 py-3">Doctor</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef5f6]">
                  {data.upcomingAppointments.map((apt) => (
                    <tr key={apt._id} className="hover:bg-surface/60">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-foreground">
                          {apt.patientName}
                        </p>
                        <p className="text-[11px] text-brand-muted">
                          {apt.phone}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-charcoal whitespace-nowrap">
                        {formatDateDisplay(apt.appointmentDate)} · {apt.appointmentTime}
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-muted">
                        {apt.doctor || "No preference"}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={apt.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
