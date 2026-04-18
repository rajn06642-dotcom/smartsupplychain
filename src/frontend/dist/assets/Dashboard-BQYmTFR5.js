import { o as createLucideIcon, h as reactExports, x as jsxRuntimeExports, y as motion } from "./index-8jqJrUJg.js";
import { u as useAlerts } from "./useAlerts-CvIT-Pz-.js";
import { u as useAnalytics, R as ResponsiveContainer, L as LineChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as ReferenceLine, b as Line, B as BarChart, c as Bar } from "./useAnalytics-DJL4ie7_.js";
import { u as useShipments, C as ChevronDown } from "./useShipments-B29st7jJ.js";
import "./useQuery-CIsSR3JF.js";
import "./clsx-DgYk2OaC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode);
const SEVERITY_LEFT_BORDER = {
  Critical: "border-l-red-500",
  High: "border-l-amber-500",
  Medium: "border-l-[#555]",
  Low: "border-l-[#333]"
};
const SEVERITY_DOT = {
  Critical: "bg-red-500",
  High: "bg-amber-500",
  Medium: "bg-[#555]",
  Low: "bg-[#333]"
};
const RISK_DOT = {
  Critical: "bg-red-500",
  High: "bg-amber-500",
  Medium: "bg-[#555]",
  Low: "bg-[#333]"
};
const STATUS_ORDER = [
  "Delayed",
  "AtPort",
  "InTransit",
  "AtWarehouse",
  "Delivered"
];
const RISK_ORDER = ["Critical", "High", "Medium", "Low"];
function CustomTooltip({ active, payload, label }) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#111] border border-[#2a2a2a] px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-2 font-mono", children: label }),
    payload.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "w-1.5 h-1.5 rounded-full flex-shrink-0",
          style: { background: p.color }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-[#888]", children: [
        p.name,
        ":",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold", children: p.value }),
        String(p.name).includes("On-Time") ? "%" : ""
      ] })
    ] }, p.name))
  ] });
}
function LiveIndicator({ lastUpdate }) {
  const [tick, setTick] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1e3);
    return () => clearInterval(id);
  }, []);
  const secs = Math.round((Date.now() - lastUpdate.getTime()) / 1e3);
  const timeStr = secs < 60 ? `${secs}s ago` : `${Math.floor(secs / 60)}m ago`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3",
      "data-ocid": "dashboard.live_indicator",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden sm:block font-mono text-[10px] uppercase tracking-widest text-[#444]", children: [
          "Updated ",
          timeStr
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[#e8e8e8] animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-[#555]", children: "LIVE" })
        ] })
      ]
    }
  );
}
function KpiCard({ label, value, unit, trend, trendUp, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.07, duration: 0.5, ease: "easeOut" },
      className: "bg-[#0f0f0f] border border-[#222] p-8",
      "data-ocid": `dashboard.kpi_card.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555] mb-4 font-mono", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-bold text-white tracking-[-0.02em]", children: value }),
          unit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[#555] font-mono", children: unit })
        ] }),
        trend !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#888] font-mono flex items-center gap-1", children: [
          trendUp === true && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "↑" }),
          trendUp === false && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "↓" }),
          trend
        ] })
      ]
    }
  );
}
function SortHeader({
  label,
  field,
  sortField,
  sortDir,
  onSort
}) {
  const active = sortField === field;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left", scope: "col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSort(field),
      className: "flex items-center gap-1 select-none group focus:outline-none",
      "aria-label": `Sort by ${label}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `font-mono text-[10px] uppercase tracking-widest transition-colors ${active ? "text-[#e8e8e8]" : "text-[#444] group-hover:text-[#888]"}`,
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `transition-opacity ${active ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`,
            children: active && sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3 text-[#e8e8e8]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 text-[#e8e8e8]" })
          }
        )
      ]
    }
  ) });
}
function ShipmentRow({
  shipment,
  index
}) {
  const eta = new Date(shipment.eta);
  const etaStr = eta.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
  const statusLabel = shipment.status === "InTransit" ? "IN TRANSIT" : shipment.status === "AtPort" ? "AT PORT" : shipment.status === "AtWarehouse" ? "WAREHOUSE" : shipment.status.toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-[#111] hover:border-l-2 hover:border-l-[#e8e8e8] transition-all duration-150 group",
      "data-ocid": `dashboard.shipment_row.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-[#e8e8e8] font-semibold", children: shipment.id }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3.5 max-w-[200px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-[#888] truncate leading-tight", children: shipment.origin }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-[11px] text-[#444] truncate mt-0.5", children: [
            "→ ",
            shipment.destination
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[#555]", children: shipment.carrier }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-2 py-0.5 border border-[#333] text-[10px] uppercase tracking-wider font-mono text-[#888]", children: statusLabel }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 hidden lg:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-[10px] font-mono text-[#888]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `w-1.5 h-1.5 rounded-full flex-shrink-0 ${RISK_DOT[shipment.delayRisk]}`
            }
          ),
          shipment.delayRisk === "Critical" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-400 uppercase tracking-wider", children: shipment.delayRisk }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "uppercase tracking-wider", children: shipment.delayRisk })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 hidden xl:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-[#444]", children: shipment.cargo }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-[#555]", children: etaStr }) })
      ]
    }
  );
}
function AlertItem({ alert, index }) {
  const ago = Math.round((Date.now() - alert.timestamp) / 6e4);
  const timeStr = ago < 60 ? `${ago}m ago` : `${Math.round(ago / 60)}h ago`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-start gap-3 bg-[#111] border border-[#1a1a1a] border-l-2 px-4 py-3 mb-2 ${SEVERITY_LEFT_BORDER[alert.severity]}`,
      "data-ocid": `dashboard.alert_item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${SEVERITY_DOT[alert.severity]}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-[10px] uppercase tracking-widest font-semibold ${alert.severity === "Critical" ? "text-red-400" : alert.severity === "High" ? "text-amber-400" : "text-[#555]"}`,
                children: alert.severity
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#333]", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#444] uppercase tracking-wider", children: alert.alertType.replace(/([A-Z])/g, " $1").trim() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#666] line-clamp-2 leading-relaxed", children: alert.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#333] flex-shrink-0", children: timeStr })
      ]
    }
  );
}
function SectionLabel({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555] mb-4 font-mono", children });
}
function DashboardPage() {
  const {
    data: shipments,
    isLoading: loadingShipments,
    dataUpdatedAt: shipmentsUpdated
  } = useShipments();
  const {
    data: alerts,
    isLoading: loadingAlerts,
    dataUpdatedAt: alertsUpdated
  } = useAlerts();
  const { data: analytics, isLoading: loadingAnalytics } = useAnalytics("365d");
  const [sortField, setSortField] = reactExports.useState(null);
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const pulseRef = reactExports.useRef(null);
  const [refreshPulse, setRefreshPulse] = reactExports.useState(false);
  const lastUpdate = new Date(Math.max(shipmentsUpdated, alertsUpdated));
  reactExports.useEffect(() => {
    if (shipmentsUpdated > 0) {
      setRefreshPulse(true);
      pulseRef.current = setTimeout(() => setRefreshPulse(false), 1200);
    }
    return () => {
      if (pulseRef.current) clearTimeout(pulseRef.current);
    };
  }, [shipmentsUpdated]);
  const handleSort = reactExports.useCallback(
    (field) => {
      if (sortField === field)
        setSortDir((d) => d === "asc" ? "desc" : "asc");
      else {
        setSortField(field);
        setSortDir("asc");
      }
    },
    [sortField]
  );
  const activeShipments = (analytics == null ? void 0 : analytics.totalActiveShipments) ?? (shipments == null ? void 0 : shipments.length) ?? 0;
  const onTimePct = (analytics == null ? void 0 : analytics.avgOnTimeDeliveryPct) ?? 0;
  const criticalAlertsCount = (alerts == null ? void 0 : alerts.filter((a) => a.severity === "Critical" && !a.resolved).length) ?? 0;
  const totalAlertsCount = (analytics == null ? void 0 : analytics.totalAlerts) ?? (alerts == null ? void 0 : alerts.length) ?? 0;
  const avgEfficiency = analytics ? Math.round(
    (analytics.regionEfficiency ?? []).reduce(
      (s, r) => s + r.efficiency,
      0
    ) / Math.max((analytics.regionEfficiency ?? []).length, 1)
  ) : 0;
  const sortedShipments = reactExports.useMemo(() => {
    const list = [...shipments ?? []];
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
  const lineChartData = ((analytics == null ? void 0 : analytics.monthlyKpis) ?? []).map((m) => ({
    month: m.month,
    "On-Time %": m.onTimeDeliveryPct,
    Target: 90
  }));
  const barChartData = ((analytics == null ? void 0 : analytics.shipmentsByRegion) ?? []).map((r) => ({
    region: r.region.replace(" ", "\n"),
    Shipments: r.count
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0f0f0f]", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555] mb-3 font-mono", children: "01 — OPERATIONS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl font-bold uppercase tracking-[-0.02em] text-white leading-none", children: "Dashboard" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `transition-opacity duration-500 ${refreshPulse ? "opacity-100" : "opacity-60"}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(LiveIndicator, { lastUpdate })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-[#1a1a1a]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-8 sm:px-12 py-12 space-y-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.kpi_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Key Metrics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1a1a1a]", children: loadingShipments || loadingAnalytics ? ["kpi-1", "kpi-2", "kpi-3", "kpi-4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-[#0f0f0f] p-8 h-36 animate-pulse",
            "data-ocid": "dashboard.loading_state"
          },
          k
        )) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              index: 1,
              label: "Active Shipments",
              value: activeShipments,
              trend: "+12% this month",
              trendUp: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              index: 2,
              label: "On-Time Delivery",
              value: onTimePct.toFixed(1),
              unit: "%",
              trend: "+3.2% vs last month",
              trendUp: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              index: 3,
              label: "Avg Route Efficiency",
              value: avgEfficiency,
              unit: "%",
              trend: "Across all regions"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              index: 4,
              label: "Risk Alerts",
              value: totalAlertsCount,
              trend: criticalAlertsCount > 0 ? `${criticalAlertsCount} critical active` : "No critical alerts",
              trendUp: criticalAlertsCount > 0 ? false : void 0
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.shipments_table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Active Shipments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-widest text-[#333]", children: [
            sortedShipments.length,
            " records"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: loadingShipments ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "py-16 flex items-center justify-center",
            "data-ocid": "dashboard.shipments_loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-[#222]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444]", children: "ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444]", children: "Route" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444] hidden md:table-cell", children: "Carrier" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SortHeader,
              {
                label: "Status",
                field: "status",
                sortField,
                sortDir,
                onSort: handleSort
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SortHeader,
              {
                label: "Risk",
                field: "delayRisk",
                sortField,
                sortDir,
                onSort: handleSort
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444] hidden xl:table-cell", children: "Cargo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-[#444] hidden sm:table-cell", children: "ETA" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedShipments.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShipmentRow, { shipment: s, index: i + 1 }, s.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.3, duration: 0.6 },
          "data-ocid": "dashboard.charts_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Trend Analysis" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-[#333]", children: "On-Time Delivery — Last 12 Months" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-px bg-[#e8e8e8]" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#444]", children: "Actual" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-px border-t border-dashed border-[#444]" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#444]", children: "Target" })
                    ] })
                  ] })
                ] }),
                loadingAnalytics ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-52 flex items-center justify-center",
                    "data-ocid": "dashboard.chart_loading_state",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" })
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  LineChart,
                  {
                    data: lineChartData,
                    margin: { top: 4, right: 4, left: -20, bottom: 0 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CartesianGrid,
                        {
                          strokeDasharray: "3 3",
                          stroke: "#1a1a1a",
                          vertical: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        XAxis,
                        {
                          dataKey: "month",
                          tick: {
                            fill: "#444",
                            fontSize: 10,
                            fontFamily: "var(--font-mono)"
                          },
                          axisLine: false,
                          tickLine: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        YAxis,
                        {
                          domain: [70, 100],
                          tick: {
                            fill: "#444",
                            fontSize: 10,
                            fontFamily: "var(--font-mono)"
                          },
                          axisLine: false,
                          tickLine: false,
                          tickFormatter: (v) => `${v}%`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomTooltip, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceLine, { y: 90, stroke: "#333", strokeDasharray: "4 4" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Line,
                        {
                          type: "monotone",
                          dataKey: "On-Time %",
                          stroke: "#e8e8e8",
                          strokeWidth: 1.5,
                          dot: { fill: "#e8e8e8", r: 2.5, strokeWidth: 0 },
                          activeDot: {
                            r: 4,
                            fill: "#e8e8e8",
                            stroke: "#0f0f0f",
                            strokeWidth: 2
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Line,
                        {
                          type: "monotone",
                          dataKey: "Target",
                          stroke: "#333",
                          strokeWidth: 1,
                          strokeDasharray: "4 4",
                          dot: false
                        }
                      )
                    ]
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-[#333]", children: "Shipments by Region — Distribution" }) }),
                loadingAnalytics ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-52 flex items-center justify-center",
                    "data-ocid": "dashboard.chart2_loading_state",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" })
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  BarChart,
                  {
                    data: barChartData,
                    margin: { top: 4, right: 4, left: -20, bottom: 0 },
                    barCategoryGap: "35%",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CartesianGrid,
                        {
                          strokeDasharray: "3 3",
                          stroke: "#1a1a1a",
                          vertical: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        XAxis,
                        {
                          dataKey: "region",
                          tick: {
                            fill: "#444",
                            fontSize: 10,
                            fontFamily: "var(--font-mono)"
                          },
                          axisLine: false,
                          tickLine: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        YAxis,
                        {
                          tick: {
                            fill: "#444",
                            fontSize: 10,
                            fontFamily: "var(--font-mono)"
                          },
                          axisLine: false,
                          tickLine: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomTooltip, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "linearGradient",
                        {
                          id: "barGradient",
                          x1: "0",
                          y1: "0",
                          x2: "0",
                          y2: "1",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "stop",
                              {
                                offset: "0%",
                                stopColor: "#e8e8e8",
                                stopOpacity: 0.4
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "stop",
                              {
                                offset: "100%",
                                stopColor: "#e8e8e8",
                                stopOpacity: 0.08
                              }
                            )
                          ]
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "Shipments", fill: "url(#barGradient)" })
                    ]
                  }
                ) })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.45, duration: 0.6 },
          "data-ocid": "dashboard.alerts_feed",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: "Recent Alerts" }),
              criticalAlertsCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-widest text-red-400", children: [
                criticalAlertsCount,
                " critical"
              ] })
            ] }),
            loadingAlerts ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "py-12 flex items-center justify-center",
                "data-ocid": "dashboard.alerts_loading_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 border border-[#333] border-t-[#888] rounded-full animate-spin" })
              }
            ) : recentAlerts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "py-12 text-center",
                "data-ocid": "dashboard.alerts_empty_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-[#333]", children: "All clear — no active alerts" })
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: recentAlerts.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AlertItem, { alert: a, index: i + 1 }, a.id)) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-[#1a1a1a] max-w-[1400px] mx-auto" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1400px] mx-auto px-8 sm:px-12 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] uppercase tracking-widest text-[#333]", children: [
      "Auto-refresh every 10s —",
      " ",
      (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    ] }) })
  ] });
}
export {
  DashboardPage as default
};
