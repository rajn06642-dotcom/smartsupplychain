import { useQuery } from "@tanstack/react-query";
import type { UserProfile } from "../types";

const MOCK_PROFILE: UserProfile = {
  id: "USR-001",
  name: "Aria Chen",
  email: "aria.chen@nexlogix.io",
  role: "Admin",
  joinDate: "2024-01-15",
  lastLogin: new Date(Date.now() - 3_600_000).toISOString(),
  activityLog: [
    {
      timestamp: Date.now() - 900_000,
      action: "Login",
      details:
        "Authenticated via Internet Identity from Singapore — IP 103.22.xx.xx",
    },
    {
      timestamp: Date.now() - 3_600_000,
      action: "Route Accepted",
      details:
        "Approved AI-optimized alternate route for SHP-003 via Cape of Good Hope",
    },
    {
      timestamp: Date.now() - 7_200_000,
      action: "Alert Resolved",
      details:
        "Marked ALT-005 as resolved — reefer unit repaired at Durban port",
    },
    {
      timestamp: Date.now() - 10_800_000,
      action: "Alert Acknowledged",
      details:
        "Acknowledged weather disruption ALT-012 for SHP-008 — monitoring status",
    },
    {
      timestamp: Date.now() - 14_400_000,
      action: "Report Generated",
      details: "Auto-generated weekly disruption summary for week 15, 2026",
    },
    {
      timestamp: Date.now() - 28_800_000,
      action: "Analytics Export",
      details: "Exported Q1 2026 disruption analysis report to CSV format",
    },
    {
      timestamp: Date.now() - 43_200_000,
      action: "Route Rejected",
      details:
        "Rejected proposed route for SHP-011 — cost exceeds approved budget threshold",
    },
    {
      timestamp: Date.now() - 57_600_000,
      action: "Settings Updated",
      details:
        "Enabled Critical alert notifications via email and real-time banners",
    },
    {
      timestamp: Date.now() - 86_400_000,
      action: "Shipment Created",
      details: "Initiated SHP-006 from Busan to Vancouver — 42 TEU mixed cargo",
    },
    {
      timestamp: Date.now() - 172_800_000,
      action: "Security Check",
      details:
        "Completed quarterly access review for team accounts — 2 revoked",
    },
    {
      timestamp: Date.now() - 259_200_000,
      action: "Profile Updated",
      details:
        "Updated notification preferences and regional timezone settings",
    },
    {
      timestamp: Date.now() - 345_600_000,
      action: "System Audit",
      details:
        "Performed system-wide audit of active shipment routes — 18 routes validated",
    },
    {
      timestamp: Date.now() - 432_000_000,
      action: "Analytics Export",
      details: "Exported carrier performance benchmarking data for Q4 2025",
    },
    {
      timestamp: Date.now() - 518_400_000,
      action: "Shipment Created",
      details:
        "Initiated SHP-002 from Rotterdam to Colombo — 60 TEU electronics",
    },
  ],
};

export function useProfile() {
  return useQuery<UserProfile>({
    queryKey: ["profile"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 250));
      return MOCK_PROFILE;
    },
    staleTime: 60_000,
  });
}
