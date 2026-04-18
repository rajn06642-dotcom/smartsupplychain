import { useNavigate } from "@tanstack/react-router";
import {
  Anchor,
  Car,
  CheckCircle,
  CloudLightning,
  Shield,
  Users,
  Wrench,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAlerts } from "../hooks/useAlerts";
import type { Alert, AlertSeverity, AlertType } from "../types";

// ── Alert type icons ─────────────────────────────────────────────────────────

const TYPE_ICONS: Record<AlertType, React.ElementType> = {
  Weather: CloudLightning,
  PortDelay: Anchor,
  Traffic: Car,
  EquipmentFailure: Wrench,
  CustomsHold: Shield,
  StrikeAction: Users,
};

const TYPE_LABELS: Record<AlertType, string> = {
  Weather: "WEATHER",
  PortDelay: "PORT DELAY",
  Traffic: "TRAFFIC",
  EquipmentFailure: "EQUIPMENT FAILURE",
  CustomsHold: "CUSTOMS HOLD",
  StrikeAction: "STRIKE ACTION",
};

// ── Severity config ──────────────────────────────────────────────────────────

const SEVERITY_BORDER: Record<AlertSeverity, string> = {
  Critical: "border-l-red-600",
  High: "#666",
  Medium: "#444",
  Low: "#333",
};

const SEVERITY_BORDER_COLOR: Record<AlertSeverity, string> = {
  Critical: "",
  High: "border-l-[#666]",
  Medium: "border-l-[#444]",
  Low: "border-l-[#333]",
};

// ── Filter tabs ──────────────────────────────────────────────────────────────

type FilterTab = "ALL" | AlertSeverity;

// ── Time helpers ────────────────────────────────────────────────────────────

function relativeTime(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function absoluteTime(ts: number): string {
  return new Date(ts).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ── Alert Row ────────────────────────────────────────────────────────────────

function AlertRow({
  alert,
  index,
  isNew,
}: {
  alert: Alert;
  index: number;
  isNew: boolean;
}) {
  const navigate = useNavigate();
  const Icon = TYPE_ICONS[alert.alertType] as React.FC<
    React.SVGProps<SVGSVGElement>
  >;
  const isCritical = alert.severity === "Critical";
  const borderClass = isCritical
    ? SEVERITY_BORDER.Critical
    : SEVERITY_BORDER_COLOR[alert.severity];

  return (
    <motion.div
      layout
      initial={isNew ? { opacity: 0, x: 24 } : { opacity: 0 }}
      animate={{ opacity: alert.resolved ? 0.45 : 1, x: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3 }}
      data-ocid={`alerts.item.${index}`}
      className={[
        "relative border-l-2 border-b border-b-[#111] bg-[#0d0d0d] px-6 py-5 flex items-start gap-5 transition-colors duration-200 hover:bg-[#111]",
        borderClass,
      ].join(" ")}
    >
      {/* New flash */}
      {isNew && (
        <motion.div
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-white pointer-events-none"
        />
      )}

      {/* Icon */}
      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 border border-[#222] bg-[#111]">
        <Icon className="w-4 h-4 text-[#555]" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-3 mb-1.5">
          {/* Severity label */}
          <span
            className={[
              "text-[9px] uppercase tracking-widest",
              isCritical ? "text-red-500" : "text-[#555]",
            ].join(" ")}
          >
            {alert.severity.toUpperCase()}
          </span>
          <span className="text-[11px] text-[#888] uppercase tracking-widest">
            {TYPE_LABELS[alert.alertType]}
          </span>
          <span className="font-mono text-[10px] text-[#444] ml-auto">
            {alert.id}
          </span>
        </div>

        <p className="text-white text-sm leading-snug mb-2">
          {alert.description}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-[10px] text-[#444]">
            {alert.location.toUpperCase()}
          </span>
          <span className="font-mono text-[10px] text-[#444]">
            {relativeTime(alert.timestamp)} · {absoluteTime(alert.timestamp)}
          </span>
          <button
            type="button"
            onClick={() =>
              navigate({
                to: "/routes",
                search: { shipmentId: alert.shipmentId } as Record<
                  string,
                  string
                >,
              })
            }
            data-ocid={`alerts.shipment_link.${index}`}
            className="font-mono text-[10px] text-[#555] hover:text-white transition-colors duration-150 tracking-widest"
          >
            SHP: {alert.shipmentId} →
          </button>
        </div>
      </div>

      {/* Status */}
      <div className="flex-shrink-0 flex items-center gap-1.5">
        {alert.resolved ? (
          <div
            className="flex items-center gap-1.5"
            data-ocid={`alerts.resolved_badge.${index}`}
          >
            <CheckCircle className="w-3 h-3 text-[#555]" aria-hidden="true" />
            <span className="font-mono text-[9px] text-[#555] uppercase tracking-widest">
              RESOLVED
            </span>
          </div>
        ) : (
          <div
            className="flex items-center gap-1.5"
            data-ocid={`alerts.active_badge.${index}`}
          >
            <span
              className={[
                "w-1.5 h-1.5 rounded-full",
                isCritical ? "bg-red-500 animate-pulse" : "bg-[#555]",
              ].join(" ")}
            />
            <span
              className={[
                "font-mono text-[9px] uppercase tracking-widest",
                isCritical ? "text-red-500" : "text-[#555]",
              ].join(" ")}
            >
              ACTIVE
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function AlertsPage() {
  const { data: alerts = [], isLoading, dataUpdatedAt } = useAlerts();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("ALL");
  const [showResolved, setShowResolved] = useState(true);
  const prevIdsRef = useRef<Set<string>>(new Set());
  const [newIds, setNewIds] = useState<Set<string>>(new Set());

  // Track newly arrived alert IDs
  useEffect(() => {
    const incoming = new Set(alerts.map((a) => a.id));
    const fresh = new Set<string>();
    for (const id of incoming) {
      if (!prevIdsRef.current.has(id) && prevIdsRef.current.size > 0) {
        fresh.add(id);
      }
    }
    if (fresh.size > 0) {
      setNewIds(fresh);
      const t = setTimeout(() => setNewIds(new Set()), 3000);
      return () => clearTimeout(t);
    }
    prevIdsRef.current = incoming;
  }, [alerts]);

  const countBy = (sev: AlertSeverity) =>
    alerts.filter((a) => a.severity === sev).length;
  const criticalCount = alerts.filter(
    (a) => a.severity === "Critical" && !a.resolved,
  ).length;
  const activeCount = alerts.filter((a) => !a.resolved).length;

  const filtered = alerts.filter((a) => {
    const matchesSeverity =
      activeFilter === "ALL" || a.severity === activeFilter;
    const matchesResolved = showResolved || !a.resolved;
    return matchesSeverity && matchesResolved;
  });

  const TABS: { id: FilterTab; label: string; count: number }[] = [
    { id: "ALL", label: "ALL", count: alerts.length },
    { id: "Critical", label: "CRITICAL", count: countBy("Critical") },
    { id: "High", label: "HIGH", count: countBy("High") },
    { id: "Medium", label: "MEDIUM", count: countBy("Medium") },
    { id: "Low", label: "LOW", count: countBy("Low") },
  ];

  return (
    <div
      className="max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-24"
      data-ocid="alerts.page"
    >
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3">
          03 — ALERTS
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <h1 className="text-5xl font-bold tracking-[-0.02em] uppercase text-white leading-none">
            DISRUPTION
            <br className="hidden sm:block" /> ALERTS
          </h1>

          {/* Live indicator */}
          <div
            className="flex items-center gap-4"
            data-ocid="alerts.live_feed_indicator"
          >
            {criticalCount > 0 && (
              <span className="font-mono text-[11px] text-red-500 uppercase tracking-widest">
                {criticalCount} CRITICAL ACTIVE
              </span>
            )}
            <div className="flex items-center gap-2">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e8e8e8] opacity-50" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-[#e8e8e8]" />
              </span>
              <span className="font-mono text-[11px] text-[#888] uppercase tracking-widest">
                LIVE
              </span>
              <span className="font-mono text-[10px] text-[#444]">↻ 5S</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Status bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="border border-[#1a1a1a] bg-[#111] mb-10 flex flex-wrap divide-x divide-[#1a1a1a]"
        data-ocid="alerts.status_bar"
      >
        {[
          { label: "TOTAL", value: alerts.length, color: "text-white" },
          { label: "ACTIVE", value: activeCount, color: "text-red-500" },
          { label: "CRITICAL", value: criticalCount, color: "text-red-600" },
          {
            label: "RESOLVED",
            value: alerts.length - activeCount,
            color: "text-[#888]",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-3 px-6 py-4 flex-1"
          >
            <span className="text-[11px] uppercase tracking-widest text-[#555]">
              {s.label}
            </span>
            <span
              className={`font-bold text-2xl tracking-[-0.02em] ${s.color}`}
            >
              {s.value}
            </span>
          </div>
        ))}
        <div className="px-6 py-4 flex items-center ml-auto">
          <span className="font-mono text-[10px] text-[#444]">
            UPDATED {new Date(dataUpdatedAt).toLocaleTimeString("en-GB")}
          </span>
        </div>
      </motion.div>

      {/* ── Filter Tabs ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="flex items-center gap-2 flex-wrap mb-8"
        data-ocid="alerts.filter_tabs"
      >
        {TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              data-ocid={`alerts.filter.${tab.id.toLowerCase()}`}
              className={[
                "flex items-center gap-2 border text-[11px] uppercase tracking-widest px-4 py-2 transition-colors duration-200",
                isActive
                  ? "border-white text-white"
                  : "border-[#333] text-[#888] hover:border-white hover:text-white",
              ].join(" ")}
            >
              {tab.label}
              <span
                className={[
                  "font-mono text-[10px]",
                  isActive ? "text-white" : "text-[#555]",
                ].join(" ")}
              >
                {tab.count}
              </span>
            </button>
          );
        })}

        {/* Resolved toggle */}
        <button
          type="button"
          onClick={() => setShowResolved((v) => !v)}
          data-ocid="alerts.toggle.resolved"
          className={[
            "ml-auto flex items-center gap-2 border text-[11px] uppercase tracking-widest px-4 py-2 transition-colors duration-200",
            showResolved
              ? "border-[#e8e8e8] text-[#e8e8e8]"
              : "border-[#333] text-[#555] hover:border-white hover:text-white",
          ].join(" ")}
        >
          {showResolved ? "HIDE RESOLVED" : "SHOW RESOLVED"}
        </button>
      </motion.div>

      {/* ── Alert List ── */}
      {isLoading ? (
        <div
          className="flex items-center justify-center py-24"
          data-ocid="alerts.loading_state"
        >
          <span className="text-[11px] uppercase tracking-widest text-[#555]">
            SCANNING FOR DISRUPTIONS…
          </span>
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 border border-[#1a1a1a]"
          data-ocid="alerts.empty_state"
        >
          <CheckCircle
            className="w-8 h-8 text-[#333] mb-4"
            aria-hidden="true"
          />
          <p className="text-[11px] uppercase tracking-widest text-[#555] mb-2">
            ALL SYSTEMS NOMINAL
          </p>
          <p className="text-xs text-[#444]">
            {activeFilter === "ALL"
              ? "No disruptions detected. All routes are clear."
              : `No ${activeFilter.toLowerCase()} severity alerts at this time.`}
          </p>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="border border-[#1a1a1a]"
          data-ocid="alerts.list"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((alert, i) => (
              <AlertRow
                key={alert.id}
                alert={alert}
                index={i + 1}
                isNew={newIds.has(alert.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
