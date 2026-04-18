module {
  public type MonthlyKpi = {
    month : Text;
    onTimeDeliveryPct : Float;
    totalShipments : Nat;
    delayedShipments : Nat;
    disruptionCount : Nat;
  };

  public type RegionShipmentCount = {
    region : Text;
    count : Nat;
  };

  public type DisruptionByType = {
    disruptionType : Text;
    count : Nat;
  };

  public type Analytics = {
    monthlyKpis : [MonthlyKpi];
    shipmentsByRegion : [RegionShipmentCount];
    disruptionsByType : [DisruptionByType];
    totalActiveShipments : Nat;
    totalAlerts : Nat;
    avgOnTimeDeliveryPct : Float;
  };
};
