import Types "../types/profiles";

module {
  public func getProfile() : Types.UserProfile {
    {
      id = "USR-001";
      name = "Alexandra Chen";
      email = "a.chen@smartsupplychain.io";
      role = #Manager;
      joinDate = "2023-03-15";
      lastLogin = "2026-04-18T08:32:00Z";
      activityLog = [
        { timestamp = 1713398400000000000; action = "Route Optimization"; details = "Accepted AI-optimized route for SHP-003 via Cape of Good Hope" },
        { timestamp = 1713312000000000000; action = "Alert Acknowledged"; details = "Acknowledged Critical weather alert ALT-002 for Arabian Sea cyclone" },
        { timestamp = 1713225600000000000; action = "Shipment Reviewed"; details = "Reviewed status of SHP-012 following engine malfunction report" },
        { timestamp = 1713139200000000000; action = "Report Generated"; details = "Generated monthly KPI report for Q1 2026 supply chain performance" },
        { timestamp = 1713052800000000000; action = "Route Optimization"; details = "Requested alternative routes for SHP-018 due to Piraeus strike" },
        { timestamp = 1712966400000000000; action = "Alert Acknowledged"; details = "Acknowledged Medium traffic alert ALT-006 for North Pacific lane" },
        { timestamp = 1712880000000000000; action = "Dashboard Viewed"; details = "Reviewed live shipment tracking and KPI metrics" },
        { timestamp = 1712793600000000000; action = "Shipment Updated"; details = "Updated ETA for SHP-016 to 2026-05-01 due to Cape weather conditions" },
        { timestamp = 1712707200000000000; action = "Alert Resolved"; details = "Resolved ALT-009: Mombasa port congestion cleared" },
        { timestamp = 1712620800000000000; action = "Analytics Reviewed"; details = "Reviewed regional shipment distribution and disruption breakdown" },
        { timestamp = 1712534400000000000; action = "Profile Updated"; details = "Updated notification preferences for critical alerts via email" },
        { timestamp = 1712448000000000000; action = "Route Accepted"; details = "Accepted current route for SHP-007 after reviewing alternatives" },
        { timestamp = 1712361600000000000; action = "New Shipment"; details = "Initiated tracking for SHP-014 from Santos to Tianjin" },
        { timestamp = 1712275200000000000; action = "Report Reviewed"; details = "Reviewed Q4 2025 disruption analysis and mitigation strategies" },
        { timestamp = 1712188800000000000; action = "System Login"; details = "Logged in from corporate network — Chicago HQ" },
      ];
    };
  };
};
