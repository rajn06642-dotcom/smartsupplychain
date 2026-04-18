module {
  public type AlertSeverity = {
    #Critical;
    #High;
    #Medium;
    #Low;
  };

  public type AlertType = {
    #Weather;
    #PortDelay;
    #Traffic;
    #EquipmentFailure;
    #CustomsHold;
    #StrikeAction;
  };

  public type Alert = {
    id : Text;
    shipmentId : Text;
    alertType : AlertType;
    severity : AlertSeverity;
    timestamp : Int;
    description : Text;
    location : Text;
    resolved : Bool;
  };
};
