import RouteTypes "../types/routes";
import RouteLib "../lib/routes";
import Map "mo:core/Map";

mixin (routeOptions : Map.Map<Text, RouteTypes.RouteOptions>) {
  public query func getRoutes(shipmentId : Text) : async ?RouteTypes.RouteOptions {
    RouteLib.getRoutes(routeOptions, shipmentId);
  };

  public func acceptRoute(shipmentId : Text, routeId : Text) : async () {
    RouteLib.acceptRoute(routeOptions, shipmentId, routeId);
  };
};
