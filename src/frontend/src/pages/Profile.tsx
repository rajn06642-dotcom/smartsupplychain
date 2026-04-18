import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import {
  Activity,
  AlertTriangle,
  Bell,
  BellOff,
  Clock,
  Download,
  Globe,
  Key,
  LogIn,
  LogOut,
  MapPin,
  RefreshCw,
  Route,
  Settings,
  Shield,
  ShipWheel,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useProfile } from "../hooks/useProfile";
import type { ActivityLog, UserRole } from "../types";

// ─── Constants ────────────────────────────────────────────────────────────────

type ActionType =
  | "Login"
  | "Route Accepted"
  | "Alert Resolved"
  | "Analytics Export"
  | "Settings Updated"
  | "Shipment Created"
  | "Route Rejected"
  | "Alert Acknowledged"
  | "Report Generated"
  | "Profile Updated"
  | "Security Check"
  | "System Audit";

const ACTION_ICONS: Record<string, { icon: typeof LogIn; color: string }> = {
  Login: { icon: LogIn, color: "text-[#888]" },
  "Route Accepted": { icon: Route, color: "text-[#888]" },
  "Alert Resolved": { icon: AlertTriangle, color: "text-[#888]" },
  "Analytics Export": { icon: Download, color: "text-[#888]" },
  "Settings Updated": { icon: Settings, color: "text-[#888]" },
  "Shipment Created": { icon: ShipWheel, color: "text-[#888]" },
  "Route Rejected": { icon: MapPin, color: "text-[#888]" },
  "Alert Acknowledged": { icon: Bell, color: "text-[#888]" },
  "Report Generated": { icon: Activity, color: "text-[#888]" },
  "Profile Updated": { icon: Shield, color: "text-[#888]" },
  "Security Check": { icon: Key, color: "text-[#888]" },
  "System Audit": { icon: Globe, color: "text-[#888]" },
};

const ROLE_LABEL: Record<UserRole, string> = {
  Admin: "ADMIN",
  Manager: "MANAGER",
  Analyst: "ANALYST",
  Viewer: "VIEWER",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function relativeTime(ts: number): string {
  const mins = Math.round((Date.now() - ts) / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (mins < 1440) return `${Math.round(mins / 60)}h ago`;
  return `${Math.round(mins / 1440)}d ago`;
}

function absoluteTime(ts: number): string {
  return new Date(ts).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ActivityRow({ log, index }: { log: ActivityLog; index: number }) {
  const actionKey = log.action as ActionType;
  const meta = ACTION_ICONS[actionKey] ?? {
    icon: Activity,
    color: "text-[#555]",
  };
  const Icon = meta.icon;

  return (
    <tr
      className="border-b border-[#1a1a1a] hover:bg-[#111] transition-colors duration-150"
      data-ocid={`profile.activity_log.item.${index}`}
    >
      <td className="py-4 px-8 align-top whitespace-nowrap">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[10px] text-[#888]">
            {relativeTime(log.timestamp)}
          </span>
          <span className="font-mono text-[10px] text-[#444]">
            {absoluteTime(log.timestamp)}
          </span>
        </div>
      </td>
      <td className="py-4 pr-4 align-top">
        <div className="flex items-center gap-2">
          <Icon
            className="w-3 h-3 text-[#555] flex-shrink-0"
            aria-hidden="true"
          />
          <span className="text-[11px] text-[#888] uppercase tracking-widest">
            {log.action}
          </span>
        </div>
      </td>
      <td className="py-4 pr-8 align-top">
        <span className="text-sm text-[#555]">{log.details}</span>
      </td>
    </tr>
  );
}

function SettingRow({
  label,
  description,
  checked,
  onChange,
  ocid,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  ocid: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6 py-5 border-b border-[#1a1a1a] last:border-0">
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-widest text-[#888] mb-1">
          {label}
        </p>
        <p className="text-xs text-[#555]">{description}</p>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        data-ocid={ocid}
        className="flex-shrink-0 mt-0.5"
      />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [realtimeAlerts, setRealtimeAlerts] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(false);

  function handleToggle(label: string, value: boolean) {
    toast.custom(
      () => (
        <div className="border border-[#333] bg-[#111] px-4 py-3 flex items-center gap-3 text-sm text-white min-w-[240px]">
          <Zap className="w-4 h-4 text-[#e8e8e8] flex-shrink-0" />
          <span>
            <span className="font-bold">{label}</span>{" "}
            {value ? "enabled" : "disabled"}
          </span>
        </div>
      ),
      { duration: 3000 },
    );
  }

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center min-h-[60vh]"
        data-ocid="profile.loading_state"
      >
        <span className="text-[11px] uppercase tracking-widest text-[#555]">
          LOADING PROFILE
        </span>
      </div>
    );
  }
  if (!profile) return null;

  const joinDate = new Date(profile.joinDate).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const lastLogin = new Date(profile.lastLogin).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const initials = getInitials(profile.name);

  return (
    <div
      className="max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-24"
      data-ocid="profile.page"
    >
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3">
          05 — PROFILE
        </p>
        <h1 className="text-5xl font-bold tracking-[-0.02em] uppercase text-white leading-none">
          OPERATOR
          <br className="hidden sm:block" /> PROFILE
        </h1>
      </motion.div>

      {/* ── User card (full-width horizontal) ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="border border-[#1a1a1a] bg-[#111] mb-10 flex flex-col sm:flex-row sm:items-center gap-6 px-8 py-8"
        data-ocid="profile.identity_card"
      >
        {/* Avatar */}
        <div className="w-14 h-14 border border-[#333] flex items-center justify-center flex-shrink-0">
          <span className="font-bold text-xl text-white">{initials}</span>
        </div>

        {/* Identity */}
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold text-white tracking-[-0.02em] leading-none mb-2">
            {profile.name}
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-[#333] text-[#888] text-[11px] uppercase tracking-widest px-2 py-0.5">
              {ROLE_LABEL[profile.role]}
            </span>
            <span className="text-[11px] text-[#555]">{profile.email}</span>
            <span className="text-[11px] text-[#555]">·</span>
            <span className="text-[11px] text-[#555]">Joined {joinDate}</span>
          </div>
        </div>

        {/* Session badge */}
        <div className="flex items-center gap-2 sm:ml-auto flex-shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e8e8e8] animate-pulse" />
          <span className="font-mono text-[11px] text-[#888] uppercase tracking-widest">
            ACTIVE SESSION
          </span>
        </div>
      </motion.div>

      {/* ── Stats row ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="border border-[#1a1a1a] mb-10 flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[#1a1a1a]"
        data-ocid="profile.stats_row"
      >
        {[
          { label: "TOTAL SESSIONS", value: 312, icon: RefreshCw },
          { label: "ALERTS REVIEWED", value: 1847, icon: BellOff },
          { label: "ROUTES OPTIMIZED", value: 94, icon: Route },
        ].map((s) => (
          <div
            key={s.label}
            className="flex-1 bg-[#111] px-8 py-6"
            data-ocid={`profile.stat_chip.${s.label.toLowerCase().replace(/\s+/g, "_")}`}
          >
            <p className="text-[11px] uppercase tracking-widest text-[#555] mb-2">
              {s.label}
            </p>
            <p className="text-4xl font-bold text-white tracking-[-0.02em]">
              {s.value.toLocaleString()}
            </p>
          </div>
        ))}
      </motion.div>

      {/* ── Settings + Security row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#1a1a1a] mb-10">
        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="bg-[#0f0f0f] p-8"
          data-ocid="profile.settings_panel"
        >
          <p className="text-[11px] uppercase tracking-widest text-[#555] mb-6">
            SYSTEM PREFERENCES
          </p>
          <SettingRow
            label="Email Notifications"
            description="Receive disruption and shipment updates via email"
            checked={emailNotifs}
            onChange={(v) => {
              setEmailNotifs(v);
              handleToggle("Email Notifications", v);
            }}
            ocid="profile.toggle.email_notifications"
          />
          <SettingRow
            label="Real-Time Alerts"
            description="Show live alert banners for Critical and High severity events"
            checked={realtimeAlerts}
            onChange={(v) => {
              setRealtimeAlerts(v);
              handleToggle("Real-Time Alerts", v);
            }}
            ocid="profile.toggle.realtime_alerts"
          />
          <SettingRow
            label="Auto-Refresh Dashboard"
            description="Automatically refresh shipment data every 30 seconds"
            checked={autoRefresh}
            onChange={(v) => {
              setAutoRefresh(v);
              handleToggle("Auto-Refresh", v);
            }}
            ocid="profile.toggle.auto_refresh"
          />
        </motion.div>

        {/* Security & Identity */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="bg-[#0f0f0f] p-8"
          data-ocid="profile.security_panel"
        >
          <p className="text-[11px] uppercase tracking-widest text-[#555] mb-6">
            SECURITY & ACCESS
          </p>
          <div className="space-y-0">
            {[
              { label: "OPERATOR ID", value: profile.id, icon: Key },
              {
                label: "AUTH METHOD",
                value: "Internet Identity",
                icon: Shield,
              },
              { label: "LAST LOGIN", value: lastLogin, icon: LogIn },
              { label: "REGION", value: "Singapore — SGP", icon: Globe },
              { label: "MEMBER SINCE", value: joinDate, icon: Clock },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-4 py-3.5 border-b border-[#1a1a1a] last:border-0"
              >
                <row.icon className="w-3.5 h-3.5 text-[#555] flex-shrink-0" />
                <p className="text-[11px] uppercase tracking-widest text-[#555] w-32 flex-shrink-0">
                  {row.label}
                </p>
                <p className="font-mono text-[11px] text-[#888] truncate">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Session action buttons ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="flex flex-wrap gap-3 mb-16"
      >
        <button
          type="button"
          onClick={() => {
            const logs = profile.activityLog;
            const csv = [
              "Timestamp,Action,Details",
              ...logs.map(
                (l) => `${absoluteTime(l.timestamp)},${l.action},${l.details}`,
              ),
            ].join("\n");
            const blob = new Blob([csv], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "activity-log.csv";
            a.click();
            URL.revokeObjectURL(url);
          }}
          data-ocid="profile.export_data_button"
          className="flex items-center gap-2 border border-[#333] text-[#888] text-[11px] uppercase tracking-widest px-5 py-3 hover:border-white hover:text-white transition-colors duration-200"
        >
          <Download className="w-3.5 h-3.5" />
          EXPORT ACTIVITY LOG
        </button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 border border-[#333] text-[#555] text-[11px] uppercase tracking-widest px-5 py-3 hover:border-red-600 hover:text-red-500 transition-colors duration-200"
              data-ocid="profile.logout.open_modal_button"
            >
              <LogOut className="w-3.5 h-3.5" />
              TERMINATE SESSION
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent
            className="bg-[#111] border border-[#1a1a1a] rounded-none shadow-none"
            data-ocid="profile.logout.dialog"
          >
            <AlertDialogHeader>
              <AlertDialogTitle className="text-white font-bold tracking-[-0.02em]">
                Terminate Session?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[#555] text-sm">
                You will be logged out of all active operator sessions. Unsaved
                changes will be lost.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                className="border border-[#333] text-[#888] bg-transparent hover:bg-transparent hover:border-white hover:text-white rounded-none font-mono text-[11px] uppercase tracking-widest"
                data-ocid="profile.logout.cancel_button"
              >
                CANCEL
              </AlertDialogCancel>
              <AlertDialogAction
                className="border border-red-600 bg-transparent text-red-500 hover:bg-red-600 hover:text-white rounded-none font-mono text-[11px] uppercase tracking-widest"
                data-ocid="profile.logout.confirm_button"
                onClick={() =>
                  toast.error("Session terminated", {
                    description: "You have been logged out.",
                  })
                }
              >
                TERMINATE
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </motion.div>

      {/* ── Activity Log ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="border border-[#1a1a1a]"
        data-ocid="profile.activity_log"
      >
        <div className="px-8 py-6 border-b border-[#1a1a1a] flex items-center justify-between bg-[#111]">
          <p className="text-[11px] uppercase tracking-widest text-[#555]">
            ACTIVITY LOG — {profile.activityLog.length} RECENT EVENTS
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8e8e8] animate-pulse" />
            <span className="font-mono text-[10px] text-[#555] uppercase tracking-widest">
              LIVE
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="max-h-[520px] overflow-y-auto">
            <table className="w-full">
              <thead className="sticky top-0 z-10 bg-[#0f0f0f]">
                <tr className="border-b border-[#1a1a1a]">
                  <th className="text-left py-3 px-8 text-[10px] uppercase tracking-widest text-[#444] whitespace-nowrap w-40 font-normal">
                    TIMESTAMP
                  </th>
                  <th className="text-left py-3 pr-4 text-[10px] uppercase tracking-widest text-[#444] whitespace-nowrap w-44 font-normal">
                    ACTION
                  </th>
                  <th className="text-left py-3 pr-8 text-[10px] uppercase tracking-widest text-[#444] font-normal">
                    DETAILS
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {profile.activityLog.length === 0 ? (
                    <tr>
                      <td colSpan={3}>
                        <div
                          className="text-center py-16"
                          data-ocid="profile.activity_log.empty_state"
                        >
                          <p className="text-[11px] uppercase tracking-widest text-[#444]">
                            NO ACTIVITY RECORDED
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    profile.activityLog.map((log, i) => (
                      <ActivityRow
                        key={`${log.timestamp}-${log.action}`}
                        log={log}
                        index={i + 1}
                      />
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
