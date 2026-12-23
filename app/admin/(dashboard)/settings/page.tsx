"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  Save,
  Server,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { WebsiteSettingsDTO } from "@/types";

interface IntegrationsStatus {
  mongodb: boolean;
  cloudinary: boolean;
  smtp: boolean;
  whatsapp: boolean;
  clinicEmailConfigured: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<WebsiteSettingsDTO | null>(null);
  const [integrations, setIntegrations] = useState<IntegrationsStatus | null>(null);
  const [weekdayText, setWeekdayText] = useState("");
  const [sundayText, setSundayText] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Password change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwLoading, setPwLoading] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    fetch("/api/admin/settings")
      .then(async (r) => {
        const json = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(json.error || "Failed to load settings.");
        return json;
      })
      .then((data) => {
        setSettings(data.settings);
        setIntegrations(data.integrations);
        setWeekdayText(
          (data.settings?.appointmentSlots?.weekday || []).join(", ")
        );
        setSundayText(
          (data.settings?.appointmentSlots?.sunday || []).join(", ")
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSaveSlotsAndPrefs = async () => {
    if (!settings) return;
    setSaving(true);
    setError(null);
    setToast(null);
    const parseSlots = (raw: string) =>
      raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointmentSlots: {
            ...settings.appointmentSlots,
            weekday: parseSlots(weekdayText),
            sunday: parseSlots(sundayText),
          },
          notifications: settings.notifications,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Failed to save settings.");
      setSettings(json.settings);
      setToast("Time slots and notification preferences updated.");
      setTimeout(() => setToast(null), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwLoading(true);
    setPwMsg(null);
    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPwMsg({ type: "err", text: json.error || "Password update failed." });
        return;
      }
      setPwMsg({ type: "ok", text: "Password updated successfully." });
      setCurrentPassword("");
      setNewPassword("");
    } catch {
      setPwMsg({ type: "err", text: "Network error." });
    } finally {
      setPwLoading(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="flex h-64 items-center justify-center gap-2 text-sm text-brand-muted">
        <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
        <span>Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
          Admin Settings
        </h1>
        <p className="mt-1 text-sm text-brand-muted">
          Manage appointment time slots, notification preferences, account
          password, and server integration health.
        </p>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-[#cde5a6] bg-brand-green-soft px-4 py-3 text-xs font-semibold text-brand-green-deep">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      {/* Integration Status (non-secret read-only) */}
      {integrations && (
        <div className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Server className="h-4 w-4 text-brand-teal" />
            <h2 className="text-base font-semibold text-foreground">
              Server Environment Integrations
            </h2>
          </div>
          <p className="mb-4 text-xs text-brand-muted">
            API keys, SMTP credentials, and WhatsApp Cloud API tokens are stored
            securely in server-side environment variables and are never exposed
            to the browser or database.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "MongoDB Database", ok: integrations.mongodb },
              { label: "Cloudinary Uploads", ok: integrations.cloudinary },
              { label: "SMTP Email (Nodemailer)", ok: integrations.smtp },
              { label: "WhatsApp Cloud API", ok: integrations.whatsapp },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold ${
                  item.ok
                    ? "border-[#cde5a6] bg-brand-green-soft/70 text-brand-green-deep"
                    : "border-amber-200 bg-amber-50/70 text-amber-800"
                }`}
              >
                <span>{item.label}</span>
                {item.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Slots & Notifications */}
      <div className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card space-y-5">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-brand-teal" />
          <h2 className="text-base font-semibold text-foreground">
            Appointment Time Slots &amp; Notifications
          </h2>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
            Monday – Saturday Slots (9:30 AM – 7:00 PM)
          </label>
          <textarea
            rows={2}
            value={weekdayText}
            onChange={(e) => setWeekdayText(e.target.value)}
            className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 font-mono text-xs"
          />
          <p className="mt-1 text-[11px] text-brand-muted">
            Separate each slot with a comma (e.g. 09:30 AM, 10:00 AM, 10:30 AM).
          </p>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
            Sunday Slots (10:00 AM – 2:00 PM)
          </label>
          <textarea
            rows={2}
            value={sundayText}
            onChange={(e) => setSundayText(e.target.value)}
            className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 font-mono text-xs"
          />
        </div>

        <div className="border-t border-[#eaf2f3] pt-4 space-y-2.5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-brand-charcoal">
            <Bell className="h-3.5 w-3.5 text-brand-teal" />
            <span>Notification Preferences</span>
          </p>
          <label className="flex items-center gap-2.5 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.clinicEmailNotifications}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  notifications: {
                    ...settings.notifications,
                    clinicEmailNotifications: e.target.checked,
                  },
                })
              }
              className="accent-brand-teal"
            />
            <span>Email clinic on new appointment request</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.patientEmailNotifications}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  notifications: {
                    ...settings.notifications,
                    patientEmailNotifications: e.target.checked,
                  },
                })
              }
              className="accent-brand-teal"
            />
            <span>Send acknowledgement email to patient (when email provided)</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.whatsappNotifications}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  notifications: {
                    ...settings.notifications,
                    whatsappNotifications: e.target.checked,
                  },
                })
              }
              className="accent-brand-green"
            />
            <span>Send WhatsApp Cloud API alert to clinic on new request</span>
          </label>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleSaveSlotsAndPrefs}
          className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>Save Slots &amp; Preferences</span>
        </button>
      </div>

      {/* Password Change */}
      <form
        onSubmit={handlePasswordChange}
        className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card space-y-4 max-w-xl"
      >
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-brand-teal" />
          <h2 className="text-base font-semibold text-foreground">
            Change Admin Password
          </h2>
        </div>

        {pwMsg && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
              pwMsg.type === "ok"
                ? "border-[#cde5a6] bg-brand-green-soft text-brand-green-deep"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {pwMsg.text}
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
            New Password (min 8 characters)
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={pwLoading}
          className="inline-flex items-center gap-2 rounded-full border border-brand-teal bg-brand-teal-soft px-5 py-2.5 text-xs font-bold text-brand-teal-dark hover:bg-brand-teal hover:text-white transition-colors disabled:opacity-60"
        >
          {pwLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5" />
          )}
          <span>Update Password</span>
        </button>
      </form>
    </div>
  );
}
