import Types "../types/routes";
import Map "mo:core/Map";
import Text "mo:core/Text";

module {
  func makeRoutes(shipmentId : Text, origin : Text, destination : Text) : Types.RouteOptions {
    {
      shipmentId;
      currentRoute = {
        id = shipmentId # "-R1";
        name = "Standard Route";
        distance = "12,450 km";
        estimatedTime = "18 days";
        cost = "$4,200";
        riskScore = 0.62;
        waypoints = [
          { location = origin; eta = "Departed" },
          { location = "Waypoint A"; eta = "+6 days" },
          { location = "Waypoint B"; eta = "+12 days" },
          { location = destination; eta = "+18 days" },
        ];
        isCurrent = true;
        isAiOptimized = false;
      };
      alternatives = [
        {
          id = shipmentId # "-R2";
          name = "AI Optimized Route";
          distance = "11,800 km";
          estimatedTime = "16 days";
          cost = "$4,850";
          riskScore = 0.28;
          waypoints = [
            { location = origin; eta = "Departed" },
            { location = "Safe Corridor"; eta = "+5 days" },
            { location = "Optimized Hub"; eta = "+10 days" },
            { location = destination; eta = "+16 days" },
          ];
          isCurrent = false;
          isAiOptimized = true;
        },
        {
          id = shipmentId # "-R3";
          name = "Economy Route";
          distance = "13,900 km";
          estimatedTime = "22 days";
          cost = "$3,600";
          riskScore = 0.45;
          waypoints = [
            { location = origin; eta = "Departed" },
            { location = "Economy Stop 1"; eta = "+8 days" },
            { location = "Economy Stop 2"; eta = "+15 days" },
            { location = destination; eta = "+22 days" },
          ];
          isCurrent = false;
          isAiOptimized = false;
        },
      ];
      selectedRouteId = shipmentId # "-R1";
    };
  };

  let shipmentPairs : [(Text, Text, Text)] = [
    ("SHP-001", "Shanghai, China",       "Los Angeles, USA"),
    ("SHP-002", "Rotterdam, Netherlands", "New York, USA"),
    ("SHP-003", "Dubai, UAE",             "Hamburg, Germany"),
    ("SHP-004", "Tokyo, Japan",           "Seattle, USA"),
    ("SHP-005", "Singapore",              "Sydney, Australia"),
    ("SHP-006", "Mumbai, India",          "Felixstowe, UK"),
    ("SHP-007", "Busan, South Korea",     "Long Beach, USA"),
    ("SHP-008", "Antwerp, Belgium",       "Montreal, Canada"),
    ("SHP-009", "Guangzhou, China",       "Mombasa, Kenya"),
    ("SHP-010", "Houston, USA",           "Rotterdam, Netherlands"),
    ("SHP-011", "Barcelona, Spain",       "Alexandria, Egypt"),
    ("SHP-012", "Qingdao, China",         "Felixstowe, UK"),
    ("SHP-013", "Colombo, Sri Lanka",     "Durban, South Africa"),
    ("SHP-014", "Santos, Brazil",         "Tianjin, China"),
    ("SHP-015", "Vancouver, Canada",      "Yokohama, Japan"),
    ("SHP-016", "Durban, South Africa",   "Rotterdam, Netherlands"),
    ("SHP-017", "Le Havre, France",       "Halifax, Canada"),
    ("SHP-018", "Piraeus, Greece",        "Singapore"),
  ];

  public func initRoutes(store : Map.Map<Text, Types.RouteOptions>) {
    for ((sid, origin, dest) in shipmentPairs.vals()) {
      store.add(sid, makeRoutes(sid, origin, dest));
    };
  };

  public func getRoutes(store : Map.Map<Text, Types.RouteOptions>, shipmentId : Text) : ?Types.RouteOptions {
    store.get(shipmentId);
  };

  public func acceptRoute(store : Map.Map<Text, Types.RouteOptions>, shipmentId : Text, routeId : Text) {
    switch (store.get(shipmentId)) {
      case (?opts) {
        let updated = { opts with selectedRouteId = routeId };
        store.add(shipmentId, updated);
      };
      case null {};
    };
  };
};
