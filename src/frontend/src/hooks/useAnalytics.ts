import { useQuery } from "@tanstack/react-query";
import type { Analytics } from "../types";

export type DateRange = "30d" | "90d" | "180d" | "365d";

const MONTHS_12: Analytics["monthlyKpis"] = [
  {
    month: "May",
    onTimeDeliveryPct: 83.1,
    totalShipments: 201,
    delayedShipments: 34,
    disruptionCount: 15,
  },
  {
    month: "Jun",
    onTimeDeliveryPct: 80.4,
    totalShipments: 188,
    delayedShipments: 37,
    disruptionCount: 21,
  },
  {
    month: "Jul",
    onTimeDeliveryPct: 78.9,
    totalShipments: 195,
    delayedShipments: 41,
    disruptionCount: 26,
  },
  {
    month: "Aug",
    onTimeDeliveryPct: 82.3,
    totalShipments: 209,
    delayedShipments: 37,
    disruptionCount: 19,
  },
  {
    month: "Sep",
    onTimeDeliveryPct: 85.7,
    totalShipments: 222,
    delayedShipments: 32,
    disruptionCount: 13,
  },
  {
    month: "Oct",
    onTimeDeliveryPct: 84.2,
    totalShipments: 198,
    delayedShipments: 31,
    disruptionCount: 12,
  },
  {
    month: "Nov",
    onTimeDeliveryPct: 81.7,
    totalShipments: 214,
    delayedShipments: 39,
    disruptionCount: 18,
  },
  {
    month: "Dec",
    onTimeDeliveryPct: 79.3,
    totalShipments: 231,
    delayedShipments: 48,
    disruptionCount: 24,
  },
  {
    month: "Jan",
    onTimeDeliveryPct: 82.5,
    totalShipments: 219,
    delayedShipments: 38,
    disruptionCount: 16,
  },
  {
    month: "Feb",
    onTimeDeliveryPct: 85.1,
    totalShipments: 226,
    delayedShipments: 34,
    disruptionCount: 14,
  },
  {
    month: "Mar",
    onTimeDeliveryPct: 88.6,
    totalShipments: 238,
    delayedShipments: 27,
    disruptionCount: 11,
  },
  {
    month: "Apr",
    onTimeDeliveryPct: 87.4,
    totalShipments: 247,
    delayedShipments: 31,
    disruptionCount: 18,
  },
];

const RANGE_MONTHS: Record<DateRange, number> = {
  "30d": 1,
  "90d": 3,
  "180d": 6,
  "365d": 12,
};

const BASE_ANALYTICS: Analytics = {
  totalActiveShipments: 247,
  totalAlerts: 18,
  avgOnTimeDeliveryPct: 87.4,
  monthlyKpis: MONTHS_12,
  shipmentsByRegion: [
    { region: "Asia Pacific", count: 89 },
    { region: "Europe", count: 67 },
    { region: "North America", count: 54 },
    { region: "Middle East", count: 22 },
    { region: "South Asia", count: 15 },
    { region: "Africa", count: 11 },
  ],
  disruptionsByType: [
    { disruptionType: "Weather", count: 32 },
    { disruptionType: "Port Delay", count: 28 },
    { disruptionType: "Traffic", count: 19 },
    { disruptionType: "Customs Hold", count: 14 },
    { disruptionType: "Equipment Failure", count: 9 },
    { disruptionType: "Strike Action", count: 6 },
  ],
  regionEfficiency: [
    { region: "Asia Pacific", efficiency: 88 },
    { region: "Europe", efficiency: 91 },
    { region: "North America", efficiency: 94 },
    { region: "Middle East", efficiency: 76 },
    { region: "South Asia", efficiency: 72 },
    { region: "Africa", efficiency: 65 },
  ],
};

export function useAnalytics(range: DateRange = "90d") {
  const months = RANGE_MONTHS[range];
  return useQuery<Analytics>({
    queryKey: ["analytics", range],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      const sliced = MONTHS_12.slice(-months);
      const avg =
        sliced.reduce((acc, m) => acc + m.onTimeDeliveryPct, 0) / sliced.length;
      const totalDisruptions = sliced.reduce(
        (acc, m) => acc + m.disruptionCount,
        0,
      );
      return {
        ...BASE_ANALYTICS,
        monthlyKpis: sliced,
        avgOnTimeDeliveryPct: Math.round(avg * 10) / 10,
        totalActiveShipments: sliced.at(-1)?.totalShipments ?? 247,
        totalAlerts: totalDisruptions,
      };
    },
    staleTime: 30_000,
  });
}
