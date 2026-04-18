import { useQuery } from "@tanstack/react-query";
import type { Alert } from "../types";

const MOCK_ALERTS: Alert[] = [
  {
    id: "ALT-001",
    shipmentId: "SHP-004",
    alertType: "PortDelay",
    severity: "Critical",
    timestamp: Date.now() - 1_800_000,
    description:
      "Singapore port congestion causing 48h delay. Berth allocation suspended due to labor dispute.",
    location: "Singapore Port",
    resolved: false,
  },
  {
    id: "ALT-002",
    shipmentId: "SHP-003",
    alertType: "Weather",
    severity: "High",
    timestamp: Date.now() - 3_600_000,
    description:
      "Cyclonic storm system developing in the Arabian Sea. Vessel rerouting required.",
    location: "Arabian Sea",
    resolved: false,
  },
  {
    id: "ALT-003",
    shipmentId: "SHP-001",
    alertType: "Traffic",
    severity: "Medium",
    timestamp: Date.now() - 7_200_000,
    description:
      "Suez Canal transit queue exceeds 72 vessels. 18-hour wait estimated.",
    location: "Suez Canal Anchorage",
    resolved: false,
  },
  {
    id: "ALT-004",
    shipmentId: "SHP-003",
    alertType: "CustomsHold",
    severity: "High",
    timestamp: Date.now() - 14_400_000,
    description:
      "Customs inspection flagged for compliance review. Documentation audit required.",
    location: "Port Said, Egypt",
    resolved: false,
  },
  {
    id: "ALT-005",
    shipmentId: "SHP-002",
    alertType: "EquipmentFailure",
    severity: "Low",
    timestamp: Date.now() - 21_600_000,
    description:
      "Reefer unit #4 temperature deviation detected. Backup system activated.",
    location: "Pacific Ocean",
    resolved: true,
  },
  {
    id: "ALT-006",
    shipmentId: "SHP-005",
    alertType: "StrikeAction",
    severity: "Medium",
    timestamp: Date.now() - 28_800_000,
    description:
      "Dockers union strike action planned at Felixstowe. Contingency routing activated.",
    location: "Felixstowe, UK",
    resolved: false,
  },
  {
    id: "ALT-007",
    shipmentId: "SHP-006",
    alertType: "Weather",
    severity: "Low",
    timestamp: Date.now() - 36_000_000,
    description: "Typhoon Hinnamnor dissipating. Route cleared for departure.",
    location: "Sea of Japan",
    resolved: true,
  },
];

export function useAlerts() {
  return useQuery<Alert[]>({
    queryKey: ["alerts"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return MOCK_ALERTS;
    },
    refetchInterval: 5_000,
    staleTime: 3_000,
  });
}
