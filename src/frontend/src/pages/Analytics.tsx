import { Download } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { type DateRange, useAnalytics } from "../hooks/useAnalytics";

// ─── Constants ────────────────────────────────────────────────────────────────

const TOOLTIP_STYLE = {
  contentStyle: {
    background: "#111",
    border: "1px solid #1a1a1a",
    borderRadius: 0,
    fontFamily: "var(--font-mono, monospace)",
    fontSize: 11,
    color: "#e8e8e8",
    padding: "10px 14px",
  },
  labelStyle: {
    color: "#555",
    marginBottom: 4,
    fontSize: 10,
    letterSpacing: "0.1em",
  },
  cursor: { stroke: "#333", strokeWidth: 1 },
};

const AXIS_TICK = {
  fill: "#555",
  fontFamily: "var(--font-mono, monospace)",
  fontSize: 10,
};

const DATE_RANGES: { label: string; value: DateRange }[] = [
  { label: "30D", value: "30d" },
  { label: "90D", value: "90d" },
  { label: "180D", value: "180d" },
  { label: "365D", value: "365d" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function exportCsv(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] uppercase tracking-widest text-[#555] mb-4">
      {children}
    </p>
  );
}

function ExportButton({
  onClick,
  label,
}: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 border border-[#333] text-[#888] text-[11px] uppercase tracking-widest px-3 py-1.5 hover:border-white hover:text-white transition-colors duration-200"
      data-ocid="analytics.export_button"
    >
      <Download className="w-3 h-3" />
      {label}
    </button>
  );
}

function StatBlock({
  label,
  value,
  sub,
  delay,
  ocid,
}: {
  label: string;
  value: string | number;
  sub?: string;
  delay: number;
  ocid: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="border-t border-[#1a1a1a] pt-5"
      data-ocid={ocid}
    >
      <p className="text-[11px] uppercase tracking-widest text-[#555] mb-1">
        {label}
      </p>
      <p className="text-4xl font-bold text-white tracking-[-0.02em]">
        {value}
      </p>
      {sub && <p className="text-[11px] text-[#555] mt-1">{sub}</p>}
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [range, setRange] = useState<DateRange>("90d");
  const { data, isLoading } = useAnalytics(range);

  const handleExport = () => {
    if (!data) return;
    const today = new Date().toISOString().split("T")[0];
    const rows: string[][] = [
      ["Month", "On-Time %", "Total Shipments", "Delayed", "Disruptions"],
      ...data.monthlyKpis.map((m) => [
        m.month,
        String(m.onTimeDeliveryPct),
        String(m.totalShipments),
        String(m.delayedShipments),
        String(m.disruptionCount),
      ]),
    ];
    exportCsv(`analytics-${today}.csv`, rows);
  };

  const mostAffected = data?.shipmentsByRegion.reduce((a, b) =>
    a.count > b.count ? a : b,
  );

  const netPerfData = data?.monthlyKpis.map((m) => ({
    month: m.month,
    onTime: m.onTimeDeliveryPct,
    disruption: m.disruptionCount,
  }));

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center min-h-[60vh]"
        data-ocid="analytics.loading_state"
      >
        <span className="text-[11px] uppercase tracking-widest text-[#555]">
          LOADING ANALYTICS
        </span>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div
      className="max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-24"
      data-ocid="analytics.page"
    >
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3">
          02 — ANALYTICS
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <h1 className="text-5xl font-bold tracking-[-0.02em] uppercase text-white leading-none">
            PERFORMANCE
            <br className="hidden sm:block" /> INTELLIGENCE
          </h1>
          <div
            className="flex items-center gap-3"
            data-ocid="analytics.date_range_section"
          >
            {DATE_RANGES.map((dr) => (
              <button
                key={dr.value}
                type="button"
                onClick={() => setRange(dr.value)}
                className={[
                  "border text-[11px] uppercase tracking-widest px-4 py-2 transition-colors duration-200",
                  range === dr.value
                    ? "border-white text-white"
                    : "border-[#333] text-[#888] hover:border-white hover:text-white",
                ].join(" ")}
                data-ocid={`analytics.date_range.${dr.value}`}
              >
                {dr.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Summary Stats ── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-0 mb-20 border border-[#1a1a1a] divide-x divide-[#1a1a1a]"
        data-ocid="analytics.stats_section"
      >
        {[
          {
            label: "AVG ON-TIME DELIVERY",
            value: `${data.avgOnTimeDeliveryPct}%`,
            sub: "Selected period",
            delay: 0,
            ocid: "analytics.stat.ontime",
          },
          {
            label: "TOTAL SHIPMENTS",
            value: data.monthlyKpis
              .reduce((acc, m) => acc + m.totalShipments, 0)
              .toLocaleString(),
            sub: "In period",
            delay: 0.05,
            ocid: "analytics.stat.shipments",
          },
          {
            label: "TOTAL DISRUPTIONS",
            value: data.totalAlerts,
            sub: "Incidents tracked",
            delay: 0.1,
            ocid: "analytics.stat.disruptions",
          },
          {
            label: "MOST ACTIVE REGION",
            value: mostAffected?.region ?? "—",
            sub: `${mostAffected?.count ?? 0} shipments`,
            delay: 0.15,
            ocid: "analytics.stat.region",
          },
        ].map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: s.delay, duration: 0.4 }}
            className="bg-[#111] p-8"
            data-ocid={s.ocid}
          >
            <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3">
              {s.label}
            </p>
            <p className="text-4xl font-bold text-white tracking-[-0.02em]">
              {s.value}
            </p>
            {s.sub && <p className="text-[11px] text-[#555] mt-2">{s.sub}</p>}
          </motion.div>
        ))}
      </div>

      {/* ── Chart 1: Network Performance (full-width) ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-20"
        data-ocid="analytics.network_chart"
      >
        <div className="flex items-center justify-between mb-6">
          <SectionLabel>
            NETWORK PERFORMANCE — ON-TIME DELIVERY VS DISRUPTION RATE
          </SectionLabel>
          <ExportButton onClick={handleExport} label="EXPORT CSV" />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={netPerfData}
            margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#222"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={AXIS_TICK}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="left"
              domain={[60, 100]}
              tick={AXIS_TICK}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
              width={42}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 40]}
              tick={AXIS_TICK}
              axisLine={false}
              tickLine={false}
              width={36}
            />
            <Tooltip
              {...TOOLTIP_STYLE}
              formatter={(value: number, name: string) =>
                name === "On-Time Delivery %"
                  ? [`${value}%`, name]
                  : [value, name]
              }
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="onTime"
              name="On-Time Delivery %"
              stroke="#e8e8e8"
              strokeWidth={2}
              dot={{ fill: "#e8e8e8", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#e8e8e8" }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="disruption"
              name="Disruption Rate"
              stroke="#555"
              strokeWidth={1.5}
              strokeDasharray="5 3"
              dot={{ fill: "#555", r: 2, strokeWidth: 0 }}
              activeDot={{ r: 4, fill: "#888" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* ── Charts 2 & 3: Half-width row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        {/* Chart 2: Disruption Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-ocid="analytics.disruption_chart"
        >
          <div className="flex items-center justify-between mb-6">
            <SectionLabel>
              DISRUPTION BREAKDOWN — INCIDENTS BY TYPE
            </SectionLabel>
            <button
              type="button"
              onClick={() => {
                if (!data) return;
                exportCsv("disruptions.csv", [
                  ["Type", "Count"],
                  ...data.disruptionsByType.map((d) => [
                    d.disruptionType,
                    String(d.count),
                  ]),
                ]);
              }}
              className="border border-[#333] text-[#888] text-[11px] uppercase tracking-widest px-3 py-1.5 hover:border-white hover:text-white transition-colors duration-200"
            >
              EXPORT
            </button>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={data.disruptionsByType}
              margin={{ top: 4, right: 8, left: -8, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#222"
                vertical={false}
              />
              <XAxis
                dataKey="disruptionType"
                tick={{ ...AXIS_TICK, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                interval={0}
                angle={-18}
                textAnchor="end"
                height={48}
              />
              <YAxis
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                width={28}
              />
              <Tooltip
                {...TOOLTIP_STYLE}
                cursor={{ fill: "rgba(255,255,255,0.02)" }}
              />
              <Bar dataKey="count" name="Incidents" radius={[0, 0, 0, 0]}>
                {data.disruptionsByType.map((d, i) => (
                  <Cell
                    key={d.disruptionType}
                    fill={i === 0 ? "#e8e8e8" : "#444"}
                    opacity={1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Chart 3: Regional Efficiency */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          data-ocid="analytics.radar_chart"
        >
          <div className="flex items-center justify-between mb-6">
            <SectionLabel>REGIONAL EFFICIENCY — SCORE BY REGION</SectionLabel>
            <button
              type="button"
              onClick={() => {
                if (!data) return;
                exportCsv("regional-efficiency.csv", [
                  ["Region", "Efficiency %"],
                  ...data.regionEfficiency.map((r) => [
                    r.region,
                    String(r.efficiency),
                  ]),
                ]);
              }}
              className="border border-[#333] text-[#888] text-[11px] uppercase tracking-widest px-3 py-1.5 hover:border-white hover:text-white transition-colors duration-200"
            >
              EXPORT
            </button>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart
              data={data.regionEfficiency}
              margin={{ top: 10, right: 30, bottom: 10, left: 30 }}
            >
              <PolarGrid stroke="#222" gridType="polygon" />
              <PolarAngleAxis
                dataKey="region"
                tick={{
                  fill: "#555",
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 10,
                }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{
                  fill: "#444",
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 9,
                }}
                tickCount={4}
                axisLine={false}
              />
              <Tooltip
                {...TOOLTIP_STYLE}
                formatter={(value: number) => [`${value}%`, "Efficiency"]}
              />
              <Radar
                name="Efficiency"
                dataKey="efficiency"
                stroke="#e8e8e8"
                strokeWidth={1.5}
                fill="#e8e8e8"
                fillOpacity={0.08}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* ── Chart 4: Shipments by Region bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-20"
        data-ocid="analytics.region_chart"
      >
        <div className="flex items-center justify-between mb-6">
          <SectionLabel>SHIPMENT VOLUME — BY REGION</SectionLabel>
          <button
            type="button"
            onClick={() => {
              if (!data) return;
              exportCsv("shipments-by-region.csv", [
                ["Region", "Count"],
                ...data.shipmentsByRegion.map((r) => [
                  r.region,
                  String(r.count),
                ]),
              ]);
            }}
            className="border border-[#333] text-[#888] text-[11px] uppercase tracking-widest px-3 py-1.5 hover:border-white hover:text-white transition-colors duration-200"
          >
            EXPORT
          </button>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={data.shipmentsByRegion}
            margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#222"
              vertical={false}
            />
            <XAxis
              dataKey="region"
              tick={{ ...AXIS_TICK, fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={AXIS_TICK}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              {...TOOLTIP_STYLE}
              cursor={{ fill: "rgba(255,255,255,0.02)" }}
            />
            <Bar dataKey="count" name="Shipments" radius={[0, 0, 0, 0]}>
              {data.shipmentsByRegion.map((r, i) => (
                <Cell key={r.region} fill={i % 2 === 0 ? "#e8e8e8" : "#444"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* ── KPI Sparklines ── */}
      <div className="border-t border-[#1a1a1a] pt-16">
        <SectionLabel>MONTHLY KPI BREAKDOWN</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-[#1a1a1a] divide-y sm:divide-y-0 sm:divide-x divide-[#1a1a1a]">
          {data.monthlyKpis.slice(-3).map((kpi, i) => (
            <div key={kpi.month} className="bg-[#111] p-8">
              <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3">
                {kpi.month}
              </p>
              <div className="space-y-3">
                <StatBlock
                  label="ON-TIME %"
                  value={`${kpi.onTimeDeliveryPct}%`}
                  delay={i * 0.05}
                  ocid={`analytics.kpi.${i + 1}.ontime`}
                />
                <StatBlock
                  label="TOTAL SHIPMENTS"
                  value={kpi.totalShipments.toLocaleString()}
                  delay={i * 0.05 + 0.05}
                  ocid={`analytics.kpi.${i + 1}.shipments`}
                />
                <StatBlock
                  label="DELAYED"
                  value={kpi.delayedShipments}
                  delay={i * 0.05 + 0.1}
                  ocid={`analytics.kpi.${i + 1}.delayed`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
