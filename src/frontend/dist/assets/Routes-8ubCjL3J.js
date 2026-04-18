var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { S as Subscribable, D as shallowEqualObjects, E as hashKey, F as getDefaultState, G as notifyManager, H as useQueryClient, h as reactExports, I as noop, J as shouldThrowError, o as createLucideIcon, x as jsxRuntimeExports, y as motion, A as AnimatePresence } from "./index-8jqJrUJg.js";
import { u as useQuery } from "./useQuery-CIsSR3JF.js";
import { u as useShipments, C as ChevronDown } from "./useShipments-B29st7jJ.js";
import { M as MapPin } from "./map-pin-BqP-OYfZ.js";
import { C as CircleCheckBig } from "./circle-check-big-B1fCYd9J.js";
import { T as TriangleAlert } from "./triangle-alert-BuhWk2wM.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const MOCK_ROUTES = {
  "SHP-001": {
    shipmentId: "SHP-001",
    selectedRouteId: "RT-001",
    currentRoute: {
      id: "RT-001",
      name: "Suez Canal Route",
      distance: "19,550 km",
      estimatedTime: "22 days",
      cost: "$42,800",
      riskScore: 0.58,
      isCurrent: true,
      isAiOptimized: false,
      waypoints: [
        { location: "Shanghai", eta: "2026-04-18T08:00:00Z" },
        { location: "Malacca Strait", eta: "2026-04-20T14:00:00Z" },
        { location: "Suez Canal", eta: "2026-04-24T09:00:00Z" },
        { location: "Mediterranean Sea", eta: "2026-04-26T18:00:00Z" },
        { location: "Rotterdam", eta: "2026-04-30T10:00:00Z" }
      ]
    },
    alternatives: [
      {
        id: "RT-002",
        name: "Cape of Good Hope",
        distance: "24,100 km",
        estimatedTime: "28 days",
        cost: "$38,200",
        riskScore: 0.22,
        isCurrent: false,
        isAiOptimized: true,
        waypoints: [
          { location: "Shanghai", eta: "2026-04-18T08:00:00Z" },
          { location: "Cape Town", eta: "2026-04-27T12:00:00Z" },
          { location: "Atlantic Ocean", eta: "2026-05-03T08:00:00Z" },
          { location: "Rotterdam", eta: "2026-05-07T10:00:00Z" }
        ]
      },
      {
        id: "RT-003",
        name: "Arctic Northern Route",
        distance: "15,200 km",
        estimatedTime: "18 days",
        cost: "$55,400",
        riskScore: 0.71,
        isCurrent: false,
        isAiOptimized: false,
        waypoints: [
          { location: "Shanghai", eta: "2026-04-18T08:00:00Z" },
          { location: "Bering Strait", eta: "2026-04-22T06:00:00Z" },
          { location: "Arctic Ocean", eta: "2026-04-25T12:00:00Z" },
          { location: "Rotterdam", eta: "2026-05-06T08:00:00Z" }
        ]
      }
    ]
  },
  "SHP-003": {
    shipmentId: "SHP-003",
    selectedRouteId: "RT-010",
    currentRoute: {
      id: "RT-010",
      name: "Standard Suez Route",
      distance: "21,200 km",
      estimatedTime: "26 days",
      cost: "$51,000",
      riskScore: 0.74,
      isCurrent: true,
      isAiOptimized: false,
      waypoints: [
        { location: "Hamburg", eta: "2026-04-16T10:00:00Z" },
        { location: "Port Said", eta: "2026-04-21T08:00:00Z" },
        { location: "Red Sea", eta: "2026-04-23T16:00:00Z" },
        { location: "Mumbai", eta: "2026-04-28T10:00:00Z" }
      ]
    },
    alternatives: [
      {
        id: "RT-011",
        name: "AI Optimized — Cape Route",
        distance: "25,800 km",
        estimatedTime: "31 days",
        cost: "$44,500",
        riskScore: 0.18,
        isCurrent: false,
        isAiOptimized: true,
        waypoints: [
          { location: "Hamburg", eta: "2026-04-16T10:00:00Z" },
          { location: "Cape Town", eta: "2026-04-26T14:00:00Z" },
          { location: "Durban", eta: "2026-04-29T08:00:00Z" },
          { location: "Mumbai", eta: "2026-05-05T12:00:00Z" }
        ]
      }
    ]
  }
};
function generateDefaultRoutes(shipmentId) {
  return {
    shipmentId,
    selectedRouteId: `RT-DEFAULT-${shipmentId}`,
    currentRoute: {
      id: `RT-DEFAULT-${shipmentId}`,
      name: "Standard Ocean Route",
      distance: "18,000 km",
      estimatedTime: "21 days",
      cost: "$38,000",
      riskScore: 0.35,
      isCurrent: true,
      isAiOptimized: false,
      waypoints: [
        {
          location: "Origin Port",
          eta: new Date(Date.now() + 864e5).toISOString()
        },
        {
          location: "Mid Ocean",
          eta: new Date(Date.now() + 7 * 864e5).toISOString()
        },
        {
          location: "Destination Port",
          eta: new Date(Date.now() + 21 * 864e5).toISOString()
        }
      ]
    },
    alternatives: [
      {
        id: `RT-ALT-${shipmentId}`,
        name: "AI Optimized Route",
        distance: "19,200 km",
        estimatedTime: "20 days",
        cost: "$36,500",
        riskScore: 0.18,
        isCurrent: false,
        isAiOptimized: true,
        waypoints: [
          {
            location: "Origin Port",
            eta: new Date(Date.now() + 864e5).toISOString()
          },
          {
            location: "Optimized Waypoint",
            eta: new Date(Date.now() + 6 * 864e5).toISOString()
          },
          {
            location: "Destination Port",
            eta: new Date(Date.now() + 20 * 864e5).toISOString()
          }
        ]
      }
    ]
  };
}
function useRoutes(shipmentId) {
  return useQuery({
    queryKey: ["routes", shipmentId],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      return MOCK_ROUTES[shipmentId] ?? generateDefaultRoutes(shipmentId);
    },
    enabled: !!shipmentId,
    staleTime: 3e4
  });
}
function useAcceptRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ shipmentId, routeId }) => {
      await new Promise((r) => setTimeout(r, 600));
      const options = MOCK_ROUTES[shipmentId];
      if (!options) throw new Error("Shipment not found");
      const route = options.currentRoute.id === routeId ? options.currentRoute : options.alternatives.find((r) => r.id === routeId);
      if (!route) throw new Error("Route not found");
      return { success: true, route };
    },
    onSuccess: (_, { shipmentId }) => {
      queryClient.invalidateQueries({ queryKey: ["routes", shipmentId] });
    }
  });
}
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}
function pctDiff(current, alt) {
  const pct = Math.round((current - alt) / current * 100);
  return { pct: Math.abs(pct), better: pct > 0 };
}
function parseNum(s) {
  return Number.parseFloat(s.replace(/[^0-9.]/g, ""));
}
function WaypointTimeline({ waypoints }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: waypoints.map((wp, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-stretch gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center w-4 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-[#555] flex-shrink-0 mt-1" }),
      idx < waypoints.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px flex-1 my-0.5 bg-[#222]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `pb-2.5 ${idx === waypoints.length - 1 ? "pb-0" : ""}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#888]", children: wp.location }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-[#444]", children: formatDate(wp.eta) })
        ]
      }
    )
  ] }, wp.location)) });
}
const VARIANT_LABELS = {
  current: "CURRENT ROUTE",
  primary: "AI OPTIMIZED — PRIMARY",
  secondary: "AI OPTIMIZED — SECONDARY"
};
function RouteDetailCard({
  route,
  variant,
  currentRoute,
  isAccepted,
  isOtherAccepted,
  onAccept,
  isPending,
  index
}) {
  const showBadges = variant !== "current";
  const distDiff = pctDiff(
    parseNum(currentRoute.distance),
    parseNum(route.distance)
  );
  const timeDiff = pctDiff(
    parseNum(currentRoute.estimatedTime),
    parseNum(route.estimatedTime)
  );
  const costDiff = pctDiff(parseNum(currentRoute.cost), parseNum(route.cost));
  const riskDiff = pctDiff(currentRoute.riskScore, route.riskScore);
  const riskPct = Math.round(route.riskScore * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, delay: index * 0.08 },
      "data-ocid": `routes.route_card.${index}`,
      className: "bg-[#111] border border-[#1a1a1a] flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 border-b border-[#1a1a1a]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-3", children: VARIANT_LABELS[variant] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-white tracking-[-0.02em] leading-tight", children: route.name }),
          isAccepted && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-[#e8e8e8]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#e8e8e8] uppercase tracking-widest", children: "ACTIVE" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 divide-x divide-[#1a1a1a] border-b border-[#1a1a1a]", children: [
          { label: "COST", value: route.cost },
          { label: "DISTANCE", value: route.distance },
          { label: "EST. TIME", value: route.estimatedTime }
        ].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-2", children: m.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-white tracking-[-0.02em] leading-none", children: m.value.split(" ")[0] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[#555] mt-1", children: m.value.split(" ").slice(1).join(" ") })
        ] }, m.label)) }),
        showBadges && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-5 border-b border-[#1a1a1a] flex flex-wrap gap-4", children: [
          timeDiff.better && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-0.5", children: "TIME" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#e8e8e8] text-sm font-bold", children: [
              "↑ ",
              timeDiff.pct,
              "% faster"
            ] })
          ] }),
          costDiff.better && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-0.5", children: "COST" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#e8e8e8] text-sm font-bold", children: [
              "↑ ",
              costDiff.pct,
              "% cheaper"
            ] })
          ] }),
          riskDiff.better && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-0.5", children: "RISK" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#e8e8e8] text-sm font-bold", children: [
              "↑ ",
              riskDiff.pct,
              "% safer"
            ] })
          ] }),
          distDiff.better && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-0.5", children: "DISTANCE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#e8e8e8] text-sm font-bold", children: [
              "↑ ",
              distDiff.pct,
              "% shorter"
            ] })
          ] }),
          !timeDiff.better && !costDiff.better && !riskDiff.better && !distDiff.better && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[#555]", children: "No improvement over current route" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-5 border-b border-[#1a1a1a]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555]", children: "RISK SCORE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-[#888]", children: [
              riskPct,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-[#222] relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute left-0 top-0 h-px transition-all duration-700",
              style: {
                width: `${riskPct}%`,
                background: variant === "current" ? "#444" : "#e8e8e8"
              }
            }
          ) }),
          route.riskScore >= 0.6 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3 text-red-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-red-500 uppercase tracking-widest", children: "ELEVATED RISK" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-5 flex-1 border-b border-[#1a1a1a]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555] mb-4", children: "WAYPOINTS" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WaypointTimeline, { waypoints: route.waypoints })
        ] }),
        variant !== "current" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-6 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onAccept,
              disabled: isPending || isOtherAccepted,
              "data-ocid": `routes.accept_route_button.${index}`,
              className: [
                "flex-1 flex items-center justify-center gap-2 border text-[11px] uppercase tracking-widest px-8 py-3 transition-colors duration-200",
                isAccepted ? "border-[#e8e8e8] text-[#e8e8e8] cursor-default" : isOtherAccepted ? "border-[#222] text-[#333] cursor-not-allowed" : "border-white text-white hover:bg-white hover:text-black"
              ].join(" "),
              children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }),
                "APPLYING..."
              ] }) : isAccepted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5" }),
                "ROUTE ACTIVE"
              ] }) : "ACCEPT ROUTE"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `routes.reject_route_button.${index}`,
              disabled: isAccepted || isOtherAccepted,
              className: "border border-[#333] text-[#555] text-[11px] uppercase tracking-widest px-4 py-3 hover:border-white hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed",
              children: "REJECT"
            }
          )
        ] })
      ]
    }
  );
}
function RoutePanel({
  options,
  shipmentId
}) {
  var _a2, _b;
  const [activeRouteId, setActiveRouteId] = reactExports.useState(
    options.selectedRouteId
  );
  const acceptRoute = useAcceptRoute();
  const handleAccept = (routeId) => {
    acceptRoute.mutate(
      { shipmentId, routeId },
      { onSuccess: () => setActiveRouteId(routeId) }
    );
  };
  const alt1 = options.alternatives[0];
  const alt2 = options.alternatives[1];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", "data-ocid": "routes.route_panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: acceptRoute.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
        className: "flex items-center gap-3 border border-[#1a1a1a] bg-[#111] px-6 py-4",
        "data-ocid": "routes.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-[#e8e8e8] flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#e8e8e8]", children: "ROUTE SUCCESSFULLY ACCEPTED" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#555] mt-0.5", children: [
              "Shipment ",
              shipmentId,
              " will follow the optimized path."
            ] })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RouteDetailCard,
        {
          route: options.currentRoute,
          variant: "current",
          currentRoute: options.currentRoute,
          isAccepted: false,
          isOtherAccepted: false,
          onAccept: () => {
          },
          isPending: false,
          index: 1
        }
      ),
      alt1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RouteDetailCard,
        {
          route: alt1,
          variant: "primary",
          currentRoute: options.currentRoute,
          isAccepted: activeRouteId === alt1.id && acceptRoute.isSuccess,
          isOtherAccepted: acceptRoute.isSuccess && activeRouteId !== alt1.id,
          onAccept: () => handleAccept(alt1.id),
          isPending: acceptRoute.isPending && ((_a2 = acceptRoute.variables) == null ? void 0 : _a2.routeId) === alt1.id,
          index: 2
        }
      ),
      alt2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RouteDetailCard,
        {
          route: alt2,
          variant: "secondary",
          currentRoute: options.currentRoute,
          isAccepted: activeRouteId === alt2.id && acceptRoute.isSuccess,
          isOtherAccepted: acceptRoute.isSuccess && activeRouteId !== alt2.id,
          onAccept: () => handleAccept(alt2.id),
          isPending: acceptRoute.isPending && ((_b = acceptRoute.variables) == null ? void 0 : _b.routeId) === alt2.id,
          index: 3
        }
      )
    ] }),
    alt1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "border border-[#1a1a1a]",
        "data-ocid": "routes.comparison_bars",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-8 py-6 border-b border-[#1a1a1a]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555]", children: "PERFORMANCE COMPARISON — CURRENT VS AI OPTIMIZED" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#1a1a1a]", children: [
            {
              label: "DISTANCE",
              current: parseNum(options.currentRoute.distance),
              alt: parseNum(alt1.distance),
              unit: "km"
            },
            {
              label: "TIME",
              current: parseNum(options.currentRoute.estimatedTime),
              alt: parseNum(alt1.estimatedTime),
              unit: "d"
            },
            {
              label: "COST",
              current: parseNum(options.currentRoute.cost),
              alt: parseNum(alt1.cost),
              unit: "$"
            },
            {
              label: "RISK",
              current: options.currentRoute.riskScore * 100,
              alt: alt1.riskScore * 100,
              unit: "%"
            }
          ].map((m, idx) => {
            const maxV = Math.max(m.current, m.alt);
            const currentPct = maxV > 0 ? m.current / maxV * 100 : 0;
            const altPct = maxV > 0 ? m.alt / maxV * 100 : 0;
            const altBetter = m.alt < m.current;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#555]", children: m.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#555]", children: "CURRENT" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#888]", children: m.label === "COST" ? `$${Math.round(m.current).toLocaleString()}` : m.label === "RISK" ? `${Math.round(m.current)}%` : `${Math.round(m.current)}${m.unit}` })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-[#222]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { width: 0 },
                    animate: { width: `${currentPct}%` },
                    transition: { duration: 0.8, delay: idx * 0.1 },
                    className: "h-px bg-[#444]"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-[#555]", children: "AI OPT." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-mono text-[10px] ${altBetter ? "text-[#e8e8e8]" : "text-[#666]"}`,
                      children: m.label === "COST" ? `$${Math.round(m.alt).toLocaleString()}` : m.label === "RISK" ? `${Math.round(m.alt)}%` : `${Math.round(m.alt)}${m.unit}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-[#222]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { width: 0 },
                    animate: { width: `${altPct}%` },
                    transition: { duration: 0.8, delay: idx * 0.1 + 0.2 },
                    className: "h-px",
                    style: { background: altBetter ? "#e8e8e8" : "#444" }
                  }
                ) })
              ] })
            ] }, m.label);
          }) })
        ]
      }
    )
  ] });
}
function ShipmentDropdown({
  shipments,
  selectedId,
  onChange
}) {
  const [open, setOpen] = reactExports.useState(false);
  const selected = shipments.find((s) => s.id === selectedId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "routes.shipment_selector", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((v) => !v),
        "data-ocid": "routes.shipment_dropdown_toggle",
        className: "w-full flex items-center justify-between gap-3 border border-[#333] bg-[#111] px-6 py-4 text-left hover:border-white transition-colors duration-200",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-[#555] uppercase tracking-widest flex-shrink-0", children: "SHIPMENT" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-white uppercase tracking-widest", children: (selected == null ? void 0 : selected.id) ?? "SELECT SHIPMENT" }),
            selected && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[#555] truncate", children: [
              selected.origin,
              " → ",
              selected.destination
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              animate: { rotate: open ? 180 : 0 },
              transition: { duration: 0.2 },
              className: "flex-shrink-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-[#555]" })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -4, scaleY: 0.97 },
        animate: { opacity: 1, y: 0, scaleY: 1 },
        exit: { opacity: 0, y: -4, scaleY: 0.97 },
        transition: { duration: 0.15 },
        className: "absolute top-full mt-px left-0 right-0 z-50 bg-[#111] border border-[#333] overflow-hidden",
        style: { transformOrigin: "top" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-64 overflow-y-auto", children: shipments.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              onChange(s.id);
              setOpen(false);
            },
            "data-ocid": `routes.shipment_item.${i + 1}`,
            className: [
              "w-full flex items-center gap-4 px-6 py-4 text-left border-b border-[#1a1a1a] last:border-b-0 hover:bg-[#161616] transition-colors duration-150",
              s.id === selectedId ? "bg-[#161616]" : ""
            ].join(" "),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: [
                    "font-mono text-[10px] uppercase tracking-widest",
                    s.delayRisk === "Critical" ? "text-red-500" : "text-[#555]"
                  ].join(" "),
                  children: s.delayRisk.toUpperCase()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-white", children: s.id }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[#555] truncate", children: [
                s.origin,
                " → ",
                s.destination
              ] }),
              s.id === selectedId && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-[#e8e8e8] flex-shrink-0 ml-auto" })
            ]
          },
          s.id
        )) })
      }
    ) })
  ] });
}
function RoutesPage() {
  const { data: shipments, isLoading: loadingShipments } = useShipments();
  const [selectedShipment, setSelectedShipment] = reactExports.useState("SHP-001");
  const { data: routeOptions, isLoading: loadingRoutes } = useRoutes(selectedShipment);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-24",
      "data-ocid": "routes.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: "mb-12",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555] mb-3", children: "04 — ROUTE OPTIMIZATION" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-5xl font-bold tracking-[-0.02em] uppercase text-white leading-none", children: [
                "AI ROUTE",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden sm:block" }),
                " OPTIMIZATION"
              ] })
            ]
          }
        ),
        loadingShipments ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-3 border border-[#1a1a1a] bg-[#111] px-6 py-4 mb-10",
            "data-ocid": "routes.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-[#555]", children: "LOADING SHIPMENTS..." })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ShipmentDropdown,
          {
            shipments: shipments ?? [],
            selectedId: selectedShipment,
            onChange: setSelectedShipment
          }
        ) }),
        loadingRoutes ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "border border-[#1a1a1a] flex items-center justify-center h-64",
            "data-ocid": "routes.routes_loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-6 h-6 text-[#555] animate-spin" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-[#555]", children: "CALCULATING ROUTES" })
            ] })
          }
        ) : routeOptions ? /* @__PURE__ */ jsxRuntimeExports.jsx(RoutePanel, { options: routeOptions, shipmentId: selectedShipment }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "border border-[#1a1a1a] flex items-center justify-center h-64",
            "data-ocid": "routes.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-6 h-6 text-[#333] mx-auto" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-widest text-[#555]", children: "SELECT A SHIPMENT TO VIEW ROUTE OPTIONS" })
            ] })
          }
        )
      ]
    }
  );
}
export {
  RoutesPage as default
};
