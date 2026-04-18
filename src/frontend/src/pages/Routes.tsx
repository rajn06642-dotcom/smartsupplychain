import {
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  Loader2,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAcceptRoute, useRoutes } from "../hooks/useRoutes";
import { useShipments } from "../hooks/useShipments";
import type { Route, RouteOptions } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function pctDiff(
  current: number,
  alt: number,
): { pct: number; better: boolean } {
  const pct = Math.round(((current - alt) / current) * 100);
  return { pct: Math.abs(pct), better: pct > 0 };
}

function parseNum(s: string): number {
  return Number.parseFloat(s.replace(/[^0-9.]/g, ""));
}

// ─── Waypoint Timeline ────────────────────────────────────────────────────────

function WaypointTimeline({ waypoints }: { waypoints: Route["waypoints"] }) {
  return (
    <div className="space-y-0">
      {waypoints.map((wp, idx) => (
        <div key={wp.location} className="flex items-stretch gap-3">
          <div className="flex flex-col items-center w-4 flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-[#555] flex-shrink-0 mt-1" />
            {idx < waypoints.length - 1 && (
              <div className="w-px flex-1 my-0.5 bg-[#222]" />
            )}
          </div>
          <div
            className={`pb-2.5 ${idx === waypoints.length - 1 ? "pb-0" : ""}`}
          >
            <p className="text-xs text-[#888]">{wp.location}</p>
            <p className="font-mono text-[10px] text-[#444]">
              {formatDate(wp.eta)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Route Card ───────────────────────────────────────────────────────────────

type RouteVariant = "current" | "primary" | "secondary";

const VARIANT_LABELS: Record<RouteVariant, string> = {
  current: "CURRENT ROUTE",
  primary: "AI OPTIMIZED — PRIMARY",
  secondary: "AI OPTIMIZED — SECONDARY",
};

function RouteDetailCard({
  route,
  variant,
  currentRoute,
  isAccepted,
  isOtherAccepted,
  onAccept,
  isPending,
  index,
}: {
  route: Route;
  variant: RouteVariant;
  currentRoute: Route;
  isAccepted: boolean;
  isOtherAccepted: boolean;
  onAccept: () => void;
  isPending: boolean;
  index: number;
}) {
  const showBadges = variant !== "current";
  const distDiff = pctDiff(
    parseNum(currentRoute.distance),
    parseNum(route.distance),
  );
  const timeDiff = pctDiff(
    parseNum(currentRoute.estimatedTime),
    parseNum(route.estimatedTime),
  );
  const costDiff = pctDiff(parseNum(currentRoute.cost), parseNum(route.cost));
  const riskDiff = pctDiff(currentRoute.riskScore, route.riskScore);

  const riskPct = Math.round(route.riskScore * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      data-ocid={`routes.route_card.${index}`}
      className="bg-[#111] border border-[#1a1a1a] flex flex-col"
    >
      {/* Header */}
      <div className="p-8 border-b border-[#1a1a1a]">
        <p className="text-[10px] uppercase tracking-widest text-[#555] mb-3">
          {VARIANT_LABELS[variant]}
        </p>
        <h3 className="text-2xl font-bold text-white tracking-[-0.02em] leading-tight">
          {route.name}
        </h3>
        {isAccepted && (
          <div className="flex items-center gap-1.5 mt-2">
            <CheckCircle className="w-3 h-3 text-[#e8e8e8]" />
            <span className="font-mono text-[10px] text-[#e8e8e8] uppercase tracking-widest">
              ACTIVE
            </span>
          </div>
        )}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 divide-x divide-[#1a1a1a] border-b border-[#1a1a1a]">
        {[
          { label: "COST", value: route.cost },
          { label: "DISTANCE", value: route.distance },
          { label: "EST. TIME", value: route.estimatedTime },
        ].map((m) => (
          <div key={m.label} className="p-6">
            <p className="text-[10px] uppercase tracking-widest text-[#555] mb-2">
              {m.label}
            </p>
            <p className="text-3xl font-bold text-white tracking-[-0.02em] leading-none">
              {m.value.split(" ")[0]}
            </p>
            <p className="text-[11px] text-[#555] mt-1">
              {m.value.split(" ").slice(1).join(" ")}
            </p>
          </div>
        ))}
      </div>

      {/* Improvement % for AI alternatives */}
      {showBadges && (
        <div className="px-8 py-5 border-b border-[#1a1a1a] flex flex-wrap gap-4">
          {timeDiff.better && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-0.5">
                TIME
              </p>
              <p className="text-[#e8e8e8] text-sm font-bold">
                ↑ {timeDiff.pct}% faster
              </p>
            </div>
          )}
          {costDiff.better && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-0.5">
                COST
              </p>
              <p className="text-[#e8e8e8] text-sm font-bold">
                ↑ {costDiff.pct}% cheaper
              </p>
            </div>
          )}
          {riskDiff.better && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-0.5">
                RISK
              </p>
              <p className="text-[#e8e8e8] text-sm font-bold">
                ↑ {riskDiff.pct}% safer
              </p>
            </div>
          )}
          {distDiff.better && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-0.5">
                DISTANCE
              </p>
              <p className="text-[#e8e8e8] text-sm font-bold">
                ↑ {distDiff.pct}% shorter
              </p>
            </div>
          )}
          {!timeDiff.better &&
            !costDiff.better &&
            !riskDiff.better &&
            !distDiff.better && (
              <p className="text-[11px] text-[#555]">
                No improvement over current route
              </p>
            )}
        </div>
      )}

      {/* Risk bar */}
      <div className="px-8 py-5 border-b border-[#1a1a1a]">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] uppercase tracking-widest text-[#555]">
            RISK SCORE
          </p>
          <span className="font-mono text-[11px] text-[#888]">{riskPct}%</span>
        </div>
        <div className="h-px bg-[#222] relative">
          <div
            className="absolute left-0 top-0 h-px transition-all duration-700"
            style={{
              width: `${riskPct}%`,
              background: variant === "current" ? "#444" : "#e8e8e8",
            }}
          />
        </div>
        {route.riskScore >= 0.6 && (
          <div className="flex items-center gap-1.5 mt-2">
            <AlertTriangle className="w-3 h-3 text-red-500" />
            <span className="font-mono text-[10px] text-red-500 uppercase tracking-widest">
              ELEVATED RISK
            </span>
          </div>
        )}
      </div>

      {/* Waypoints */}
      <div className="px-8 py-5 flex-1 border-b border-[#1a1a1a]">
        <p className="text-[10px] uppercase tracking-widest text-[#555] mb-4">
          WAYPOINTS
        </p>
        <WaypointTimeline waypoints={route.waypoints} />
      </div>

      {/* Accept/Reject buttons */}
      {variant !== "current" && (
        <div className="px-8 py-6 flex gap-3">
          <button
            type="button"
            onClick={onAccept}
            disabled={isPending || isOtherAccepted}
            data-ocid={`routes.accept_route_button.${index}`}
            className={[
              "flex-1 flex items-center justify-center gap-2 border text-[11px] uppercase tracking-widest px-8 py-3 transition-colors duration-200",
              isAccepted
                ? "border-[#e8e8e8] text-[#e8e8e8] cursor-default"
                : isOtherAccepted
                  ? "border-[#222] text-[#333] cursor-not-allowed"
                  : "border-white text-white hover:bg-white hover:text-black",
            ].join(" ")}
          >
            {isPending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                APPLYING...
              </>
            ) : isAccepted ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                ROUTE ACTIVE
              </>
            ) : (
              "ACCEPT ROUTE"
            )}
          </button>
          <button
            type="button"
            data-ocid={`routes.reject_route_button.${index}`}
            disabled={isAccepted || isOtherAccepted}
            className="border border-[#333] text-[#555] text-[11px] uppercase tracking-widest px-4 py-3 hover:border-white hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            REJECT
          </button>
        </div>
      )}
    </motion.div>
  );
}

// ─── Route Panel ──────────────────────────────────────────────────────────────

function RoutePanel({
  options,
  shipmentId,
}: { options: RouteOptions; shipmentId: string }) {
  const [activeRouteId, setActiveRouteId] = useState<string>(
    options.selectedRouteId,
  );
  const acceptRoute = useAcceptRoute();

  const handleAccept = (routeId: string) => {
    acceptRoute.mutate(
      { shipmentId, routeId },
      { onSuccess: () => setActiveRouteId(routeId) },
    );
  };

  const alt1 = options.alternatives[0];
  const alt2 = options.alternatives[1];

  return (
    <div className="space-y-8" data-ocid="routes.route_panel">
      {/* Success banner */}
      <AnimatePresence>
        {acceptRoute.isSuccess && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-3 border border-[#1a1a1a] bg-[#111] px-6 py-4"
            data-ocid="routes.success_state"
          >
            <CheckCircle className="w-4 h-4 text-[#e8e8e8] flex-shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#e8e8e8]">
                ROUTE SUCCESSFULLY ACCEPTED
              </p>
              <p className="text-xs text-[#555] mt-0.5">
                Shipment {shipmentId} will follow the optimized path.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a]">
        <RouteDetailCard
          route={options.currentRoute}
          variant="current"
          currentRoute={options.currentRoute}
          isAccepted={false}
          isOtherAccepted={false}
          onAccept={() => {}}
          isPending={false}
          index={1}
        />
        {alt1 && (
          <RouteDetailCard
            route={alt1}
            variant="primary"
            currentRoute={options.currentRoute}
            isAccepted={activeRouteId === alt1.id && acceptRoute.isSuccess}
            isOtherAccepted={acceptRoute.isSuccess && activeRouteId !== alt1.id}
            onAccept={() => handleAccept(alt1.id)}
            isPending={
              acceptRoute.isPending &&
              acceptRoute.variables?.routeId === alt1.id
            }
            index={2}
          />
        )}
        {alt2 && (
          <RouteDetailCard
            route={alt2}
            variant="secondary"
            currentRoute={options.currentRoute}
            isAccepted={activeRouteId === alt2.id && acceptRoute.isSuccess}
            isOtherAccepted={acceptRoute.isSuccess && activeRouteId !== alt2.id}
            onAccept={() => handleAccept(alt2.id)}
            isPending={
              acceptRoute.isPending &&
              acceptRoute.variables?.routeId === alt2.id
            }
            index={3}
          />
        )}
      </div>

      {/* Performance comparison */}
      {alt1 && (
        <div
          className="border border-[#1a1a1a]"
          data-ocid="routes.comparison_bars"
        >
          <div className="px-8 py-6 border-b border-[#1a1a1a]">
            <p className="text-[11px] uppercase tracking-widest text-[#555]">
              PERFORMANCE COMPARISON — CURRENT VS AI OPTIMIZED
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#1a1a1a]">
            {[
              {
                label: "DISTANCE",
                current: parseNum(options.currentRoute.distance),
                alt: parseNum(alt1.distance),
                unit: "km",
              },
              {
                label: "TIME",
                current: parseNum(options.currentRoute.estimatedTime),
                alt: parseNum(alt1.estimatedTime),
                unit: "d",
              },
              {
                label: "COST",
                current: parseNum(options.currentRoute.cost),
                alt: parseNum(alt1.cost),
                unit: "$",
              },
              {
                label: "RISK",
                current: options.currentRoute.riskScore * 100,
                alt: alt1.riskScore * 100,
                unit: "%",
              },
            ].map((m, idx) => {
              const maxV = Math.max(m.current, m.alt);
              const currentPct = maxV > 0 ? (m.current / maxV) * 100 : 0;
              const altPct = maxV > 0 ? (m.alt / maxV) * 100 : 0;
              const altBetter = m.alt < m.current;
              return (
                <div key={m.label} className="p-6 space-y-4">
                  <p className="text-[10px] uppercase tracking-widest text-[#555]">
                    {m.label}
                  </p>
                  {/* Current */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span className="font-mono text-[10px] text-[#555]">
                        CURRENT
                      </span>
                      <span className="font-mono text-[10px] text-[#888]">
                        {m.label === "COST"
                          ? `$${Math.round(m.current).toLocaleString()}`
                          : m.label === "RISK"
                            ? `${Math.round(m.current)}%`
                            : `${Math.round(m.current)}${m.unit}`}
                      </span>
                    </div>
                    <div className="h-px bg-[#222]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${currentPct}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                        className="h-px bg-[#444]"
                      />
                    </div>
                  </div>
                  {/* AI */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span className="font-mono text-[10px] text-[#555]">
                        AI OPT.
                      </span>
                      <span
                        className={`font-mono text-[10px] ${altBetter ? "text-[#e8e8e8]" : "text-[#666]"}`}
                      >
                        {m.label === "COST"
                          ? `$${Math.round(m.alt).toLocaleString()}`
                          : m.label === "RISK"
                            ? `${Math.round(m.alt)}%`
                            : `${Math.round(m.alt)}${m.unit}`}
                      </span>
                    </div>
                    <div className="h-px bg-[#222]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${altPct}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.1 + 0.2 }}
                        className="h-px"
                        style={{ background: altBetter ? "#e8e8e8" : "#444" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Shipment Dropdown ────────────────────────────────────────────────────────

function ShipmentDropdown({
  shipments,
  selectedId,
  onChange,
}: {
  shipments: import("../types").Shipment[];
  selectedId: string;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = shipments.find((s) => s.id === selectedId);

  return (
    <div className="relative" data-ocid="routes.shipment_selector">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-ocid="routes.shipment_dropdown_toggle"
        className="w-full flex items-center justify-between gap-3 border border-[#333] bg-[#111] px-6 py-4 text-left hover:border-white transition-colors duration-200"
      >
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-mono text-[11px] text-[#555] uppercase tracking-widest flex-shrink-0">
            SHIPMENT
          </span>
          <span className="font-mono text-[11px] text-white uppercase tracking-widest">
            {selected?.id ?? "SELECT SHIPMENT"}
          </span>
          {selected && (
            <span className="text-xs text-[#555] truncate">
              {selected.origin} → {selected.destination}
            </span>
          )}
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-4 h-4 text-[#555]" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scaleY: 0.97 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-px left-0 right-0 z-50 bg-[#111] border border-[#333] overflow-hidden"
            style={{ transformOrigin: "top" }}
          >
            <div className="max-h-64 overflow-y-auto">
              {shipments.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onChange(s.id);
                    setOpen(false);
                  }}
                  data-ocid={`routes.shipment_item.${i + 1}`}
                  className={[
                    "w-full flex items-center gap-4 px-6 py-4 text-left border-b border-[#1a1a1a] last:border-b-0 hover:bg-[#161616] transition-colors duration-150",
                    s.id === selectedId ? "bg-[#161616]" : "",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "font-mono text-[10px] uppercase tracking-widest",
                      s.delayRisk === "Critical"
                        ? "text-red-500"
                        : "text-[#555]",
                    ].join(" ")}
                  >
                    {s.delayRisk.toUpperCase()}
                  </span>
                  <span className="font-mono text-[11px] text-white">
                    {s.id}
                  </span>
                  <span className="text-xs text-[#555] truncate">
                    {s.origin} → {s.destination}
                  </span>
                  {s.id === selectedId && (
                    <CheckCircle className="w-3 h-3 text-[#e8e8e8] flex-shrink-0 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RoutesPage() {
  const { data: shipments, isLoading: loadingShipments } = useShipments();
  const [selectedShipment, setSelectedShipment] = useState("SHP-001");
  const { data: routeOptions, isLoading: loadingRoutes } =
    useRoutes(selectedShipment);

  return (
    <div
      className="max-w-[1400px] mx-auto px-8 sm:px-12 pt-16 pb-24"
      data-ocid="routes.page"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-[11px] uppercase tracking-widest text-[#555] mb-3">
          04 — ROUTE OPTIMIZATION
        </p>
        <h1 className="text-5xl font-bold tracking-[-0.02em] uppercase text-white leading-none">
          AI ROUTE
          <br className="hidden sm:block" /> OPTIMIZATION
        </h1>
      </motion.div>

      {/* Shipment selector */}
      {loadingShipments ? (
        <div
          className="flex items-center gap-3 border border-[#1a1a1a] bg-[#111] px-6 py-4 mb-10"
          data-ocid="routes.loading_state"
        >
          <span className="text-[11px] uppercase tracking-widest text-[#555]">
            LOADING SHIPMENTS...
          </span>
        </div>
      ) : (
        <div className="mb-10">
          <ShipmentDropdown
            shipments={shipments ?? []}
            selectedId={selectedShipment}
            onChange={setSelectedShipment}
          />
        </div>
      )}

      {/* Route content */}
      {loadingRoutes ? (
        <div
          className="border border-[#1a1a1a] flex items-center justify-center h-64"
          data-ocid="routes.routes_loading_state"
        >
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 text-[#555] animate-spin" />
            <span className="text-[11px] uppercase tracking-widest text-[#555]">
              CALCULATING ROUTES
            </span>
          </div>
        </div>
      ) : routeOptions ? (
        <RoutePanel options={routeOptions} shipmentId={selectedShipment} />
      ) : (
        <div
          className="border border-[#1a1a1a] flex items-center justify-center h-64"
          data-ocid="routes.empty_state"
        >
          <div className="text-center space-y-2">
            <MapPin className="w-6 h-6 text-[#333] mx-auto" />
            <p className="text-[11px] uppercase tracking-widest text-[#555]">
              SELECT A SHIPMENT TO VIEW ROUTE OPTIONS
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
