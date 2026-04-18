module {
  public type ShipmentStatus = {
    #InTransit;
    #AtPort;
    #Delayed;
    #Delivered;
    #AtWarehouse;
  };

  public type DelayRisk = {
    #Low;
    #Medium;
    #High;
    #Critical;
  };

  public type Coordinates = {
    lat : Float;
    lng : Float;
  };

  public type Shipment = {
    id : Text;
    origin : Text;
    destination : Text;
    currentLocation : Text;
    coordinates : Coordinates;
    status : ShipmentStatus;
    delayRisk : DelayRisk;
    eta : Text;
    carrier : Text;
    cargo : Text;
    weight : Text;
  };
};
