import { u as useQuery } from "./useQuery-CIsSR3JF.js";
const MOCK_ALERTS = [
  {
    id: "ALT-001",
    shipmentId: "SHP-004",
    alertType: "PortDelay",
    severity: "Critical",
    timestamp: Date.now() - 18e5,
    description: "Singapore port congestion causing 48h delay. Berth allocation suspended due to labor dispute.",
    location: "Singapore Port",
    resolved: false
  },
  {
    id: "ALT-002",
    shipmentId: "SHP-003",
    alertType: "Weather",
    severity: "High",
    timestamp: Date.now() - 36e5,
    description: "Cyclonic storm system developing in the Arabian Sea. Vessel rerouting required.",
    location: "Arabian Sea",
    resolved: false
  },
  {
    id: "ALT-003",
    shipmentId: "SHP-001",
    alertType: "Traffic",
    severity: "Medium",
    timestamp: Date.now() - 72e5,
    description: "Suez Canal transit queue exceeds 72 vessels. 18-hour wait estimated.",
    location: "Suez Canal Anchorage",
    resolved: false
  },
  {
    id: "ALT-004",
    shipmentId: "SHP-003",
    alertType: "CustomsHold",
    severity: "High",
    timestamp: Date.now() - 144e5,
    description: "Customs inspection flagged for compliance review. Documentation audit required.",
    location: "Port Said, Egypt",
    resolved: false
  },
  {
    id: "ALT-005",
    shipmentId: "SHP-002",
    alertType: "EquipmentFailure",
    severity: "Low",
    timestamp: Date.now() - 216e5,
    description: "Reefer unit #4 temperature deviation detected. Backup system activated.",
    location: "Pacific Ocean",
    resolved: true
  },
  {
    id: "ALT-006",
    shipmentId: "SHP-005",
    alertType: "StrikeAction",
    severity: "Medium",
    timestamp: Date.now() - 288e5,
    description: "Dockers union strike action planned at Felixstowe. Contingency routing activated.",
    location: "Felixstowe, UK",
    resolved: false
  },
  {
    id: "ALT-007",
    shipmentId: "SHP-006",
    alertType: "Weather",
    severity: "Low",
    timestamp: Date.now() - 36e6,
    description: "Typhoon Hinnamnor dissipating. Route cleared for departure.",
    location: "Sea of Japan",
    resolved: true
  }
];
function useAlerts() {
  return useQuery({
    queryKey: ["alerts"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return MOCK_ALERTS;
    },
    refetchInterval: 5e3,
    staleTime: 3e3
  });
}
export {
  useAlerts as u
};
