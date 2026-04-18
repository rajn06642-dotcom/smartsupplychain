import ShipmentTypes "../types/shipments";
import ShipmentLib "../lib/shipments";
import List "mo:core/List";

mixin (shipments : List.List<ShipmentTypes.Shipment>) {
  public query func getShipments() : async [ShipmentTypes.Shipment] {
    ShipmentLib.getAll(shipments);
  };
};
