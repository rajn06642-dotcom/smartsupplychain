import List "mo:core/List";
import Map "mo:core/Map";
import ShipmentTypes "types/shipments";
import AlertTypes "types/alerts";
import RouteTypes "types/routes";
import ShipmentLib "lib/shipments";
import AlertLib "lib/alerts";
import RouteLib "lib/routes";
import ShipmentsApi "mixins/shipments-api";
import AlertsApi "mixins/alerts-api";
import ProfilesApi "mixins/profiles-api";
import AnalyticsApi "mixins/analytics-api";
import RoutesApi "mixins/routes-api";

actor {
  let shipments = List.empty<ShipmentTypes.Shipment>();
  let alerts = List.empty<AlertTypes.Alert>();
  let routeOptions = Map.empty<Text, RouteTypes.RouteOptions>();

  ShipmentLib.initShipments(shipments);
  AlertLib.initAlerts(alerts);
  RouteLib.initRoutes(routeOptions);

  include ShipmentsApi(shipments);
  include AlertsApi(alerts);
  include ProfilesApi();
  include AnalyticsApi();
  include RoutesApi(routeOptions);
};
