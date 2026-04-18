import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAlerts } from "../hooks/useAlerts";
import { useAnalytics } from "../hooks/useAnalytics";
import { useShipments } from "../hooks/useShipments";
import type {
  Alert,
  AlertSeverity,
  DelayRisk,
  Shipment,
  ShipmentStatus,
} from "../types";

// ─── Constants ───────────────────────────────────────────────────────────────

const SEVERITY_LEFT_BORDER: Record<AlertSeverity, string> = {
  Critical: "border-l-red-500",
  High: "border-l-amber-500",
  Medium: "border-l-[#555]",
  Low: "border-l-[#333]",
};

const SEVERITY_DOT: Record<AlertSeverity, string> = {
  Critical: "bg-red-500",
  High: "bg-amber-500",
  Medium: "bg-[#555]",
  Low: "bg-[#333]",
};

const RISK_DOT: Record<DelayRisk, string> = {
  Critical: "bg-red-500",
  High: "bg-amber-500",
  Medium: "bg-[#555]",
  Low: "bg-[#333]",
};

type SortField = "status" | "delayRisk" | null;
type SortDir = "asc" | "desc";

const STATUS_ORDER: ShipmentStatus[] = [
  "Delayed",
  "AtPort",
  "InTransit",
  "AtWarehouse",
  "Delivered",
];
const RISK_ORDER: DelayRisk[] = ["Critical", "High", "Medium", "Low"];

// ─── Tooltip ─────────────────────────────────────────────────────────────────

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111] border border-[#2a2a2a] px-4 py-3">
      <p className="text-[10px] uppercase tracking-widest text-[#555] mb-2 font-mono">
        {label}
      </p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: p.color }}
          />
          <span className="font-mono text-[11px] text-[#888]">
            {p.name}:{" "}
            <span className="text-white font-semibold">{p.value}</span>
            {String(p.name).includes("On-Time") ? "%" : ""}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Live Indicator ───────────────────────────────────────────────────────────

function LiveIndicator({ lastUpdate }: { lastUpdate: Date }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const secs = Math.round((Date.now() - lastUpdate.getTime()) / 1000);
  const timeStr = secs < 60 ? `${secs}s ago` : `${Math.floor(secs / 60)}m ago`;
  void tick;
  return (
    <div
      className="flex items-center gap-3"
      data-ocid="dashboard.live_indicator"
    >
      <span className="hidden sm:block font-mono text-[10px] uppercase tracking-widest text-[#444]">
        Updated {timeStr}
      </span>
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#e8e8e8] animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#555]">
          LIVE
        </span>
      </div>
    </div>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────

interface KpiCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: string;
  trendUp?: boolean;
  index: number;
}

function KpiCard({ label, value, unit, trend, trendUp, index }: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: "easeOut" }}
      className="bg-[#0f0f0f] border border-[#222] p-8"
      data-ocid={`dashboard.kpi_card.${index}`}
    >
      <p className="text-[11px] uppercase tracking-widest text-[#555] mb-4 font-mono">
        {label}
      </p>
      <div className="flex items-baseline gap-1.5 mb-3">
        <span className="text-4xl font-bold text-white tracking-[-0.02em]">
          {value}
        </span>
        {unit && <span className="text-sm text-[#555] font-mono">{unit}</span>}
      </div>
      {trend !== undefined && (
        <p className="text-xs text-[#888] font-mono flex items-center gap-1">
          {trendUp === true && <span>↑</span>}
          {trendUp === false && <span>↓</span>}
          {trend}
        </p>
      )}
    </motion.div>
  );
}

// ─── Sort Header ─────────────────────────────────────────────────────────────

function SortHeader({
  label,
  field,
  sortField,
  sortDir,
  onSort,
}: {
  label: string;
  field: SortField;
  sortField: SortField;
  sortDir: SortDir;
  onSort: (f: SortField) => void;
}) {
  const active = sortField === field;
  return (
    <th className="px-5 py-3 text-left" scope="col">
      <button
        type="button"
        onClick={() => onSort(field)}
        className="flex items-center gap-1 select-none group focus:outline-none"
        aria-label={`Sort by ${label}`}
      >
        <span
          className={`font-mono text-[10px] uppercase tracking-widest transition-colors ${active ? "text-[#e8e8e8]" : "text-[#444] group-hover:text-[#888]"}`}
        >
          {label}
        </span>
        <span
          className={`transition-opacity ${active ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`}
        >
          {active && sortDir === "asc" ? (
            <ChevronUp className="w-3 h-3 text-[#e8e8e8]" />
          ) : (
            <ChevronDown className="w-3 h-3 text-[#e8e8e8]" />
          )}
        </span>
      </button>
    </th>
  );
}

// ─── Shipment Row ─────────────────────────────────────────────────────────────

function ShipmentRow({
  shipment,
  index,
}: { shipment: Shipment; index: number }) {
  const eta = new Date(shipment.eta);
  const etaStr = eta.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const statusLabel =
    shipment.status === "InTransit"
      ? "IN TRANSIT"
      : shipment.status === "AtPort"
        ? "AT PORT"
        : shipment.status === "AtWarehouse"
          ? "WAREHOUSE"
          : shipment.status.toUpperCase();

  return (
    <tr
      className="border-b border-[#111] hover:border-l-2 hover:border-l-[#e8e8e8] transition-all duration-150 group"
      data-ocid={`dashboard.shipment_row.${index}`}
    >
      <td className="px-5 py-3.5">
        <span className="font-mono text-xs text-[#e8e8e8] font-semibold">
          {shipment.id}
        </span>
      </td>
      <td className="px-5 py-3.5 max-w-[200px]">
        <div className="text-sm text-[#888] truncate leading-tight">
          {shipment.origin}
        </div>
        <div className="font-mono text-[11px] text-[#444] truncate mt-0.5">
          → {shipment.destination}
        </div>
      </td>
      <td className="px-5 py-3.5 hidden md:table-cell">
        <span className="text-sm text-[#555]">{shipment.carrier}</span>
      </td>
      <td className="px-5 py-3.5">
        <span className="inline-flex items-center px-2 py-0.5 border border-[#333] text-[10px] uppercase tracking-wider font-mono text-[#888]">
          {statusLabel}
        </span>
      </td>
      <td className="px-5 py-3.5 hidden lg:table-cell">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#888]">
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${RISK_DOT[shipment.delayRisk]}`}
          />
          {shipment.delayRisk === "Critical" ? (
            <span className="text-red-400 uppercase tracking-wider">
              {shipment.delayRisk}
            </span>
          ) : (
            <span className="uppercase tracking-wider">
              {shipment.delayRisk}
            </span>
          )}
        </span>
      </td>
      <td className="px-5 py-3.5 hidden xl:table-cell">
        <span className="font-mono text-xs text-[#444]">{shipment.cargo}</span>
      </td>
      <td className="px-5 py-3.5 hidden sm:table-cell">
        <span className="font-mono text-xs text-[#555]">{etaStr}</span>
      </td>
    </tr>
  );
}

// ─── Alert Item ───────────────────────────────────────────────────────────────

function AlertItem({ alert, index }: { alert: Alert; index: number }) {
  const ago = Math.round((Date.now() - alert.timestamp) / 60000);
  const timeStr = ago < 60 ? `${ago}m ago` : `${Math.round(ago / 60)}h ago`;

  return (
    <div
      className={`flex items-start gap-3 bg-[#111] border border-[#1a1a1a] border-l-2 px-4 py-3 mb-2 ${SEVERITY_LEFT_BORDER[alert.severity]}`}
      data-ocid={`dashboard.alert_item.${index}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${SEVERITY_DOT[alert.severity]}`}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className={`font-mono text-[10px] uppercase tracking-widest font-semibold ${
              alert.severity === "Critical"
                ? "text-red-400"
                : alert.severity === "High"
                  ? "text-amber-400"
                  : "text-[#555]"
            }`}
          >
            {alert.severity}
          </span>
          <span className="font-mono text-[10px] text-[#333]">·</span>
          <span className="font-mono text-[10px] text-[#444] uppercase tracking-wider">
            {alert.alertType.replace(/([A-Z])/g, " $1").trim()}
          </span>
        </div>
        <p className="text-xs text-[#666] line-clamp-2 leading-relaxed">
          {alert.description}
        </p>
      </div>
      <span className="font-mono text-[10px] text-[#333] flex-shrink-0">
        {timeStr}
      </span>
    </div>
  );
}

// ─── Section Label ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] uppercase tracking-widest text-[#555] mb-4 font-mono">
      {children}
    </p>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const {
    data: shipments,
    isLoading: loadingShipments,
    dataUpdatedAt: shipmentsUpdated,
  } = useShipments();
  const {
    data: alerts,
    isLoading: loadingAlerts,
    dataUpdatedAt: alertsUpdated,
  } = useAlerts();
  const { data: analytics, isLoading: loadingAnalytics } = useAnalytics("365d");

  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const pulseRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [refreshPulse, setRefreshPulse] = useState(false);

  const lastUpdate = new Date(Math.max(shipmentsUpdated, alertsUpdated));

  useEffect(() => {
    if (shipmentsUpdated > 0) {
      setRefreshPulse(true);
      pulseRef.current = setTimeout(() => setRefreshPulse(false), 1200);
    }
    return () => {
      if (pulseRef.current) clearTimeout(pulseRef.current);
    };
  }, [shipmentsUpdated]);

  const handleSort = useCallback(
    (field: SortField) => {
      if (sortField === field)
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      else {
        setSortField(field);
        setSortDir("asc");
      }
    },
    [sortField],
  );

  // KPIs
  const activeShipments =
    analytics?.totalActiveShipments ?? shipments?.length ?? 0;
  const onTimePct = analytics?.avgOnTimeDeliveryPct ?? 0;
  const criticalAlertsCount =
    alerts?.filter((a) => a.severity === "Critical" && !a.resolved).length ?? 0;
  const totalAlertsCount = analytics?.totalAlerts ?? alerts?.length ?? 0;
  const avgEfficiency = analytics
    ? Math.round(
        (analytics.regionEfficiency ?? []).reduce(
          (s, r) => s + r.efficiency,
          0,
        ) / Math.max((analytics.regionEfficiency ?? []).length, 1),
      )
    : 0;

  const sortedShipments = useMemo(() => {
    const list = [...(shipments ?? [])];
    if (!sortField) return list;
    return list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "status")
        cmp = STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status);
      else if (sortField === "delayRisk")
        cmp = RISK_ORDER.indexOf(a.delayRisk) - RISK_ORDER.indexOf(b.delayRisk);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [shipments, sortField, sortDir]);

  const recentAlerts = (alerts ?? []).filter((a) => !a.resolved).slice(0, 6);

  const lineChartData = (analytics?.monthlyKpis ?? []).map((m) => ({
    month: m.month,
    "On-Time %": m.onTimeDeliveryPct,
    Target: 90,
  }));

  const barChartData = (analytics?.shipmentsByRegion ?? []).map((r) => ({
    region: r.region.replace(" ", "\n"),
    Shipments: r.count,
  }));

  return (
    <div className="min-h-screen bg-[#0f0f0f]" data-ocid="dashboard.page">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3 font-mono">
              01 — OPERATIONS
            </p>
            <h1 className="text-5xl font-bold uppercase tracking-[-0.02em] text-white leading-none">
              Dashboard
            </h1>
          </div>
          <div
            className={`transition-opacity duration-500 ${refreshPulse ? "opacity-100" : "opacity-60"}`}
          >
            <LiveIndicator lastUpdate={lastUpdate} />
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div className="border-t border-[#1a1a1a]" />

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-8 sm:px-12 py-12 space-y-16">
        {/* ── KPI Cards ─────────────────────────────────────────────────── */}
        <section data-ocid="dashboard.kpi_section">
          <SectionLabel>Key Metrics</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1a1a1a]">
            {loadingShipments || loadingAnalytics ? (
              ["kpi-1", "kpi-2", "kpi-3", "kpi-4"].map((k) => (
                <div
                  key={k}
                  className="bg-[#0f0f0f] p-8 h-36 animate-pulse"
                  data-ocid="dashboard.loading_state"
                />
              ))
            ) : (
              <>
                <KpiCard
                  index={1}
                  label="Active Shipments"
                  value={activeShipments}
                  trend="+12% this month"
                  trendUp
                />
                <KpiCard
                  index={2}
                  label="On-Time Delivery"
                  value={onTimePct.toFixed(1)}
                  unit="%"
                  trend="+3.2% vs last month"
                  trendUp
                />
                <KpiCard
                  index={3}
                  label="Avg Route Efficiency"
                  value={avgEfficiency}
                  unit="%"
                  trend="Across all regions"
                />
                <KpiCard
                  index={4}
                  label="Risk Alerts"
                  value={totalAlertsCount}
                  trend={
                    criticalAlertsCount > 0
                      ? `${criticalAlertsCount} critical active`
                      : "No critical alerts"
                  }
                  trendUp={criticalAlertsCount > 0 ? false : undefined}
                />
              </>
            )}
          </div>
        </section>

        {/* ── Shipment Table ─────────────────────────────────────────────── */}
        <section data-ocid="dashboard.shipments_table">
          <div className="flex items-center justify-between mb-4">
            <SectionLabel>Active Shipments</SectionLabel>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#333]">
              {sortedShipments.length} records
            </span>
          </div>
          <div className="overflow-x-auto">
            {loadingShipments ? (
              <div
                className="py-16 flex items-center justify-center"
                data-ocid="dashboard.shipments_loading_state"
              >
                <div className="w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" />
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#222]">
                    <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444]">
                      ID
                    </th>
                    <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444]">
                      Route
                    </th>
                    <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444] hidden md:table-cell">
                      Carrier
                    </th>
                    <SortHeader
                      label="Status"
                      field="status"
                      sortField={sortField}
                      sortDir={sortDir}
                      onSort={handleSort}
                    />
                    <SortHeader
                      label="Risk"
                      field="delayRisk"
                      sortField={sortField}
                      sortDir={sortDir}
                      onSort={handleSort}
                    />
                    <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444] hidden xl:table-cell">
                      Cargo
                    </th>
                    <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444] hidden sm:table-cell">
                      ETA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedShipments.map((s, i) => (
                    <ShipmentRow key={s.id} shipment={s} index={i + 1} />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* ── Charts ─────────────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          data-ocid="dashboard.charts_section"
        >
          <SectionLabel>Trend Analysis</SectionLabel>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
            {/* Line Chart */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#333]">
                  On-Time Delivery — Last 12 Months
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-px bg-[#e8e8e8]" />
                    <span className="font-mono text-[10px] text-[#444]">
                      Actual
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-px border-t border-dashed border-[#444]" />
                    <span className="font-mono text-[10px] text-[#444]">
                      Target
                    </span>
                  </div>
                </div>
              </div>
              {loadingAnalytics ? (
                <div
                  className="h-52 flex items-center justify-center"
                  data-ocid="dashboard.chart_loading_state"
                >
                  <div className="w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart
                    data={lineChartData}
                    margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#1a1a1a"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{
                        fill: "#444",
                        fontSize: 10,
                        fontFamily: "var(--font-mono)",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[70, 100]}
                      tick={{
                        fill: "#444",
                        fontSize: 10,
                        fontFamily: "var(--font-mono)",
                      }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `${v}%`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine y={90} stroke="#333" strokeDasharray="4 4" />
                    <Line
                      type="monotone"
                      dataKey="On-Time %"
                      stroke="#e8e8e8"
                      strokeWidth={1.5}
                      dot={{ fill: "#e8e8e8", r: 2.5, strokeWidth: 0 }}
                      activeDot={{
                        r: 4,
                        fill: "#e8e8e8",
                        stroke: "#0f0f0f",
                        strokeWidth: 2,
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Target"
                      stroke="#333"
                      strokeWidth={1}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Bar Chart */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#333]">
                  Shipments by Region — Distribution
                </p>
              </div>
              {loadingAnalytics ? (
                <div
                  className="h-52 flex items-center justify-center"
                  data-ocid="dashboard.chart2_loading_state"
                >
                  <div className="w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart
                    data={barChartData}
                    margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                    barCategoryGap="35%"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#1a1a1a"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="region"
                      tick={{
                        fill: "#444",
                        fontSize: 10,
                        fontFamily: "var(--font-mono)",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fill: "#444",
                        fontSize: 10,
                        fontFamily: "var(--font-mono)",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <defs>
                      <linearGradient
                        id="barGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#e8e8e8"
                          stopOpacity={0.4}
                        />
                        <stop
                          offset="100%"
                          stopColor="#e8e8e8"
                          stopOpacity={0.08}
                        />
                      </linearGradient>
                    </defs>
                    <Bar dataKey="Shipments" fill="url(#barGradient)" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </motion.section>

        {/* ── Alerts ─────────────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          data-ocid="dashboard.alerts_feed"
        >
          <div className="flex items-center justify-between mb-4">
            <SectionLabel>Recent Alerts</SectionLabel>
            {criticalAlertsCount > 0 && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-red-400">
                {criticalAlertsCount} critical
              </span>
            )}
          </div>
          {loadingAlerts ? (
            <div
              className="py-12 flex items-center justify-center"
              data-ocid="dashboard.alerts_loading_state"
            >
              <div className="w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" />
            </div>
          ) : recentAlerts.length === 0 ? (
            <div
              className="py-12 text-center"
              data-ocid="dashboard.alerts_empty_state"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#333]">
                All clear — no active alerts
              </p>
            </div>
          ) : (
            <div>
              {recentAlerts.map((a, i) => (
                <AlertItem key={a.id} alert={a} index={i + 1} />
              ))}
            </div>
          )}
        </motion.section>
      </div>

      {/* Bottom rule */}
      <div className="border-t border-[#1a1a1a] max-w-[1400px] mx-auto" />
      <div className="max-w-[1400px] mx-auto px-8 sm:px-12 py-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[#333]">
          Auto-refresh every 10s —{" "}
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </div>
  );
}
