module {
  public type RouteWaypoint = {
    location : Text;
    eta : Text;
  };

  public type Route = {
    id : Text;
    name : Text;
    distance : Text;
    estimatedTime : Text;
    cost : Text;
    riskScore : Float;
    waypoints : [RouteWaypoint];
    isCurrent : Bool;
    isAiOptimized : Bool;
  };

  public type RouteOptions = {
    shipmentId : Text;
    currentRoute : Route;
    alternatives : [Route];
    selectedRouteId : Text;
  };
};
