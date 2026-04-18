import Types "../types/analytics";

module {
  public func getAnalytics() : Types.Analytics {
    {
      monthlyKpis = [
        { month = "May 2025";    onTimeDeliveryPct = 91.2; totalShipments = 312; delayedShipments = 27; disruptionCount = 14 },
        { month = "Jun 2025";    onTimeDeliveryPct = 89.5; totalShipments = 298; delayedShipments = 31; disruptionCount = 18 },
        { month = "Jul 2025";    onTimeDeliveryPct = 87.8; totalShipments = 325; delayedShipments = 40; disruptionCount = 22 },
        { month = "Aug 2025";    onTimeDeliveryPct = 88.3; totalShipments = 341; delayedShipments = 40; disruptionCount = 19 },
        { month = "Sep 2025";    onTimeDeliveryPct = 90.1; totalShipments = 309; delayedShipments = 31; disruptionCount = 16 },
        { month = "Oct 2025";    onTimeDeliveryPct = 92.4; totalShipments = 356; delayedShipments = 27; disruptionCount = 11 },
        { month = "Nov 2025";    onTimeDeliveryPct = 93.1; totalShipments = 378; delayedShipments = 26; disruptionCount = 9  },
        { month = "Dec 2025";    onTimeDeliveryPct = 86.7; totalShipments = 402; delayedShipments = 53; disruptionCount = 28 },
        { month = "Jan 2026";    onTimeDeliveryPct = 88.9; totalShipments = 334; delayedShipments = 37; disruptionCount = 21 },
        { month = "Feb 2026";    onTimeDeliveryPct = 90.6; totalShipments = 318; delayedShipments = 30; disruptionCount = 15 },
        { month = "Mar 2026";    onTimeDeliveryPct = 91.8; totalShipments = 367; delayedShipments = 30; disruptionCount = 12 },
        { month = "Apr 2026";    onTimeDeliveryPct = 89.2; totalShipments = 143; delayedShipments = 15; disruptionCount = 12 },
      ];
      shipmentsByRegion = [
        { region = "Asia Pacific";     count = 1248 },
        { region = "Europe";           count = 892  },
        { region = "North America";    count = 756  },
        { region = "Middle East";      count = 423  },
        { region = "South America";    count = 318  },
        { region = "Africa";           count = 214  },
      ];
      disruptionsByType = [
        { disruptionType = "Weather";           count = 68 },
        { disruptionType = "Port Delay";        count = 52 },
        { disruptionType = "Traffic";           count = 41 },
        { disruptionType = "Customs Hold";      count = 35 },
        { disruptionType = "Equipment Failure"; count = 29 },
        { disruptionType = "Strike Action";     count = 18 },
      ];
      totalActiveShipments = 18;
      totalAlerts = 12;
      avgOnTimeDeliveryPct = 90.0;
    };
  };
};
