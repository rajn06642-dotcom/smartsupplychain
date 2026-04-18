import { o as createLucideIcon, h as reactExports, x as jsxRuntimeExports, y as motion, A as AnimatePresence, C as useNavigate } from "./index-8jqJrUJg.js";
import { u as useAlerts } from "./useAlerts-CvIT-Pz-.js";
import { C as CircleCheckBig } from "./circle-check-big-B1fCYd9J.js";
import { S as Shield } from "./shield-ZNzCZvpg.js";
import "./useQuery-CIsSR3JF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M12 22V8", key: "qkxhtm" }],
  ["path", { d: "M5 12H2a10 10 0 0 0 20 0h-3", key: "1hv3nh" }],
  ["circle", { cx: "12", cy: "5", r: "3", key: "rqqgnr" }]
];
const Anchor = createLucideIcon("anchor", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      key: "5owen"
    }
  ],
  ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
  ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
];
const Car = createLucideIcon("car", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973", key: "1cez44" }],
  ["path", { d: "m13 12-3 5h4l-3 5", key: "1t22er" }]
];
const CloudLightning = createLucideIcon("cloud-lightning", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi"
    }
  ]
];
const Wrench = createLucideIcon("wrench", __iconNode);
const TYPE_ICONS = {
  Weather: CloudLightning,
  PortDelay: Anchor,
  Traffic: Car,
  EquipmentFailure: Wrench,
  CustomsHold: Shield,
  StrikeAction: Users
};
const TYPE_LABELS = {
  Weather: "WEATHER",
  PortDelay: "PORT DELAY",
  Traffic: "TRAFFIC",
  EquipmentFailure: "EQUIPMENT FAILURE",
  CustomsHold: "CUSTOMS HOLD",
  StrikeAction: "STRIKE ACTION"
};
const SEVERITY_BORDER = {
  Critical: "border-l-red-600"
};
const SEVERITY_BORDER_COLOR = {
  Critical: "",
  High: "border-l-[#666]",
  Medium: "border-l-[#444]",
  Low: "border-l-[#333]"
};
function relativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 6e4);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
function absoluteTime(ts) {
  return new Date(ts).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function AlertRow({
  alert,
  index,
  isNew
}) {
  const navigate = useNavigate();
  const Icon = TYPE_ICONS[alert.alertType];
  const isCritical = alert.severity === "Critical";
  const borderClass = isCritical ? SEVERITY_BORDER.Critical : SEVERITY_BORDER_COLOR[alert.severity];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: isNew ? { opacity: 0, x: 24 } : { opacity: 0 },
      animate: { opacity: alert.resolved ? 0.45 : 1, x: 0 },
      exit: { opacity: 0, transition: { duration: 0.15 } },
      transition: { duration: 0.3 },
      "data-ocid": `alerts.item.${index}`,
      className: [
        "relative border-l-2 border-b border-b-[#111] bg-[#0d0d0d] px-6 py-5 flex items-start gap-5 transition-colors duration-200 hover:bg-[#111]",
        borderClass
      ].join(" "),
      children: [
        isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0.3 },
            animate: { opacity: 0 },
            transition: { duration: 1 },
            className: "absolute inset-0 bg-white pointer-events-none"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 flex items-center justify-center flex-shrink-0 border border-[#222] bg-[#111]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-[#555]", "aria-hidden": "true" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: [
                  "text-[9px] uppercase tracking-widest",
                  isCritical ? "text-red-500" : "text-[#555]"
                ].join(" "),
                children: alert.severity.toUpperCase()
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-[#888] uppercase tracking-widest", children: TYPE_LABELS[alert.alertType] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#444] ml-auto", children: alert.id })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm leading-snug mb-2", children: alert.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#444]", children: alert.location.toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-[#444]", children: [
              relativeTime(alert.timestamp),
              " · ",
              absoluteTime(alert.timestamp)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => navigate({
                  to: "/routes",
                  search: { shipmentId: alert.shipmentId }
                }),
                "data-ocid": `alerts.shipment_link.${index}`,
                className: "font-mono text-[10px] text-[#555] hover:text-white transition-colors duration-150 tracking-widest",
                children: [
                  "SHP: ",
                  alert.shipmentId,
                  " →"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 flex items-center gap-1.5", children: alert.resolved ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1.5",
            "data-ocid": `alerts.resolved_badge.${index}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-[#555]", "aria-hidden": "true" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-[#555] uppercase tracking-widest", children: "RESOLVED" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1.5",
            "data-ocid": `alerts.active_badge.${index}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: [
                    "w-1.5 h-1.5 rounded-full",
                    isCritical ? "bg-red-500 animate-pulse" : "bg-[#555]"
                  ].join(" ")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: [
                    "font-mono text-[9px] uppercase tracking-widest",
                    isCritical ? "text-red-500" : "text-[#555]"
                  ].join(" "),
                  children: "ACTIVE"
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
function AlertsPage() {
  const { data: alerts = [], isLoading, dataUpdatedAt } = useAlerts();
  const [activeFilter, setActiveFilter] = reactExports.useState("ALL");
  const [showResolved, setShowResolved] = reactExports.useState(true);
  const prevIdsRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const [newIds, setNewIds] = reactExports.useState(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    const incoming = new Set(alerts.map((a) => a.id));
    const fresh = /* @__PURE__ */ new Set();
    for (const id of incoming) {
      if (!prevIdsRef.current.has(id) && prevIdsRef.current.size > 0) {
        fresh.add(id);
      }
    }
    if (fresh.size > 0) {
      setNewIds(fresh);
      const t = setTimeout(() => setNewIds(/* @__PURE__ */ new Set()), 3e3);
      return () => clearTimeout(t);
    }
    prevIdsRef.current = incoming;
  }, [alerts]);
  const countBy = (sev) => alerts.filter((a) => a.severity === sev).length;
  const criticalCount = alerts.filter(
    (a) => a.severity === "Critical" && !a.resolved
  ).length;
  const activeCount = alerts.filter((a) => !a.resolved).length;
  const filtered = alerts.filter((a) => {
    const matchesSeverity = activeFilter === "ALL" || a.severity === activeFilter;
    const matchesResolved = showResolved || !a.resolved;
    return matchesSeverity && matchesResolved;
  });
  const TABS = [
    { id: "ALL", label: "ALL", count: alerts.length },
    { id: "Critical", label: "CRITICAL", count: countBy("Critical") },
    { id: "High", label: "HIGH", count: countBy("High") },
    { id: "Medium", label: "MEDIUM", count: countBy("Medium") },
    { id: "Low", label: "LOW", count: countBy("Low") }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-24",
      "data-ocid": "alerts.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: "mb-12",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555] mb-3", children: "03 — ALERTS" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-5xl font-bold tracking-[-0.02em] uppercase text-white leading-none", children: [
                  "DISRUPTION",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden sm:block" }),
                  " ALERTS"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-4",
                    "data-ocid": "alerts.live_feed_indicator",
                    children: [
                      criticalCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-red-500 uppercase tracking-widest", children: [
                        criticalCount,
                        " CRITICAL ACTIVE"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex w-2 h-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e8e8e8] opacity-50" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full w-2 h-2 bg-[#e8e8e8]" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-[#888] uppercase tracking-widest", children: "LIVE" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#444]", children: "↻ 5S" })
                      ] })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.15, duration: 0.4 },
            className: "border border-[#1a1a1a] bg-[#111] mb-10 flex flex-wrap divide-x divide-[#1a1a1a]",
            "data-ocid": "alerts.status_bar",
            children: [
              [
                { label: "TOTAL", value: alerts.length, color: "text-white" },
                { label: "ACTIVE", value: activeCount, color: "text-red-500" },
                { label: "CRITICAL", value: criticalCount, color: "text-red-600" },
                {
                  label: "RESOLVED",
                  value: alerts.length - activeCount,
                  color: "text-[#888]"
                }
              ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 px-6 py-4 flex-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-[#555]", children: s.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `font-bold text-2xl tracking-[-0.02em] ${s.color}`,
                        children: s.value
                      }
                    )
                  ]
                },
                s.label
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 flex items-center ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-[#444]", children: [
                "UPDATED ",
                new Date(dataUpdatedAt).toLocaleTimeString("en-GB")
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.2 },
            className: "flex items-center gap-2 flex-wrap mb-8",
            "data-ocid": "alerts.filter_tabs",
            children: [
              TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setActiveFilter(tab.id),
                    "data-ocid": `alerts.filter.${tab.id.toLowerCase()}`,
                    className: [
                      "flex items-center gap-2 border text-[11px] uppercase tracking-widest px-4 py-2 transition-colors duration-200",
                      isActive ? "border-white text-white" : "border-[#333] text-[#888] hover:border-white hover:text-white"
                    ].join(" "),
                    children: [
                      tab.label,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: [
                            "font-mono text-[10px]",
                            isActive ? "text-white" : "text-[#555]"
                          ].join(" "),
                          children: tab.count
                        }
                      )
                    ]
                  },
                  tab.id
                );
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowResolved((v) => !v),
                  "data-ocid": "alerts.toggle.resolved",
                  className: [
                    "ml-auto flex items-center gap-2 border text-[11px] uppercase tracking-widest px-4 py-2 transition-colors duration-200",
                    showResolved ? "border-[#e8e8e8] text-[#e8e8e8]" : "border-[#333] text-[#555] hover:border-white hover:text-white"
                  ].join(" "),
                  children: showResolved ? "HIDE RESOLVED" : "SHOW RESOLVED"
                }
              )
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center justify-center py-24",
            "data-ocid": "alerts.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-[#555]", children: "SCANNING FOR DISRUPTIONS…" })
          }
        ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "flex flex-col items-center justify-center py-24 border border-[#1a1a1a]",
            "data-ocid": "alerts.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleCheckBig,
                {
                  className: "w-8 h-8 text-[#333] mb-4",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555] mb-2", children: "ALL SYSTEMS NOMINAL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#444]", children: activeFilter === "ALL" ? "No disruptions detected. All routes are clear." : `No ${activeFilter.toLowerCase()} severity alerts at this time.` })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            layout: true,
            className: "border border-[#1a1a1a]",
            "data-ocid": "alerts.list",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", initial: false, children: filtered.map((alert, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertRow,
              {
                alert,
                index: i + 1,
                isNew: newIds.has(alert.id)
              },
              alert.id
            )) })
          }
        )
      ]
    }
  );
}
export {
  AlertsPage as default
};
